import { expandGroups } from '../scene/sceneBuilder';
import { DepthLayer, SceneObjectV2, SceneV2 } from '../scene/sceneSchema';

const INK = '#1d1722';
const LAYER_ORDER: DepthLayer[] = ['sky', 'background', 'midground', 'foreground', 'overlay'];
const PALETTES: Record<string, { robe: string; light: string; shade: string; skin: string; hair: string }> = {
  zombie: { robe: '#46513b', light: '#91a36a', shade: '#29332b', skin: '#a5b978', hair: '#53614a' },
  king: { robe: '#9c4051', light: '#e6bc76', shade: '#4c2934', skin: '#e9c5a7', hair: '#493229' },
  warrior: { robe: '#567486', light: '#d3b36c', shade: '#263849', skin: '#d9b59a', hair: '#382a27' },
  soldier: { robe: '#61734a', light: '#c7b476', shade: '#33402c', skin: '#d9b498', hair: '#392b25' },
  taxi_driver: { robe: '#1e293b', light: '#f59e0b', shade: '#0f172a', skin: '#fdba74', hair: '#292524' },
  daydi: { robe: '#44403c', light: '#b45309', shade: '#292524', skin: '#fed7aa', hair: '#78716c' },
  noir_detective: { robe: '#1e293b', light: '#f59e0b', shade: '#0f172a', skin: '#fdba74', hair: '#18181b' },
  police_officer: { robe: '#172554', light: '#fbbf24', shade: '#0f172a', skin: '#fed7aa', hair: '#1c1917' },
  trump: { robe: '#0f172a', light: '#ef4444', shade: '#020617', skin: '#fed7aa', hair: '#facc15' },
  toxic_zombie: { robe: '#eab308', light: '#84cc16', shade: '#14532d', skin: '#4ade80', hair: '#84cc16' },
  frost_zombie: { robe: '#1e293b', light: '#38bdf8', shade: '#0f172a', skin: '#bae6fd', hair: '#e0f2fe' },
  schoolboy: { robe: '#1e3a8a', light: '#ea580c', shade: '#0f172a', skin: '#fed7aa', hair: '#451a03' },
  schoolgirl: { robe: '#1e3a8a', light: '#ec4899', shade: '#be185d', skin: '#fed7aa', hair: '#381702' },
  archer: { robe: '#a2673c', light: '#e1be78', shade: '#573b2d', skin: '#e0bda0', hair: '#563a28' },
  scientist: { robe: '#d6d0c4', light: '#f4e8c7', shade: '#777f83', skin: '#e5c2a4', hair: '#645044' },
  farmer: { robe: '#806447', light: '#d3af6c', shade: '#493a2d', skin: '#d8b190', hair: '#4a3325' },
  basic: { robe: '#62627b', light: '#d8c38c', shade: '#383849', skin: '#e0baa0', hair: '#49352e' },
};

function n(value: number): string {
  return Number.isFinite(value) ? String(Math.round(value * 100) / 100) : '0';
}

function escapeAttribute(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[character]!);
}

function sceneDefs(): string {
  return `<defs>
    <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#101c39"/><stop offset=".58" stop-color="#314965"/><stop offset="1" stop-color="#d58d62"/></linearGradient>
    <linearGradient id="sb-ground" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#58634a"/><stop offset="1" stop-color="#202c28"/></linearGradient>
    <linearGradient id="sb-water" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6d9eaa"/><stop offset="1" stop-color="#34566b"/></linearGradient>
    <radialGradient id="sb-moon"><stop stop-color="#fff8d9" stop-opacity=".65"/><stop offset="1" stop-color="#ffd987" stop-opacity="0"/></radialGradient>
    <radialGradient id="sb-lantern"><stop stop-color="#ffeab0" stop-opacity=".72"/><stop offset="1" stop-color="#ffb94d" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-robe" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="var(--robe-shade)"/><stop offset=".52" stop-color="var(--robe)"/><stop offset="1" stop-color="var(--robe-light)"/></linearGradient>
    <linearGradient id="sb-mountain" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c2c2af"/><stop offset=".45" stop-color="#657782"/><stop offset="1" stop-color="#29384a"/></linearGradient>
  </defs>`;
}

