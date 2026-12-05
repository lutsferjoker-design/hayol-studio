import type { SceneV2 } from '../scene/sceneSchema';

/** Presentation controls: panels, dialogs and viewport sizing. Scene data stays in main.ts. */
export class StudioUI {
  private studio = document.getElementById('prompt-studio') as HTMLElement;
  private surface = document.getElementById('canvas-surface') as HTMLElement;
  private sheet = this.surface.querySelector('.canvas-sheet') as HTMLElement;
  private stage = this.surface.querySelector('.canvas-stage') as HTMLElement;
  private narrow = window.matchMedia('(max-width: 900px)');
  private sceneWidth = 1280;
  private sceneHeight = 720;
  private zoom: number | null = null;

  constructor() {
    this.connectThemeControls();
    this.connectDialog('open-ai-settings-btn', 'ai-settings-dialog');
    this.connectDialog('open-image-gallery-btn', 'image-gallery-dialog');
    this.connectDialog('open-technical-btn', 'technical-dialog');
    this.connectDialog('tab-created-videos', 'video-gallery-dialog');
    this.connectDialog('tab-tts', 'tts-dialog');
    this.connectDialog('prompt-tts-btn', 'tts-dialog');
    document.getElementById('video-gallery-dialog')?.addEventListener('close', () => {
      const vid = document.getElementById('main-gallery-video') as HTMLVideoElement | null;
      if (vid && !vid.paused) vid.pause();
    });
    document.querySelectorAll<HTMLButtonElement>('[data-close-dialog]').forEach((button) => {
      button.addEventListener('click', () => button.closest('dialog')?.close());
    });
    document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        const rect = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
      });
    });
    document.addEventListener('click', (event) => {
      document.querySelectorAll<HTMLDetailsElement>('.file-menu[open], .style-picker[open], .examples-menu[open]').forEach((menu) => {
        if (!menu.contains(event.target as Node) || (event.target as HTMLElement).closest('button')) menu.open = false;
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        document.querySelectorAll<HTMLDetailsElement>('.file-menu[open], .style-picker[open], .examples-menu[open]').forEach((menu) => { menu.open = false; });
        this.closeMobilePanel();
      }
    });

    document.getElementById('library-toggle-btn')?.addEventListener('click', () => this.togglePanel('library'));
    document.getElementById('inspector-toggle-btn')?.addEventListener('click', () => this.togglePanel('inspector'));
    this.studio.querySelector('.panel-scrim')?.addEventListener('click', () => this.closeMobilePanel());
    this.narrow.addEventListener('change', () => { this.closeMobilePanel(); this.updatePanelButtons(); this.fitCanvas(); });
    this.updatePanelButtons();

    const tabs = ['properties', 'rig', 'layers'] as const;
    tabs.forEach((name, index) => {
      const tab = document.getElementById(`${name}-tab`);
      if (!tab) return;
      tab.addEventListener('click', () => this.showInspectorTab(name));
      tab.addEventListener('keydown', (event) => {
        if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          const next = event.key === 'Home' ? 'properties' : event.key === 'End' ? 'layers' : (event.key === 'ArrowRight' ? tabs[(index + 1) % tabs.length] : tabs[(index - 1 + tabs.length) % tabs.length]);
          this.showInspectorTab(next);
          document.getElementById(`${next}-tab`)?.focus();
        }
      });
    });
    document.getElementById('focus-prompt-btn')?.addEventListener('click', () => document.getElementById('scene-prompt')?.focus());
    document.getElementById('zoom-fit-btn')?.addEventListener('click', () => { this.zoom = null; this.fitCanvas(); });
    document.getElementById('zoom-100-btn')?.addEventListener('click', () => { this.zoom = 1.0; this.fitCanvas(); });
    document.getElementById('canvas-maximize-btn')?.addEventListener('click', () => this.toggleCanvasMaximize());
    document.getElementById('zoom-in-btn')?.addEventListener('click', () => this.changeZoom(1.2));
    document.getElementById('zoom-out-btn')?.addEventListener('click', () => this.changeZoom(1 / 1.2));
    this.surface.addEventListener('wheel', (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
        this.changeZoom(factor);
      }
    }, { passive: false });
    new ResizeObserver(() => this.fitCanvas()).observe(this.surface);
  }

  private connectThemeControls() {
    const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]');
    const apply = (theme: 'light' | 'dark') => {
      document.documentElement.dataset.theme = theme;
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    };
    apply(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const theme = button.dataset.themeChoice === 'dark' ? 'dark' : 'light';
        apply(theme);
        try { localStorage.setItem('stickman_studio_theme', theme); }
        catch { /* Theme switching remains usable when browser storage is unavailable. */ }
      });
    });
  }

  private connectDialog(buttonId: string, dialogId: string) {
    document.getElementById(buttonId)?.addEventListener('click', () => {
      (document.getElementById(dialogId) as HTMLDialogElement).showModal();
    });
  }

  private togglePanel(name: 'library' | 'inspector') {
    if (this.narrow.matches) {
      const opening = this.studio.dataset.mobilePanel !== name;
      this.closeMobilePanel();
      if (opening) {
        this.studio.dataset.mobilePanel = name;
        const scrim = this.studio.querySelector('.panel-scrim') as HTMLButtonElement;
        scrim.hidden = false;
        (this.studio.querySelector(name === 'library' ? '#asset-search-input' : '.inspector-tab') as HTMLElement)?.focus();
      }
    } else {
      const key = name === 'library' ? 'libraryOpen' : 'inspectorOpen';
      this.studio.dataset[key] = this.studio.dataset[key] === 'false' ? 'true' : 'false';
    }
    this.updatePanelButtons();
  }

  private closeMobilePanel() {
    delete this.studio.dataset.mobilePanel;
    (this.studio.querySelector('.panel-scrim') as HTMLButtonElement).hidden = true;
    this.updatePanelButtons();
  }

  private updatePanelButtons() {
    (['library', 'inspector'] as const).forEach((name) => {
      const key = name === 'library' ? 'libraryOpen' : 'inspectorOpen';
      const open = this.narrow.matches ? this.studio.dataset.mobilePanel === name : this.studio.dataset[key] !== 'false';
      document.getElementById(`${name}-toggle-btn`)?.setAttribute('aria-pressed', String(open));
    });
  }

  public showInspectorTab(name: 'properties' | 'rig' | 'layers') {
    (['properties', 'rig', 'layers'] as const).forEach((value) => {
      const active = name === value;
      const tab = document.getElementById(`${value}-tab`);
      if (tab) {
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      }
      const view = document.getElementById(`${value}-view`);
      if (view) {
        view.hidden = !active;
      }
    });
  }

  public syncScene(scene: SceneV2) {
    this.sceneWidth = scene.canvas.width;
    this.sceneHeight = scene.canvas.height;
    document.getElementById('canvas-dimensions')!.textContent = `${this.sceneWidth} × ${this.sceneHeight}`;
    let a = this.sceneWidth;
    let b = this.sceneHeight;
    while (b !== 0) [a, b] = [b, a % b];
    this.studio.querySelector('.canvas-ratio')!.textContent = `${this.sceneWidth / a}:${this.sceneHeight / a}`;
    document.getElementById('layers-count')!.textContent = String(scene.objects.length);
    const empty = scene.objects.length === 0 && scene.groups.length === 0 && ['white', 'bgWhite'].includes(scene.background.asset);
    (document.getElementById('canvas-empty') as HTMLElement).hidden = !empty;
    this.fitCanvas();
  }

  private fitScale(): number {
    const padding = window.matchMedia('(max-width: 640px)').matches ? 16 : 28;
    const availW = Math.max(60, this.surface.clientWidth - padding);
    const availH = Math.max(60, this.surface.clientHeight - padding);
    return Math.max(.05, Math.min(availW / this.sceneWidth, availH / this.sceneHeight));
  }

  private changeZoom(multiplier: number) {
    this.zoom = Math.min(3, Math.max(.1, (this.zoom ?? this.fitScale()) * multiplier));
    this.fitCanvas();
  }

  public toggleCanvasMaximize() {
    const isMax = this.studio.classList.toggle('canvas-maximized');
    const maxBtn = document.getElementById('canvas-maximize-btn');
    if (maxBtn) {
      maxBtn.setAttribute('title', isMax ? 'Oddiy ko‘rinishga qaytish' : 'Kengaytirilgan ko‘rinish');
      maxBtn.setAttribute('aria-label', isMax ? 'Oddiy ko‘rinishga qaytish' : 'Kengaytirilgan ko‘rinish');
      const useEl = maxBtn.querySelector('use');
      if (useEl) useEl.setAttribute('href', isMax ? '#i-compress' : '#i-expand');
    }
    this.zoom = null;
    requestAnimationFrame(() => this.fitCanvas());
  }

  private fitCanvas() {
    if (!this.surface.clientWidth || !this.surface.clientHeight) return;
    const scale = this.zoom ?? this.fitScale();
    const width = Math.round(this.sceneWidth * scale);
    const height = Math.round(this.sceneHeight * scale);
    const padding = window.matchMedia('(max-width: 640px)').matches ? 16 : 28;
    this.sheet.style.width = `${width}px`;
    this.sheet.style.height = `${height}px`;
    this.stage.style.width = `${width + padding}px`;
    this.stage.style.height = `${height + padding}px`;
    document.getElementById('zoom-value')!.textContent = `${Math.round(scale * 100)}%`;
    document.getElementById('zoom-in-btn')!.setAttribute('aria-label', `Kattalashtirish, hozir ${Math.round(scale * 100)} foiz`);
  }
}
