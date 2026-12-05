// ============================================================================
// PROMPT ORCHESTRATOR
// Manages prompt parsing, Offline SceneIntent compilation, AI generation
// (OpenAI, Gemini, Ollama), progress timers, debug info, and example buttons.
// ============================================================================

import { parsePrompt } from './parser';
import { SceneIntent } from './sceneIntent';
import { buildSceneFromIntent } from '../scene/sceneBuilder';
import { SceneV2, createEmptySceneV2 } from '../scene/sceneSchema';
import { StyleType } from '../core/types';
import { AISceneClient } from '../ai/openAISceneClient';
import { AISettingsUI } from '../ui/aiSettingsUI';
import { StudioUI } from '../ui/studioUI';
import { AssetLibraryUI } from '../ui/assetLibraryUI';
import { DirectorController } from '../director/directorController';
import { GalleryManager } from '../storage/galleryManager';
import { HistoryManager } from '../core/historyManager';
import { ANIMATION_CLIPS } from '../poses/poseRegistry';
import { ANIMATED_SAMPLE_SVG } from '../scenes/animatedSample';

export interface PromptOrchestratorOptions {
  scenePromptTextarea: HTMLTextAreaElement;
  canvasStatus: HTMLElement | null;
  aiSettingsUI: AISettingsUI | null;
  studioUI: StudioUI;
  assetLibraryUI: AssetLibraryUI;
  directorController: DirectorController;
  galleryManager: GalleryManager;
  historyManager: HistoryManager;
  getCanvasSize: () => { width: number; height: number };
  getCurrentPromptStyle: () => StyleType;
  onApplyGeneratedSvg: (svg: string, sourceSvg: string | null) => void;
  onApplySceneV2: (scene: SceneV2) => void;
  getCurrentSceneV2: () => SceneV2;
  getSceneSvgString: () => string;
  onRequestNewVideoProject?: (promptText: string) => void;
}

export class PromptOrchestrator {
  private promptTextarea: HTMLTextAreaElement;
  private canvasStatus: HTMLElement | null;
  private aiSettingsUI: AISettingsUI | null;
  private studioUI: StudioUI;
  private assetLibraryUI: AssetLibraryUI;
  private directorController: DirectorController;
  private galleryManager: GalleryManager;
  private historyManager: HistoryManager;

  private getCanvasSize: () => { width: number; height: number };
  private getCurrentPromptStyle: () => StyleType;
  private onApplyGeneratedSvg: (svg: string, sourceSvg: string | null) => void;
  private onApplySceneV2: (scene: SceneV2) => void;
  private getCurrentSceneV2: () => SceneV2;
  private getSceneSvgString: () => string;
  private onRequestNewVideoProject?: (promptText: string) => void;

  public generationMode: 'catalog' | 'ai-draw' = 'catalog';
  private activeAbortController: AbortController | null = null;
  private currentRequestId = 0;
  private aiProgressTimer: number | null = null;

  // DOM elements
  private generateBtn: HTMLButtonElement | null = null;
  private generateImageBtn: HTMLButtonElement | null = null;
  private generateVideoBtn: HTMLButtonElement | null = null;
  private clearPromptBtn: HTMLElement | null = null;
  private cancelBtn: HTMLButtonElement | null = null;

  // Debug Panel Elements
  private debugIntent = document.getElementById('debug-intent');
  private debugMatched = document.getElementById('debug-matched');
  private debugFallback = document.getElementById('debug-fallback');
  private debugGenerated = document.getElementById('debug-generated');
  private debugMissing = document.getElementById('debug-missing');
  private debugScene = document.getElementById('debug-scene');
  private debugNotes = document.getElementById('debug-notes');

  constructor(options: PromptOrchestratorOptions) {
    this.promptTextarea = options.scenePromptTextarea;
    this.canvasStatus = options.canvasStatus;
    this.aiSettingsUI = options.aiSettingsUI;
    this.studioUI = options.studioUI;
    this.assetLibraryUI = options.assetLibraryUI;
    this.directorController = options.directorController;
    this.galleryManager = options.galleryManager;
    this.historyManager = options.historyManager;
    this.getCanvasSize = options.getCanvasSize;
    this.getCurrentPromptStyle = options.getCurrentPromptStyle;
    this.onApplyGeneratedSvg = options.onApplyGeneratedSvg;
    this.onApplySceneV2 = options.onApplySceneV2;
    this.getCurrentSceneV2 = options.getCurrentSceneV2;
    this.getSceneSvgString = options.getSceneSvgString;
    this.onRequestNewVideoProject = options.onRequestNewVideoProject;

    this.bindDomEvents();
  }