function nightSky(): string {
  let stars = '';
  for (let i = 0; i < 64; i++) {
    const x = (i * 197 + 53) % 1280;
    const y = 18 + ((i * 83 + 29) % 205);
    const radius = i % 7 === 0 ? 2.2 : i % 3 === 0 ? 1.5 : 1;
    stars += `<circle cx="${x}" cy="${y}" r="${radius}" fill="#fff4d0" opacity="${i % 4 === 0 ? '.88' : '.55'}"/>`;
  }
  return `<rect width="1280" height="720" fill="url(#sb-sky)"/>
    <circle cx="1020" cy="126" r="142" fill="url(#sb-moon)"/>
    <circle cx="1020" cy="126" r="39" fill="#f7edcc" stroke="#fff2ce" stroke-width="2"/>
    <circle cx="1008" cy="115" r="5" fill="#ded5bb" opacity=".6"/><circle cx="1032" cy="137" r="3" fill="#ded5bb" opacity=".6"/>
    ${stars}
    <path d="M0 285Q145 217 285 275T565 266T850 272T1280 236V505H0Z" fill="#263952" stroke="${INK}" stroke-width="5"/>
    <path d="M0 348Q160 286 330 337T660 326T970 328T1280 296V545H0Z" fill="#344456" stroke="${INK}" stroke-width="4"/>
    <path d="M0 437Q180 375 370 421T760 411T1080 404T1280 390V720H0Z" fill="#53614e" stroke="${INK}" stroke-width="5"/>
    <path d="M0 492Q210 438 420 481T850 470T1280 451V720H0Z" fill="url(#sb-ground)" stroke="${INK}" stroke-width="4"/>`;
}

function mountain(x: number, y: number, scale: number): string {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
    <path d="M-245 180L-70-88L12 22L95-132L250 180Z" fill="url(#sb-mountain)"/>
    <path d="M-70-88L-26-24L-59-34L-80-3L-112-35Z" fill="#ece8d8" stroke-width="3"/>
    <path d="M95-132L127-78L98-89L76-49L51-82Z" fill="#f5f0df" stroke-width="3"/>
    <path d="M-220 165Q-90 95 10 150T232 136" fill="none" stroke="#a4ad9c" stroke-width="8" opacity=".65"/>
  </g>`;
}

function pine(x: number, y: number, scale: number, color: string): string {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <path d="M0 0V78" stroke="#49372b" stroke-width="10"/>
    <path d="M0-132L-50-61H-27L-72-2H-34L-83 44H83L34-2H72L27-61H50Z" fill="${color}"/>
    <path d="M-37-54L-12-87M-50 4L-23-23M30-47L15-68" fill="none" stroke="#a6a57b" stroke-width="4" opacity=".55"/>
  </g>`;
}

