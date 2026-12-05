// ============================================================
// LOCAL AI CLIENT (PHASE 4 — STEP 2, 7, 19, 20)
// Configurable HTTP client interfacing with localhost AI servers
// (e.g. Ollama http://localhost:11434 or OpenAI-compatible local servers).
// NEVER sends source code. NO dynamic execution. DATA ONLY.
// ============================================================

import { AssetSpec } from './assetSpec';
import { validateAssetSpec } from './assetSpecValidator';

export interface AISettings {
  enabled: boolean;
  baseUrl: string;
  model: string;
  timeout: number;
}

export type AIConnectionStatus =
  | 'disabled'
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'no_model';

const STORAGE_KEY = 'stickman_ai_settings';

const DEFAULT_SETTINGS: AISettings = {
  enabled: false,
  baseUrl: 'http://localhost:11434',
  model: '',
  timeout: 20000,
};

class LocalAIClientManager {
  private settings: AISettings;
  private status: AIConnectionStatus = 'disabled';
  private availableModels: string[] = [];

  constructor() {
    this.settings = this.loadSettings();
    if (this.settings.enabled) {
      this.testConnection().catch(() => {});
    }
  }

  public getSettings(): AISettings {
    return { ...this.settings };
  }

  public saveSettings(newSettings: Partial<AISettings>) {
    this.settings = { ...this.settings, ...newSettings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    if (!this.settings.enabled) {
      this.status = 'disabled';
    } else {
      this.testConnection().catch(() => {});
    }
  }

  private loadSettings(): AISettings {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {}
    return { ...DEFAULT_SETTINGS };
  }

  public getStatus(): AIConnectionStatus {
    if (!this.settings.enabled) return 'disabled';
    return this.status;
  }

  public getAvailableModels(): string[] {
    return [...this.availableModels];
  }

  /** Test HTTP Connection to Local Server */
  public async testConnection(): Promise<{ connected: boolean; models: string[]; error?: string }> {
    if (!this.settings.enabled) {
      this.status = 'disabled';
      return { connected: false, models: [], error: 'Local AI is disabled' };
    }

    this.status = 'connecting';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
      // 1. Try Ollama API /api/tags
      const url = `${this.settings.baseUrl.replace(/\/$/, '')}/api/tags`;
      const resp = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);

      if (resp.ok) {
        const data = await resp.json();
        const models = Array.isArray(data.models) ? data.models.map((m: any) => m.name || m.model || String(m)) : [];
        this.availableModels = models;

        if (models.length > 0 && !this.settings.model) {
          this.settings.model = models[0];
          this.saveSettings({ model: models[0] });
        }

        this.status = models.length > 0 ? 'connected' : 'no_model';
        return { connected: true, models };
      }
    } catch (err) {
      clearTimeout(timer);
    }

    // 2. Try fallback /v1/models (OpenAI local compatible)
    try {
      const fallbackController = new AbortController();
      const fbTimer = setTimeout(() => fallbackController.abort(), 4000);
      const url = `${this.settings.baseUrl.replace(/\/$/, '')}/v1/models`;
      const resp = await fetch(url, { signal: fallbackController.signal });
      clearTimeout(fbTimer);

      if (resp.ok) {
        const data = await resp.json();
        const models = Array.isArray(data.data) ? data.data.map((m: any) => m.id) : [];
        this.availableModels = models;
        this.status = models.length > 0 ? 'connected' : 'no_model';
        return { connected: true, models };
      }
    } catch (err) {}

    this.status = 'disconnected';
    return { connected: false, models: [], error: 'Cannot connect to localhost server' };
  }

  /**
   * Request AssetSpec JSON from Local AI (STEP 7 & 19)
   */
  public async generateAssetSpec(concept: string, category = 'character', style = 'cartoon'): Promise<AssetSpec> {
    if (!this.settings.enabled) {
      throw new Error('Local AI is disabled. Enable Local AI in Settings.');
    }

    const systemPrompt = `You are a specialized 2D Vector Asset Generator for Stickman Studio.
Return a valid JSON AssetSpec object for the requested missing concept.
RETURN VALID JSON ONLY. DO NOT RETURN CODE. DO NOT RETURN MARKDOWN. DO NOT RETURN EXPLANATION.

Available Capabilities for Composition:
- Allowed Categories: character, prop, environment, equipment
- Allowed Base Types: humanoid, animal, simpleObject, equipment
- Allowed Body Types: basic, king, warrior, scientist, soldier
- Allowed Posings: stand, attackSword, holdSpear, celebrate, point, wave
- Allowed Expressions: neutral, confident, angry, happy, scared
- Allowed Clothing: armor, kingRobe, labCoat, shirt, cape, helmet
- Allowed Accessories: crystalSpike, horn, wing, gem, crown, cape (placements: head, shoulders, back, chest, hands)
- Allowed Props: sword, spear, shield, flask, book, crown

JSON Format Example:
{
  "name": "Crystal Dragon Knight",
  "category": "character",
  "baseType": "humanoid",
  "tags": ["knight", "crystal", "dragon", "armor"],
  "character": {
    "bodyType": "warrior",
    "defaultPose": "stand",
    "defaultExpression": "confident",
    "clothing": [{ "type": "armor", "color": "#1e293b" }],
    "accessories": [
      { "type": "crystalSpike", "placement": "shoulders", "count": 4, "color": "#38bdf8" },
      { "type": "horn", "placement": "head", "count": 2, "color": "#7dd3fc" }
    ],
    "props": [{ "type": "shield", "hand": "left", "color": "#0284c7" }]
  },
  "palette": {
    "primary": "#38bdf8",
    "secondary": "#e2e8f0",
    "outline": "#0f172a",
    "accent": "#a855f7"
  }
}`;

    const userPrompt = `Generate a structured AssetSpec JSON for missing asset: "${concept}". Category: "${category}". Style: "${style}".`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.settings.timeout);

    try {
      const url = `${this.settings.baseUrl.replace(/\/$/, '')}/api/generate`;
      const body = {
        model: this.settings.model || 'llama3',
        prompt: `${systemPrompt}\n\n${userPrompt}`,
        stream: false,
        format: 'json',
      };

      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!resp.ok) {
        throw new Error(`HTTP Error ${resp.status} from local AI server`);
      }

      const data = await resp.json();
      const rawText = data.response || data.text || (data.choices && data.choices[0]?.message?.content) || '';

      // Extract JSON string cleanly
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Local AI response did not contain a valid JSON object');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Validate AssetSpec strictly (STEP 6)
      const validation = validateAssetSpec(parsed);
      if (!validation.valid || !validation.spec) {
        throw new Error(`AssetSpec Validation failed: ${validation.errors.join(', ')}`);
      }

      return validation.spec;
    } catch (err: any) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        throw new Error(`Local AI generation timed out after ${this.settings.timeout / 1000}s`);
      }
      throw err;
    }
  }
}

export const LocalAIClient = new LocalAIClientManager();
