// ============================================================================
// DIRECTOR CONTROLLER (DIRECTOR 2.0 & CINEMATIC STAGE)
// Manages cinematic camera stages, timeline playback, lip-sync, and WebM export.
// ============================================================================

import {
  getSceneDefsMarkup,
  getRiggedWarriorMarkup,
  getRiggedDragonMarkup,
  getShadowMarkup,
} from '../characters/riggedCharacters';
import {
  SceneState,
  DEFAULT_SCENE_STATE,
  sampleState,
  applySceneStateToDOM,
  Particle,
} from '../core/tweenEngine';
import {
  AnimationClip,
  getAnimationClip,
  ANIMATION_CLIPS,
} from '../poses/poseRegistry';
import { AudioLipSyncManager } from '../core/audioLipSync';
import { PoseInspector } from '../ui/poseInspector';
import {
  exportSVG as exportDirectorSVG,
  exportPNG as exportDirectorPNG,
  exportWebMVideo,
} from '../core/exporter';
import { Timeline, TimelineEvent } from '../anim/timeline';
import { char as makeChar } from '../rig/makeCharacter';

export interface DirectorControllerOptions {
  canvasContainer: HTMLElement;
  poseInspector?: PoseInspector | null;
  getStatusText?: () => HTMLElement | null;
  onStatusChange?: (msg: string) => void;
  onSetAISettingsStatus?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export class DirectorController {
  private canvasContainer: HTMLElement;
  private poseInspector: PoseInspector | null = null;
  private onStatusChange?: (msg: string) => void;
  private onSetAISettingsStatus?: (msg: string, type: 'success' | 'error' | 'info') => void;

  public isDirectorMode = false;
  private activeClip: AnimationClip = getAnimationClip('epic_battle');
  private activeTimeline: Timeline | null = null;
  private directorPlaying = false;
  private directorCurrentTime = 0;
  private directorParticles: Particle[] = [];
  private directorCurrentState: SceneState = { ...DEFAULT_SCENE_STATE };
  private audioLipSync: AudioLipSyncManager | null = null;
  private lastTimestamp = performance.now();
  private rafId: number | null = null;

  // DOM elements
  private playBtn: HTMLButtonElement | null = null;
  private clipSelect: HTMLSelectElement | null = null;
  private speakBtn: HTMLButtonElement | null = null;
  private timelineSlider: HTMLInputElement | null = null;
  private timeLabel: HTMLElement | null = null;
  private exportPngBtn: HTMLButtonElement | null = null;
  private exportSvgBtn: HTMLButtonElement | null = null;
  private exportVideoBtn: HTMLButtonElement | null = null;

  constructor(options: DirectorControllerOptions) {
    this.canvasContainer = options.canvasContainer;
    this.poseInspector = options.poseInspector || null;
    this.onStatusChange = options.onStatusChange;
    this.onSetAISettingsStatus = options.onSetAISettingsStatus;

    this.bindDomElements();
    this.startLoop();
  }

  public setPoseInspector(inspector: PoseInspector | null): void {
    this.poseInspector = inspector;
  }

  private bindDomElements(): void {
    this.playBtn = document.getElementById('director-play-btn') as HTMLButtonElement | null;
    this.clipSelect = document.getElementById('director-clip-select') as HTMLSelectElement | null;
    this.speakBtn = document.getElementById('director-speak-btn') as HTMLButtonElement | null;
    this.timelineSlider = document.getElementById('director-timeline-slider') as HTMLInputElement | null;
    this.timeLabel = document.getElementById('director-time-label');
    this.exportPngBtn = document.getElementById('director-export-png-btn') as HTMLButtonElement | null;
    this.exportSvgBtn = document.getElementById('director-export-svg-btn') as HTMLButtonElement | null;
    this.exportVideoBtn = document.getElementById('director-export-video-btn') as HTMLButtonElement | null;

    this.playBtn?.addEventListener('click', () => this.togglePlay());

    this.clipSelect?.addEventListener('change', () => {
      if (this.activeTimeline) {
        this.activeTimeline.destroy();
        this.activeTimeline = null;
      }
      this.mountDirectorStage(this.clipSelect?.value || 'epic_battle');
      this.directorPlaying = true;
      this.updatePlayButtonUI();
    });

    this.speakBtn?.addEventListener('click', () => this.speak());

    this.timelineSlider?.addEventListener('input', () => this.handleTimelineSliderInput());

    this.exportPngBtn?.addEventListener('click', () => this.exportPNG());
    this.exportSvgBtn?.addEventListener('click', () => this.exportSVG());
    this.exportVideoBtn?.addEventListener('click', () => this.exportWebMVideo());
  }

  public mountDirectorStage(
    clipId: string = 'epic_battle',
    customDialogues?: Array<{ from: number; to: number; speaker: string; text: string }>
  ): void {
    this.isDirectorMode = true;
    this.activeClip = getAnimationClip(clipId);
    if (customDialogues && customDialogues.length > 0) {
      this.activeClip = {
        ...this.activeClip,
        subtitles: customDialogues,
        dialogues: customDialogues,
      };
    }

    const emptyState = document.getElementById('canvas-empty');
    if (emptyState) emptyState.style.display = 'none';

    const defsMarkup = getSceneDefsMarkup();
    const warriorMarkup = getRiggedWarriorMarkup();
    const dragonMarkup = getRiggedDragonMarkup();
    const heroShadow = getShadowMarkup('heroShadow', 600, 870, 70, 16, 0.45);
    const dragonShadow = getShadowMarkup('dragonShadow', 1300, 870, 130, 24, 0.4);

    const stageSvg = `
      <svg id="directorStageSvg" viewBox="0 0 1920 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#0a0c16; display:block; border-radius:8px; overflow:hidden;">
        ${defsMarkup}

        <!-- Background: Epic Blood Moon Mountains & Night Sky -->
        <rect width="1920" height="1080" fill="url(#skyGrad)" />
        
        <!-- Stars & Blood Moon -->
        <g id="starsLayer">
          <circle cx="200" cy="150" r="2" fill="#fff" opacity="0.8" />
          <circle cx="450" cy="80" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="720" cy="180" r="2.5" fill="#ffd" opacity="0.9" />
          <circle cx="950" cy="90" r="2" fill="#fff" opacity="0.8" />
          <circle cx="1200" cy="140" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="1500" cy="100" r="2.5" fill="#fff" opacity="0.85" />
          <circle cx="1750" cy="160" r="2" fill="#fff" opacity="0.9" />
        </g>
        <circle cx="1550" cy="220" r="110" fill="url(#bloodMoon)" />

        <!-- Mountains Silhouette -->
        <path d="M0,750 L320,420 L680,680 L1050,380 L1450,710 L1750,450 L1920,620 L1920,1080 L0,1080 Z" fill="#0f1224" opacity="0.9" />
        <path d="M0,820 L400,560 L780,780 L1200,520 L1600,770 L1920,640 L1920,1080 L0,1080 Z" fill="#141830" />

        <!-- Ground Terrain -->
        <rect x="0" y="860" width="1920" height="220" fill="url(#groundGrad)" />
        <line x1="0" y1="860" x2="1920" y2="860" stroke="#ff4757" stroke-width="3" opacity="0.3" />

        <!-- CAMERA RIG (Everything that scales/translates/shakes with camera) -->
        <g id="cameraRig">
          <!-- Shadows Layer -->
          <g id="shadowsLayer">
            ${dragonShadow}
            ${heroShadow}
          </g>

          <!-- Characters Layer -->
          <g id="charactersLayer">
            <g id="dragonRig">
              ${dragonMarkup}
            </g>
            <g id="warriorRig">
              ${warriorMarkup}
            </g>
          </g>

          <!-- Sparks and VFX Layer -->
          <g id="sparksGroup"></g>
        </g>

        <!-- CINEMATIC LETTERBOX BARS (Top & Bottom) -->
        <rect x="0" y="0" width="1920" height="60" fill="#05070d" />
        <rect x="0" y="1020" width="1920" height="60" fill="#05070d" />

        <!-- CINEMATIC SUBTITLES OVERLAY -->
        <g id="subtitleOverlay" transform="translate(960, 1000)">
          <rect id="subBg" x="-500" y="-35" width="1000" height="46" rx="8" fill="rgba(5, 7, 13, 0.75)" opacity="0" />
          <text id="subtitleText" x="0" y="0" text-anchor="middle" fill="#ffffff" font-family="'Outfit', 'Inter', system-ui, sans-serif" font-size="28" font-weight="600" opacity="0" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.9))"></text>
        </g>
      </svg>
    `;

    this.canvasContainer.innerHTML = stageSvg;

    const mouthEl = document.getElementById('heroMouth') as unknown as SVGElement;
    const subTextEl = document.getElementById('subtitleText');
    const subBgEl = document.getElementById('subBg');

    this.audioLipSync = new AudioLipSyncManager(
      mouthEl,
      subTextEl,
      subBgEl,
      this.activeClip.subtitles || this.activeClip.dialogues || []
    );

    this.directorCurrentTime = 0;
    this.directorParticles = [];
    this.directorCurrentState = sampleState(this.activeClip.keys, 0);
    this.poseInspector?.syncSliders(this.directorCurrentState);
    this.poseInspector?.setModeBadge('AVTO', '#10b981');
    this.updateTimelineUI();

    if (this.clipSelect && this.clipSelect.value !== clipId) {
      this.clipSelect.value = clipId;
    }
  }

  public mountTimelineStage(
    timelineEvents: TimelineEvent[],
    captions?: Array<{ from: number; to: number; text: string; speaker?: string }>
  ): void {
    this.isDirectorMode = true;
    if (this.activeTimeline) {
      this.activeTimeline.destroy();
      this.activeTimeline = null;
    }

    const emptyState = document.getElementById('canvas-empty');
    if (emptyState) emptyState.style.display = 'none';

    const stageSvg = `
      <svg id="timelineStageSvg" viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#070616; display:block; border-radius:8px; overflow:hidden;">
        <defs>
          <linearGradient id="tlSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#070616"/>
            <stop offset="55%" stop-color="#1b1245"/>
            <stop offset="85%" stop-color="#4a2a6a"/>
            <stop offset="100%" stop-color="#8a4a6e"/>
          </linearGradient>
          <radialGradient id="tlMoon" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="#fff4cf" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#fff4cf" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="tlFire" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="#ffb347" stop-opacity="0.85"/>
            <stop offset="40%" stop-color="#ff7a2a" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#ff5a1a" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Sky & Moon -->
        <rect width="1280" height="720" fill="url(#tlSky)" />
        <circle cx="1030" cy="120" r="80" fill="url(#tlMoon)" />
        <circle cx="1030" cy="120" r="28" fill="#fef08a" />

        <!-- Distant Mountains -->
        <path d="M-40,460 Q300,380 640,440 T1320,460 L1320,720 L-40,720 Z" fill="#130d25" />
        <path d="M-40,540 Q320,520 640,535 T1320,540 L1320,720 L-40,720 Z" fill="#2a1d2f" />

        <!-- Ground Terrain -->
        <path d="M-40,570 Q320,560 640,565 T1320,570 L1320,720 L-40,720 Z" fill="#0d0914" />

        <!-- Campfire (Olov) -->
        <g id="tlFireGroup" transform="translate(640, 565)">
          <ellipse cx="0" cy="8" rx="46" ry="14" fill="#3b2418" />
          <circle id="tlFireGlow" cx="0" cy="-10" r="180" fill="url(#tlFire)" style="mix-blend-mode:screen;" />
          <path id="tlFireFlame" d="M-20,6 Q0,-60 20,6 Q10,-24 0,-42 Q-10,-24 -20,6 Z" fill="#ff7a2a" />
          <circle cx="0" cy="-8" r="14" fill="#ffb347" />
          <circle cx="0" cy="-12" r="8" fill="#fef08a" />
        </g>

        <!-- Actors Layer (chars) -->
        <g id="tlCharsLayer"></g>

        <!-- Subtitles Overlay -->
        <g id="tlSubtitleOverlay" transform="translate(640, 665)">
          <rect id="tlSubBg" x="-450" y="-32" width="900" height="50" rx="8" fill="rgba(7, 6, 15, 0.85)" opacity="0" />
          <text id="tlSubtitleText" x="0" y="2" text-anchor="middle" fill="#ffffff" font-family="'Outfit', 'Inter', system-ui, sans-serif" font-size="24" font-weight="600" opacity="0"></text>
        </g>
      </svg>
    `;

    this.canvasContainer.innerHTML = stageSvg;

    const charsLayer = document.getElementById('tlCharsLayer') as unknown as SVGGElement;
    const subTextEl = document.getElementById('tlSubtitleText');
    const subBgEl = document.getElementById('tlSubBg');
    const flameEl = document.getElementById('tlFireFlame');
    const glowEl = document.getElementById('tlFireGlow');

    const p1 = makeChar(charsLayer, {
      shirt: '#2563eb',
      pants: '#1e293b',
      skin: '#fde047',
      hat: 1,
      hc: '#ef4444',
      hb: '#fef08a',
      off: 0,
    });

    const p2 = makeChar(charsLayer, {
      shirt: '#c2410c',
      pants: '#334155',
      skin: '#fbcfe8',
      hat: 2,
      hc: '#78350f',
      hb: '#1c1917',
      scarf: '#e0554f',
      off: 1.5,
    });

    this.activeTimeline = new Timeline(timelineEvents);
    this.activeTimeline.registerActor('sayyoh1', p1, { x: 100, y: 550, facing: 1 });
    this.activeTimeline.registerActor('p1', p1, { x: 100, y: 550, facing: 1 });
    this.activeTimeline.registerActor('sayyoh2', p2, { x: 1180, y: 550, facing: -1 });
    this.activeTimeline.registerActor('p2', p2, { x: 1180, y: 550, facing: -1 });

    const totalDur = this.activeTimeline.getDuration();

    this.activeTimeline.onTick((t) => {
      this.directorCurrentTime = t;
      if (this.timeLabel) {
        this.timeLabel.textContent = `${t.toFixed(2)} / ${totalDur.toFixed(2)}s`;
      }
      if (this.timelineSlider && document.activeElement !== this.timelineSlider) {
        this.timelineSlider.value = String(Math.round((t / totalDur) * 1000));
      }

      if (flameEl) {
        const scY = 1 + 0.15 * Math.sin(t * 14);
        flameEl.setAttribute('transform', `scale(1, ${scY})`);
      }
      if (glowEl) {
        const op = 0.7 + 0.2 * Math.sin(t * 11);
        glowEl.setAttribute('opacity', op.toFixed(2));
      }

      if (captions && captions.length > 0 && subTextEl && subBgEl) {
        const currentCap = captions.find((c) => t >= c.from && t <= c.to);
        if (currentCap) {
          subTextEl.textContent = currentCap.text;
          subTextEl.setAttribute('opacity', '1');
          subBgEl.setAttribute('opacity', '1');
        } else {
          subTextEl.setAttribute('opacity', '0');
          subBgEl.setAttribute('opacity', '0');
        }
      }
    });

    this.activeTimeline.play();
    this.directorPlaying = true;
    this.updatePlayButtonUI();
  }

  public togglePlay(): void {
    if (this.activeTimeline) {
      this.activeTimeline.toggle();
      this.directorPlaying = this.activeTimeline.isPlayingNow();
      this.poseInspector?.setModeBadge(this.directorPlaying ? 'AVTO' : 'PAUZA', this.directorPlaying ? '#10b981' : '#f59e0b');
      this.updatePlayButtonUI();
      return;
    }
    this.directorPlaying = !this.directorPlaying;
    this.poseInspector?.setModeBadge(this.directorPlaying ? 'AVTO' : 'PAUZA', this.directorPlaying ? '#10b981' : '#f59e0b');
    this.updatePlayButtonUI();
  }

  public speak(): void {
    if (!this.audioLipSync || !this.activeClip) return;
    this.audioLipSync.speakAllDialogues(this.activeClip.subtitles || this.activeClip.dialogues);
    if (!this.directorPlaying) {
      this.directorCurrentTime = 0;
      this.directorPlaying = true;
      this.updatePlayButtonUI();
    }
  }

  private handleTimelineSliderInput(): void {
    if (!this.timelineSlider) return;
    if (this.activeTimeline) {
      const frac = Number(this.timelineSlider.value) / 1000;
      this.activeTimeline.setTime(frac * this.activeTimeline.getDuration());
      this.poseInspector?.setModeBadge('PAUZA', '#f59e0b');
      return;
    }
    if (!this.activeClip) return;
    const frac = Number(this.timelineSlider.value) / 1000;
    this.directorCurrentTime = frac * this.activeClip.duration;
    this.directorCurrentState = sampleState(this.activeClip.keys, this.directorCurrentTime);
    applySceneStateToDOM(document, this.directorCurrentState, this.directorCurrentTime, { particles: this.directorParticles });
    this.audioLipSync?.update(this.directorCurrentTime, this.activeClip.subtitles || this.activeClip.dialogues);
    this.poseInspector?.setModeBadge('QO‘LDA', '#f59e0b');
    if (this.timeLabel) {
      this.timeLabel.textContent = `${this.directorCurrentTime.toFixed(2)} / ${this.activeClip.duration.toFixed(2)}s`;
    }
    this.poseInspector?.syncSliders(this.directorCurrentState);
  }

  public updatePlayButtonUI(): void {
    if (!this.playBtn) return;
    const icon = this.playBtn.querySelector('svg');
    const label = this.playBtn.querySelector('span') || this.playBtn;
    if (this.directorPlaying) {
      label.textContent = 'Pauza';
      this.playBtn.title = 'Animatsiyani to‘xtatish (Space)';
      if (icon) icon.innerHTML = '<use href="#i-pause" />';
    } else {
      label.textContent = 'Ijro';
      this.playBtn.title = 'Animatsiyani davom ettirish (Space)';
      if (icon) icon.innerHTML = '<use href="#i-play" />';
    }
  }

  private updateTimelineUI(): void {
    if (!this.activeClip) return;
    const frac = this.directorCurrentTime / this.activeClip.duration;
    if (this.timelineSlider && document.activeElement !== this.timelineSlider) {
      this.timelineSlider.value = String(Math.round(frac * 1000));
    }
    if (this.timeLabel) {
      this.timeLabel.textContent = `${this.directorCurrentTime.toFixed(2)} / ${this.activeClip.duration.toFixed(2)}s`;
    }
  }

  private startLoop(): void {
    const loop = (now: number) => {
      this.rafId = requestAnimationFrame(loop);

      const delta = Math.min((now - this.lastTimestamp) / 1000, 0.1);
      this.lastTimestamp = now;

      if (!this.isDirectorMode) return;
      if (this.activeTimeline) return;

      if (this.directorPlaying && this.activeClip) {
        this.directorCurrentTime += delta;
        if (this.directorCurrentTime > this.activeClip.duration) {
          this.directorCurrentTime = 0;
        }
        this.updateTimelineUI();

        this.directorCurrentState = sampleState(this.activeClip.keys, this.directorCurrentTime);
        applySceneStateToDOM(document, this.directorCurrentState, this.directorCurrentTime, { particles: this.directorParticles });
        this.audioLipSync?.update(this.directorCurrentTime, this.activeClip.subtitles || this.activeClip.dialogues);
        this.poseInspector?.syncSliders(this.directorCurrentState);
      }
    };

    this.rafId = requestAnimationFrame(loop);
  }

  public async exportPNG(): Promise<void> {
    const stageSvg = document.getElementById('directorStageSvg') as SVGSVGElement | null;
    if (!stageSvg) return;
    this.onStatusChange?.('1080p PNG rasm eksport qilinmoqda...');
    try {
      await exportDirectorPNG(stageSvg, 1920, 1080, `hayol_director_${this.activeClip.id}_${Date.now()}.png`);
      this.onStatusChange?.('1080p PNG rasm muvaffaqiyatli saqlandi!');
    } catch (err: any) {
      this.onStatusChange?.(`PNG xatoligi: ${err.message || String(err)}`);
    }
  }

  public exportSVG(): void {
    const stageSvg = document.getElementById('directorStageSvg') as SVGSVGElement | null;
    if (!stageSvg) return;
    exportDirectorSVG(stageSvg, `hayol_director_${this.activeClip.id}_${Date.now()}.svg`);
    this.onStatusChange?.('SVG vektor fayl muvaffaqiyatli saqlandi!');
  }

  public async exportWebMVideo(): Promise<void> {
    const stageSvg = document.getElementById('directorStageSvg') as SVGSVGElement | null;
    if (!stageSvg || !this.activeClip) return;

    const originalHtml = this.exportVideoBtn ? this.exportVideoBtn.innerHTML : '';
    if (this.exportVideoBtn) {
      this.exportVideoBtn.disabled = true;
      this.exportVideoBtn.textContent = 'Render...';
    }
    const wasPlaying = this.directorPlaying;
    this.directorPlaying = false;
    this.updatePlayButtonUI();

    try {
      await exportWebMVideo({
        svgElement: stageSvg,
        duration: this.activeClip.duration,
        fps: 30,
        width: 1920,
        height: 1080,
        filename: `hayol_${this.activeClip.id}_30fps.webm`,
        renderFrame: (tSec: number) => {
          const s = sampleState(this.activeClip.keys, tSec);
          applySceneStateToDOM(document, s, tSec, { particles: [] });
          this.audioLipSync?.update(tSec, this.activeClip.subtitles || this.activeClip.dialogues);
        },
        onProgress: (percent: number, currentFrame: number, totalFrames: number) => {
          const msg = `WebM Video render qilinmoqda: ${currentFrame}/${totalFrames} (${percent}%)`;
          this.onStatusChange?.(msg);
          if (this.exportVideoBtn) this.exportVideoBtn.textContent = `${percent}%`;
        },
      });
      this.onStatusChange?.(`30 FPS WebM video (${this.activeClip.duration}s) muvaffaqiyatli yuklab olindi!`);
      this.onSetAISettingsStatus?.('WebM video yuklab olindi.', 'success');
    } catch (err: any) {
      const msg = err.message || String(err);
      this.onStatusChange?.(`Video eksport xatosi: ${msg}`);
      alert(`Video render xatoligi: ${msg}`);
    } finally {
      if (this.exportVideoBtn) {
        this.exportVideoBtn.disabled = false;
        this.exportVideoBtn.innerHTML = originalHtml;
      }
      this.directorPlaying = wasPlaying;
      this.updatePlayButtonUI();
    }
  }

  public destroy(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.activeTimeline) {
      this.activeTimeline.destroy();
      this.activeTimeline = null;
    }
  }
}
