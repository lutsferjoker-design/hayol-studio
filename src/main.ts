// ============================================================================
// STICKMAN STUDIO — MAIN APPLICATION ENTRY
// Clean, modular orchestrator connecting Studio UI, Scene Engine,
// Director Controller, Prompt Orchestrator, Manual Editor, and Rig Controls.
// ============================================================================

import { SceneV2Renderer } from './core/sceneV2Renderer';
import { SceneV2, SceneObjectV2, createEmptySceneV2 } from './scene/sceneSchema';
import { StyleType } from './core/types';
import { exportPNG, exportSVG, exportVideoMP4 } from './ui/exporter';
import { runAssetLibraryTests } from './assets/assetLibraryTests';

import { HistoryManager } from './core/historyManager';
import { AssetLibraryUI } from './ui/assetLibraryUI';
import { CanvasInteractionHandler } from './core/canvasInteractionHandler';
import { InspectorUI } from './ui/inspectorUI';

import { AISettingsUI } from './ui/aiSettingsUI';
import { TTSUI } from './ui/ttsUI';
import { VideoGalleryUI } from './ui/videoGalleryUI';
import { StudioUI } from './ui/studioUI';
import { runAIIntegrationTests } from './ai/aiIntegrationTests';
import { sanitizeGeneratedSvg } from './ai/svgSanitizer';
import { getCanvasPreset, YOUTUBE_CANVAS_PRESETS } from './core/canvasPresets';
import { resolveCharacterType, getCharacterPresetPoses, applyCharacterPoseToDom, RigCharacterType } from './characters/characterPoseRegistry';
import { PoseInspector } from './ui/poseInspector';
import { getBackgroundForCharacter } from './backgrounds/backgroundRegistry';

import { DirectorController } from './director/directorController';
import { ManualEditor } from './manual/manualEditor';
import { PromptOrchestrator } from './prompt/promptOrchestrator';
import { GalleryManager } from './storage/galleryManager';
import { VideoStoryboardManager, VideoKadr } from './video/videoStoryboard';
import { StoryboardUI } from './ui/storyboardUI';
import { ProjectsGalleryUI } from './ui/projectsGalleryUI';

type Mode = 'prompt' | 'manual' | 'storyboard';

