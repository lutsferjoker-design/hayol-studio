import { AISceneClient, AIProvider, GenerationMode, POPULAR_MODELS, PROVIDER_DEFAULT_MODELS, parseProviderModelValue } from '../ai/openAISceneClient';

export interface AISettingsUICallbacks {
  onModeChange: (mode: GenerationMode) => void;
  onSettingsChange: () => void;
  onUseOfflineParser?: () => void;
}

export class AISettingsUI {
  private statusText = 'Hayol AI sozlamalari tayyor.';
  private statusType: 'success' | 'error' | 'warning' | 'info' = 'info';
  private isTesting = false;

  constructor(private container: HTMLElement, private callbacks: AISettingsUICallbacks) {
    document.getElementById('composer-model-select')?.addEventListener('change', (event) => {
      const val = (event.target as HTMLSelectElement).value;
      const parsed = parseProviderModelValue(val);
      if (parsed) {
        AISceneClient.selectProvider(parsed.provider);
        AISceneClient.saveSettings({ selectedModel: parsed.model, mode: 'ai' });
        this.render();
        this.callbacks.onSettingsChange();
        this.setStatus(`Faol provayder: ${parsed.provider.toUpperCase()}, Model: ${parsed.model}`, 'info');
      } else {
        this.selectModel(val);
      }
    });
  }

  public render(): void {
    const settings = AISceneClient.getSettings();

    this.container.innerHTML = `
      <div class="ai-settings-card"><div class="ai-settings-body">
        <div class="control-group">
          <label class="control-label">Yaratish usuli</label>
          <div class="mode-toggle-group">
            <button type="button" class="mode-btn" id="mode-offline-btn">Qoidalar · Internetsiz</button>
            <button type="button" class="mode-btn" id="mode-ai-btn">AI Rassom</button>
          </div>
          <span class="input-hint">Qoidalar tayyor personajlarni joylashtiradi. AI Rassom matndan yangi original san'at yaratadi.</span>
        </div>

        <div class="ai-config-fields">
          <!-- Antigravity AI Dedicated Provider Card -->
          <div class="control-group">
            <label>AI Tizimi</label>
            <div style="display:flex; align-items:center; gap:12px; padding:12px 16px; background:linear-gradient(135deg,rgba(99,102,241,0.22),rgba(139,92,246,0.15)); border:1px solid rgba(99,102,241,0.5); border-radius:10px;">
              <span style="font-size:2rem;">🤖</span>
              <div style="flex:1;">
                <div style="font-size:1rem; font-weight:700; color:#c7d2fe;">Antigravity AI (Siz bilan juft dasturchi)</div>
                <div style="font-size:0.8rem; color:#94a3b8; margin-top:2px;">Yagona faol AI. Prompt yozsangiz to‘g‘ridan-to‘g‘ri dasturchi agent qabul qiladi va sahnani tayyorlaydi.</div>
              </div>
              <span style="background:#10b981; color:#ffffff; font-size:0.75rem; font-weight:800; padding:4px 10px; border-radius:99px; box-shadow:0 0 10px rgba(16,185,129,0.35);">FAOL &amp; BEPUL</span>
            </div>
            <p class="input-hint" style="margin-top:8px; color:#38bdf8;">
              ✨ Qolgan samarasiz AI'lar olib tashlandi. Hech qanday API kalit yoki sozlash kerak emas!
            </p>
          </div>

          <!-- Model Selector -->
          <div class="control-group">
            <label for="ai-model-select">Faol Antigravity AI modeli</label>
            <div class="model-input-row">
              <select id="ai-model-select" class="input-select" style="flex:1;"></select>
              <button type="button" class="btn-secondary-sm" id="test-connection-btn">Ulanishni tekshirish</button>
            </div>
          </div>
        </div>

        <div class="ai-status-banner status-info" id="ai-status-banner" role="status"><span class="status-dot"></span><span class="status-msg"></span></div>
      </div></div>`;

    this.container.querySelector('#mode-offline-btn')?.classList.toggle('active', settings.mode === 'offline');
    this.container.querySelector('#mode-ai-btn')?.classList.toggle('active', settings.mode === 'ai');
    this.container.querySelector('.ai-config-fields')?.classList.toggle('disabled-panel', settings.mode !== 'ai');

    this.fillModels(this.container.querySelector<HTMLSelectElement>('#ai-model-select')!);

    const testBtn = this.container.querySelector<HTMLButtonElement>('#test-connection-btn');
    if (testBtn) {
      testBtn.disabled = this.isTesting;
      testBtn.textContent = this.isTesting ? 'Tekshirilmoqda...' : 'Ulanishni tekshirish';
    }

    this.updateStatusElement();
    this.attachEventListeners();
    this.renderComposerControls();
  }

  public setStatus(message: string, type: 'success' | 'error' | 'warning' | 'info'): void {
    this.statusText = message;
    this.statusType = type;
    this.updateStatusElement();
  }

  public refreshModelOptions(): void {
    const select = this.container.querySelector<HTMLSelectElement>('#ai-model-select');
    if (select) this.fillModels(select);
    this.renderComposerControls();
  }