  public setAISettingsUI(ui: AISettingsUI | null): void {
    this.aiSettingsUI = ui;
  }

  private bindDomEvents(): void {
    this.generateBtn = document.getElementById('generate-btn') as HTMLButtonElement | null;
    this.generateImageBtn = document.getElementById('generate-image-btn') as HTMLButtonElement | null;
    this.generateVideoBtn = document.getElementById('generate-video-btn') as HTMLButtonElement | null;
    this.clearPromptBtn = document.getElementById('clear-prompt-btn');

    this.generateImageBtn?.addEventListener('click', () => this.handleGenerateImage());
    this.generateVideoBtn?.addEventListener('click', () => this.handleGenerateVideo());
    this.generateBtn?.addEventListener('click', () => this.handleGenerateVideo());

    this.promptTextarea?.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        this.handleGenerateVideo();
      }
    });

    this.clearPromptBtn?.addEventListener('click', () => {
      if (this.promptTextarea) this.promptTextarea.value = '';
      if (this.canvasStatus) this.canvasStatus.textContent = 'Sahnani tasvirlang yoki kutubxonadan tanlang.';
    });

    // Prompt example buttons
    document.querySelectorAll<HTMLButtonElement>('.prompt-example-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.prompt || btn.getAttribute('data-prompt');
        if (text && this.promptTextarea) {
          this.promptTextarea.value = text;
          this.promptTextarea.focus();
        }
      });
    });

    // Animated Sample button
    document.getElementById('animated-sample-btn')?.addEventListener('click', () => {
      this.invalidatePendingGeneration();
      this.updateGenerationMode('ai-draw');
      if (this.promptTextarea) {
        this.promptTextarea.value = 'Tungi boshpana oldida yulduzni ko‘rib qo‘l silkitayotgan sayohatchilar va dumini likillatib turgan kuchuk.';
      }
      this.onApplyGeneratedSvg(ANIMATED_SAMPLE_SVG, null);
      this.historyManager.clear();
      if (this.canvasStatus) {
        this.canvasStatus.textContent = 'Animatsiya namunasi ochildi · yulduzlar, chiroq, sayohatchilar va kuchuk harakatlanadi.';
      }
      const examplesMenu = document.querySelector<HTMLDetailsElement>('.examples-menu');
      if (examplesMenu) examplesMenu.open = false;
    });

    // Generation Mode Picker (catalog vs ai-draw)
    document.querySelectorAll<HTMLButtonElement>('.generation-mode-picker [data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = (btn.dataset.mode as 'catalog' | 'ai-draw') || 'catalog';
        this.updateGenerationMode(mode);
        if (this.canvasStatus) {
          this.canvasStatus.textContent = mode === 'ai-draw'
            ? 'AI rejimi: Har qanday rasm tavsifini kiriting, AI chizadi.'
            : 'Katalog rejimi: Mavjud elementlardan sahna yaratiladi.';
        }
      });
    });
  }

  public updateGenerationMode(mode: 'catalog' | 'ai-draw'): void {
    this.generationMode = mode;
    document.querySelectorAll<HTMLButtonElement>('.generation-mode-picker [data-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
  }

  public stopAIProgress(): void {
    if (this.aiProgressTimer !== null) {
      window.clearInterval(this.aiProgressTimer);
      this.aiProgressTimer = null;
    }
    document.querySelector('.workspace-status')?.classList.remove('is-ai-generating');
    const elapsed = document.getElementById('ai-generation-elapsed');
    if (elapsed) {
      elapsed.hidden = true;
      elapsed.textContent = '';
    }
  }

  public startAIProgress(model: string, task: string, activeBtn?: HTMLButtonElement | null): number {
    this.stopAIProgress();
    const startedAt = performance.now();
    const status = this.canvasStatus;
    const elapsed = document.getElementById('ai-generation-elapsed');
    status?.closest('.workspace-status')?.classList.add('is-ai-generating');
    if (status) status.textContent = `⏳ ${model}: ${task}...`;
    if (elapsed) {
      elapsed.hidden = false;
      elapsed.textContent = '00:00';
    }
    if (activeBtn) {
      activeBtn.disabled = true;
      activeBtn.innerHTML = `<span class="ai-button-spinner" aria-hidden="true"></span>${task}... (0s)`;
    }
    this.aiProgressTimer = window.setInterval(() => {
      const seconds = Math.floor((performance.now() - startedAt) / 1000);
      if (elapsed) {
        elapsed.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
      }
      if (activeBtn) {
        activeBtn.innerHTML = `<span class="ai-button-spinner" aria-hidden="true"></span>${task}... (${seconds}s)`;
      }
      if (status) {
        status.textContent = `⏳ Antigravity AI: ${task}... (${seconds}s)`;
      }
    }, 1000);
    return startedAt;
  }

  public invalidatePendingGeneration(): void {
    this.currentRequestId++;
    this.activeAbortController?.abort();
    this.activeAbortController = null;
    this.stopAIProgress();

    if (this.generateBtn) {
      this.generateBtn.disabled = false;
      this.generateBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg>Yaratish';
    }
    const cancelButton = document.getElementById('cancel-gen-btn');
    if (cancelButton) cancelButton.style.display = 'none';
  }

  private formatMatchList(matches?: any[]): string {
    if (!matches || matches.length === 0) return 'None';
    return matches.map((m) => `${m.requested} → ${m.assetId || 'none'} [${m.matchType}]`).join('\n');
  }

  public generatePromptScene(rawPrompt?: string): void {
    if (this.generationMode === 'ai-draw') {
      void this.generatePromptSceneAI(rawPrompt);
      return;
    }
    const settings = AISceneClient.getSettings();
    if (settings.mode === 'ai') {
      void this.generatePromptSceneAI(rawPrompt);
    } else {
      this.generatePromptSceneOffline(rawPrompt);
    }
  }

  public generatePromptSceneOffline(rawPrompt?: string): void {
    this.invalidatePendingGeneration();
    const promptText = rawPrompt ?? this.promptTextarea.value;
    if (!promptText || promptText.trim().length === 0) {
      if (this.canvasStatus) this.canvasStatus.textContent = 'Avval sahnani tasvirlang.';
      return;
    }

    const startTime = performance.now();
    const { intent, debugLog } = parsePrompt(promptText);

    if (intent.clip && ANIMATION_CLIPS[intent.clip]) {
      this.directorController.mountDirectorStage(intent.clip, intent.dialogues);
      if (this.canvasStatus) this.canvasStatus.textContent = `🎬 Director 2.0: "${intent.clip}" sahnasi yuklandi!`;
      this.aiSettingsUI?.setStatus(`Director 2.0: "${intent.clip}" faollashtirildi.`, 'success');
      if (this.debugIntent) this.debugIntent.textContent = JSON.stringify(intent, null, 2);
      return;
    }

    const currentPromptStyle = this.getCurrentPromptStyle();
    const sceneV2 = buildSceneFromIntent(intent, currentPromptStyle);
    const canvasSize = this.getCanvasSize();
    sceneV2.canvas = { width: canvasSize.width, height: canvasSize.height };

    this.onApplySceneV2(sceneV2);
    void this.galleryManager.saveGeneratedImage(promptText, this.getSceneSvgString(), 'catalog', 'Offline');

    const duration = Math.round(performance.now() - startTime);
    const heroCount = sceneV2.objects.filter((o) => o.assetType === 'character' && !o.isMissing).length;
    const envCount = sceneV2.objects.filter((o) => o.assetType === 'environment' && !o.isMissing).length;
    const groupCount = sceneV2.groups.reduce((acc, g) => acc + g.count, 0);
    const missingCount = sceneV2.objects.filter((o) => o.isMissing).length + sceneV2.groups.filter((g) => g.isMissing).length;

    if (this.canvasStatus) {
      let statusStr = `Internetsiz · ${heroCount + groupCount} ta personaj, ${envCount} ta buyum`;
      if (missingCount > 0) statusStr += `, ${missingCount} ta element topilmadi`;
      statusStr += ` · ${duration} ms`;
      this.canvasStatus.textContent = statusStr;
    }

    this.aiSettingsUI?.setStatus('Sahna tayyor elementlar bilan yaratildi.', 'info');
    this.assetLibraryUI.refresh();

    if (this.debugIntent) this.debugIntent.textContent = JSON.stringify(intent, null, 2);
    if (this.debugMatched) this.debugMatched.textContent = this.formatMatchList(sceneV2.resolutionSummary?.matched);
    if (this.debugFallback) this.debugFallback.textContent = this.formatMatchList(sceneV2.resolutionSummary?.fallback);
    if (this.debugGenerated) this.debugGenerated.textContent = this.formatMatchList(sceneV2.resolutionSummary?.generated);
    if (this.debugMissing) this.debugMissing.textContent = this.formatMatchList(sceneV2.resolutionSummary?.missing);
    if (this.debugScene) this.debugScene.textContent = JSON.stringify(sceneV2, null, 2);
    if (this.debugNotes) this.debugNotes.textContent = debugLog.join('\n');
  }

  public async generatePromptSceneAI(rawPrompt?: string): Promise<void> {
    const promptText = rawPrompt ?? this.promptTextarea.value;
    if (!promptText || promptText.trim().length === 0) {
      if (this.canvasStatus) this.canvasStatus.textContent = 'Avval sahnani tasvirlang.';
      return;
    }

    const settings = AISceneClient.getSettings();
    if (!settings.selectedModel || !settings.selectedModel.trim()) {
      this.aiSettingsUI?.setStatus('Sozlamalarda AI modelini tanlang yoki ID kiriting.', 'error');
      if (this.canvasStatus) this.canvasStatus.textContent = 'AI modeli tanlanmagan. Sozlamalarni oching.';
      return;
    }

    if (this.activeAbortController) {
      this.activeAbortController.abort();
    }
    this.activeAbortController = new AbortController();
    const requestId = ++this.currentRequestId;

    const drawingSvg = this.generationMode === 'ai-draw';
    const startTime = this.startAIProgress(
      settings.selectedModel,
      drawingSvg ? 'rasm va harakatlarni chizmoqda' : 'sahna tuzilmasini tayyorlamoqda',
      this.generateBtn
    );

    let cancelBtn = document.getElementById('cancel-gen-btn') as HTMLButtonElement | null;
    if (!cancelBtn && this.generateBtn?.parentElement) {
      cancelBtn = document.createElement('button');
      cancelBtn.id = 'cancel-gen-btn';
      cancelBtn.className = 'btn-cancel-gen';
      cancelBtn.textContent = 'Bekor qilish';
      this.generateBtn.parentElement.appendChild(cancelBtn);
    }
    if (cancelBtn) {
      cancelBtn.style.display = 'inline-block';
      cancelBtn.onclick = () => {
        if (this.activeAbortController) {
          this.activeAbortController.abort();
          this.activeAbortController = null;
        }
      };
    }

    const currentPromptStyle = this.getCurrentPromptStyle();
    const canvasSize = this.getCanvasSize();

    try {
      if (drawingSvg) {
        const result = await AISceneClient.generateSVGFromPrompt(
          promptText,
          currentPromptStyle,
          this.activeAbortController.signal,
          canvasSize.width,
          canvasSize.height
        );
        if (requestId !== this.currentRequestId) return;

        const duration = Math.round(performance.now() - startTime);
        this.historyManager.pushState(this.getCurrentSceneV2());
        this.onApplyGeneratedSvg(result.svg, result.sourceSvg);
        const saved = await this.galleryManager.saveGeneratedImage(promptText, result.svg, 'ai-draw', settings.selectedModel);

        this.stopAIProgress();
        if (this.generateBtn) {
          this.generateBtn.disabled = false;
          this.generateBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg>Yaratish';
        }
        if (cancelBtn) cancelBtn.style.display = 'none';
        if (this.canvasStatus) this.canvasStatus.textContent = `Harakatli SVG sahna yaratildi · ${duration} ms`;
        this.aiSettingsUI?.setStatus(
          `${settings.selectedModel} harakatli sahna yaratdi (${duration} ms)${saved ? ' · galereyada saqlandi' : ''}.`,
          saved ? 'success' : 'error'
        );
        return;
      }

      const intent = await AISceneClient.generateSceneIntent(
        promptText,
        currentPromptStyle,
        this.activeAbortController.signal
      );
      if (requestId !== this.currentRequestId) return;

      const duration = Math.round(performance.now() - startTime);

      if (intent.clip && ANIMATION_CLIPS[intent.clip]) {
        this.directorController.mountDirectorStage(intent.clip, intent.dialogues);
        this.stopAIProgress();
        if (this.generateBtn) {
          this.generateBtn.disabled = false;
          this.generateBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg>Yaratish';
        }
        if (cancelBtn) cancelBtn.style.display = 'none';

        if (this.canvasStatus) {
          this.canvasStatus.textContent = `🎬 Director 2.0: "${intent.clip}" sahnasi yaratildi (${duration} ms)`;
        }
        this.aiSettingsUI?.setStatus(`${settings.selectedModel} rejissyorlik qildi: "${intent.clip}" (${duration} ms).`, 'success');
        if (this.debugIntent) this.debugIntent.textContent = JSON.stringify(intent, null, 2);
        return;
      }

      this.historyManager.pushState(this.getCurrentSceneV2());
      const sceneV2 = buildSceneFromIntent(intent, currentPromptStyle);
      sceneV2.canvas = { width: canvasSize.width, height: canvasSize.height };

      this.onApplySceneV2(sceneV2);
      const saved = await this.galleryManager.saveGeneratedImage(
        promptText,
        this.getSceneSvgString(),
        this.generationMode,
        settings.mode === 'ai' ? settings.selectedModel : 'Offline'
      );

      this.stopAIProgress();
      if (this.generateBtn) {
        this.generateBtn.disabled = false;
        this.generateBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg>Yaratish';
      }
      if (cancelBtn) cancelBtn.style.display = 'none';

      const heroCount = sceneV2.objects.filter((o) => o.assetType === 'character' && !o.isMissing).length;
      const envCount = sceneV2.objects.filter((o) => o.assetType === 'environment' && !o.isMissing).length;
      const groupCount = sceneV2.groups.reduce((acc, g) => acc + g.count, 0);

      if (this.canvasStatus) {
        this.canvasStatus.textContent = `Sahna yaratildi · ${heroCount + groupCount} ta personaj, ${envCount} ta buyum · ${duration} ms`;
      }
      this.aiSettingsUI?.setStatus(`${settings.selectedModel} bilan sahna yaratildi (${duration} ms)${saved ? ' · galereyada saqlandi' : ''}.`, saved ? 'success' : 'error');

      this.assetLibraryUI.refresh();
      if (this.debugIntent) this.debugIntent.textContent = JSON.stringify(intent, null, 2);
      if (this.debugMatched) this.debugMatched.textContent = this.formatMatchList(sceneV2.resolutionSummary?.matched);
      if (this.debugFallback) this.debugFallback.textContent = this.formatMatchList(sceneV2.resolutionSummary?.fallback);
      if (this.debugGenerated) this.debugGenerated.textContent = this.formatMatchList(sceneV2.resolutionSummary?.generated);
      if (this.debugMissing) this.debugMissing.textContent = this.formatMatchList(sceneV2.resolutionSummary?.missing);
      if (this.debugScene) this.debugScene.textContent = JSON.stringify(sceneV2, null, 2);
      if (this.debugNotes) this.debugNotes.textContent = intent.parserNotes.join('\n') || 'AI Model Generation Success';

    } catch (err: any) {
      if (requestId !== this.currentRequestId) return;
      this.stopAIProgress();
      if (this.generateBtn) {
        this.generateBtn.disabled = false;
        this.generateBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg>Yaratish';
      }
      if (cancelBtn) cancelBtn.style.display = 'none';

      const errMsg = err.message || 'AI Generation Failed';
      if (this.canvasStatus) this.canvasStatus.textContent = `❌ ${errMsg}`;
      this.aiSettingsUI?.setStatus(`AI Error: ${errMsg}`, 'error');
      this.aiSettingsUI?.refreshModelOptions();
    }
  }

  public async handleGenerateImage(rawPrompt?: string): Promise<void> {
    const promptText = (rawPrompt ?? this.promptTextarea?.value ?? '').trim();
    if (!promptText) {
      if (this.canvasStatus) this.canvasStatus.textContent = 'Avval rasm tavsifini yozing.';
      this.promptTextarea?.focus();
      return;
    }

    this.invalidatePendingGeneration();
    const startTime = performance.now();
    const settings = AISceneClient.getSettings();
    this.startAIProgress(settings.selectedModel, 'rasm chizmoqda', this.generateImageBtn);
    if (this.generateVideoBtn) this.generateVideoBtn.disabled = true;

    try {
      const hasCatalogKeywords = /qirol|shoh|king|askarlar|soldier|zombi|zombie|toksik|mutant|frost|muz|maktab|uquvchi|oquvchi|school|qizbola|jangchi|warrior|ajdar|dragon|taksi|taxi|taxist|haydovchi|driver|daydi|hobo|boshpanasiz|darbadar|civilian|oddiy|inson|odam|fuqaro|gitarachi|musiqachi|busker|noir|maxfiy|fbi|trump|tramp|superman|supermen|batman|betman|thor|tor|goblin|vampir|vamper|vampire|drakula|skilit|skelet|skeleton|kilop|siklop|kiklop|cyclops|kentaver|kentavr|centaur|grifon|griffin|wizard|sehrgar|ninja|ninzya|shinobi|astronaut|kosmonavt|fazogir|samurai|samuray|ronin|viking|cyborg|kiborg|robot|mummy|mumiya|joker|jokey|masharaboz|cowboy|kovboy|sea_king|neptun|poseydon|mountaineer|alpinist|pennywise|pennivays|sherlock|sherlok|holmes|xolms|serlok|detektiv/i.test(promptText);
      const currentPromptStyle = this.getCurrentPromptStyle();
      const canvasSize = this.getCanvasSize();

      if (settings.provider === 'antigravity' || this.generationMode === 'ai-draw' || (settings.mode === 'ai' && !hasCatalogKeywords)) {
        const result = await AISceneClient.generateSVGFromPrompt(
          promptText,
          currentPromptStyle,
          this.activeAbortController?.signal,
          canvasSize.width,
          canvasSize.height
        );
        this.onApplyGeneratedSvg(result.svg, result.sourceSvg);
        void this.galleryManager.saveGeneratedImage(promptText, result.svg, 'ai-draw', settings.selectedModel);

        const duration = Math.round(performance.now() - startTime);
        if (this.canvasStatus) {
          this.canvasStatus.textContent = settings.provider === 'antigravity'
            ? `🤖 Antigravity AI so‘rovingizni qabul qildi va sahnani yaratdi! (${duration} ms)`
            : `🖼️ AI rasm chizdi (${settings.selectedModel}) · ${duration} ms`;
        }
        this.aiSettingsUI?.setStatus(`Rasm muvaffaqiyatli chizildi (${duration} ms).`, 'success');
        this.studioUI.showInspectorTab('properties');
        return;
      }

      const parsed = parsePrompt(promptText);
      const sceneV2 = buildSceneFromIntent(parsed.intent, currentPromptStyle);
      sceneV2.canvas = { width: canvasSize.width, height: canvasSize.height };

      this.onApplySceneV2(sceneV2);
      void this.galleryManager.saveGeneratedImage(promptText, this.getSceneSvgString(), 'catalog', 'Offline');
      const duration = Math.round(performance.now() - startTime);
      if (this.canvasStatus) this.canvasStatus.textContent = `🖼️ Sahna tayyorlandi · ${duration} ms`;
    } catch (err: any) {
      const msg = err.message || String(err);
      if (this.canvasStatus) this.canvasStatus.textContent = `❌ Rasm xatoligi: ${msg}`;
      this.aiSettingsUI?.setStatus(`Xatolik: ${msg}`, 'error');
    } finally {
      this.stopAIProgress();
      if (this.generateImageBtn) {
        this.generateImageBtn.disabled = false;
        this.generateImageBtn.innerHTML = '<svg class="icon"><use href="#i-library" /></svg>🖼️ Rasm yaratish';
      }
      if (this.generateVideoBtn) this.generateVideoBtn.disabled = false;
    }
  }

  public async handleGenerateVideo(rawPrompt?: string): Promise<void> {
    const promptText = (rawPrompt ?? this.promptTextarea?.value ?? '').trim();

    if (!promptText) {
      if (this.canvasStatus) this.canvasStatus.textContent = 'Avval kadr tavsifini (prompt) yozing.';
      this.promptTextarea?.focus();
      return;
    }

    this.invalidatePendingGeneration();
    const startTime = performance.now();
    const settings = AISceneClient.getSettings();
    this.startAIProgress(settings.selectedModel, 'kadr sahnalashtirilmoqda', this.generateVideoBtn);
    if (this.generateImageBtn) this.generateImageBtn.disabled = true;

    try {
      const hasCatalogKeywords = /qirol|shoh|king|askarlar|soldier|zombi|zombie|toksik|mutant|frost|muz|maktab|uquvchi|oquvchi|school|qizbola|jangchi|warrior|ajdar|dragon|taksi|taxi|taxist|haydovchi|driver|daydi|hobo|boshpanasiz|darbadar|civilian|oddiy|inson|odam|fuqaro|gitarachi|musiqachi|busker|noir|maxfiy|fbi|trump|tramp|superman|supermen|batman|betman|thor|tor|goblin|vampir|vamper|vampire|drakula|skilit|skelet|skeleton|kilop|siklop|kiklop|cyclops|kentaver|kentavr|centaur|grifon|griffin|wizard|sehrgar|ninja|ninzya|shinobi|astronaut|kosmonavt|fazogir|samurai|samuray|ronin|viking|cyborg|kiborg|robot|mummy|mumiya|joker|jokey|masharaboz|cowboy|kovboy|sea_king|neptun|poseydon|mountaineer|alpinist|pennywise|pennivays|sherlock|sherlok|holmes|xolms|serlok|detektiv|metro|london|retsir|ritsar|shar/i.test(promptText);
      const currentPromptStyle = this.getCurrentPromptStyle();
      const canvasSize = this.getCanvasSize();

      if (settings.provider === 'antigravity' || this.generationMode === 'ai-draw' || (settings.mode === 'ai' && !hasCatalogKeywords)) {
        const result = await AISceneClient.generateSVGFromPrompt(
          `${promptText}. Create an animated cinematic scene with fluid, living CSS keyframe animations.`,
          currentPromptStyle,
          this.activeAbortController?.signal,
          canvasSize.width,
          canvasSize.height
        );
        this.onApplyGeneratedSvg(result.svg, result.sourceSvg);
        void this.galleryManager.saveGeneratedImage(promptText, result.svg, 'ai-draw', settings.selectedModel);

        const duration = Math.round(performance.now() - startTime);
        if (this.canvasStatus) {
          this.canvasStatus.textContent = settings.provider === 'antigravity'
            ? `🤖 Antigravity AI so‘rovingizni qabul qildi va kadrni yaratdi! (${duration} ms)`
            : `🎬 AI kadrni sahnalashtirdi (${settings.selectedModel}) · ${duration} ms`;
        }
        this.aiSettingsUI?.setStatus(`Kadr muvaffaqiyatli sahnalashtirildi (${duration} ms).`, 'success');
        this.studioUI.showInspectorTab('properties');
        return;
      }

      const parsed = parsePrompt(promptText);
      const sceneV2 = buildSceneFromIntent(parsed.intent, currentPromptStyle);
      sceneV2.canvas = { width: canvasSize.width, height: canvasSize.height };

      this.onApplySceneV2(sceneV2);
      void this.galleryManager.saveGeneratedImage(promptText, this.getSceneSvgString(), 'catalog', 'Offline');
      const duration = Math.round(performance.now() - startTime);
      if (this.canvasStatus) this.canvasStatus.textContent = `🎬 Kadr muvaffaqiyatli sahnalashtirildi va saqlandi! (${duration} ms)`;
    } catch (err: any) {
      const msg = err.message || String(err);
      if (this.canvasStatus) this.canvasStatus.textContent = `❌ Xatolik: ${msg}`;
      this.aiSettingsUI?.setStatus(`Xatolik: ${msg}`, 'error');
    } finally {
      this.stopAIProgress();
      if (this.generateVideoBtn) {
        this.generateVideoBtn.disabled = false;
        this.generateVideoBtn.innerHTML = '<svg class="icon"><use href="#i-spark" /></svg><span id="generate-video-btn-label">✨ Kadrni Sahnalashtirish</span>';
      }
      if (this.generateImageBtn) this.generateImageBtn.disabled = false;
    }
  }
}