function outdoorDetails(scene: SceneV2): string {
  const background = scene.background.asset.toLowerCase();
  if (background.includes('white')) {
    return '<rect width="1280" height="720" fill="#fffdf6"/><path d="M0 718H1280" stroke="#e2d9c9" stroke-width="4"/>';
  }
  const interior = background.includes('room') || background.includes('laboratory');
  if (interior) {
    const lab = background.includes('laboratory');
    return `<rect width="1280" height="720" fill="#51433e"/>
      <path d="M0 520H1280V720H0Z" fill="#3b302c" stroke="${INK}" stroke-width="6"/>
      <path d="M90 95H530V365H90Z" fill="#1b2e46" stroke="${INK}" stroke-width="12"/>
      <path d="M105 110H515V350H105Z" fill="url(#sb-sky)"/>
      ${mountain(300, 320, .45)}
      <path d="M0 505Q320 480 640 505T1280 493V540H0Z" fill="#87674e" stroke="${INK}" stroke-width="5"/>
      <path d="M710 242H1190V274H710ZM745 274V420M1154 274V420" fill="#6d492f" stroke="${INK}" stroke-width="5"/>
      ${lab ? '<path d="M790 215v-54h30v54l25 44q8 17-13 17h-55q-20 0-12-17z" fill="#83bdc2" stroke="#1d1722" stroke-width="5"/><path d="M774 240h72" stroke="#f1dda1" stroke-width="8"/>' : '<path d="M850 420V300q0-38 48-38t48 38v120Z" fill="#9a4d43" stroke="#1d1722" stroke-width="5"/>'}
      <ellipse cx="817" cy="274" rx="95" ry="75" fill="url(#sb-lantern)" opacity=".4"/>`;
  }
  const battlefield = background.includes('battle');
  const forest = background.includes('forest');
  const village = background.includes('village');
  let details = nightSky();
  details += mountain(245, 380, .76) + mountain(785, 366, .95) + mountain(1110, 382, .64);
  details += `<path d="M0 433Q210 397 420 433T830 422T1280 416" fill="none" stroke="#829078" stroke-width="7" opacity=".8"/>`;
  for (let i = 0; i < 13; i++) {
    const x = 26 + ((i * 173 + 43) % 1230);
    const y = 460 + ((i * 37) % 76);
    const s = .45 + (i % 4) * .12;
    details += pine(x, y, s, i % 2 ? '#344738' : '#435342');
  }
  if (village) {
    details += `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M130 438V315L224 247L320 315V438Z" fill="#704b39"/><path d="M112 318L224 228L338 318Z" fill="#493747"/><rect x="194" y="355" width="58" height="83" fill="#d59955"/><path d="M366 448V342L444 283L520 342V448Z" fill="#7a5840"/><path d="M350 344L444 267L538 344Z" fill="#514254"/><circle cx="225" cy="397" r="58" fill="url(#sb-lantern)" opacity=".7"/></g>`;
  }
  if (battlefield) {
    details += `<path d="M0 500Q210 446 390 500T780 484T1280 467V720H0Z" fill="#3c3939" opacity=".48"/><path d="M1020 350V476M1020 350l70 22-70 26Z" fill="#9c4d49" stroke="${INK}" stroke-width="5"/>`;
  }
  if (forest) {
    for (let i = 0; i < 8; i++) details += pine(42 + i * 172, 475, .95 + (i % 3) * .08, i % 2 ? '#263f37' : '#344b3b');
  }
  details += `<path d="M0 520Q165 500 330 520T660 518T990 508T1280 515V590H0Z" fill="url(#sb-water)" stroke="${INK}" stroke-width="5"/>`;
  details += `<path d="M40 541Q220 525 390 542T760 536T1170 532M85 562Q250 549 430 563T835 555T1200 550" fill="none" stroke="#d7d5bd" stroke-width="4" opacity=".63"/>`;
  details += `<path d="M0 575Q210 549 420 575T850 570T1280 559V720H0Z" fill="url(#sb-ground)" stroke="${INK}" stroke-width="5"/>`;
  details += `<path d="M0 590Q220 566 440 592T850 580T1280 578" fill="none" stroke="#96a27b" stroke-width="5" opacity=".56"/>`;
  for (let i = 0; i < 52; i++) {
    const x = (i * 137 + 19) % 1280;
    const y = 578 + ((i * 31) % 137);
    details += `<path d="M${x} ${y}l-5 -${7 + i % 8}m5 ${7 + i % 8}l6 -${10 + i % 6}" stroke="${i % 3 ? '#84906a' : '#d0b271'}" stroke-width="${i % 4 === 0 ? 3 : 2}" opacity=".7"/>`;
  }
  details += `<ellipse cx="645" cy="595" rx="300" ry="28" fill="url(#sb-lantern)" opacity=".38"/>`;
  return details;
}