  public async loadModels(): Promise<void> {
    if (this.isTesting) return;
    this.isTesting = true;
    this.setStatus('AI serveri bilan aloqa tekshirilmoqda...', 'info');
    this.render();

    const result = await AISceneClient.testConnection();
    this.isTesting = false;

    this.setStatus(
      result.connected
        ? `✅ Ulanish muvaffaqiyatli! (${AISceneClient.getSettings().selectedModel})`
        : `❌ Ulanish xatosi: ${result.error || 'Server javob bermadi.'}`,
      result.connected ? 'success' : 'error'
    );
    this.render();
  }

  private setMode(mode: GenerationMode): void {
    this.isTesting = false;
    AISceneClient.saveSettings({ mode });
    this.setStatus(mode === 'offline' ? 'Internetsiz rejim faol.' : 'AI rejimi faol.', 'info');
    this.render();
    this.callbacks.onModeChange(mode);
    if (mode === 'ai') void this.loadModels();
  }

  private selectProvider(provider: AIProvider): void {
    AISceneClient.selectProvider(provider);
    this.render();
    this.callbacks.onSettingsChange();
  }

  private selectModel(model: string): void {
    if (!model.trim()) return;
    const trimmed = model.trim();
    AISceneClient.saveSettings({ selectedModel: trimmed, mode: 'ai' });
    const select = this.container.querySelector<HTMLSelectElement>('#ai-model-select');
    if (select) this.fillModels(select);
    this.renderComposerControls();
    this.callbacks.onSettingsChange();
    this.setStatus(`Faol model: ${trimmed}`, 'info');
  }

  private fillModels(select: HTMLSelectElement): void {
    select.replaceChildren();
    const settings = AISceneClient.getSettings();
    const presets = POPULAR_MODELS[settings.provider] || [];

    for (const p of presets) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.label;
      if (p.id === settings.selectedModel) opt.selected = true;
      select.append(opt);
    }

    if (!presets.some((p) => p.id === settings.selectedModel) && settings.selectedModel) {
      const opt = document.createElement('option');
      opt.value = settings.selectedModel;
      opt.textContent = `⚙️ ${settings.selectedModel}`;
      opt.selected = true;
      select.append(opt);
    }
  }

  private fillComposerModels(select: HTMLSelectElement): void {
    select.replaceChildren();
    const settings = AISceneClient.getSettings();

    // 🤖 Antigravity AI — Yagona va Rasmiy AI Tizimi
    const antigravityGroup = document.createElement('optgroup');
    antigravityGroup.label = '🤖 Antigravity AI';

    const models = [
      { id: 'antigravity-pair-agent', label: '🤖 Antigravity AI (Siz bilan juft dasturchi)' },
      { id: 'antigravity-cinematic-director', label: '🎬 Antigravity Rejissyor (Kinematik Harakatli Video)' },
      { id: 'antigravity-artist', label: '🎨 Antigravity Rassom (2D Art & Ssenariy)' },
    ];

    for (const m of models) {
      const opt = document.createElement('option');
      opt.value = `antigravity:${m.id}`;
      opt.textContent = m.label;
      if (settings.selectedModel === m.id || (!settings.selectedModel && m.id === 'antigravity-pair-agent')) {
        opt.selected = true;
      }
      antigravityGroup.append(opt);
    }

    select.append(antigravityGroup);
  }

  private renderComposerControls(): void {
    const settings = AISceneClient.getSettings();
    const button = document.getElementById('open-ai-settings-btn');
    if (button) button.dataset.mode = settings.mode;

    const label = document.getElementById('composer-engine-label');
    if (label) {
      label.textContent = settings.mode === 'offline'
        ? 'Internetsiz'
        : '🤖 Antigravity AI';
    }

    const select = document.getElementById('composer-model-select') as HTMLSelectElement | null;
    if (select) {
      select.hidden = false;
      select.disabled = this.isTesting;
      this.fillComposerModels(select);
      select.title = `Antigravity AI: ${settings.selectedModel}`;
    }
  }

  private updateStatusElement(): void {
    const banner = this.container.querySelector('#ai-status-banner');
    if (banner) banner.className = `ai-status-banner status-${this.statusType}`;
    const message = this.container.querySelector('.status-msg');
    if (message) message.textContent = this.statusText;
  }

  private attachEventListeners(): void {
    this.container.querySelector('#mode-offline-btn')?.addEventListener('click', () => this.setMode('offline'));
    this.container.querySelector('#mode-ai-btn')?.addEventListener('click', () => this.setMode('ai'));

    this.container.querySelector<HTMLSelectElement>('#ai-provider-select')?.addEventListener('change', (e) => {
      this.selectProvider((e.target as HTMLSelectElement).value as AIProvider);
    });

    this.container.querySelector<HTMLSelectElement>('#ai-model-select')?.addEventListener('change', (e) => {
      this.selectModel((e.target as HTMLSelectElement).value);
    });

    this.container.querySelector('#test-connection-btn')?.addEventListener('click', () => {
      void this.loadModels();
    });
  }
}
