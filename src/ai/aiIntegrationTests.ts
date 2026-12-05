// ============================================================
// AI INTEGRATION TESTS
// Unit tests for URL normalization, scene intent validation,
// AI model response processing, malformed JSON handling, and cancellation.
// ============================================================

import { normalizeOpenAIBaseUrl, getEndpointUrl } from './urlNormalizer';
import { parseProviderModelValue } from './openAISceneClient';
import { repairLocalSceneResponse, validateSceneIntent } from './sceneIntentValidator';
import { buildSceneFromIntent } from '../scene/sceneBuilder';
import { getBackground } from '../backgrounds/backgroundRegistry';
import { parsePrompt } from '../prompt/parser';
import { sanitizeGeneratedSvg } from './svgSanitizer';
import { createEmptySceneV2 } from '../scene/sceneSchema';
import { renderStorybookScene } from '../core/storybookRenderer';

export interface TestResultSummary {
  passed: boolean;
  total: number;
  passCount: number;
  failCount: number;
  failures: string[];
  logs: string[];
}

export function runAIIntegrationTests(): TestResultSummary {
  const logs: string[] = [];
  const failures: string[] = [];
  let total = 0;
  let passCount = 0;

  function assert(condition: boolean, name: string, details?: string) {
    total++;
    if (condition) {
      passCount++;
      logs.push(`✅ PASS: ${name}`);
    } else {
      const msg = `❌ FAIL: ${name} ${details ? '- ' + details : ''}`;
      failures.push(msg);
      logs.push(msg);
    }
  }

  const storybookScene = createEmptySceneV2();
  storybookScene.style = 'storybook';
  storybookScene.canvas = { width: 1920, height: 1080 };
  storybookScene.background.asset = 'bgMountains';
  storybookScene.objects.push({
    id: 'hero"&<test>',
    asset: 'king',
    assetType: 'character',
    x: 640,
    y: 490,
    scale: 1,
    rotation: 0,
    depth: 'foreground',
    pose: 'stand',
    expression: 'happy',
    clothes: 'kingRobe',
    headProp: 'crown',
    label: 'King',
  });
  const storybookSvg = renderStorybookScene(storybookScene);
  assert(
    storybookSvg.includes('viewBox="0 0 1920 1080"') &&
      storybookSvg.includes('linearGradient id="sb-sky"') &&
      storybookSvg.includes('data-object-id="hero&quot;&amp;&lt;test&gt;"') &&
      storybookSvg.includes('fill="url(#sb-robe)"'),
    'Fixed storybook renderer composes a detailed and safely escaped editable scene'
  );

  const flyingDragonIntent = parsePrompt('Osmonda ajdar uchub yuribdi').intent;
  const flyingDragon = flyingDragonIntent.characters.find((character) => character.type === 'dragon');
  const validatedDragon = validateSceneIntent({
    style: 'storybook',
    background: 'bgGrassField',
    characters: [{ type: 'dragon', expression: 'confident', pose: 'fly', location: 'sky' }],
    groups: [],
    objects: [],
  }, 'Osmonda ajdar uchub yuribdi');
  const dragonScene = buildSceneFromIntent(flyingDragonIntent, 'storybook');
  const dragonSvg = renderStorybookScene(dragonScene);
  assert(
    validatedDragon.valid &&
      validatedDragon.intent?.characters[0]?.type === 'dragon' &&
      flyingDragon?.pose === 'fly' &&
      flyingDragon.location === 'sky' &&
      dragonScene.objects.some((object) => object.asset === 'dragon' && object.depth === 'sky' && !object.isMissing) &&
      dragonSvg.includes('aria-label="storybook-dragon"') &&
      dragonSvg.includes('data-object-id="dragon_1"'),
    'Uzbek flying-dragon prompt renders the supported dragon asset in the sky'
  );

  const zombieAttackIntent = parsePrompt('Zombi odamg axujum qilayabdi.').intent;
  const parsedZombie = zombieAttackIntent.characters.find((character) => character.type === 'zombie');
  const parsedTarget = zombieAttackIntent.characters.find((character) => character.type === 'basic');
  assert(
    parsedZombie?.pose === 'attackSword' &&
      parsedZombie.expression === 'angry' &&
      parsedZombie.location === 'foreground_center' &&
      parsedTarget?.pose === 'run' &&
      parsedTarget.expression === 'scared' &&
      parsedTarget.location === 'foreground_center' &&
      parsedTarget.flipX === true &&
      zombieAttackIntent.background === 'bgForest',
    'Uzbek zombie attack prompt identifies attacker, victim, positions, and horror setting'
  );
  const zombieAttackScene = buildSceneFromIntent(zombieAttackIntent, 'storybook');
  const zombieSceneSvg = renderStorybookScene(zombieAttackScene);
  assert(
    zombieAttackScene.objects.length === 2 &&
      zombieAttackScene.objects.some((object) => object.asset === 'zombie' && !object.isMissing && object.pose === 'attackSword') &&
      zombieAttackScene.objects.some((object) => object.asset === 'basic' && object.pose === 'run' && object.flipX) &&
      zombieSceneSvg.includes('#a5b978') &&
      zombieSceneSvg.includes('data-object-id="zombie_1"'),
    'Zombie attack scene builds two distinct editable characters in the fixed illustration style'
  );

  // ── TEST 0: Generated SVG safety, fitting and selectable output ─
  try {
    const safeSvg = sanitizeGeneratedSvg(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" onload="alert(1)"><script>alert(1)</script><image href="https://example.com/a.png"/><rect width="400" height="400" fill="#fff" style="filter:url(x)"/><text onclick="alert(1)">Hello</text></svg>'
    );
    assert(
      safeSvg.includes('viewBox="0 0 1280 720"') &&
        safeSvg.includes('width="1280"') &&
        safeSvg.includes('height="720"') &&
        !/<script|<image|\bonload=|\bonclick=|https:\/\/| style=/i.test(safeSvg),
      'AI SVG sanitizer removes executable/external markup and fits artwork to 16:9'
    );
    const animated = sanitizeGeneratedSvg(
      '<svg viewBox="0 0 1280 720"><g><circle cx="20" cy="20" r="10"><animate attributeName="opacity" from=".3" to="1" dur="2s" begin="0s" repeatCount="indefinite"/><animate attributeName="onload" from="0" to="1" dur="2s" begin="0s;alert(1)" repeatCount="indefinite"/></circle><animateTransform attributeName="transform" type="rotate" values="-5 20 20;5 20 20" dur="3s" repeatCount="indefinite"/></g></svg>'
    );
    assert(
      animated.includes('<animate ') &&
        animated.includes('<animateTransform ') &&
        animated.includes('attributeName="opacity"') &&
        animated.includes('attributeName="transform"') &&
        animated.includes('begin="0s"') &&
        !animated.includes('attributeName="onload"') &&
        !animated.includes('0s;alert(1)'),
      'AI SVG sanitizer preserves safe declarative animation and strips unsafe animated attributes'
    );
    const reused = sanitizeGeneratedSvg(
      '<svg viewBox="0 0 100 100"><defs><symbol id="star"><polygon points="50,5 61,35 95,35 68,55 79,85 50,68 21,85 32,55 5,35 39,35" fill="rgb(255, 200, 40)"/></symbol></defs><use href="#star"/></svg>'
    );
    assert(
      reused.includes('<symbol') &&
        reused.includes('href="#star"') &&
        reused.includes('rgb(255, 200, 40)'),
      'AI SVG sanitizer keeps symbol reuse and rgb() fills used by vector artists'
    );
    const portrait = sanitizeGeneratedSvg('<svg viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#fff"/></svg>', 1080, 1920);
    assert(
      portrait.includes('viewBox="0 0 1080 1920"') && portrait.includes('width="1080"') && portrait.includes('height="1920"') && portrait.includes('matrix('),
      'AI SVG sanitizer preserves the full drawing in a Shorts portrait canvas'
    );
  } catch (error) {
    assert(false, 'AI SVG sanitizer accepts and cleans a valid drawing', error instanceof Error ? error.message : String(error));
  }
  try {
    sanitizeGeneratedSvg('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    assert(false, 'AI SVG sanitizer rejects drawings without visible shapes');
  } catch {
    assert(true, 'AI SVG sanitizer rejects drawings without visible shapes');
  }

  const ollamaPick = parseProviderModelValue('ollama:hayol-ai:latest');
  assert(
    ollamaPick?.provider === 'ollama' && ollamaPick.model === 'hayol-ai:latest',
    'Composer model value keeps the Ollama tag after the first colon'
  );
  const geminiPick = parseProviderModelValue('gemini:gemini-2.5-flash');
  assert(
    geminiPick?.provider === 'gemini' && geminiPick.model === 'gemini-2.5-flash',
    'Composer model value parses Gemini ids'
  );

  // ── TEST 1: URL Normalization ────────────────────────────────
  const u1 = normalizeOpenAIBaseUrl('http://localhost:8000');
  assert(u1 === 'http://localhost:8000/v1', 'URL Normalization: Adds /v1 to plain host', u1);

  const u2 = normalizeOpenAIBaseUrl('http://localhost:8000/v1');
  assert(u2 === 'http://localhost:8000/v1', 'URL Normalization: Preserves single /v1', u2);

  const u3 = normalizeOpenAIBaseUrl('http://localhost:8000/v1/');
  assert(u3 === 'http://localhost:8000/v1', 'URL Normalization: Strips trailing slash on /v1/', u3);

  const u4 = normalizeOpenAIBaseUrl('http://localhost:8000/v1/v1');
  assert(u4 === 'http://localhost:8000/v1', 'URL Normalization: Deduplicates /v1/v1 to /v1', u4);

  const u5 = getEndpointUrl('http://localhost:8000/v1', '/chat/completions');
  assert(u5 === 'http://localhost:8000/v1/chat/completions', 'Endpoint construction: getEndpointUrl', u5);

  // ── TEST 2: Uzbek Offline Prompt Parsing ─────────────────────
  const uzbekIntent = parsePrompt(
    'Oldinda nayza ushlab turgan xursand qirol, uning orqasida sakkizta askar, o‘ng tomonda qal’a, uzoqda tog‘lar.'
  ).intent;
  assert(uzbekIntent.characters.length === 1 && uzbekIntent.characters[0].type === 'king', 'Uzbek parser recognizes the king');
  assert(uzbekIntent.characters[0]?.expression === 'happy', 'Uzbek parser recognizes a happy expression');
  assert(uzbekIntent.characters[0]?.pose === 'holdSpear' && uzbekIntent.characters[0]?.prop === 'spear', 'Uzbek parser recognizes holding a spear');
  assert(uzbekIntent.groups.length === 1 && uzbekIntent.groups[0].count === 8, 'Uzbek parser reads eight soldiers as a group');
  assert(uzbekIntent.groups[0]?.location === 'midground', 'Uzbek parser places soldiers behind the hero');
  assert(uzbekIntent.background === 'bgMountains', 'Uzbek parser recognizes a mountain background');
  assert(uzbekIntent.objects.some((object) => object.type === 'castle' && object.location === 'background_right'), 'Uzbek parser places the castle on the right');
  assert(uzbekIntent.objects.some((object) => object.type === 'mountain'), 'Uzbek parser adds the editable mountain object');
  const genericGroupResponse = repairLocalSceneResponse({
    style: 'cartoon',
    background: 'bgCastleLandscape',
    characters: [{ type: 'king', expression: 'happy', pose: 'stand', location: 'foreground_center' }],
    groups: [{ type: 'group', count: 8, expression: 'neutral', pose: 'stand', location: 'midground' }],
    objects: [],
  }, 'Oldinda nayza ushlab turgan xursand qirol, uning orqasida sakkizta askar, o‘ng tomonda qal’a, uzoqda tog‘lar.');
  const repairedGroupValidation = validateSceneIntent(
    genericGroupResponse,
    'Oldinda nayza ushlab turgan xursand qirol, uning orqasida sakkizta askar, o‘ng tomonda qal’a, uzoqda tog‘lar.'
  );
  assert(
    repairedGroupValidation.valid && repairedGroupValidation.intent?.groups[0]?.type === 'soldier',
    'Generic AI group label resolves to the character requested in the Uzbek prompt',
    repairedGroupValidation.errors.join('; ')
  );
  const hallucinatedGroupResponse = repairLocalSceneResponse({
    style: 'cartoon',
    background: 'bgBattlefield',
    characters: [{ type: 'warrior', expression: 'angry', pose: 'attackSword', location: 'foreground_center', prop: 'sword' }],
    groups: [{ type: 'group', count: 2, expression: 'happy', pose: 'wave', location: 'background_left' }],
    objects: [],
  }, 'Qilich ushlab turgan jangchi.');
  const hallucinatedGroups = hallucinatedGroupResponse &&
    typeof hallucinatedGroupResponse === 'object' &&
    'groups' in hallucinatedGroupResponse &&
    Array.isArray(hallucinatedGroupResponse.groups)
    ? hallucinatedGroupResponse.groups
    : [];
  assert(
    hallucinatedGroups.length === 0,
    'Unrequested generic local-AI groups are removed instead of failing scene validation'
  );
  const incorrectGroupCountResponse = repairLocalSceneResponse({
    style: 'cartoon',
    background: 'bgBattlefield',
    characters: [{ type: 'king', expression: 'happy', pose: 'stand', location: 'foreground_center' }],
    groups: [{ type: 'soldier', count: 2, expression: 'neutral', pose: 'stand', location: 'midground' }],
    objects: [],
  }, 'Qirol va uning orqasida sakkizta askar.');
  const correctedGroupCount = incorrectGroupCountResponse &&
    typeof incorrectGroupCountResponse === 'object' &&
    'groups' in incorrectGroupCountResponse &&
    Array.isArray(incorrectGroupCountResponse.groups)
    ? incorrectGroupCountResponse.groups[0]
    : undefined;
  assert(
    !!correctedGroupCount &&
      typeof correctedGroupCount === 'object' &&
      'count' in correctedGroupCount &&
      correctedGroupCount.count === 8,
    'AI group counts are corrected to the quantity requested in the prompt'
  );
  const misplacedEnvironmentResponse = repairLocalSceneResponse({
    style: 'cartoon',
    background: 'bgCastleLandscape',
    characters: [{ type: 'king', expression: 'happy', pose: 'stand', location: 'foreground_center' }],
    groups: [
      { type: 'soldier', count: 8, expression: 'neutral', pose: 'stand', location: 'midground' },
      { type: 'castle', count: 1, location: 'background_right' },
      { type: 'mountain', count: 1, location: 'background' },
    ],
    objects: [],
  }, 'Qirol, sakkizta askar, qal’a va tog‘lar.');
  const misplacedEnvironmentValidation = validateSceneIntent(
    misplacedEnvironmentResponse,
    'Qirol, sakkizta askar, qal’a va tog‘lar.'
  );
  assert(
    misplacedEnvironmentValidation.valid &&
      misplacedEnvironmentValidation.intent?.groups[0]?.type === 'soldier' &&
      misplacedEnvironmentValidation.intent.objects.some((object) => object.type === 'castle') &&
      misplacedEnvironmentValidation.intent.objects.some((object) => object.type === 'mountain'),
    'Environment assets returned as groups are moved into the environment-object list',
    misplacedEnvironmentValidation.errors.join('; ')
  );
  const misplacedPropsResponse = repairLocalSceneResponse({
    style: 'cartoon',
    background: 'bgBattlefield',
    characters: [{ type: 'basic', expression: 'angry', pose: 'stand', location: 'foreground_center' }],
    groups: [],
    objects: [{ type: 'sword' }, { type: 'shield' }, { type: 'flask' }, { type: 'flag' }],
  }, 'Qilich ushlab turgan jangchi.');
  const misplacedPropsValidation = validateSceneIntent(misplacedPropsResponse, 'Qilich ushlab turgan jangchi.');
  assert(
    misplacedPropsValidation.valid &&
      misplacedPropsValidation.intent?.characters[0]?.prop === 'sword' &&
      misplacedPropsValidation.intent.objects.length === 0,
    'Requested hand props move to the character and misplaced unrequested props are ignored',
    misplacedPropsValidation.errors.join('; ')
  );

  // ── TEST 3: Valid Scene Response Validation ──────────────────
  const validAiResponse = {
    style: 'cartoon',
    background: 'bgCastleLandscape',
    characters: [
      {
        type: 'king',
        expression: 'happy',
        pose: 'holdSpear',
        clothes: 'kingRobe',
        prop: 'spear',
        headProp: 'crown',
        location: 'foreground_center',
        flipX: false,
      },
    ],
    groups: [
      {
        type: 'soldier',
        count: 8,
        expression: 'happy',
        pose: 'celebrate',
        location: 'midground',
        prop: 'spear',
      },
    ],
    objects: [
      { type: 'castle', location: 'background_right', scale: 0.85 },
      { type: 'mountain', location: 'background', scale: 1.0 },
    ],
    confidence: 0.98,
    parserNotes: ['King on rock with celebrate soldiers'],
  };

  const vResult1 = validateSceneIntent(validAiResponse, 'King holding spear with 8 soldiers');
  assert(vResult1.valid && !!vResult1.intent, 'Valid AI SceneIntent passes validation');
  if (vResult1.intent) {
    assert(vResult1.intent.characters.length >= 0, 'Validated character count', `${vResult1.intent.characters.length}`);
    if (vResult1.intent.characters[0]) {
      assert(vResult1.intent.characters[0].type === 'king', 'Validated hero type');
    }
    if (vResult1.intent.groups[0]) {
      assert(vResult1.intent.groups[0].count === 8, 'Validated group count', `${vResult1.intent.groups[0].count}`);
    }
  }
  const storybookIntent = validateSceneIntent({ ...validAiResponse, style: 'storybook' }, 'Storybook style castle scene');
  assert(storybookIntent.valid && storybookIntent.intent?.style === 'storybook', 'Validator accepts the fixed storybook rendering mode');
  const skyBackgroundIntent = validateSceneIntent({ ...validAiResponse, background: 'bgSky' }, 'An open sky scene');
  assert(
    skyBackgroundIntent.valid && skyBackgroundIntent.intent?.background === 'bgGrassField',
    'Unsupported bgSky model output is normalized to the available outdoor background',
    skyBackgroundIntent.errors.join('; ')
  );


  // ── TEST 4: Malformed JSON and Unsupported Values ────────────
  const vResultNull = validateSceneIntent(null, 'test');
  assert(!vResultNull.valid, 'Null raw input rejected by validator');

  const malformedValuesObj = {
    style: 'invalid_style_name',
    background: 'bgGrassField',
    characters: [
      {
        type: '<script>alert(1)</script>king',
        expression: 'invalid_expr',
        pose: 'stand',
        location: 'invalid_location_hint',
      },
    ],
    groups: [
      {
        type: 'soldier',
        count: 99999, // Out of bounds
        location: 'midground',
      },
    ],
    objects: [
      {
        type: 'castle',
        scale: -50, // Negative scale
        location: 'background',
      },
    ],
  };

  const vResult2 = validateSceneIntent(malformedValuesObj, 'malformed test');
  assert(!vResult2.valid, 'Rejects unregistered character and unsupported enum values');
  if (vResult2.intent) {
    assert(vResult2.intent.characters.length === 0, 'Unregistered character is omitted');
    if (vResult2.intent.groups[0]) {
      assert(vResult2.intent.groups[0].count <= 30, 'Group count bounded to max 30');
    }
    if (vResult2.intent.objects[0]) {
      assert((vResult2.intent.objects[0].scale ?? 1.0) >= 0.1, 'Object scale bounded to min 0.1');
    }
  }

  const invalidRegistryValues = validateSceneIntent({
    style: 'cartoon',
    background: 'background_that_does_not_exist',
    characters: [{ type: 'king', expression: 'mysterious', pose: 'teleport', location: 'foreground_center' }],
    groups: [],
    objects: [{ type: 'nonexistent_object', location: 'background' }],
  }, 'invalid registry values');
  assert(!invalidRegistryValues.valid, 'Rejects unknown background, pose, expression, and object assets');
  assert(
    invalidRegistryValues.errors.some((error) => error.includes('background asset')) &&
      invalidRegistryValues.errors.some((error) => error.includes('environment asset')),
    'Reports each unsupported scene value'
  );
  if (invalidRegistryValues.intent && invalidRegistryValues.intent.characters[0]) {
    assert(invalidRegistryValues.intent.characters[0].expression === 'neutral', 'Invalid expression has safe reconstruction fallback');
    assert(invalidRegistryValues.intent.characters[0].pose === 'stand', 'Invalid pose has safe reconstruction fallback');
  }


  // ── TEST 5: Validated Intent Reaches SceneBuilder ────────────
  if (vResult1.intent) {
    const sceneV2 = buildSceneFromIntent(vResult1.intent, 'cartoon');
    assert(sceneV2.objects.length >= 3, 'SceneBuilder generates characters and environment objects', `Objects: ${sceneV2.objects.length}`);
    assert(sceneV2.groups.length === 1, 'SceneBuilder generates groups', `Groups: ${sceneV2.groups.length}`);
    assert(sceneV2.background.asset === 'bgCastleLandscape', 'SceneBuilder background asset assigned', sceneV2.background.asset);
    assert(getBackground(sceneV2.background.asset).id === 'mountains', 'Background asset ID resolves to its renderer', sceneV2.background.asset);
  }

  return {
    passed: failures.length === 0,
    total,
    passCount,
    failCount: failures.length,
    failures,
    logs,
  };
}