function characterMarkup(obj: SceneObjectV2): string {
  if (obj.asset.toLowerCase() === 'dragon') {
    const transform = `translate(${n(obj.x)} ${n(obj.y + 76)}) scale(${n(obj.flipX ? -obj.scale : obj.scale)} ${n(obj.scale)})`;
    return `<g data-object-id="${escapeAttribute(obj.id)}" data-asset-type="character" class="scene-object-group" aria-label="storybook-dragon" transform="${transform}">
      <path d="M-43 2C-84-8-110-31-130-66C-111-18-93 7-66 19C-98 34-122 37-151 29C-111 52-76 42-43 24Z" fill="#548b62" stroke="${INK}" stroke-width="6"/>
      <path d="M-40-4C-73-37-103-89-91-125C-57-105-36-83-15-47C2-94 24-118 58-127C52-82 38-51 19-24Z" fill="#a9514d" stroke="${INK}" stroke-width="6"/>
      <path d="M-27 4C-4-19 22-24 46-11C61-2 69 8 80 12C54 34 21 35-14 24Z" fill="#548b62" stroke="${INK}" stroke-width="6"/>
      <path d="M40-11C55-32 72-49 95-48C109-47 120-39 127-26L152-21Q158-11 143-6L120-4Q104 12 83 10L68 5Z" fill="#6fa46f" stroke="${INK}" stroke-width="6"/>
      <path d="M75-43L67-64L89-49M102-45L104-66L117-43" fill="#e6bd70" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-4 13C-26 25-35 40-39 50L-15 46L2 24M37 15C43 29 52 36 67 39L57 20" fill="#548b62" stroke="${INK}" stroke-width="6"/>
      <path d="M-15-42C-1-69 12-88 31-101C29-73 23-53 13-34M-56-17C-41-35-25-45-9-50" fill="none" stroke="#e8c37c" stroke-width="5"/>
      <path d="M111-31Q124-36 132-28" fill="none" stroke="#f4df9d" stroke-width="3"/>
      <ellipse cx="111" cy="-33" rx="4" ry="5" fill="#fff1b0" stroke="${INK}" stroke-width="2"/>
      <circle cx="112" cy="-33" r="2" fill="${INK}"/>
      <path d="M137-13Q145-10 149-14" fill="none" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  const palette = PALETTES[obj.asset] ?? PALETTES.basic;
  const expression = (obj.expression || 'neutral').toLowerCase();
  const type = obj.asset.toLowerCase();
  const robe = type === 'scientist' ? '#dedbd1' : palette.robe;
  const robeLight = type === 'scientist' ? '#f5ecd8' : palette.light;
  const zombie = type === 'zombie';
  const attacking = obj.pose === 'attackSword';
  const crown = obj.headProp === 'crown' || type === 'king';
  const hair = type === 'farmer' || type === 'scientist' ? palette.hair : 'none';
  const armPose = obj.pose === 'wave' || obj.pose === 'celebrate' || obj.pose === 'happy';
  const leftHandY = armPose ? -206 : -100;
  const rightHandY = armPose ? -206 : -100;
  const transform = `translate(${n(obj.x)} ${n(obj.y + 76)}) scale(${n(obj.flipX ? -obj.scale : obj.scale)} ${n(obj.scale)})`;
  const face = zombie
    ? '<path d="M-16 -174Q0 -184 16 -174L12 -163Q0 -157-12 -163Z" fill="#392b2d" stroke="#1d1722" stroke-width="3"/><path d="M-8 -170v7m8-9v10m8-8v7" stroke="#eee2bc" stroke-width="3"/>'
    : expression === 'happy' || expression === 'laughing'
    ? '<path d="M-12 -179q12 13 24 0" fill="none" stroke="#3b2524" stroke-width="4"/>'
    : expression === 'sad' || expression === 'scared'
      ? '<path d="M-11 -171q11-12 22 0" fill="none" stroke="#3b2524" stroke-width="4"/>'
      : '<path d="M-11 -177q11 6 22 0" fill="none" stroke="#3b2524" stroke-width="3.5"/>';
  const hairShape = hair === 'none' ? '' : `<path d="M-31 -203Q-36 -246 0 -250Q38 -245 32 -203Q20 -216 10 -216Q-7 -199 -31 -203Z" fill="${hair}" stroke="${INK}" stroke-width="5"/>`;
  const helmet = type === 'warrior' || type === 'soldier' || obj.clothes === 'armor' || obj.clothes === 'helmet';
  const headwear = crown
    ? `<path d="M-29 -218L-25 -247L-10 -231L0 -254L12 -231L27 -248L31 -216Z" fill="#d8ad55" stroke="${INK}" stroke-width="5"/><path d="M-22 -219H23" stroke="#fff0b3" stroke-width="4"/>`
    : helmet
      ? `<path d="M-34 -202Q-32 -252 0 -252Q34 -250 34 -202H-34Z" fill="#687b81" stroke="${INK}" stroke-width="5"/><path d="M-29 -207H30" stroke="#d0bb7e" stroke-width="5"/>`
      : hairShape;
  const armL = attacking
    ? `<path d="M-27 -157Q5 -188 58 -178" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-27 -157Q5 -188 58 -178" fill="none" stroke="${robe}" stroke-width="14" stroke-linecap="round"/>`
    : `<path d="M-27 -157Q-56 -138 -${armPose ? 42 : 49} ${leftHandY}" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-27 -157Q-56 -138 -${armPose ? 42 : 49} ${leftHandY}" fill="none" stroke="${robe}" stroke-width="14"/>`;
  const armR = attacking
    ? `<path d="M27 -157Q67 -164 91 -139" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M27 -157Q67 -164 91 -139" fill="none" stroke="${robeLight}" stroke-width="14" stroke-linecap="round"/>`
    : `<path d="M27 -157Q56 -138 ${armPose ? 42 : 49} ${rightHandY}" fill="none" stroke="${INK}" stroke-width="22"/><path d="M27 -157Q56 -138 ${armPose ? 42 : 49} ${rightHandY}" fill="none" stroke="${robeLight}" stroke-width="14"/>`;
  const prop = obj.attachments?.[0]?.asset;
  const heldProp = prop === 'spear'
    ? `<path d="M58 -215L62 -52" stroke="${INK}" stroke-width="8"/><path d="M58 -211L62 -52" stroke="#d3b67b" stroke-width="4"/><path d="M58 -236L47 -207L68 -212Z" fill="#cbd2ce" stroke="${INK}" stroke-width="4"/>`
    : prop === 'sword'
      ? `<path d="M57 -196L66 -113L58 -105L50 -113Z" fill="#d8e1df" stroke="${INK}" stroke-width="4"/><path d="M43 -114H74M59 -113V-91" stroke="#c79d53" stroke-width="6"/>`
      : prop === 'shield'
        ? `<path d="M42 -160Q68 -175 94 -160V-118Q68 -88 42 -118Z" fill="#9a5550" stroke="${INK}" stroke-width="5"/><path d="M47 -153L68 -144L88 -153M68 -144V-107" fill="none" stroke="#dfc47c" stroke-width="4"/>`
        : '';
  const clothesDetails = zombie
    ? `<path d="M-22 -146L0 -128L22 -146L38 -15Q12 -4 0 -16Q-18 -3-38 -15Z" fill="url(#sb-robe)" stroke="${INK}" stroke-width="5"/><path d="M-17 -121L-6 -102L-18 -88M17 -113L8 -95L20 -80M-26 -64L-11 -54M18 -40L29 -52" fill="none" stroke="${robeLight}" stroke-width="5"/><path d="M-8 -128L-1 -112L8 -125" fill="#7e393b" stroke="${INK}" stroke-width="3"/>`
    : obj.clothes === 'armor' || helmet
    ? `<path d="M-23 -152L0 -134L23 -152L34 -91H-34Z" fill="#7c8984" stroke="${INK}" stroke-width="5"/><path d="M-27 -123H27M0 -132V-91" stroke="#d0bd83" stroke-width="4"/>`
    : `<path d="M-22 -146L0 -128L22 -146L38 -15Q0 -2-38 -15Z" fill="url(#sb-robe)" stroke="${INK}" stroke-width="5"/><path d="M-12 -122Q-9 -78-27 -28M15 -115Q7 -68 25 -30" fill="none" stroke="${palette.shade}" stroke-width="4" opacity=".75"/><path d="M-25 -87H25" stroke="${robeLight}" stroke-width="7"/><path d="M-6 -124L0 -114L6 -124" fill="none" stroke="#f1ddad" stroke-width="3"/>`;
  const person = `<g data-object-id="${escapeAttribute(obj.id)}" data-asset-type="character" class="scene-object-group" transform="${transform}" style="--robe:${robe};--robe-light:${robeLight};--robe-shade:${palette.shade}">
    <ellipse cx="0" cy="5" rx="49" ry="11" fill="#10191c" opacity=".42"/>
    <path d="M-14 -24L-18 13M14 -24L20 13" fill="none" stroke="${INK}" stroke-width="15"/>
    <path d="M-17 10L-34 13M18 10L34 13" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
    <path d="M-27 -157Q-34 -149 -28 -127M27 -157Q34 -149 28 -127" fill="none" stroke="${INK}" stroke-width="22"/>
    ${armL}${armR}
    ${clothesDetails}
    <path d="M-8 -155V-137L0 -129L8 -137V-155" fill="${palette.skin}" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="0" cy="-196" rx="31" ry="38" fill="${palette.skin}" stroke="${INK}" stroke-width="5"/>
    ${zombie ? '<ellipse cx="-11" cy="-198" rx="4" ry="5.5" fill="#632e2e"/><ellipse cx="11" cy="-198" rx="4" ry="5.5" fill="#632e2e"/><path d="M-27 -217l9 4m27-7 12-5" stroke="#6f8857" stroke-width="6"/>' : '<ellipse cx="-11" cy="-198" rx="3.2" ry="4.8" fill="#1d1722"/><ellipse cx="11" cy="-198" rx="3.2" ry="4.8" fill="#1d1722"/>'}
    <circle cx="-10" cy="-200" r="1.2" fill="#fff"/><circle cx="12" cy="-200" r="1.2" fill="#fff"/>
    ${face}
    ${headwear}
    ${attacking ? '<path d="M54-187l12 7 13-3 9 7-12 2-7 9-5-10-13-2m29 25 12 5 11-5 10 5-13 3-7 9-4-11-13-2" fill="#a5b978" stroke="#1d1722" stroke-width="4" stroke-linejoin="round"/>' : '<path d="M-49 ${leftHandY}q7-9 15 0q-4 10-10 10q-7-2-5-10M41 ${rightHandY}q7-9 15 0q-4 10-10 10q-7-2-5-10" fill="${palette.skin}" stroke="#1d1722" stroke-width="4"/>'}
    ${heldProp}
    <path d="M-32 -6Q0 2 32 -6" fill="none" stroke="${robeLight}" stroke-width="3" opacity=".8"/>
  </g>`;
  return person;
}

function environmentMarkup(obj: SceneObjectV2): string {
  const x = n(obj.x);
  const y = n(obj.y);
  const scale = n(obj.scale);
  const id = escapeAttribute(obj.id);
  const common = `data-object-id="${id}" data-asset-type="${obj.assetType}" class="scene-object-group" transform="translate(${x} ${y}) scale(${scale})" stroke="${INK}" stroke-linejoin="round"`;
  switch (obj.asset.toLowerCase()) {
    case 'mountain':
    case 'mountains':
      return `<g ${common}>${mountain(0, 0, .58)}</g>`;
    case 'tree':
      return `<g ${common}>${pine(0, -35, .72, '#40583d')}</g>`;
    case 'cloud':
      return `<g ${common}><path d="M-70 15Q-103 13-96-15Q-89-39-63-32Q-51-70-14-54Q18-72 37-39Q78-45 83-14Q91 15 51 18Z" fill="#d8d8cf" stroke-width="5"/><path d="M-59-24Q-35-45-13-26M24-32Q41-42 56-21" fill="none" stroke="#fff5dc" stroke-width="6"/></g>`;
    case 'castle':
      return `<g ${common}><path d="M-150 50V-45L-112-73L-73-45V50ZM-72 50V-82L0-135L74-82V50ZM73 50V-43L112-72L151-42V50Z" fill="#7d7270" stroke-width="7"/><path d="M-148-44H-73M-70-80H73M74-43H150" stroke="#c7b783" stroke-width="5"/><path d="M-16 50V-18Q0-42 16-18V50" fill="#362e38" stroke-width="5"/><path d="M-128-20H-109M-35-56H-16M18-56H38M100-20H120" stroke="#f2cb84" stroke-width="9"/></g>`;
    case 'largeRock':
    case 'smallRock':
    case 'mediumRock':
      return `<g ${common}><path d="M-78 20L-58-26L-25-40L2-30L38-48L70-20L82 22Z" fill="#797c78" stroke-width="6"/><path d="M-45-18L-20-32M14-25L39-39" stroke="#c4bba4" stroke-width="6"/></g>`;
    case 'grass':
    case 'bush':
      return `<g ${common}><path d="M-44 21Q-54-6-31-12Q-20-42 3-22Q26-45 37-11Q59-5 44 21Z" fill="#597349" stroke-width="5"/><path d="M-22-9L-8-22M7-8L20-21" stroke="#a8a975" stroke-width="4"/></g>`;
    case 'chair':
      return `<g ${common}><path d="M-35-70H35V-8H-35ZM-28-8L-40 42M28-8L40 42M-35-4H35" fill="#855b3b" stroke-width="6"/><path d="M-25-55H25" stroke="#d2ae73" stroke-width="4"/></g>`;
    case 'table':
      return `<g ${common}><path d="M-125-22H125V0H-125ZM-105 0L-118 56M105 0L118 56" fill="#805438" stroke-width="6"/><path d="M-102-14H102" stroke="#d2ae73" stroke-width="4"/></g>`;
    case 'horse':
      return `<g ${common}><path d="M-56-24Q-54-73 8-64L42-42L69-67L89-55L73-16L48-5L42 43H27L22 0H-28L-37 43H-54L-53-9Z" fill="#9b704d" stroke-width="6"/><path d="M55-48Q74-84 88-66M-45-50Q-66-63-72-48" fill="none" stroke="#392b26" stroke-width="8"/><circle cx="57" cy="-45" r="4" fill="${INK}" stroke="none"/><path d="M-12-61Q0-78 24-62" fill="none" stroke="#d7b375" stroke-width="5"/></g>`;
    default:
      return '';
  }
}

export function renderStorybookScene(scene: SceneV2): string {
  const width = Math.max(1, Math.round(scene.canvas.width || 1280));
  const height = Math.max(1, Math.round(scene.canvas.height || 720));
  const aspectRatio = width / height;
  const scale = aspectRatio < 1.4
    ? Math.max(width / 1280, height / 720)
    : Math.min(width / 1280, height / 720);
  const offsetX = (width - 1280 * scale) / 2;
  const offsetY = (height - 720 * scale) / 2;
  const objects = [...scene.objects, ...expandGroups(scene)]
    .filter((object) => object.visible !== false && !object.isMissing)
    .sort((a, b) => LAYER_ORDER.indexOf(a.depth) - LAYER_ORDER.indexOf(b.depth) ||
      (a.order ?? 0) - (b.order ?? 0));
  const characters = objects.filter((object) => object.assetType === 'character');
  const adjustedCharacters = new Map<string, SceneObjectV2>();
  if (aspectRatio < 1.4 && characters.length > 0) {
    const ordered = [...characters].sort((a, b) => a.x - b.x);
    const visibleWorldWidth = width / scale;
    const spacing = Math.min(70, visibleWorldWidth * .85 / Math.max(1, ordered.length - 1));
    const size = Math.min(.8, spacing / 94);
    ordered.forEach((character, index) => {
    adjustedCharacters.set(character.id, {
      ...character,
      x: 640 + (index - (ordered.length - 1) / 2) * spacing,
      scale: character.scale * size,
    });
    });
  } else {
    const samePositionGroups = new Map<string, SceneObjectV2[]>();
    characters.forEach((character) => {
    const key = `${character.depth}:${Math.round(character.x / 30)}`;
    const group = samePositionGroups.get(key) ?? [];
    group.push(character);
    samePositionGroups.set(key, group);
    });
    samePositionGroups.forEach((group) => {
    group.forEach((character, index) => {
      if (group.length < 2) {
        adjustedCharacters.set(character.id, character);
        return;
      }
      const spacing = Math.min(200, 1000 / (group.length - 1));
      const offset = (index - (group.length - 1) / 2) * spacing;
      adjustedCharacters.set(character.id, { ...character, x: 640 + offset });
    });
    });
  }
  const adjustedObjects = aspectRatio < 1.4
    ? objects.map((object) => object.assetType === 'character'
    ? adjustedCharacters.get(object.id) ?? object
    : {
        ...object,
        x: 640 + (object.x - 640) * Math.min(.45, width / (scale * 1280)),
      })
    : objects;
  const renderedObjects = adjustedObjects
    .map((object) => object.assetType === 'character' ? characterMarkup(object) : environmentMarkup(object))
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Ertak uslubidagi sahna" stroke-linecap="round" stroke-linejoin="round">
    ${sceneDefs()}
    <rect width="${width}" height="${height}" fill="#18263a"/>
    <g transform="matrix(${n(scale)} 0 0 ${n(scale)} ${n(offsetX)} ${n(offsetY)})">
      ${outdoorDetails(scene)}
      <g aria-label="scene-root-v2">${renderedObjects}</g>
      <rect width="1280" height="720" fill="url(#sb-moon)" opacity=".08" pointer-events="none"/>
    </g>
  </svg>`;
}
