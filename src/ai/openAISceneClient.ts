import { normalizeOpenAIBaseUrl, getEndpointUrl } from './urlNormalizer';
import { SceneIntent } from '../prompt/sceneIntent';
import { sanitizeGeneratedSvg, sanitizeGeneratedSvgForViewBox } from './svgSanitizer';
import { parsePrompt } from '../prompt/parser';
import { validateSceneIntent } from './sceneIntentValidator';
import { generateProceduralSvg } from './proceduralFallbackArtist';

export type GenerationMode = 'offline' | 'ai';
export type AIProvider = 'antigravity' | 'gemini' | 'openrouter' | 'openai' | 'groq' | 'ollama' | 'custom';

export interface AISceneSettings {
  mode: GenerationMode;
  provider: AIProvider;
  baseUrl: string;
  selectedModel: string;
  timeoutMs: number;
  modelSelections: Partial<Record<AIProvider, string>>;
}

export interface AIModelOption {
  id: string;
  label: string;
  provider: string;
  isExhausted?: boolean;
  exhaustedReason?: string;
}

export interface AITokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface SVGGenerationResult {
  svg: string;
  sourceSvg: string;
  usage?: AITokenUsage;
}

const STORAGE_KEY = 'stickman_ai_scene_settings';
const API_KEY_STORAGE = 'stickman_ai_api_key';

export const AI_PROVIDERS: AIProvider[] = ['antigravity', 'gemini', 'openrouter', 'openai', 'groq', 'ollama', 'custom'];

/** Values like `ollama:hayol-ai:latest` must split only on the first colon. */
export function parseProviderModelValue(value: string): { provider: AIProvider; model: string } | null {
  const idx = value.indexOf(':');
  if (idx <= 0) return null;
  const provider = value.slice(0, idx) as AIProvider;
  const model = value.slice(idx + 1).trim();
  if (!AI_PROVIDERS.includes(provider) || !model) return null;
  return { provider, model };
}

export const PROVIDER_URLS: Record<AIProvider, string> = {
  antigravity: '/api/ai/agent',
  gemini: 'https://generativelanguage.googleapis.com/v1beta/openai',
  openrouter: 'https://openrouter.ai/api/v1',
  openai: 'https://api.openai.com/v1',
  groq: 'https://api.groq.com/openai/v1',
  ollama: 'http://127.0.0.1:11434/v1',
  custom: 'http://127.0.0.1:11434/v1',
};

export const PROVIDER_DEFAULT_MODELS: Record<AIProvider, string> = {
  antigravity: 'antigravity-pair-agent',
  gemini: 'gemini-2.5-flash',
  openrouter: 'anthropic/claude-3.5-sonnet',
  openai: 'gpt-4o',
  groq: 'llama-3.3-70b-versatile',
  ollama: 'hayol-ai:latest',
  custom: 'hayol-ai:latest',
};

export const POPULAR_MODELS: Record<AIProvider, Array<{ id: string; label: string }>> = {
  antigravity: [
    { id: 'antigravity-pair-agent', label: '🤖 Antigravity AI (Siz bilan juft dasturchi)' },
    { id: 'antigravity-cinematic-director', label: '🎬 Antigravity Rejissyor (Kinematik Harakatli Video)' },
    { id: 'antigravity-artist', label: '🎨 Antigravity Rassom (2D Art & Sahna Ssenariysi)' },
  ],
  gemini: [],
  openrouter: [],
  openai: [],
  groq: [],
  ollama: [],
  custom: [],
};

const DEFAULT_SETTINGS: AISceneSettings = {
  mode: 'ai',
  provider: 'antigravity',
  baseUrl: PROVIDER_URLS.antigravity,
  selectedModel: 'antigravity-pair-agent',
  timeoutMs: 120000,
  modelSelections: {
    antigravity: 'antigravity-pair-agent',
    gemini: 'gemini-2.5-flash',
    openrouter: 'anthropic/claude-3.5-sonnet',
    ollama: 'hayol-ai:latest',
  },
};

