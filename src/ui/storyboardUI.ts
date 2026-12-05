// ============================================================================
// STORYBOARD UI — KADRLAR VA SAHNALAR DOSKASI
// Visual Multi-Kadr Storyboard Grid interface matching user's Image 2 (306x175 cards).
// Features:
// - New Video creation dialog (asks name & number of kadrs)
// - Responsive grid of 16:9 scene cards with blue selection outline
// - Edit button per kadr -> switches to canvas editor
// - 60 FPS instant video download per kadr & full project export
// - CapCut camera effects selector (Zoom In, Zoom Out, Pan, Shake, Pulse)
// - Real-time synchronized animation preview
// ============================================================================

import {
  VideoStoryboardManager,
  VideoProject,
  VideoKadr,
} from '../video/videoStoryboard';
import {
  CAMERA_EFFECTS,
  CameraEffectType,
  calculateCameraTransform,
} from '../video/cameraEffects';
import {
  exportKadr60FPS,
  exportFullProject60FPS,
  syncSceneAndBackgroundAnimation,
} from '../video/videoExport60FPS';
import { SceneV2 } from '../scene/sceneSchema';
import { SceneV2Renderer } from '../core/sceneV2Renderer';

export interface StoryboardUICallbacks {
  onEditKadrInCanvas: (kadr: VideoKadr) => void;
  onSwitchToCanvasView: () => void;
  onSwitchToStoryboardView: () => void;
  onStatusChange?: (msg: string) => void;
}

export class StoryboardUI {
  private containerEl: HTMLElement;
  private manager: VideoStoryboardManager;
  private callbacks: StoryboardUICallbacks;
  private previewRafId: number | null = null;
  private isPreviewPlaying = false;

  constructor(
    containerEl: HTMLElement,
    manager: VideoStoryboardManager,
    callbacks: StoryboardUICallbacks
  ) {
    this.containerEl = containerEl;
    this.manager = manager;
    this.callbacks = callbacks;
  }