function initStudioApp() {
  // ── 1. BOOT INTEGRITY TESTS ────────────────────────────────
  try {
    const testResults = runAssetLibraryTests();
    if (testResults.passed) {
      console.log(`[AssetLibraryTests] All ${testResults.totalTests} tests PASSED cleanly!`);
    } else {
      console.warn(`[AssetLibraryTests] ${testResults.failCount} tests failed:`, testResults.failures);
    }
  } catch (err) {
    console.warn('[AssetLibraryTests] Error:', err);
  }

  try {
    const aiTestResults = runAIIntegrationTests();
    if (aiTestResults.passed) {
      console.log(`[AIIntegrationTests] All ${aiTestResults.total} unit tests PASSED cleanly!`);
    } else {
      console.warn(`[AIIntegrationTests] ${aiTestResults.failCount} tests failed:`, aiTestResults.failures);
    }
  } catch (err) {
    console.warn('[AIIntegrationTests] Error:', err);
  }

  // ── 2. STATE & CANVAS INITIALIZATION ───────────────────────
  let activeMode: Mode = 'prompt';

  const promptCanvasEl = document.getElementById('canvas-container') as HTMLElement;
  const manualCanvasEl = document.getElementById('canvas-container-manual') as HTMLElement;
  if (!promptCanvasEl || !manualCanvasEl) return;

  const promptRenderer = new SceneV2Renderer(promptCanvasEl);
  const historyManager = new HistoryManager();
  const studioUI = new StudioUI();

  const canvasStatus = document.getElementById('canvas-status');
  const canvasSizeSelect = document.getElementById('canvas-size-select') as HTMLSelectElement;
  let selectedCanvasPreset = YOUTUBE_CANVAS_PRESETS[0];
  try {
    selectedCanvasPreset = getCanvasPreset(localStorage.getItem('stickman_studio_canvas_preset') || 'video-thumbnail')
      ?? selectedCanvasPreset;
  } catch { /* Fallback to default preset */ }

  let currentPromptStyle: StyleType = 'cartoon';
  let currentSceneV2: SceneV2 = createEmptySceneV2();
  currentSceneV2.canvas = { width: selectedCanvasPreset.width, height: selectedCanvasPreset.height };
  currentSceneV2.style = currentPromptStyle;
  let selectedObjectId: string | null = null;
  let currentGeneratedSvg: string | null = null;
  let currentGeneratedSvgSource: string | null = null;

  YOUTUBE_CANVAS_PRESETS.forEach((preset) => {
    const option = document.createElement('option');
    option.value = preset.id;
    option.textContent = `${preset.label} · ${preset.width} × ${preset.height}`;
    canvasSizeSelect?.append(option);
  });
  if (canvasSizeSelect) canvasSizeSelect.value = selectedCanvasPreset.id;

  function applyCanvasPreset(presetId: string) {
    const preset = getCanvasPreset(presetId);
    if (!preset) throw new Error(`Sahna o‘lchami topilmadi: ${presetId}`);
    selectedCanvasPreset = preset;
    currentSceneV2.canvas = { width: preset.width, height: preset.height };
    try { localStorage.setItem('stickman_studio_canvas_preset', preset.id); }
    catch { /* Ignore storage restriction */ }

    if (currentGeneratedSvgSource) {
      currentGeneratedSvg = sanitizeGeneratedSvg(currentGeneratedSvgSource, preset.width, preset.height);
    }
    renderPromptStudio();
  }

  canvasSizeSelect?.addEventListener('change', () => {
    try {
      applyCanvasPreset(canvasSizeSelect.value);
    } catch (error) {
      canvasSizeSelect.value = selectedCanvasPreset.id;
      if (canvasStatus) canvasStatus.textContent = `O‘lcham o‘zgartirilmadi: ${error instanceof Error ? error.message : String(error)}`;
    }
  });

  // ── 3. CORE SUBMODULES INITIALIZATION ──────────────────────
  const inspectorContainer = document.getElementById('inspector-container') as HTMLElement;
  const layersContainer = document.getElementById('layers-list') as HTMLElement;
  const assetLibraryContainer = document.getElementById('asset-library-container') as HTMLElement;

  const inspectorUI = new InspectorUI(inspectorContainer, layersContainer, {
    onUpdateObject: (updatedObj) => updateSceneObject(updatedObj),
    onSelectObject: (objectId) => selectObject(objectId),
    onDuplicateObject: (objectId) => duplicateObject(objectId),
    onDeleteObject: (objectId) => deleteObject(objectId),
    onReorderObject: (objectId, action) => reorderObject(objectId, action),
    onHistoryPush: () => pushHistoryState(),
  });

  const canvasHandler = new CanvasInteractionHandler(promptCanvasEl, {
    onSelectObject: (objectId) => selectObject(objectId),
    onUpdateObject: (updatedObj) => updateSceneObject(updatedObj),
    onDuplicateObject: (objectId) => duplicateObject(objectId),
    onDeleteObject: (objectId) => deleteObject(objectId),
    onHistoryPush: () => pushHistoryState(),
    onUndo: () => handleUndo(),
    onRedo: () => handleRedo(),
  });

  const assetLibraryUI = new AssetLibraryUI(assetLibraryContainer, {
    onAddObject: (newObj) => addObjectToScene(newObj),
    onChangeBackground: (bgAsset) => changeBackground(bgAsset),
    onSelectObject: (objectId) => selectObject(objectId),
  });
  assetLibraryUI.render();

  const aiSettingsContainer = document.getElementById('ai-settings-container') as HTMLElement;
  let aiSettingsUI: AISettingsUI | null = null;
  if (aiSettingsContainer) {
    aiSettingsUI = new AISettingsUI(aiSettingsContainer, {
      onModeChange: () => promptOrchestrator.invalidatePendingGeneration(),
      onSettingsChange: () => promptOrchestrator.invalidatePendingGeneration(),
      onUseOfflineParser: () => promptOrchestrator.generatePromptSceneOffline(),
    });
    aiSettingsUI.render();
    void aiSettingsUI.loadModels();
  }

  // ── 3B. MICROSOFT TTS VOICE STUDIO ─────────────────────────
  const ttsContainer = document.getElementById('tts-container') as HTMLElement;
  let ttsUI: TTSUI | null = null;
  if (ttsContainer) {
    ttsUI = new TTSUI(ttsContainer);
  }

  // ── 3C. CREATED VIDEOS GALLERY STUDIO ───────────────────────
  const videoGalleryContainer = document.getElementById('video-gallery-container') as HTMLElement;
  let videoGalleryUI: VideoGalleryUI | null = null;
  if (videoGalleryContainer) {
    videoGalleryUI = new VideoGalleryUI(videoGalleryContainer);
  }

  // ── 3D. STORYBOARD & MULTI-KADR VIDEO WORKSPACE ──────────────
  const storyboardManager = new VideoStoryboardManager();
  let activeKadrBeingEdited: VideoKadr | null = null;
  const storyboardStudioEl = document.getElementById('storyboard-studio') as HTMLElement;
  let storyboardUI: StoryboardUI | null = null;
  if (storyboardStudioEl) {
    storyboardUI = new StoryboardUI(storyboardStudioEl, storyboardManager, {
      onEditKadrInCanvas: (kadr) => {
        activeKadrBeingEdited = kadr;
        currentSceneV2 = JSON.parse(JSON.stringify(kadr.sceneV2));
        setMode('prompt');
        renderPromptStudio(true);
        if (canvasStatus) canvasStatus.textContent = `✏️ "${kadr.title}" tahrirlanmoqda. Har bir o‘zgarish avtomatik saqlanadi.`;
        const label = document.getElementById('generate-video-btn-label');
        if (label) label.textContent = `✨ ${kadr.number}-Kadrni Sahnalashtirish`;
      },
      onSwitchToCanvasView: () => {
        setMode('prompt');
      },
      onSwitchToStoryboardView: () => {
        setMode('storyboard');
      },
      onStatusChange: (msg) => {
        if (canvasStatus) canvasStatus.textContent = msg;
      },
    });
  }

  // ── 3E. PROJECTS GALLERY (YARATILGAN LOYIHALAR) ─────────────
  const projectsGalleryContainer = document.getElementById('projects-gallery-container') as HTMLElement;
  let projectsGalleryUI: ProjectsGalleryUI | null = null;
  if (projectsGalleryContainer) {
    projectsGalleryUI = new ProjectsGalleryUI(projectsGalleryContainer, storyboardManager, {
      onOpenProject: (proj) => {
        storyboardUI?.render();
        setMode('storyboard');
        if (canvasStatus) canvasStatus.textContent = `🎬 "${proj.name}" loyihasi ochildi. Kadrlarni sahnalashtirish uchun kadr ustiga bosing.`;
      },
      onRequestCreateProject: () => {
        storyboardUI?.promptNewVideoCreation();
      },
      onStatusChange: (msg) => {
        if (canvasStatus) canvasStatus.textContent = msg;
      },
    });
  }

  document.getElementById('tab-created-projects')?.addEventListener('click', () => {
    projectsGalleryUI?.open();
  });

  const promptTtsBtn = document.getElementById('prompt-tts-btn');
  promptTtsBtn?.addEventListener('click', () => {
    const scenePrompt = document.getElementById('scene-prompt') as HTMLTextAreaElement;
    const ttsTextarea = document.getElementById('tts-text-input') as HTMLTextAreaElement;
    if (scenePrompt && ttsTextarea && scenePrompt.value.trim() && !ttsTextarea.value.trim()) {
      ttsTextarea.value = scenePrompt.value.trim();
      ttsTextarea.dispatchEvent(new Event('input'));
    }
  });

  // ── 4. SKELETAL RIG POSING SYSTEM (ZOMBIE, SHERLOCK, WARRIOR)
  const poseInspectorContainer = document.getElementById('pose-inspector-container');
  let poseInspector: PoseInspector | null = null;

  let isAllCharactersMotionActive = false;
  let allMotionCurrentType: 'walk' | 'attack' | 'twitch' = 'walk';
  const stageLifeStartTime = performance.now();
  let stageLifeRafId: number | null = null;

  function applyPoseToSceneObject(obj: SceneObjectV2, overridePose?: Record<string, number>) {
    const rawId = String(obj.id).replace(/[^a-zA-Z0-9_-]/g, '_');
    const charGroup = promptCanvasEl.querySelector(`[data-object-id="${obj.id}"]`)
      || promptCanvasEl.querySelector(`[data-character-id="${obj.id}"]`);
    if (!charGroup) return;
    const pose = overridePose || (obj as any).rigPose || {};
    applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, pose);
  }

  function runStageLifeLoop() {
    if (stageLifeRafId) return;

    const tick = () => {
      const t = (performance.now() - stageLifeStartTime) / 1000;

      if (currentSceneV2 && currentSceneV2.objects.length > 0 && activeMode === 'prompt' && !directorController.isDirectorMode) {
        currentSceneV2.objects.forEach((obj, idx) => {
          if (obj.assetType !== 'character' || obj.visible === false) return;

          // Agar tanlangan personaj PoseInspector da alohida siklda bo'lsa, uni PoseInspector boshqaradi
          if (poseInspector && (poseInspector as any).isPlayingMotionCycle && obj.id === selectedObjectId) return;

          const rawId = String(obj.id).replace(/[^a-zA-Z0-9_-]/g, '_');
          const charGroup = promptCanvasEl.querySelector(`[data-object-id="${obj.id}"]`)
            || promptCanvasEl.querySelector(`[data-character-id="${obj.id}"]`);
          if (!charGroup) return;

          const offset = idx * 1.25;

          if (isAllCharactersMotionActive) {
            if (allMotionCurrentType === 'walk') {
              const p = (t + offset) * 3.2;
              const walkPose = {
                ...((obj as any).rigPose || {}),
                head: Math.round(3 * Math.sin(p)),
                torso: Math.round(4 * Math.sin(p * 2)),
                mouth: Math.round(2 + 2 * Math.sin(p * 2)),
                armL: Math.round(34 * Math.sin(p + Math.PI)),
                forearmL: Math.round(-15 + 18 * Math.max(0, Math.sin(p))),
                wristL: Math.round(10 * Math.sin(p + Math.PI)),
                armR: Math.round(34 * Math.sin(p)),
                forearmR: Math.round(-15 + 18 * Math.max(0, Math.sin(p + Math.PI))),
                wristR: Math.round(10 * Math.sin(p)),
                legL: Math.round(36 * Math.sin(p)),
                shinL: Math.round(16 + 24 * Math.max(0, Math.sin(p))),
                legR: Math.round(36 * Math.sin(p + Math.PI)),
                shinR: Math.round(16 + 24 * Math.max(0, Math.sin(p + Math.PI))),
              };
              applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, walkPose);
            } else if (allMotionCurrentType === 'attack') {
              const p = (t + offset) * 2.4;
              const actionPose = {
                ...((obj as any).rigPose || {}),
                torso: Math.round(6 * Math.sin(p)),
                head: Math.round(8 * Math.sin(p * 1.4)),
                mouth: Math.round(8 + 8 * Math.sin(p * 2.8)),
                armL: Math.round(-32 + 26 * Math.sin(p)),
                forearmL: Math.round(-38 + 20 * Math.cos(p * 1.2)),
                wristL: Math.round(16 * Math.sin(p * 2)),
                armR: Math.round(-46 + 32 * Math.cos(p * 0.9)),
                forearmR: Math.round(-48 + 22 * Math.sin(p * 1.3)),
                wristR: Math.round(-18 * Math.cos(p * 2)),
                legL: Math.round(6 * Math.sin(p * 0.5)),
                shinL: Math.round(4),
                legR: Math.round(-6 * Math.sin(p * 0.5)),
                shinR: Math.round(4),
              };
              applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, actionPose);
            } else {
              const breath = Math.sin((t + offset) * 1.8);
              const micro = Math.sin((t + offset) * 0.9);
              const idlePose = {
                ...((obj as any).rigPose || {}),
                torso: Math.round(3.5 * breath),
                head: Math.round(-2 * micro + 1.5 * breath),
                mouth: Math.round(2 + Math.max(0, breath * 2)),
                armL: Math.round(12 + 4 * breath),
                forearmL: Math.round(-18 + 3 * breath),
                wristL: Math.round(5 * micro),
                armR: Math.round(-14 - 4 * breath),
                forearmR: Math.round(-20 - 3 * breath),
                wristR: Math.round(-5 * micro),
              };
              applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, idlePose);
            }
          } else {
            // Sahnadagi har bir personajga mayin, tabiiy nafas olish mikro-harakati
            const breath = Math.sin(t * 1.5 + offset);
            const micro = Math.cos(t * 0.8 + offset);
            const existing = (obj as any).rigPose || {};
            const ambientPose = {
              ...existing,
              torso: (existing.torso || 0) + Math.round(breath * 1.8),
              head: (existing.head || 0) + Math.round(micro * 1.2),
              mouth: Math.max(0, (existing.mouth || 0) + Math.round(Math.max(0, breath) * 1.5)),
              armL: (existing.armL || 0) + Math.round(breath * 2.2),
              armR: (existing.armR || 0) - Math.round(breath * 2.2),
            };
            applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, ambientPose);
          }
        });

        // ── SINXRONLASHGAN ORQA FON VA HARAKAT (FON TO'XTOVSIZ HARAKATLANADI) ──
        const svgRoot = promptCanvasEl.querySelector<SVGSVGElement>('svg');
        if (svgRoot && currentSceneV2 && activeMode === 'prompt' && !directorController.isDirectorMode) {
          const bgLayers = svgRoot.querySelectorAll<SVGGraphicsElement>(
            '[data-layer="background"], [data-bg-layer], .bg-parallax, #cloudsLayer, #starsLayer'
          );
          bgLayers.forEach((layer) => {
            const shift = (t * 22) % selectedCanvasPreset.width;
            layer.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
          });

          if (isAllCharactersMotionActive && allMotionCurrentType === 'walk') {
            const terrainShift = -(t * 45) % selectedCanvasPreset.width;
            const bgTerrain = svgRoot.querySelector<SVGGraphicsElement>('[data-asset-type="environment"]');
            if (bgTerrain) {
              bgTerrain.setAttribute('transform', `translate(${terrainShift.toFixed(1)}, 0)`);
            }
          }
        }
      }

      stageLifeRafId = requestAnimationFrame(tick);
    };

    stageLifeRafId = requestAnimationFrame(tick);
  }

  if (poseInspectorContainer) {
    poseInspector = new PoseInspector(poseInspectorContainer, {
      onPoseChange: (angles: Record<string, number>) => {
        if (!selectedObjectId || !currentSceneV2) return;
        const obj = currentSceneV2.objects.find((o) => o.id === selectedObjectId);
        if (!obj || obj.assetType !== 'character') return;
        (obj as any).rigPose = { ...((obj as any).rigPose || {}), ...angles };
        applyPoseToSceneObject(obj);
      },
      onJointChange: (joint: string, angle: number) => {
        if (!selectedObjectId || !currentSceneV2) return;
        const obj = currentSceneV2.objects.find((o) => o.id === selectedObjectId);
        if (!obj || obj.assetType !== 'character') return;
        (obj as any).rigPose = (obj as any).rigPose || {};
        (obj as any).rigPose[joint] = angle;
        applyPoseToSceneObject(obj);
      },
      onToggleAllMotion: (active: boolean, motionType: 'walk' | 'attack' | 'twitch') => {
        isAllCharactersMotionActive = active;
        allMotionCurrentType = motionType;
      },
    });
  }

  // ── 5. DIRECTOR & CINEMATIC STAGE CONTROLLER ───────────────
  const directorController = new DirectorController({
    canvasContainer: promptCanvasEl,
    poseInspector,
    getStatusText: () => canvasStatus,
    onStatusChange: (msg) => {
      if (canvasStatus) canvasStatus.textContent = msg;
    },
    onSetAISettingsStatus: (msg, type) => {
      aiSettingsUI?.setStatus(msg, type);
    },
  });

  // ── 6. GALLERY & STORAGE MANAGER ───────────────────────────
  const scenePromptTextarea = document.getElementById('scene-prompt') as HTMLTextAreaElement;

  let galleryManager!: GalleryManager;
  let promptOrchestrator!: PromptOrchestrator;

  galleryManager = new GalleryManager({
    aiSettingsUI,
    getStatusText: () => canvasStatus,
    getCurrentSvg: () => {
      if (activeMode === 'manual') return manualEditor.getCurrentScene() ? manualRendererSvg() : '';
      if (promptOrchestrator?.generationMode === 'ai-draw' && currentGeneratedSvg) return currentGeneratedSvg;
      return promptRenderer.getSVGString();
    },
    getActivePrompt: () => scenePromptTextarea?.value.trim() || '',
    getActiveMode: () => (activeMode === 'manual' ? 'manual' : 'prompt'),
    getGenerationMode: () => (promptOrchestrator ? promptOrchestrator.generationMode : 'catalog'),
    onEditSavedImage: ({ sourceSvg, cleanedSvg, prompt, preset }) => {
      currentGeneratedSvgSource = sourceSvg;
      if (preset) {
        selectedCanvasPreset = preset;
        if (canvasSizeSelect) canvasSizeSelect.value = preset.id;
      }
      currentGeneratedSvg = cleanedSvg;
      currentSceneV2 = createEmptySceneV2();
      currentSceneV2.canvas = { width: selectedCanvasPreset.width, height: selectedCanvasPreset.height };
      selectedObjectId = null;
      if (scenePromptTextarea) scenePromptTextarea.value = prompt;
      promptOrchestrator.updateGenerationMode('ai-draw');
      setMode('prompt');
      scenePromptTextarea?.focus();
      if (canvasStatus) canvasStatus.textContent = 'Rasm tahrirlashga ochildi.';
    },
  });

  // ── 7. PROMPT & AI GENERATION ORCHESTRATOR ─────────────────
  promptOrchestrator = new PromptOrchestrator({
    scenePromptTextarea,
    canvasStatus,
    aiSettingsUI,
    studioUI,
    assetLibraryUI,
    directorController,
    galleryManager,
    historyManager,
    getCanvasSize: () => ({ width: selectedCanvasPreset.width, height: selectedCanvasPreset.height }),
    getCurrentPromptStyle: () => currentPromptStyle,
    onApplyGeneratedSvg: (svg, sourceSvg) => {
      directorController.isDirectorMode = false;
      currentGeneratedSvg = svg;
      currentGeneratedSvgSource = sourceSvg;
      currentSceneV2 = createEmptySceneV2();
      currentSceneV2.canvas = { width: selectedCanvasPreset.width, height: selectedCanvasPreset.height };
      currentSceneV2.style = currentPromptStyle;
      selectedObjectId = null;
      renderPromptStudio(true);
      if (activeKadrBeingEdited) {
        activeKadrBeingEdited.previewSvg = svg;
        storyboardManager.updateKadrPreview(activeKadrBeingEdited.id, svg);
        if (canvasStatus) canvasStatus.textContent = `✅ "${activeKadrBeingEdited.title}" sahnalashtirildi va saqlandi!`;
      }
    },
    onApplySceneV2: (scene) => {
      directorController.isDirectorMode = false;
      currentSceneV2 = scene;
      currentGeneratedSvg = null;
      currentGeneratedSvgSource = null;
      selectedObjectId = null;
      renderPromptStudio(true);
      if (activeKadrBeingEdited) {
        storyboardManager.updateKadrScene(activeKadrBeingEdited.id, currentSceneV2);
        if (canvasStatus) canvasStatus.textContent = `✅ "${activeKadrBeingEdited.title}" sahnalashtirildi va saqlandi!`;
      }
    },
    getCurrentSceneV2: () => currentSceneV2,
    getSceneSvgString: () => promptRenderer.getSVGString(),
    onRequestNewVideoProject: (promptText: string) => {
      storyboardUI?.promptNewVideoCreation(promptText);
    },
  });

  document.getElementById('btn-quick-new-project')?.addEventListener('click', () => {
    const promptText = scenePromptTextarea?.value.trim() || '';
    storyboardUI?.promptNewVideoCreation(promptText);
  });

  // ── 8. MANUAL STICKMAN EDITOR ──────────────────────────────
  const manualEditor = new ManualEditor(manualCanvasEl);
  function manualRendererSvg(): string {
    const svgEl = manualCanvasEl.querySelector('svg');
    return svgEl ? svgEl.outerHTML : '';
  }

  // ── 9. SCENE EDITING & RENDERING ───────────────────────────
  function renderPromptStudio(recordHistory = false) {
    if (!currentSceneV2) return;
    directorController.isDirectorMode = false;

    if (currentGeneratedSvg) {
      promptCanvasEl.innerHTML = currentGeneratedSvg;
      canvasHandler.setScene(createEmptySceneV2());
      inspectorUI.setSceneAndSelection(createEmptySceneV2(), null);
      studioUI.syncScene(currentSceneV2);
      const emptyState = document.getElementById('canvas-empty');
      if (emptyState) emptyState.style.display = 'none';
      if (recordHistory) historyManager.pushState(currentSceneV2);
      return;
    }

    promptRenderer.render(currentSceneV2);
    // Renderdan so'ng sahnadagi barcha personajlar bo'g'inlarini darhol faollashtirish
    for (const obj of currentSceneV2.objects) {
      if (obj.assetType === 'character') {
        applyPoseToSceneObject(obj);
      }
    }
    canvasHandler.setScene(currentSceneV2);
    inspectorUI.setSceneAndSelection(currentSceneV2, selectedObjectId);
    studioUI.syncScene(currentSceneV2);

    const emptyState = document.getElementById('canvas-empty');
    if (emptyState) {
      emptyState.style.display = currentSceneV2.objects.length === 0 ? 'flex' : 'none';
    }

    const sceneJsonOut = document.getElementById('scene-json-out') as HTMLTextAreaElement;
    if (sceneJsonOut) {
      sceneJsonOut.value = JSON.stringify(currentSceneV2, null, 2);
    }

    if (recordHistory) {
      historyManager.pushState(currentSceneV2);
    }

    if (activeKadrBeingEdited && currentSceneV2) {
      storyboardManager.updateKadrScene(activeKadrBeingEdited.id, currentSceneV2);
    }
  }

  function pushHistoryState() {
    if (currentSceneV2) {
      historyManager.pushState(currentSceneV2);
    }
  }

  function selectObject(objectId: string | null) {
    selectedObjectId = objectId;
    canvasHandler.selectObject(objectId);
    if (objectId) studioUI.showInspectorTab('properties');
    inspectorUI.setSceneAndSelection(currentSceneV2, selectedObjectId);

    if (objectId && poseInspector) {
      const obj = currentSceneV2.objects.find((o) => o.id === objectId);
      if (obj && obj.assetType === 'character') {
        const charType = resolveCharacterType(obj.asset);
        poseInspector.setCharacterType(charType);
        if ((obj as any).rigPose) {
          poseInspector.setAngles((obj as any).rigPose);
        } else {
          const pool = getCharacterPresetPoses(charType);
          const base = (pool as any)[obj.pose || 'stand'] || pool.stand;
          poseInspector.setAngles(base as any);
        }
      }
    }
  }

  function updateSceneObject(updatedObj: SceneObjectV2) {
    const idx = currentSceneV2.objects.findIndex((o) => o.id === updatedObj.id);
    if (idx !== -1) {
      promptOrchestrator.invalidatePendingGeneration();
      currentSceneV2.objects[idx] = updatedObj;
      renderPromptStudio();
    }
  }

  function addObjectToScene(newObj: SceneObjectV2) {
    promptOrchestrator.invalidatePendingGeneration();
    currentGeneratedSvg = null;
    currentGeneratedSvgSource = null;
    if (newObj.assetType === 'character') {
      const isWhiteOrEmpty = !currentSceneV2.background || !currentSceneV2.background.asset || currentSceneV2.background.asset === 'white' || currentSceneV2.background.asset === 'bgWhite';
      if (isWhiteOrEmpty) {
        currentSceneV2.background = { asset: getBackgroundForCharacter(newObj.asset) };
      }
    }
    currentSceneV2.objects.push(newObj);
    selectObject(newObj.id);
    renderPromptStudio(true);
    assetLibraryUI.refresh();
  }

  function changeBackground(bgAsset: string) {
    promptOrchestrator.invalidatePendingGeneration();
    currentGeneratedSvg = null;
    currentGeneratedSvgSource = null;
    currentSceneV2.background = { asset: bgAsset };
    renderPromptStudio(true);
    assetLibraryUI.refresh();
  }

  function duplicateObject(objectId: string) {
    const obj = currentSceneV2.objects.find((o) => o.id === objectId);
    if (!obj) return;
    const newId = `${obj.asset}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const clonedObj: SceneObjectV2 = {
      ...JSON.parse(JSON.stringify(obj)),
      id: newId,
      x: obj.x + 30,
      y: obj.y + 30,
    };
    currentSceneV2.objects.push(clonedObj);
    renderPromptStudio(true);
    selectObject(newId);
  }

  function deleteObject(objectId: string) {
    const idx = currentSceneV2.objects.findIndex((o) => o.id === objectId);
    if (idx === -1) return;
    currentSceneV2.objects.splice(idx, 1);
    if (selectedObjectId === objectId) {
      selectObject(null);
    }
    renderPromptStudio(true);
  }

  function reorderObject(objectId: string, action: 'up' | 'down' | 'front' | 'back') {
    const idx = currentSceneV2.objects.findIndex((o) => o.id === objectId);
    if (idx === -1) return;
    const [item] = currentSceneV2.objects.splice(idx, 1);
    if (action === 'up') currentSceneV2.objects.splice(Math.min(currentSceneV2.objects.length, idx + 1), 0, item);
    else if (action === 'down') currentSceneV2.objects.splice(Math.max(0, idx - 1), 0, item);
    else if (action === 'front') currentSceneV2.objects.push(item);
    else if (action === 'back') currentSceneV2.objects.unshift(item);
    renderPromptStudio(true);
  }

  function handleUndo() {
    const prevState = historyManager.undo(currentSceneV2);
    if (prevState) {
      currentSceneV2 = JSON.parse(JSON.stringify(prevState));
      selectedObjectId = null;
      renderPromptStudio();
    }
  }

  function handleRedo() {
    const nextState = historyManager.redo(currentSceneV2);
    if (nextState) {
      currentSceneV2 = JSON.parse(JSON.stringify(nextState));
      selectedObjectId = null;
      renderPromptStudio();
    }
  }

  // ── 10. GLOBAL NAVIGATION & EXPORT ─────────────────────────
  const modePromptBtn = document.getElementById('mode-prompt-btn');
  const modeManualBtn = document.getElementById('mode-manual-btn');
  const tabPromptBtn = document.getElementById('tab-prompt');
  const tabStoryboardBtn = document.getElementById('tab-storyboard');
  const storyboardBadge = document.getElementById('storyboard-kadr-badge');
  const promptStudioEl = document.getElementById('prompt-studio');
  const manualStudioEl = document.getElementById('manual-studio');

  function setMode(mode: Mode) {
    activeMode = mode;
    modePromptBtn?.classList.toggle('active', mode === 'prompt');
    tabPromptBtn?.classList.toggle('active', mode === 'prompt');
    modeManualBtn?.classList.toggle('active', mode === 'manual');
    tabStoryboardBtn?.classList.toggle('active', mode === 'storyboard');
    document.getElementById('tab-created-projects')?.classList.toggle('active', mode === 'storyboard');

    if (promptStudioEl) {
      promptStudioEl.classList.toggle('hidden', mode !== 'prompt');
      promptStudioEl.style.display = mode === 'prompt' ? 'grid' : 'none';
    }
    if (manualStudioEl) {
      manualStudioEl.classList.toggle('hidden', mode !== 'manual');
      manualStudioEl.style.display = mode === 'manual' ? 'grid' : 'none';
    }
    if (storyboardStudioEl) {
      storyboardStudioEl.classList.toggle('hidden', mode !== 'storyboard');
      storyboardStudioEl.style.display = mode === 'storyboard' ? 'flex' : 'none';
    }

    projectsGalleryUI?.updateBadge();

    const returnStoryboardBtn = document.getElementById('btn-return-storyboard');
    if (returnStoryboardBtn) {
      returnStoryboardBtn.style.display = mode === 'prompt' ? 'inline-flex' : 'none';
    }

    if (mode === 'prompt') {
      renderPromptStudio();
    } else if (mode === 'storyboard') {
      storyboardUI?.render();
    } else {
      manualEditor.updateManualRender();
    }
  }

  modePromptBtn?.addEventListener('click', () => setMode('prompt'));
  tabPromptBtn?.addEventListener('click', () => setMode('prompt'));
  tabStoryboardBtn?.addEventListener('click', () => setMode('storyboard'));
  modeManualBtn?.addEventListener('click', () => setMode('manual'));
  document.getElementById('tab-manual')?.addEventListener('click', () => setMode('manual'));
  document.getElementById('btn-return-storyboard')?.addEventListener('click', () => setMode('storyboard'));

  document.getElementById('undo-btn')?.addEventListener('click', () => handleUndo());
  document.getElementById('redo-btn')?.addEventListener('click', () => handleRedo());

  document.getElementById('export-svg-btn')?.addEventListener('click', () => {
    if (activeMode === 'manual') {
      const svgStr = manualRendererSvg();
      exportSVG(svgStr, 'stickman-manual.svg');
    } else if (promptOrchestrator.generationMode === 'ai-draw' && currentGeneratedSvg) {
      exportSVG(currentGeneratedSvg, 'stickman-ai-draw.svg');
    } else {
      exportSVG(promptRenderer.getSVGString(), 'stickman-scene.svg');
    }
  });

  document.getElementById('export-png-btn')?.addEventListener('click', () => {
    const canvasSize = { width: selectedCanvasPreset.width, height: selectedCanvasPreset.height };
    const container = activeMode === 'manual' ? manualCanvasEl : promptCanvasEl;
    const svgEl = container.querySelector('svg');
    if (!svgEl) return;
    exportPNG(svgEl as SVGSVGElement, 'stickman-scene.png', canvasSize.width, canvasSize.height);
  });

  document.getElementById('export-video-btn')?.addEventListener('click', () => {
    const canvasSize = { width: selectedCanvasPreset.width, height: selectedCanvasPreset.height };
    const svgStr = (promptOrchestrator.generationMode === 'ai-draw' && currentGeneratedSvg)
      ? currentGeneratedSvg
      : (activeMode === 'manual')
      ? manualRendererSvg()
      : promptRenderer.getSVGString();

    void exportVideoMP4(svgStr, 'stickman-scene.mp4', {
      duration: 3,
      fps: 30,
      width: canvasSize.width,
      height: canvasSize.height,
      onProgress: (msg: string) => {
        if (canvasStatus) canvasStatus.textContent = msg;
      },
    }).then(() => {
      if (canvasStatus) canvasStatus.textContent = 'MP4 video yuklab olindi!';
    }).catch((err) => {
      if (canvasStatus) canvasStatus.textContent = `Video xatoligi: ${err.message || String(err)}`;
    });
  });

  // Debug Panel Toggle
  let isDebugVisible = false;
  const toggleDebugBtn = document.getElementById('toggle-debug-btn');
  const debugBlock = document.getElementById('debug-block');
  toggleDebugBtn?.addEventListener('click', () => {
    isDebugVisible = !isDebugVisible;
    if (debugBlock) debugBlock.style.display = isDebugVisible ? 'block' : 'none';
    if (toggleDebugBtn) {
      toggleDebugBtn.textContent = isDebugVisible ? 'Yashirish' : 'Ko‘rsatish';
      toggleDebugBtn.setAttribute('aria-expanded', String(isDebugVisible));
    }
  });

  // Copy Scene JSON
  const copyJsonBtn = document.getElementById('copy-json-btn');
  copyJsonBtn?.addEventListener('click', () => {
    const sceneJsonOut = document.getElementById('scene-json-out') as HTMLTextAreaElement;
    if (!sceneJsonOut?.value) return;
    navigator.clipboard.writeText(sceneJsonOut.value).then(() => {
      const origText = copyJsonBtn.textContent;
      copyJsonBtn.textContent = 'Nusxalandi!';
      setTimeout(() => {
        copyJsonBtn.textContent = origText;
      }, 1500);
    });
  });

  // Initial draw
  renderPromptStudio(true);
  runStageLifeLoop();
  if (canvasStatus) {
    canvasStatus.textContent = 'Sahnani tasvirlang yoki kutubxonadan tanlang.';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStudioApp);
} else {
  initStudioApp();
}