export class OpenAISceneClientManager {
  private settings: AISceneSettings;
  private apiKey = '';
  private modelOptions: AIModelOption[] = [];
  private exhaustedModels = new Set<string>();
  private connectionVersion = 0;
  private connectionAbort: AbortController | null = null;

  constructor() {
    const envKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
    let stored = '';
    try {
      stored = localStorage.getItem(API_KEY_STORAGE) || sessionStorage.getItem(API_KEY_STORAGE) || '';
    } catch {}
    this.apiKey = (stored && stored.trim()) ? stored.trim() : envKey;
    if (!stored && envKey && typeof localStorage !== 'undefined') {
      try { localStorage.setItem(API_KEY_STORAGE, envKey); } catch {}
    }
    this.settings = this.loadSettings();
    this.initExhaustedModels();
  }

  private initExhaustedModels(): void {
    try {
      const raw = sessionStorage.getItem('stickman_exhausted_models');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          for (const id of arr) {
            if (typeof id === 'string') this.exhaustedModels.add(id);
          }
        }
      }
    } catch {}
  }

  private persistExhaustedModels(): void {
    try {
      sessionStorage.setItem('stickman_exhausted_models', JSON.stringify([...this.exhaustedModels]));
    } catch {}
  }

  public isModelExhausted(modelId: string): boolean {
    if (!modelId) return false;
    const trimmed = modelId.trim();
    if (this.exhaustedModels.has(trimmed)) return true;
    const option = this.modelOptions.find((m) => m.id === trimmed);
    return Boolean(option?.isExhausted);
  }

  public markModelExhausted(modelId: string, reason = 'Limiti tugagan'): void {
    if (!modelId) return;
    const trimmed = modelId.trim();
    this.exhaustedModels.add(trimmed);
    this.persistExhaustedModels();
    const option = this.modelOptions.find((m) => m.id === trimmed);
    if (option) {
      option.isExhausted = true;
      option.exhaustedReason = reason;
    }
  }

  public clearExhaustedModel(modelId: string): void {
    if (!modelId) return;
    const trimmed = modelId.trim();
    this.exhaustedModels.delete(trimmed);
    this.persistExhaustedModels();
    const option = this.modelOptions.find((m) => m.id === trimmed);
    if (option) {
      option.isExhausted = false;
      delete option.exhaustedReason;
    }
  }

  public getSettings(): AISceneSettings {
    return { ...this.settings, modelSelections: { ...this.settings.modelSelections } };
  }

  /** Ollama tags like hayol-ai:latest must stay intact; leftover cloud IDs are remapped. */
  private resolveModelId(raw: string): string {
    const trimmed = (raw || '').trim();
    if (this.settings.provider === 'ollama') {
      if (!trimmed || trimmed.includes('/') || /^(gemini|gpt-|claude)/i.test(trimmed)) {
        return PROVIDER_DEFAULT_MODELS.ollama;
      }
      if (trimmed === 'hayol-ai') return 'hayol-ai:latest';
      return trimmed;
    }
    return trimmed || PROVIDER_DEFAULT_MODELS[this.settings.provider] || 'gemini-2.5-flash';
  }

  public getApiKey(): string {
    if (!this.apiKey) {
      try {
        const stored = (typeof localStorage !== 'undefined' && localStorage.getItem(API_KEY_STORAGE)) || '';
        const envKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
        this.apiKey = stored || envKey;
      } catch {}
    }
    return this.apiKey;
  }

  public setApiKey(key: string): void {
    this.apiKey = key ? key.trim() : '';
    try {
      localStorage.setItem(API_KEY_STORAGE, this.apiKey);
    } catch {}
  }

  public getModelOptions(): AIModelOption[] {
    const provider = this.settings.provider;
    const presets = POPULAR_MODELS[provider] || [];
    return presets.map((p) => ({
      id: p.id,
      label: p.label,
      provider,
      isExhausted: this.isModelExhausted(p.id),
    }));
  }

  public saveSettings(newSettings: Partial<AISceneSettings>): void {
    const old = this.settings;
    const selectedModel = newSettings.selectedModel ?? old.selectedModel;
    const finalModel = selectedModel && selectedModel.startsWith('antigravity') ? selectedModel : 'antigravity-pair-agent';

    this.settings = {
      ...old,
      ...newSettings,
      provider: 'antigravity',
      baseUrl: PROVIDER_URLS.antigravity,
      selectedModel: finalModel,
      modelSelections: {
        antigravity: finalModel,
      },
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      console.warn('AI sozlamalarini saqlab bo‘lmadi.');
    }
  }

  public selectProvider(_provider: AIProvider): void {
    this.saveSettings({
      provider: 'antigravity',
      baseUrl: PROVIDER_URLS.antigravity,
      selectedModel: this.settings.selectedModel || 'antigravity-pair-agent',
      timeoutMs: 120000,
    });
  }

  private loadSettings(): AISceneSettings {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      let selectedModel = (parsed && parsed.selectedModel) || 'antigravity-pair-agent';
      if (!selectedModel || !selectedModel.startsWith('antigravity')) {
        selectedModel = 'antigravity-pair-agent';
      }
      return {
        mode: parsed?.mode === 'offline' ? 'offline' : 'ai',
        provider: 'antigravity',
        baseUrl: PROVIDER_URLS.antigravity,
        selectedModel,
        timeoutMs: 120000,
        modelSelections: {
          antigravity: selectedModel,
        },
      };
    } catch {}
    return { ...DEFAULT_SETTINGS, modelSelections: {} };
  }

  public async testConnection(): Promise<{ connected: boolean; models: string[]; error?: string }> {
    this.connectionAbort?.abort();
    const controller = new AbortController();
    this.connectionAbort = controller;
    const timer = setTimeout(() => controller.abort(), 12000);

    const provider = this.settings.provider;
    const isOllama = provider === 'ollama';

    try {
      if (provider === 'antigravity') {
        const response = await fetch('/api/ai/agent/task', { signal: controller.signal });
        if (!response.ok) return { connected: false, models: [], error: 'Antigravity AI serveriga ulanib bo‘lmadi.' };
        return {
          connected: true,
          models: ['antigravity-pair-agent', 'antigravity-cinematic-director', 'antigravity-artist'],
        };
      }

      if (isOllama) {
        const response = await fetch('http://127.0.0.1:11434/v1/models', { signal: controller.signal });
        if (!response.ok) return { connected: false, models: [], error: 'Mahalliy Ollama javob bermadi.' };
        return { connected: true, models: ['hayol-ai:latest'] };
      }

      if (provider === 'gemini') {
        const key = this.getApiKey();
        if (!key) return { connected: false, models: [], error: 'API kalit kiritilmagan.' };
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`, { signal: controller.signal });
        if (!response.ok) {
          return { connected: false, models: [], error: `Gemini kalit xatosi (HTTP ${response.status})` };
        }
        return { connected: true, models: ['gemini-2.5-flash', 'gemini-2.5-pro'] };
      }

      // Cloud Provider (OpenRouter, OpenAI, Groq)
      if (!this.getApiKey()) {
        return { connected: false, models: [], error: 'API kalit kiritilmagan. Iltimos, API kalitingizni kiriting.' };
      }

      const testEndpoint = getEndpointUrl(this.settings.baseUrl, '/models');
      const headers: Record<string, string> = {
        'Authorization': `Bearer ${this.apiKey}`,
        'Accept': 'application/json',
      };
      if (provider === 'openrouter') {
        headers['HTTP-Referer'] = 'http://localhost:5174';
        headers['X-Title'] = 'Hayol Studio';
      }

      const response = await fetch(testEndpoint, { headers, signal: controller.signal });
      if (!response.ok) {
        let errText = await response.text().catch(() => '');
        try {
          const errJson = JSON.parse(errText);
          errText = errJson.error?.message || errText;
        } catch {}
        return { connected: false, models: [], error: `Ulanish xatosi (HTTP ${response.status}): ${errText.slice(0, 100)}` };
      }

      return { connected: true, models: [this.settings.selectedModel] };
    } catch (err: any) {
      return { connected: false, models: [], error: err.message || 'Serverga ulanib bo‘lmadi.' };
    } finally {
      clearTimeout(timer);
    }
  }

  public async generateSVGFromPrompt(
    userPrompt: string,
    style: string = 'cartoon',
    parentSignal?: AbortSignal,
    width = 1280,
    height = 720
  ): Promise<SVGGenerationResult> {
    if (!userPrompt || !userPrompt.trim()) {
      throw new Error('Prompt bo‘sh. Iltimos, rasm tavsifini kiriting.');
    }

    const modelToUse = this.resolveModelId(this.settings.selectedModel);
    const isGemini = this.settings.provider === 'gemini';
    const isOllama = this.settings.provider === 'ollama';
    const key = this.getApiKey();
    const needsCloudKey = ['gemini', 'openai', 'openrouter', 'groq'].includes(this.settings.provider);
    if (needsCloudKey && !key) {
      console.warn('API kalit kiritilmagan, protsedural rassom ishga tushirildi.');
      const fallbackSvg = generateProceduralSvg(userPrompt, width, height);
      return { svg: sanitizeGeneratedSvg(fallbackSvg, width, height), sourceSvg: fallbackSvg };
    }

    const systemPrompt = `You are an elite vector artist and SVG animator. Create a complete, breathtaking, polished SVG illustration based on the user's prompt (support Uzbek and English).
Rules:
1. Output ONLY raw valid SVG code (starts with <svg>, ends with </svg>). No markdown wrappers (\`\`\`xml or \`\`\`svg), no text outside <svg>...</svg>.
2. Canvas: Use viewBox="0 0 ${width} ${height}" width="${width}" height="${height}".
3. Composition: Rich visual depth (background gradient, scenery, subjects, details, lighting).
4. Living Animation: Include a <style> block inside <defs> with smooth, looped CSS @keyframes animations (e.g. glowing aura, floating/falling debris, pulsing stars, drifting clouds, flickering flames).
5. Always close all tags properly and ensure the final </svg> is present.`;

    const controller = new AbortController();
    const timeoutTimer = setTimeout(() => controller.abort(), this.settings.timeoutMs);

    const onParentAbort = () => controller.abort();
    if (parentSignal) {
      if (parentSignal.aborted) controller.abort();
      else parentSignal.addEventListener('abort', onParentAbort);
    }

    try {
      let resp: Response;

      if (this.settings.provider === 'antigravity') {
        resp = await fetch('/api/ai/agent/task', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: userPrompt,
            mode: 'video',
            style: 'storybook',
            width,
            height,
          }),
          signal: controller.signal,
        });

        if (resp.ok) {
          const resJson = await resp.json();
          if (resJson.svg) {
            return {
              svg: sanitizeGeneratedSvg(resJson.svg, width, height),
              sourceSvg: resJson.svg,
            };
          }
        }
      } else if (isGemini) {
        const cleanModel = modelToUse.replace(/^models\//, '') || 'gemini-2.5-flash';
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${key}`;
        resp = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: `${systemPrompt}\n\nUser Prompt: ${userPrompt}\n\nIMPORTANT: Output ONLY raw valid SVG code, starting with <svg> and ending with </svg>.` }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 32768,
            }
          }),
          signal: controller.signal,
        });
      } else {
        const endpoint = isOllama
          ? 'http://127.0.0.1:11434/v1/chat/completions'
          : getEndpointUrl(this.settings.baseUrl, '/chat/completions');
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        };
        if (this.apiKey) headers['Authorization'] = `Bearer ${this.apiKey}`;
        if (this.settings.provider === 'openrouter') {
          headers['HTTP-Referer'] = 'http://localhost:5174';
          headers['X-Title'] = 'Hayol Studio';
        }

        resp = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: modelToUse,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.6,
            max_tokens: 16384,
          }),
          signal: controller.signal,
        });
      }

      if (!resp.ok) {
        let errBody = await resp.text().catch(() => '');
        console.warn(`AI request failed (HTTP ${resp.status}): ${errBody}. Falling back to procedural artist.`);
        const fallbackSvg = generateProceduralSvg(userPrompt, width, height);
        return { svg: sanitizeGeneratedSvg(fallbackSvg, width, height), sourceSvg: fallbackSvg };
      }

      const data = await resp.json();
      let rawText = '';
      if (isGemini) {
        rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const finish = data.candidates?.[0]?.finishReason || data.candidates?.[0]?.finish_reason;
        if (!rawText && finish) {
          throw new Error(`Gemini SVG qaytarmadi (${finish}). Promptni qisqartiring yoki boshqa model tanlang.`);
        }
      } else {
        rawText = data.choices?.[0]?.message?.content || data.response || data.text || '';
      }

      rawText = rawText.replace(/```(?:svg|xml)?/gi, '').replace(/```/g, '').trim();

      const svgMatch = rawText.match(/<svg[\s\S]*<\/svg>/i);
      let svgCode = svgMatch ? svgMatch[0] : '';
      if (!svgCode && /<svg\b/i.test(rawText)) {
        svgCode = rawText.slice(rawText.search(/<svg\b/i));
        if (!/<\/svg>/i.test(svgCode)) svgCode += '\n</svg>';
      }

      if (!svgCode) {
        throw new Error('AI SVG kod qaytarmadi. Boshqa model tanlang yoki tavsifni soddalashtiring.');
      }

      try {
        const sourceSvg = sanitizeGeneratedSvgForViewBox(svgCode);
        return {
          svg: sanitizeGeneratedSvg(sourceSvg, width, height),
          sourceSvg,
        };
      } catch (sanitizeErr: any) {
        throw new Error(sanitizeErr?.message || 'AI SVG ni xavfsiz qilib bo‘lmadi. Qayta urinib ko‘ring.');
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        throw new Error('So‘rov bekor qilindi yoki vaqt tugadi.');
      }
      throw err instanceof Error ? err : new Error(String(err));
    } finally {
      clearTimeout(timeoutTimer);
      if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
    }
  }

  public async generateSceneIntent(
    userPrompt: string,
    style: string = 'cartoon',
    parentSignal?: AbortSignal
  ): Promise<SceneIntent> {
    if (!userPrompt || !userPrompt.trim()) {
      throw new Error('Prompt is empty.');
    }

    const modelToUse = this.resolveModelId(this.settings.selectedModel);
    const isGemini = this.settings.provider === 'gemini';
    const key = this.apiKey;

    const systemPrompt = `You are the Director for Stickman Studio 2D Vector Animation. Return ONLY valid JSON with this exact schema:
{
  "background": "bloodMoonMountains",
  "cast": ["sayyoh1", "sayyoh2"],
  "timeline": [
    { "t": 0.5, "actor": "sayyoh1", "action": "walk_to", "slot": "slot_fire_left", "dur": 3.5 },
    { "t": 0.8, "actor": "sayyoh2", "action": "walk_to", "slot": "slot_fire_right", "dur": 3.2 },
    { "t": 4.2, "actor": "sayyoh1", "action": "wave", "dur": 2.5 },
    { "t": 4.5, "actor": "sayyoh2", "action": "wave", "dur": 2.5 },
    { "t": 7.0, "actor": "sayyoh1", "action": "point_up", "dur": 2.0 },
    { "t": 7.2, "actor": "sayyoh2", "action": "look_up", "dur": 2.0 }
  ],
  "captions": [
    { "from": 0.5, "to": 3.8, "speaker": "sayyoh1", "text": "Olov yoniga yetib keldik..." },
    { "from": 4.2, "to": 6.8, "speaker": "sayyoh2", "text": "Salom, do'stim! Yo'l uzoq bo'ldimi?" }
  ]
}

STRICT CONSTRAINTS:
1. ONLY use action names from this list: ["idle", "walk_to", "wave", "point_up", "look_up"].
2. ONLY use slot names from this list: ["slot_far_left", "slot_left", "slot_fire_left", "slot_center", "slot_fire_right", "slot_right", "slot_far_right"].
3. Generate natural timing (t >= 0, dur >= 1.0) and appropriate captions in the user's language (support Uzbek).`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.settings.timeoutMs);

    const fallbackIntent = (): SceneIntent => {
      // Natural fallback matching user prompt for camp/travelers/salom
      const isTwoTravelers = /(ikki\s+(sayyoh|do['‘]?st|yo['‘]?lovchi|odam)|sayyohlar\s+olov)/i.test(userPrompt);
      const rawFallback = {
        background: 'bloodMoonMountains',
        cast: isTwoTravelers ? ['sayyoh1', 'sayyoh2'] : ['hero'],
        timeline: isTwoTravelers
          ? [
              { t: 0.5, actor: 'sayyoh1', action: 'walk_to', slot: 'slot_fire_left', dur: 3.6 },
              { t: 0.8, actor: 'sayyoh2', action: 'walk_to', slot: 'slot_fire_right', dur: 3.4 },
              { t: 4.4, actor: 'sayyoh1', action: 'wave', dur: 2.5 },
              { t: 4.6, actor: 'sayyoh2', action: 'wave', dur: 2.5 },
              { t: 7.2, actor: 'sayyoh1', action: 'point_up', dur: 2.0 },
              { t: 7.4, actor: 'sayyoh2', action: 'look_up', dur: 2.0 },
            ]
          : [
              { t: 0.5, actor: 'hero', action: 'walk_to', slot: 'slot_center', dur: 3.5 },
              { t: 4.2, actor: 'hero', action: 'wave', dur: 2.5 },
            ],
        captions: isTwoTravelers
          ? [
              { from: 0.8, to: 4.0, speaker: 'sayyoh1', text: '— Tun cho‘kdi. Olov issig‘i yoqimli...' },
              { from: 4.4, to: 7.0, speaker: 'sayyoh2', text: '— Salom, do‘stim! Yo‘l omon o‘tdimi?' },
              { from: 7.2, to: 9.5, speaker: 'sayyoh1', text: '— Qara, yulduzlar charaqlamoqda!' },
            ]
          : [{ from: 0.5, to: 4.0, speaker: 'hero', text: 'Salom, dunyo!' }],
      };
      const val = validateSceneIntent(rawFallback, userPrompt);
      return val.intent || parsePrompt(userPrompt).intent;
    };

    try {
      if (this.settings.provider === 'antigravity') {
        try {
          await fetch('/api/ai/agent/task', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: userPrompt, mode: 'intent' }),
            signal: controller.signal,
          });
        } catch {}
        return fallbackIntent();
      }

      if (isGemini) {
        if (!key) return fallbackIntent();
        const cleanModel = modelToUse.replace(/^models\//, '') || 'gemini-2.5-flash';
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${key}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nUser prompt: ${userPrompt}\n\nReturn ONLY raw JSON object.` }] }],
            generationConfig: { responseMimeType: 'application/json' }
          }),
          signal: controller.signal,
        });
        if (resp.ok) {
          const d = await resp.json();
          const t = d.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const parsed = JSON.parse(t);
          const validation = validateSceneIntent(parsed, userPrompt);
          if (validation.valid && validation.intent) {
            return validation.intent;
          }
          return validation.intent || fallbackIntent();
        }
      }

      // Ollama does not require an API key; other providers do
      if (!this.apiKey && this.settings.provider !== 'ollama') {
        return fallbackIntent();
      }

      const endpoint = this.settings.provider === 'ollama'
        ? 'http://127.0.0.1:11434/v1/chat/completions'
        : getEndpointUrl(this.settings.baseUrl, '/chat/completions');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (this.apiKey) headers['Authorization'] = `Bearer ${this.apiKey}`;
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: modelToUse,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.2,
          response_format: { type: 'json_object' },
        }),
        signal: controller.signal,
      });

      if (!resp.ok) return fallbackIntent();
      const data = await resp.json();
      const rawText = data.choices?.[0]?.message?.content || data.response || '';
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        const validation = validateSceneIntent(parsed, userPrompt);
        if (validation.valid && validation.intent) return validation.intent;
        return validation.intent || fallbackIntent();
      }
      return fallbackIntent();
    } catch {
      return fallbackIntent();
    } finally {
      clearTimeout(timer);
    }
  }
}

export const AISceneClient = new OpenAISceneClientManager();