  /**
   * Shows modal dialog to ask for video project name and number of kadrs
   */
  public promptNewVideoCreation(initialPrompt = ''): void {
    const existing = document.getElementById('modal-create-video-project');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-create-video-project';
    modal.className = 'storyboard-modal-overlay';

    modal.innerHTML = `
      <div class="storyboard-modal-card">
        <div class="storyboard-modal-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:1.6rem;">🎬</span>
            <div>
              <h3 style="margin:0; font-size:1.15rem; color:#f8fafc; font-weight:800;">Yangi Video Loyiha Yaratish</h3>
              <p style="margin:2px 0 0; font-size:0.8rem; color:#94a3b8;">Kadrlar doskasi (Storyboard) va 60 FPS kinematik sahnalar</p>
            </div>
          </div>
          <button type="button" class="storyboard-modal-close" id="btn-close-create-modal" title="Yopish">✕</button>
        </div>

        <div class="storyboard-modal-body">
          <!-- 1. Video Nomi -->
          <div class="storyboard-form-group">
            <label for="input-video-name">📝 Video Nomi:</label>
            <input
              type="text"
              id="input-video-name"
              class="storyboard-input"
              placeholder="Masalan: Botir Ritsar va Ajdarho Jangi"
              value="${initialPrompt ? initialPrompt.slice(0, 40) : 'Mening Yangi Animatsiyam'}"
            />
          </div>

          <!-- 2. Kadrlar Soni -->
          <div class="storyboard-form-group">
            <label>🎞️ Nechta Kadr (Sahna) bo‘lishi kerak?</label>
            <div class="storyboard-kadr-presets" id="kadr-presets-row">
              <button type="button" class="btn-kadr-preset" data-count="3">3 ta kadr</button>
              <button type="button" class="btn-kadr-preset" data-count="4">4 ta kadr</button>
              <button type="button" class="btn-kadr-preset active" data-count="6">6 ta kadr (Tavsiya)</button>
              <button type="button" class="btn-kadr-preset" data-count="8">8 ta kadr</button>
              <button type="button" class="btn-kadr-preset" data-count="12">12 ta kadr</button>
              <button type="button" class="btn-kadr-preset" data-count="16">16 ta kadr</button>
            </div>
            <div style="display:flex; align-items:center; gap:8px; margin-top:8px;">
              <span style="font-size:0.82rem; color:#94a3b8;">Yoki o‘zingiz kiriting:</span>
              <input type="number" id="input-kadr-custom" class="storyboard-input-sm" min="1" max="24" value="6" />
              <span style="font-size:0.82rem; color:#94a3b8;">ta sahna</span>
            </div>
          </div>

          <!-- 3. Kadr Davomiyligi -->
          <div class="storyboard-form-group">
            <label for="select-kadr-duration">⏱️ Har bir kadr davomiyligi:</label>
            <select id="select-kadr-duration" class="storyboard-select">
              <option value="3">3 soniya (Tezkor kadrlar)</option>
              <option value="4">4 soniya</option>
              <option value="5" selected>5 soniya (Klassik kino standarti · 60 FPS)</option>
              <option value="6">6 soniya</option>
              <option value="8">8 soniya (Batafsil dialogli kadr)</option>
            </select>
          </div>

          <!-- 4. Video Ssenariysi / Prompt -->
          <div class="storyboard-form-group">
            <label for="input-video-prompt">💡 Umumiy Hikoya / Ssenariy (ixtiyoriy):</label>
            <textarea
              id="input-video-prompt"
              class="storyboard-textarea"
              rows="2"
              placeholder="Hikoya qisqacha mazmuni... (Kadrlar avtomatik ssenariy bo‘yicha to‘ldiriladi)"
            >${initialPrompt || ''}</textarea>
          </div>
        </div>

        <div class="storyboard-modal-footer">
          <button type="button" class="btn-cancel-modal" id="btn-cancel-create-modal">Bekor qilish</button>
          <button type="button" class="btn-confirm-create" id="btn-confirm-create-project">
            <span>🚀 Videoni Yaratish va Kadrlarni Ochish</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector('#btn-close-create-modal')?.addEventListener('click', close);
    modal.querySelector('#btn-cancel-create-modal')?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    const customInput = modal.querySelector<HTMLInputElement>('#input-kadr-custom')!;
    const presetBtns = modal.querySelectorAll<HTMLButtonElement>('.btn-kadr-preset');

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        presetBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const count = btn.dataset.count;
        if (count && customInput) customInput.value = count;
      });
    });

    customInput.addEventListener('input', () => {
      const val = customInput.value;
      presetBtns.forEach((b) => {
        b.classList.toggle('active', b.dataset.count === val);
      });
    });

    modal.querySelector('#btn-confirm-create-project')?.addEventListener('click', () => {
      const nameInput = modal.querySelector<HTMLInputElement>('#input-video-name')!;
      const promptInput = modal.querySelector<HTMLTextAreaElement>('#input-video-prompt')!;
      const durationSelect = modal.querySelector<HTMLSelectElement>('#select-kadr-duration')!;

      const name = nameInput.value.trim() || 'Mening Videom';
      const kadrCount = parseInt(customInput.value, 10) || 6;
      const duration = parseFloat(durationSelect.value) || 5.0;
      const promptText = promptInput.value.trim();

      const project = this.manager.createProject(name, kadrCount, promptText, duration);
      close();
      this.callbacks.onSwitchToStoryboardView();
      this.render();
      this.callbacks.onStatusChange?.(`🎬 "${project.name}" loyihasi yaratildi (${project.kadrCount} ta kadr).`);
    });
  }

  /**
   * Main render method: draws the Storyboard Grid workspace
   */
  public render(): void {
    let project = this.manager.getProject();
    if (!project) {
      project = this.manager.createProject('Yangi Video Loyiha', 6);
    }

    const totalSeconds = project.kadrs.reduce((acc, k) => acc + (k.duration || 5), 0);

    this.containerEl.innerHTML = `
      <div class="storyboard-workspace">
        <!-- TOP TOOLBAR BANNER -->
        <div class="storyboard-header-bar">
          <div class="storyboard-title-group">
            <span class="storyboard-brand-icon">🎬</span>
            <div class="storyboard-title-box">
              <input
                type="text"
                class="storyboard-project-title-input"
                id="storyboard-project-title"
                value="${project.name}"
                title="Nomni o‘zgartirish uchun bosing"
              />
              <div class="storyboard-meta-pills">
                <span class="meta-pill count-pill">🎞️ ${project.kadrs.length} ta Kadr</span>
                <span class="meta-pill duration-pill">⏱️ ${totalSeconds.toFixed(0)}s Jami davomiylik</span>
                <span class="meta-pill fps-pill">⚡ 60 FPS Ultra HD</span>
                <span class="meta-pill capcut-pill">🔍 CapCut Zoom & Pan</span>
              </div>
            </div>
          </div>

          <div class="storyboard-header-actions">
            <button type="button" class="btn-sb-action btn-sb-add" id="sb-btn-add-kadr" title="Yangi kadr qo'shish">
              <span>➕ Kadr qo‘shish</span>
            </button>
            <button type="button" class="btn-sb-action btn-sb-play-all" id="sb-btn-play-all" title="Barcha kadrlarni ketma-ket ijro etish">
              <span>▶️ Barchasini Ko‘rish</span>
            </button>
            <button type="button" class="btn-sb-action btn-sb-export-full" id="sb-btn-export-full" title="Barcha kadrlarni yagona 60 FPS videoga yig'ish va yuklab olish">
              <span>⚡ 60 FPS To‘liq Yuklash</span>
            </button>
            <button type="button" class="btn-sb-action btn-sb-back-canvas" id="sb-btn-back-canvas" title="Sahna tahrirchisiga qaytish">
              <span>🎨 Sahna Tahririga O‘tish</span>
            </button>
          </div>
        </div>

        <!-- STORYBOARD GRID (MATCHING USER IMAGE 2: 306x175 CARDS) -->
        <div class="storyboard-grid-scroll-area">
          <div class="storyboard-cards-grid" id="storyboard-cards-grid">
            <!-- Kadrs rendered here -->
          </div>
        </div>
      </div>
    `;

    this.bindHeaderEvents();
    this.renderCardsGrid();
  }

  private bindHeaderEvents(): void {
    const titleInput = this.containerEl.querySelector<HTMLInputElement>('#storyboard-project-title');
    titleInput?.addEventListener('change', () => {
      this.manager.setProjectName(titleInput.value);
    });

    this.containerEl.querySelector('#sb-btn-add-kadr')?.addEventListener('click', () => {
      const newKadr = this.manager.addKadr();
      this.render();
      this.callbacks.onStatusChange?.(`➕ ${newKadr.number}-kadr qo‘shildi.`);
    });

    this.containerEl.querySelector('#sb-btn-play-all')?.addEventListener('click', () => {
      this.playFullProjectPreview();
    });

    this.containerEl.querySelector('#sb-btn-export-full')?.addEventListener('click', () => {
      this.exportFullProject();
    });

    this.containerEl.querySelector('#sb-btn-back-canvas')?.addEventListener('click', () => {
      const activeKadr = this.manager.getActiveKadr();
      if (activeKadr) {
        this.callbacks.onEditKadrInCanvas(activeKadr);
      }
      this.callbacks.onSwitchToCanvasView();
    });
  }

  /**
   * Renders the grid of 306x175 cards
   */
  private renderCardsGrid(): void {
    const gridContainer = this.containerEl.querySelector<HTMLElement>('#storyboard-cards-grid');
    if (!gridContainer) return;

    gridContainer.replaceChildren();
    const project = this.manager.getProject();
    if (!project) return;

    project.kadrs.forEach((kadr) => {
      const isSelected = project.activeKadrId === kadr.id;
      const card = document.createElement('div');
      card.className = `storyboard-kadr-card ${isSelected ? 'selected' : ''}`;
      card.id = `card-${kadr.id}`;
      card.dataset.kadrId = kadr.id;

      const effectConfig = CAMERA_EFFECTS.find((e) => e.id === kadr.cameraEffect) || CAMERA_EFFECTS[0];

      card.innerHTML = `
        <!-- Card Top Bar: Kadr # and Duration & CapCut Effect -->
        <div class="kadr-card-top-bar">
          <span class="kadr-number-badge">KADR ${String(kadr.number).padStart(2, '0')}</span>
          <div class="kadr-top-right">
            <span class="kadr-duration-badge">${kadr.duration}s · 60fps</span>
            <span class="kadr-effect-badge" title="${effectConfig.name}">
              ${effectConfig.icon} ${effectConfig.badge}
            </span>
          </div>
        </div>

        <!-- Card Preview Container (16:9 ratio, 306x175) -->
        <div class="kadr-preview-wrapper" id="preview-wrap-${kadr.id}">
          <div class="kadr-preview-viewport" id="viewport-${kadr.id}">
            <!-- SVG thumbnail rendered dynamically -->
          </div>
          <!-- Corner selection handles matching Image 2 -->
          <div class="kadr-select-handle tl"></div>
          <div class="kadr-select-handle tr"></div>
          <div class="kadr-select-handle bl"></div>
          <div class="kadr-select-handle br"></div>
          <div class="kadr-dim-label">306 × 175</div>
        </div>

        <!-- Card Bottom Actions Toolbar -->
        <div class="kadr-card-footer">
          <div class="kadr-title-text" title="${kadr.title}">${kadr.title}</div>
          <div class="kadr-action-buttons">
            <button type="button" class="btn-kadr-act btn-kadr-edit" id="btn-edit-${kadr.id}" title="Ushbu sahnani asosiy kanvasda to‘liq tahrirlash">
              <span>✏️ Tahrirlash</span>
            </button>
            <button type="button" class="btn-kadr-act btn-kadr-play" id="btn-play-${kadr.id}" title="Jonli 60 FPS animatsiyani ko‘rish">
              <span>▶️</span>
            </button>
            <button type="button" class="btn-kadr-act btn-kadr-dl" id="btn-dl-${kadr.id}" title="Ushbu kadrni 60 FPS Full HD sifatda yuklab olish">
              <span>📥 60 FPS</span>
            </button>
            <div class="kadr-effect-dropdown-wrap">
              <button type="button" class="btn-kadr-act btn-kadr-fx" id="btn-fx-${kadr.id}" title="CapCut kamera effektini tanlash">
                <span>🎬 FX</span>
              </button>
              <div class="kadr-fx-menu" id="fx-menu-${kadr.id}" style="display:none;">
                ${CAMERA_EFFECTS.map((fx) => `
                  <button type="button" class="fx-option-btn ${fx.id === kadr.cameraEffect ? 'active' : ''}" data-fx="${fx.id}">
                    <span>${fx.icon}</span> <span>${fx.name}</span>
                  </button>
                `).join('')}
              </div>
            </div>
            <button type="button" class="btn-kadr-act btn-kadr-clone" id="btn-clone-${kadr.id}" title="Kadrni nusxalash (dublikat)">
              <span>📋</span>
            </button>
            <button type="button" class="btn-kadr-act btn-kadr-del" id="btn-del-${kadr.id}" title="Kadrni o‘chirish">
              <span>🗑️</span>
            </button>
          </div>
        </div>
      `;

      // Select kadr on card click
      card.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('.kadr-action-buttons') || target.closest('.kadr-fx-menu')) return;
        this.selectKadr(kadr.id);
      });

      // Edit button: loads scene into studio canvas!
      card.querySelector(`#btn-edit-${kadr.id}`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectKadr(kadr.id);
        this.callbacks.onEditKadrInCanvas(kadr);
        this.callbacks.onSwitchToCanvasView();
      });

      // Play 60 FPS Preview
      card.querySelector(`#btn-play-${kadr.id}`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playKadrPreview(kadr);
      });

      // Download 60 FPS Video
      card.querySelector(`#btn-dl-${kadr.id}`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.downloadSingleKadr60FPS(kadr);
      });

      // Camera FX Menu toggle
      const fxBtn = card.querySelector(`#btn-fx-${kadr.id}`);
      const fxMenu = card.querySelector<HTMLElement>(`#fx-menu-${kadr.id}`);
      fxBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (fxMenu) {
          const isOpen = fxMenu.style.display === 'block';
          document.querySelectorAll<HTMLElement>('.kadr-fx-menu').forEach((m) => (m.style.display = 'none'));
          fxMenu.style.display = isOpen ? 'none' : 'block';
        }
      });

      fxMenu?.querySelectorAll<HTMLButtonElement>('.fx-option-btn').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          const fxId = b.dataset.fx as CameraEffectType;
          if (fxId) {
            this.manager.setKadrCameraEffect(kadr.id, fxId);
            this.renderCardsGrid();
          }
        });
      });

      // Clone kadr
      card.querySelector(`#btn-clone-${kadr.id}`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.manager.duplicateKadr(kadr.id);
        this.render();
      });

      // Delete kadr
      card.querySelector(`#btn-del-${kadr.id}`)?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (project.kadrs.length <= 1) {
          alert('Loyihada kamida 1 ta kadr qolishi kerak!');
          return;
        }
        if (confirm(`Haqiqatan ham "${kadr.title}" kadrini o‘chirmoqchimisiz?`)) {
          this.manager.removeKadr(kadr.id);
          this.render();
        }
      });

      gridContainer.appendChild(card);

      // Render thumbnail into viewport
      const viewport = card.querySelector<HTMLElement>(`#viewport-${kadr.id}`);
      if (viewport) {
        this.renderKadrThumbnail(viewport, kadr.sceneV2);
      }
    });

    // Close fx menus on document click
    document.addEventListener('click', () => {
      document.querySelectorAll<HTMLElement>('.kadr-fx-menu').forEach((m) => (m.style.display = 'none'));
    });
  }

  private selectKadr(kadrId: string): void {
    this.manager.setActiveKadr(kadrId);
    this.containerEl.querySelectorAll('.storyboard-kadr-card').forEach((c) => {
      c.classList.toggle('selected', (c as HTMLElement).dataset.kadrId === kadrId);
    });
  }

  private renderKadrThumbnail(container: HTMLElement, scene: SceneV2): void {
    try {
      const renderer = new SceneV2Renderer(container);
      renderer.render(scene);
      const svg = container.querySelector('svg');
      if (svg) {
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.style.borderRadius = '6px';
      }
    } catch (err) {
      console.warn('[renderKadrThumbnail error]', err);
    }
  }

  /**
   * Preview a single kadr in a 60 FPS live modal
   */
  public playKadrPreview(kadr: VideoKadr): void {
    this.showPlaybackModal([kadr], `🎬 "${kadr.title}" — 60 FPS Jonli Ko‘rish`);
  }

  /**
   * Preview the entire project sequentially
   */
  public playFullProjectPreview(): void {
    const project = this.manager.getProject();
    if (!project || project.kadrs.length === 0) return;
    this.showPlaybackModal(project.kadrs, `🎬 "${project.name}" — To‘liq Film Ko‘rish`);
  }

  private showPlaybackModal(kadrs: VideoKadr[], title: string): void {
    const existing = document.getElementById('modal-storyboard-playback');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-storyboard-playback';
    modal.className = 'storyboard-modal-overlay';

    modal.innerHTML = `
      <div class="storyboard-modal-card playback-card" style="max-width: 900px; width: 95%;">
        <div class="storyboard-modal-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.4rem;">▶️</span>
            <div>
              <h3 style="margin:0; font-size:1.1rem; color:#f8fafc;">${title}</h3>
              <p style="margin:2px 0 0; font-size:0.75rem; color:#94a3b8;" id="modal-kadr-info">
                60 FPS Sinxronlashgan fon va personajlar harakati
              </p>
            </div>
          </div>
          <button type="button" class="storyboard-modal-close" id="btn-close-playback">✕</button>
        </div>

        <div class="playback-stage-wrapper" style="width:100%; aspect-ratio:16/9; background:#000; border-radius:8px; overflow:hidden; position:relative;">
          <div id="playback-stage" style="width:100%; height:100%;"></div>
          <div class="playback-effect-tag" id="playback-fx-tag"></div>
          <div class="playback-timer-tag" id="playback-timer-tag">00:00</div>
        </div>

        <div class="storyboard-modal-footer" style="justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="btn-sb-action" id="btn-playback-toggle">⏸️ To‘xtatish</button>
            <button type="button" class="btn-sb-action" id="btn-playback-restart">🔄 Boshidan</button>
          </div>
          <button type="button" class="btn-sb-action btn-sb-export-full" id="btn-playback-export">
            <span>📥 60 FPS Yuklab Olish</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const stage = modal.querySelector<HTMLElement>('#playback-stage')!;
    const fxTag = modal.querySelector<HTMLElement>('#playback-fx-tag')!;
    const timerTag = modal.querySelector<HTMLElement>('#playback-timer-tag')!;
    const toggleBtn = modal.querySelector<HTMLButtonElement>('#btn-playback-toggle')!;
    const restartBtn = modal.querySelector<HTMLButtonElement>('#btn-playback-restart')!;
    const exportBtn = modal.querySelector<HTMLButtonElement>('#btn-playback-export')!;
    const kadrInfo = modal.querySelector<HTMLElement>('#modal-kadr-info')!;

    const renderer = new SceneV2Renderer(stage);
    let currentKadrIdx = 0;
    let kadrStartTime = performance.now();
    let isPlaying = true;

    const renderCurrentKadr = () => {
      const kadr = kadrs[currentKadrIdx];
      if (!kadr) return;
      stage.innerHTML = '';
      renderer.render(kadr.sceneV2);
      const fx = CAMERA_EFFECTS.find((e) => e.id === kadr.cameraEffect);
      if (fxTag) fxTag.innerHTML = `${fx?.icon || '🔍'} ${fx?.name || kadr.cameraEffect}`;
      if (kadrInfo) kadrInfo.textContent = `Kadr ${currentKadrIdx + 1}/${kadrs.length}: "${kadr.title}" (${kadr.duration}s)`;
    };

    renderCurrentKadr();

    const loop = () => {
      if (!modal.isConnected) return;
      if (isPlaying) {
        const kadr = kadrs[currentKadrIdx];
        if (kadr) {
          const now = performance.now();
          const elapsedSec = (now - kadrStartTime) / 1000;
          const progress = Math.min(1, elapsedSec / kadr.duration);

          const svg = stage.querySelector('svg');
          if (svg) {
            const transform = calculateCameraTransform(kadr.cameraEffect, progress, 1280, 720);
            syncSceneAndBackgroundAnimation(svg, kadr, elapsedSec, transform, 1280, 720);
          }

          if (timerTag) timerTag.textContent = `${elapsedSec.toFixed(1)}s / ${kadr.duration.toFixed(0)}s`;

          if (elapsedSec >= kadr.duration) {
            currentKadrIdx++;
            if (currentKadrIdx >= kadrs.length) {
              currentKadrIdx = 0; // loop
            }
            kadrStartTime = performance.now();
            renderCurrentKadr();
          }
        }
      }
      this.previewRafId = requestAnimationFrame(loop);
    };

    this.previewRafId = requestAnimationFrame(loop);

    const cleanup = () => {
      if (this.previewRafId) {
        cancelAnimationFrame(this.previewRafId);
        this.previewRafId = null;
      }
      modal.remove();
    };

    modal.querySelector('#btn-close-playback')?.addEventListener('click', cleanup);
    toggleBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      toggleBtn.textContent = isPlaying ? '⏸️ To‘xtatish' : '▶️ Davom ettirish';
    });

    restartBtn.addEventListener('click', () => {
      currentKadrIdx = 0;
      kadrStartTime = performance.now();
      isPlaying = true;
      toggleBtn.textContent = '⏸️ To‘xtatish';
      renderCurrentKadr();
    });

    exportBtn.addEventListener('click', () => {
      cleanup();
      if (kadrs.length === 1) {
        this.downloadSingleKadr60FPS(kadrs[0]);
      } else {
        this.exportFullProject();
      }
    });
  }

  /**
   * Export single kadr in 60 FPS
   */
  public async downloadSingleKadr60FPS(kadr: VideoKadr): Promise<void> {
    const progressModal = this.showExportProgressModal(`"${kadr.title}" kadrini 60 FPS video formatida render qilish`);
    try {
      await exportKadr60FPS(kadr, { fps: 60, width: 1920, height: 1080 }, (percent, frame, total) => {
        progressModal.update(percent, `${frame} / ${total} kadr tayyorlandi (${percent}%)`);
      });
      progressModal.complete(`60 FPS WebM video muvaffaqiyatli yuklab olindi!`);
      this.callbacks.onStatusChange?.(`✅ "${kadr.title}" 60 FPS video tayyorlandi!`);
    } catch (err: any) {
      progressModal.error(err.message || String(err));
    }
  }

  /**
   * Export entire project in 60 FPS
   */
  public async exportFullProject(): Promise<void> {
    const project = this.manager.getProject();
    if (!project) return;
    const progressModal = this.showExportProgressModal(`"${project.name}" (To‘liq film · ${project.kadrs.length} ta kadr) 60 FPS da yig‘ilmoqda`);
    try {
      await exportFullProject60FPS(project, { fps: 60, width: 1920, height: 1080 }, (percent, currentKadr, totalKadrs, msg) => {
        progressModal.update(percent, `${msg} · ${currentKadr}/${totalKadrs} kadr`);
      });
      progressModal.complete(`To‘liq 60 FPS film muvaffaqiyatli yuklab olindi!`);
      this.callbacks.onStatusChange?.(`✅ "${project.name}" to‘liq 60 FPS film tayyorlandi!`);
    } catch (err: any) {
      progressModal.error(err.message || String(err));
    }
  }

  private showExportProgressModal(title: string) {
    const existing = document.getElementById('modal-export-progress');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-export-progress';
    modal.className = 'storyboard-modal-overlay';

    modal.innerHTML = `
      <div class="storyboard-modal-card" style="max-width: 520px;">
        <div class="storyboard-modal-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="ai-button-spinner" style="width:20px; height:20px;"></span>
            <h3 style="margin:0; font-size:1.05rem; color:#f8fafc;">60 FPS Video Render</h3>
          </div>
        </div>
        <div class="storyboard-modal-body" style="text-align:center; padding: 24px 16px;">
          <p style="margin:0 0 16px; font-size:0.9rem; color:#cbd5e1; font-weight:600;">${title}</p>
          <div class="progress-bar-bg" style="width:100%; height:12px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden;">
            <div id="export-progress-fill" style="width:0%; height:100%; background:linear-gradient(90deg, #6366f1, #a855f7, #ec4899); transition:width 0.15s ease;"></div>
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:8px; font-size:0.8rem; color:#94a3b8;">
            <span id="export-progress-text">Boshlanmoqda...</span>
            <span id="export-progress-percent" style="font-weight:700; color:#38bdf8;">0%</span>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const fill = modal.querySelector<HTMLElement>('#export-progress-fill')!;
    const text = modal.querySelector<HTMLElement>('#export-progress-text')!;
    const percentEl = modal.querySelector<HTMLElement>('#export-progress-percent')!;

    return {
      update: (percent: number, msg: string) => {
        if (fill) fill.style.width = `${percent}%`;
        if (percentEl) percentEl.textContent = `${percent}%`;
        if (text) text.textContent = msg;
      },
      complete: (msg: string) => {
        if (fill) fill.style.width = '100%';
        if (percentEl) percentEl.textContent = '100%';
        if (text) text.textContent = msg;
        setTimeout(() => modal.remove(), 1200);
      },
      error: (errMsg: string) => {
        if (text) text.innerHTML = `<span style="color:#ef4444;">Xatolik: ${errMsg}</span>`;
        setTimeout(() => modal.remove(), 3000);
      },
    };
  }
}

