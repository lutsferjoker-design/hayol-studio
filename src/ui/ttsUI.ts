// ============================================================================
// TEXT-TO-SPEECH (TTS) UI CONTROLLER — MICROSOFT EDGE NEURAL TTS
// Features:
// 1. ⚡ Microsoft Edge Neural: Instant cloud neural voices (Adam ElevenLabs, Madina, Sardor)
//    with fine-grained emotional modulation, pitch/rate controls, and breathing pauses.
// 2. Automated Character Lip-Sync & Jaw Physics for on-stage characters.
// ============================================================================

import { AudioLipSyncManager } from '../core/audioLipSync';

export interface TTSVoiceOption {
  id: string;
  name: string;
  code: string;
  desc: string;
  lang: string;
  gender: 'male' | 'female';
}

export interface TTSEmotionOption {
  id: string;
  name: string;
  icon: string;
  pitch: string;
  rate: string;
  volume: string;
  recommendedVoice: string;
  desc: string;
}

export const DEFAULT_TTS_VOICES: TTSVoiceOption[] = [
  { id: 'adam', name: 'Adam (ElevenLabs)', code: 'en-US-BrianNeural', desc: '🌟 ASOSIY HIKOYACHI — Jonli, samimiy va do‘stona (Engaging, Friendly & Bright)', lang: 'en-US', gender: 'male' },
  { id: '1', name: 'Ava', code: 'en-US-AvaNeural', desc: '🌟 Eng jonli ayol ovozi (Expressive, Caring, Natural)', lang: 'en-US', gender: 'female' },
  { id: '2', name: 'Andrew', code: 'en-US-AndrewNeural', desc: '🌟 Issiq va ishonchli erkak (Warm, Authentic, Confident)', lang: 'en-US', gender: 'male' },
  { id: '3', name: 'Emma', code: 'en-US-EmmaNeural', desc: 'Quvnoq va jonli ayol (Cheerful, Animated)', lang: 'en-US', gender: 'female' },
  { id: '4', name: 'Brian', code: 'en-US-BrianNeural', desc: 'Samimiy va do‘stona erkak (Casual, Friendly)', lang: 'en-US', gender: 'male' },
  { id: '5', name: 'Ana', code: 'en-US-AnaNeural', desc: 'Talaba qiz (Yosh qiz - Cute student)', lang: 'en-US', gender: 'female' },
  { id: '6', name: 'Eric', code: 'en-US-EricNeural', desc: 'Talaba yigit (Yosh yigit - Student)', lang: 'en-US', gender: 'male' },
  { id: '7', name: 'Christopher', code: 'en-US-ChristopherNeural', desc: 'Hikoyachi / Detektiv (Jiddiy erkak - Storyteller)', lang: 'en-US', gender: 'male' },
  { id: '8', name: 'Guy', code: 'en-US-GuyNeural', desc: 'Ehtirosli erkak ovozi (Passionate)', lang: 'en-US', gender: 'male' },
  { id: '9', name: 'Jenny', code: 'en-US-JennyNeural', desc: 'Standart do‘stona ayol (Friendly, Soft)', lang: 'en-US', gender: 'female' },
  { id: '10', name: 'Aria', code: 'en-US-AriaNeural', desc: 'Pozitiv va yoqimli ayol (Positive, Confident)', lang: 'en-US', gender: 'female' },
  { id: '11', name: 'Roger', code: 'en-US-RogerNeural', desc: 'Bosiq hikoyachi / Qariya (Older Male - Calm)', lang: 'en-US', gender: 'male' },
  { id: '12', name: 'Michelle', code: 'en-US-MichelleNeural', desc: 'Rasmiy ayol / Ekspert (Professional)', lang: 'en-US', gender: 'female' },
  { id: '13', name: 'Steffan', code: 'en-US-SteffanNeural', desc: 'Dramatik / Sirli erkak (Dramatic, Dark)', lang: 'en-US', gender: 'male' },
  { id: '14', name: 'Madina', code: 'uz-UZ-MadinaNeural', desc: '🇺🇿 O‘zbek ayol ovozi (Uzbek Female)', lang: 'uz-UZ', gender: 'female' },
  { id: '15', name: 'Sardor', code: 'uz-UZ-SardorNeural', desc: '🇺🇿 O‘zbek erkak ovozi (Uzbek Male)', lang: 'uz-UZ', gender: 'male' },
];

export const TTS_EMOTIONS: TTSEmotionOption[] = [
  { id: 'adam_narrator', name: 'Hikoyachi (Adam)', icon: '🌟', pitch: '+0Hz', rate: '+4%', volume: '+5%', recommendedVoice: 'adam', desc: 'ElevenLabs Adam uslubi: jonli, do‘stona va qisqa tabiiy pauzalar bilan (uzoq zerikarli pauzasiz).' },
  { id: 'neutral', name: 'Oddiy / Tabiiy', icon: '😐', pitch: '+0Hz', rate: '+0%', volume: '+0%', recommendedVoice: 'adam', desc: 'Sokin, tabiiy va erkin suhbat ohangi.' },
  { id: 'fearful', name: 'Qo‘rquv / Vahima', icon: '😱', pitch: '+8Hz', rate: '+4%', volume: '+10%', recommendedVoice: '1', desc: 'Qaltiroq, nafas qisishi va xavf-xatardagi hayajonli ohang.' },
  { id: 'whisper', name: 'Pichirlash / Sirli', icon: '🤫', pitch: '-6Hz', rate: '-12%', volume: '-15%', recommendedVoice: '1', desc: 'Sokin, maxfiy va sirli shivirlash ohangi.' },
  { id: 'cheerful', name: 'Hayajon / Xursandlik', icon: '😃', pitch: '+6Hz', rate: '+8%', volume: '+10%', recommendedVoice: '3', desc: 'Quvnoq, xursand va jonli kayfiyat.' },
  { id: 'sad', name: 'Qayg‘u / Xafalik', icon: '😢', pitch: '-8Hz', rate: '-14%', volume: '-10%', recommendedVoice: '1', desc: 'G‘amgin, og‘ir va mahzun ovoz tebranishi.' },
  { id: 'angry', name: 'Jahldor / Qat’iy', icon: '😡', pitch: '-3Hz', rate: '+10%', volume: '+20%', recommendedVoice: '2', desc: 'G‘azablangan, keskin va talabchan jarang.' },
  { id: 'detective', name: 'Detektiv / Tergov', icon: '🕵️', pitch: '-3Hz', rate: '-8%', volume: '+5%', recommendedVoice: '2', desc: 'Kinolardagi sirli, chuqur va bosiq tergov ohangi.' },
];

export class TTSUI {
  private container: HTMLElement;
  private audioLipSync: AudioLipSyncManager;

  // Microsoft Edge Settings
  private voices: TTSVoiceOption[] = DEFAULT_TTS_VOICES;
  private selectedVoiceId: string = 'adam';
  private selectedEmotionId: string = 'adam_narrator';
  private selectedRate: string = '+4%';
  private selectedPitch: string = '+0Hz';
  private selectedVolume: string = '+5%';

  // Playback & State
  private isGenerating: boolean = false;
  private lastAudioUrl: string | null = null;
  private lastAudioBlob: Blob | null = null;
  private bgAudio: HTMLAudioElement | null = null;
  private isBgPlaying: boolean = false;

  constructor(container: HTMLElement, audioLipSync?: AudioLipSyncManager) {
    this.container = container;
    this.audioLipSync = audioLipSync || new AudioLipSyncManager();
    this.loadPersistedSettings();
    this.render();
    this.fetchVoices();
    this.fetchChapterText();
  }

  private loadPersistedSettings(): void {
    try {
      const savedVoice = localStorage.getItem('hayol_tts_voice');
      if (savedVoice) this.selectedVoiceId = savedVoice;
      const savedEmotion = localStorage.getItem('hayol_tts_emotion');
      if (savedEmotion) this.selectedEmotionId = savedEmotion;
      const savedRate = localStorage.getItem('hayol_tts_rate');
      if (savedRate) this.selectedRate = savedRate;
      const savedPitch = localStorage.getItem('hayol_tts_pitch');
      if (savedPitch) this.selectedPitch = savedPitch;
      const savedVol = localStorage.getItem('hayol_tts_vol');
      if (savedVol) this.selectedVolume = savedVol;
    } catch {}
  }

  private saveSettings(): void {
    try {
      localStorage.setItem('hayol_tts_voice', this.selectedVoiceId);
      localStorage.setItem('hayol_tts_emotion', this.selectedEmotionId);
      localStorage.setItem('hayol_tts_rate', this.selectedRate);
      localStorage.setItem('hayol_tts_pitch', this.selectedPitch);
      localStorage.setItem('hayol_tts_vol', this.selectedVolume);
    } catch {}
  }

  private async fetchVoices(): Promise<void> {
    try {
      const res = await fetch('/api/ai/tts/voices');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.voices) && data.voices.length > 0) {
          this.voices = data.voices;
          this.updateVoiceSelect();
        }
      }
    } catch {}
  }

  private async fetchChapterText(): Promise<void> {
    try {
      const res = await fetch('/api/ai/tts/chapter');
      if (res.ok) {
        const data = await res.json();
        if (data.text) {
          const textarea = this.container.querySelector<HTMLTextAreaElement>('#tts-text-input');
          if (textarea && !textarea.value.trim()) {
            textarea.value = data.text;
            this.updateCharCount();
          }
        }
      }
    } catch {}
  }

  public render(): void {
    this.container.innerHTML = `
      <div class="tts-card" style="display:flex; flex-direction:column; gap:12px; padding:2px;">

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- MICROSOFT EDGE NEURAL (FAST & EMOTIONS)                            -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div id="tts-panel-edge" style="display:flex; flex-direction:column; gap:12px;">
          <!-- Adam ElevenLabs background audio card -->
          <div style="background:linear-gradient(135deg, rgba(30,58,138,0.35), rgba(15,23,42,0.85)); border:1px solid rgba(59,130,246,0.45); border-radius:10px; padding:10px 12px; display:flex; flex-direction:column; gap:6px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:1.4rem;">🎙️</span>
                <div>
                  <strong style="color:#60a5fa; font-size:0.88rem; display:block;">
                    Adam (ElevenLabs) — Asosiy Hikoyachi & Fon Ovoz
                  </strong>
                  <span style="font-size:0.72rem; color:#cbd5e1; display:block;">
                    Engaging, Friendly & Bright · Qisqa pauzalar bilan (nol zerikarli jimlik)
                  </span>
                </div>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                <button
                  type="button"
                  id="tts-bg-narrator-btn"
                  class="btn-primary-sm"
                  style="background:#2563eb; color:#fff; font-size:0.78rem; padding:5px 10px; border-radius:6px; font-weight:700; cursor:pointer;"
                >
                  ▶️ Fon Hikoyasi
                </button>
                <button
                  type="button"
                  id="tts-set-adam-default-btn"
                  class="btn-secondary-sm"
                  style="font-size:0.72rem; padding:4px 6px; border-radius:6px;"
                  title="Adam ovozini birlamchi qilib tanlash"
                >
                  Tanlash
                </button>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px; font-size:0.72rem; color:#94a3b8; background:rgba(0,0,0,0.3); padding:4px 8px; border-radius:6px;">
              <span>🔊 Balandlik:</span>
              <input type="range" id="tts-bg-volume-slider" min="0" max="1" step="0.05" value="0.75" style="flex:1; accent-color:#38bdf8; height:4px; cursor:pointer;">
              <label style="display:flex; align-items:center; gap:4px; cursor:pointer; color:#e2e8f0;">
                <input type="checkbox" id="tts-bg-loop-check" checked>
                <span>🔁 Davomiy</span>
              </label>
            </div>
          </div>

          <!-- Emotion Presets -->
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
              <label style="font-weight:700; font-size:0.8rem; color:#f1f5f9; text-transform:uppercase; letter-spacing:0.04em;">
                Emotsiya / His-tuyg‘u:
              </label>
              <span id="tts-emotion-desc" style="font-size:0.73rem; color:#94a3b8; font-style:italic;">
                ${TTS_EMOTIONS.find((e) => e.id === this.selectedEmotionId)?.desc || ''}
              </span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:5px;">
              ${TTS_EMOTIONS.map((emo) => `
                <button
                  type="button"
                  class="tts-emotion-btn ${this.selectedEmotionId === emo.id ? 'active' : ''}"
                  data-emotion-id="${emo.id}"
                  style="display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:6px; font-size:0.78rem; font-weight:600; cursor:pointer; transition:all 0.15s ease; border:1px solid ${this.selectedEmotionId === emo.id ? '#3b82f6' : '#334155'}; background:${this.selectedEmotionId === emo.id ? 'rgba(59,130,246,0.25)' : '#0f172a'}; color:${this.selectedEmotionId === emo.id ? '#60a5fa' : '#94a3b8'};"
                >
                  <span>${emo.icon}</span>
                  <span>${emo.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Voice & Fine-Tuning Grid -->
          <div style="display:grid; grid-template-columns: 1.5fr 1fr; gap:10px; background:#0b1329; border:1px solid #1e293b; border-radius:8px; padding:10px;">
            <div class="control-group" style="margin:0;">
              <label for="tts-voice-select" style="font-weight:600; font-size:0.8rem; margin-bottom:4px; display:block; color:#e2e8f0;">
                Ovoz personaji
              </label>
              <select id="tts-voice-select" class="input-select" style="width:100%; padding:7px 9px; border-radius:6px; background:#0f172a; border:1px solid #334155; color:#f8fafc; font-size:0.82rem;">
                ${this.renderVoiceOptions()}
              </select>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
              <div class="control-group" style="margin:0;">
                <label for="tts-rate-select" style="font-weight:600; font-size:0.78rem; margin-bottom:4px; display:block; color:#cbd5e1;">
                  Tezlik
                </label>
                <select id="tts-rate-select" class="input-select" style="width:100%; padding:5px 6px; border-radius:6px; background:#0f172a; border:1px solid #334155; color:#f8fafc; font-size:0.78rem;">
                  <option value="-30%" ${this.selectedRate === '-30%' ? 'selected' : ''}>-30%</option>
                  <option value="-14%" ${this.selectedRate === '-14%' ? 'selected' : ''}>-14%</option>
                  <option value="-8%" ${this.selectedRate === '-8%' ? 'selected' : ''}>-8%</option>
                  <option value="+0%" ${this.selectedRate === '+0%' ? 'selected' : ''}>Normal</option>
                  <option value="+4%" ${this.selectedRate === '+4%' ? 'selected' : ''}>+4%</option>
                  <option value="+8%" ${this.selectedRate === '+8%' ? 'selected' : ''}>+8%</option>
                  <option value="+12%" ${this.selectedRate === '+12%' ? 'selected' : ''}>+12%</option>
                </select>
              </div>

              <div class="control-group" style="margin:0;">
                <label for="tts-pitch-select" style="font-weight:600; font-size:0.78rem; margin-bottom:4px; display:block; color:#cbd5e1;">
                  Ohang (Pitch)
                </label>
                <select id="tts-pitch-select" class="input-select" style="width:100%; padding:5px 6px; border-radius:6px; background:#0f172a; border:1px solid #334155; color:#f8fafc; font-size:0.78rem;">
                  <option value="-8Hz" ${this.selectedPitch === '-8Hz' ? 'selected' : ''}>-8Hz (Past)</option>
                  <option value="-4Hz" ${this.selectedPitch === '-4Hz' ? 'selected' : ''}>-4Hz (Bosiq)</option>
                  <option value="+0Hz" ${this.selectedPitch === '+0Hz' ? 'selected' : ''}>+0Hz (Oddiy)</option>
                  <option value="+4Hz" ${this.selectedPitch === '+4Hz' ? 'selected' : ''}>+4Hz (Yoqimli)</option>
                  <option value="+8Hz" ${this.selectedPitch === '+8Hz' ? 'selected' : ''}>+8Hz (Baland)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- SHARED: SAMPLE BUTTONS                                             -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
            <span style="font-size:0.75rem; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.04em;">
              Jonli Namunaviy Matnlar:
            </span>
            <button type="button" id="tts-load-file-btn" class="btn-secondary-sm" style="font-size:0.72rem; padding:2px 6px;" title="chapter.txt faylidan yuklash">
              📄 chapter.txt dan yuklash
            </button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:5px;">
            <button
              type="button"
              class="btn-secondary-sm tts-sample-btn"
              data-text="Salom! Hayol ijodiy studiyasiga xush kelibsiz. Endi qahramonlarimiz to‘liq sun’iy intellekt ovozi bilan jonlanadi."
              data-lang="uz"
              data-persona="uz_narrator"
              data-voice="14"
              data-emotion="neutral"
              style="font-size:0.74rem; border-radius:99px; background:rgba(16,185,129,0.2); border-color:#10b981; color:#34d399; font-weight:700;"
            >
              🇺🇿 O‘zbekcha hikoya
            </button>

            <button
              type="button"
              class="btn-secondary-sm tts-sample-btn"
              data-text="Deraza tokchasiga diqqat bilan qarang... Hech narsaga tegmang, bu yerda begona kimsa bo‘lgan."
              data-lang="uz"
              data-persona="detective_bob"
              data-voice="2"
              data-emotion="detective"
              style="font-size:0.74rem; border-radius:99px;"
            >
              🕵️ Detektiv tergov
            </button>

            <button
              type="button"
              class="btn-secondary-sm tts-sample-btn"
              data-text="Reja oddiy va mukammal. Har bir qulf va signalizatsiyani aylanib o‘tish yo‘lini bilamiz."
              data-lang="uz"
              data-persona="leonardo_boss"
              data-voice="7"
              data-emotion="neutral"
              style="font-size:0.74rem; border-radius:99px;"
            >
              👑 Leonardo (Qulfbuzar)
            </button>

            <button
              type="button"
              class="btn-secondary-sm tts-sample-btn"
              data-text="Since this is my very first video, it is a bit short. Moving forward, I plan to make my videos around 15 to 20 minutes long. I would really appreciate your feedback in the comments below."
              data-lang="en"
              data-persona="uz_narrator"
              data-voice="adam"
              data-emotion="adam_narrator"
              style="font-size:0.74rem; border-radius:99px; background:rgba(37,99,235,0.2); border-color:#3b82f6; color:#93c5fd; font-weight:700;"
            >
              🌟 Adam ElevenLabs (English)
            </button>
          </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- SHARED: TEXTAREA & INTONATION TOOLS                                -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div class="control-group" style="margin:0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <label for="tts-text-input" style="font-weight:600; font-size:0.82rem; color:#e2e8f0; display:flex; align-items:center; gap:6px;">
              <span>Ovoz beriladigan matn:</span>
            </label>
            <div style="display:flex; align-items:center; gap:6px;">
              <button
                type="button"
                id="tts-insert-pause-btn"
                class="btn-secondary-sm"
                title="Matnga 0.5 soniyalik tabiiy nafas pauzasini qo‘shish"
                style="font-size:0.72rem; padding:2px 6px; background:rgba(59,130,246,0.15); color:#60a5fa; border:1px solid rgba(59,130,246,0.4);"
              >
                ⏸️ +0.5s Pauza
              </button>
              <button
                type="button"
                id="tts-enhance-text-btn"
                class="btn-secondary-sm"
                title="Matnni tabiiy pauzalar bilan boyitish"
                style="font-size:0.72rem; padding:2px 6px; background:rgba(168,85,247,0.15); color:#c084fc; border:1px solid rgba(168,85,247,0.4);"
              >
                ✨ Jonli bezash
              </button>
              <span id="tts-char-count" style="font-size:0.73rem; color:#64748b;">0 ta belgi</span>
            </div>
          </div>
          <textarea
            id="tts-text-input"
            class="input-textarea"
            rows="3"
            spellcheck="false"
            placeholder="Ovoz beriladigan matnni kiriting... Masalan: Salom! Hayol ijodiy studiyasiga xush kelibsiz."
            style="width:100%; padding:9px 11px; border-radius:8px; background:#0f172a; border:1px solid #334155; color:#f8fafc; font-size:0.86rem; line-height:1.45; resize:vertical; min-height:80px;"
          ></textarea>
        </div>

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- SHARED: AUDIO PLAYER & PROGRESS BAR                                -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div id="tts-player-container" style="display:none; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px 12px; align-items:center; gap:10px;">
          <button type="button" id="tts-play-replay-btn" class="btn-secondary-sm" style="background:#10b981; color:#fff; border-radius:50%; width:34px; height:34px; display:flex; align-items:center; justify-content:center; padding:0; font-size:1rem;">
            ▶
          </button>
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; font-size:0.73rem; color:#94a3b8; margin-bottom:3px;">
              <span id="tts-current-time">0:00</span>
              <span id="tts-total-duration">0:00</span>
            </div>
            <div style="width:100%; height:5px; background:#1e293b; border-radius:3px; overflow:hidden; position:relative;">
              <div id="tts-progress-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #10b981, #3b82f6); transition:width 0.1s linear;"></div>
            </div>
          </div>
          <button type="button" id="tts-download-btn" class="btn-secondary-sm" title="Ovozni yuklab olish" style="font-size:0.75rem; padding:5px 8px; display:inline-flex; align-items:center; gap:4px;">
            <span>⬇️ Fayl</span>
          </button>
        </div>

        <!-- Status Message -->
        <div id="tts-status-msg" style="font-size:0.8rem; color:#94a3b8; min-height:18px; display:flex; align-items:center; gap:6px;">
          <span class="status-indicator" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#10b981;"></span>
          <span>Edge Neural tayyor. Emotsiya tanlang va matn kiriting.</span>
        </div>

        <!-- Action Buttons -->
        <div style="display:flex; gap:8px; justify-content:flex-end;">
          <button type="button" id="tts-clear-btn" class="btn-secondary" style="padding:7px 12px; font-size:0.82rem;">
            Tozalash
          </button>
          <button type="button" id="tts-stop-btn" class="btn-secondary" style="padding:7px 12px; font-size:0.82rem; display:none;">
            ⏹️ To‘xtatish
          </button>
          <button
            type="button"
            id="tts-generate-btn"
            class="btn-primary"
            style="padding:8px 18px; font-weight:700; font-size:0.85rem; display:inline-flex; align-items:center; gap:8px; background:linear-gradient(135deg, #2563eb, #7c3aed); border:none; box-shadow:0 4px 12px rgba(37,99,235,0.3);"
          >
            <span>🎙️ Jonli Ovozga Aylantirish & Eshittirish</span>
          </button>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private renderVoiceOptions(): string {
    const enVoices = this.voices.filter((v) => v.lang.startsWith('en'));
    const uzVoices = this.voices.filter((v) => v.lang.startsWith('uz'));
    const otherVoices = this.voices.filter((v) => !v.lang.startsWith('en') && !v.lang.startsWith('uz'));

    let html = '';
    if (uzVoices.length > 0) {
      html += '<optgroup label="🇺🇿 O‘zbekcha ovozlar (Uzbek Neural)">';
      for (const v of uzVoices) {
        html += `<option value="${v.id}" ${this.selectedVoiceId === v.id ? 'selected' : ''}>${v.name} · ${v.desc}</option>`;
      }
      html += '</optgroup>';
    }

    if (enVoices.length > 0) {
      html += '<optgroup label="🌟 Jonli Inson Ovozlar (Conversational & Adam)">';
      for (const v of enVoices) {
        html += `<option value="${v.id}" ${this.selectedVoiceId === v.id ? 'selected' : ''}>${v.name} · ${v.desc}</option>`;
      }
      html += '</optgroup>';
    }

    if (otherVoices.length > 0) {
      html += '<optgroup label="Boshqa tillar">';
      for (const v of otherVoices) {
        html += `<option value="${v.id}" ${this.selectedVoiceId === v.id ? 'selected' : ''}>${v.name} · ${v.desc}</option>`;
      }
      html += '</optgroup>';
    }

    return html;
  }

  private updateVoiceSelect(): void {
    const select = this.container.querySelector<HTMLSelectElement>('#tts-voice-select');
    if (select) {
      select.innerHTML = this.renderVoiceOptions();
    }
  }

  private updateCharCount(): void {
    const textarea = this.container.querySelector<HTMLTextAreaElement>('#tts-text-input');
    const counter = this.container.querySelector<HTMLElement>('#tts-char-count');
    if (textarea && counter) {
      const len = textarea.value.trim().length;
      counter.textContent = `${len} ta belgi`;
    }
  }

  private bindEvents(): void {
    // Edge Controls
    const voiceSelect = this.container.querySelector<HTMLSelectElement>('#tts-voice-select');
    voiceSelect?.addEventListener('change', () => {
      this.selectedVoiceId = voiceSelect.value;
      this.saveSettings();
    });

    const rateSelect = this.container.querySelector<HTMLSelectElement>('#tts-rate-select');
    rateSelect?.addEventListener('change', () => {
      this.selectedRate = rateSelect.value;
      this.saveSettings();
    });

    const pitchSelect = this.container.querySelector<HTMLSelectElement>('#tts-pitch-select');
    pitchSelect?.addEventListener('change', () => {
      this.selectedPitch = pitchSelect.value;
      this.saveSettings();
    });

    const textarea = this.container.querySelector<HTMLTextAreaElement>('#tts-text-input');
    textarea?.addEventListener('input', () => this.updateCharCount());

    // Background Narrator Play / Pause
    const bgPlayBtn = this.container.querySelector<HTMLButtonElement>('#tts-bg-narrator-btn');
    const bgVolSlider = this.container.querySelector<HTMLInputElement>('#tts-bg-volume-slider');
    const bgLoopCheck = this.container.querySelector<HTMLInputElement>('#tts-bg-loop-check');
    const setAdamBtn = this.container.querySelector<HTMLButtonElement>('#tts-set-adam-default-btn');

    if (bgPlayBtn) {
      bgPlayBtn.addEventListener('click', () => {
        if (!this.bgAudio) {
          this.bgAudio = new Audio('/audio/adam_engaging_narrator.mp3');
          this.bgAudio.loop = bgLoopCheck ? bgLoopCheck.checked : true;
          this.bgAudio.volume = bgVolSlider ? parseFloat(bgVolSlider.value) : 0.75;
          this.bgAudio.addEventListener('ended', () => {
            if (!this.bgAudio?.loop) {
              this.isBgPlaying = false;
              bgPlayBtn.innerHTML = '<span>▶️ Fon Hikoyasi</span>';
              bgPlayBtn.style.background = '#2563eb';
            }
          });
        }

        if (this.isBgPlaying) {
          this.bgAudio.pause();
          this.isBgPlaying = false;
          bgPlayBtn.innerHTML = '<span>▶️ Fon Hikoyasi</span>';
          bgPlayBtn.style.background = '#2563eb';
          this.setStatus('Orqa fon hikoyachisi to‘xtatildi.', '#94a3b8');
        } else {
          this.bgAudio.play().then(() => {
            this.isBgPlaying = true;
            bgPlayBtn.innerHTML = '<span>⏸ To‘xtatish</span>';
            bgPlayBtn.style.background = '#e11d48';
            this.setStatus('🌟 Orqa fonda Adam hikoyani so‘zlamoqda...', '#38bdf8');
          }).catch((err) => {
            this.setStatus('Ovozni ijro etishda xatolik: ' + err.message, '#ef4444');
          });
        }
      });
    }

    if (bgVolSlider) {
      bgVolSlider.addEventListener('input', () => {
        if (this.bgAudio) {
          this.bgAudio.volume = parseFloat(bgVolSlider.value);
        }
      });
    }

    if (bgLoopCheck) {
      bgLoopCheck.addEventListener('change', () => {
        if (this.bgAudio) {
          this.bgAudio.loop = bgLoopCheck.checked;
        }
      });
    }

    if (setAdamBtn) {
      setAdamBtn.addEventListener('click', () => {
        if (voiceSelect) {
          voiceSelect.value = 'adam';
          this.selectedVoiceId = 'adam';
        }
        this.selectEmotion('adam_narrator');
        this.saveSettings();
        this.setStatus('🌟 Adam (ElevenLabs) asosiy hikoyachi sifatida tanlandi!', '#38bdf8');
      });
    }

    // Emotion Preset Buttons
    this.container.querySelectorAll<HTMLButtonElement>('.tts-emotion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const emoId = btn.getAttribute('data-emotion-id') || 'neutral';
        this.selectEmotion(emoId);
      });
    });

    // Sample buttons
    this.container.querySelectorAll<HTMLButtonElement>('.tts-sample-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-text') || '';
        const voice = btn.getAttribute('data-voice');
        const emotion = btn.getAttribute('data-emotion');

        if (textarea) {
          textarea.value = text;
          this.updateCharCount();
        }

        if (emotion) {
          this.selectEmotion(emotion);
        }

        if (voice && voiceSelect) {
          voiceSelect.value = voice;
          this.selectedVoiceId = voice;
        }
        this.saveSettings();
      });
    });

    // Insert Pause Button
    this.container.querySelector('#tts-insert-pause-btn')?.addEventListener('click', () => {
      if (!textarea) return;
      const pauseTag = '<break time="500ms"/>';
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;
      textarea.value = val.substring(0, start) + ' ' + pauseTag + ' ' + val.substring(end);
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd = start + pauseTag.length + 2;
      this.updateCharCount();
      this.setStatus('0.5 soniyalik tabiiy nafas pauzasi qo‘shildi.', '#38bdf8');
    });

    // Enhance / Polish Text Button
    this.container.querySelector('#tts-enhance-text-btn')?.addEventListener('click', () => {
      if (!textarea || !textarea.value.trim()) return;
      textarea.value = this.polishTextWithEmotion(textarea.value, this.selectedEmotionId);
      this.updateCharCount();
      this.setStatus('Matn jonli nafas va intonatsiyali to‘lqinlar bilan boyitildi!', '#c084fc');
    });

    // Load file button
    this.container.querySelector('#tts-load-file-btn')?.addEventListener('click', () => {
      this.fetchChapterText().then(() => {
        this.setStatus('chapter.txt faylidagi matn yuklandi.', '#38bdf8');
      });
    });

    // Clear button
    this.container.querySelector('#tts-clear-btn')?.addEventListener('click', () => {
      if (textarea) {
        textarea.value = '';
        this.updateCharCount();
      }
      this.stop();
    });

    // Stop button
    this.container.querySelector('#tts-stop-btn')?.addEventListener('click', () => {
      this.stop();
    });

    // Generate button
    this.container.querySelector('#tts-generate-btn')?.addEventListener('click', () => {
      const text = textarea?.value.trim() || '';
      if (!text) {
        this.setStatus('Iltimos, avval ovozga aylantiriladigan matnni kiriting.', '#ef4444');
        textarea?.focus();
        return;
      }

      this.synthesizeAndPlay(text, this.selectedVoiceId, this.selectedRate, this.selectedPitch, this.selectedEmotionId);
    });

    // Replay button
    this.container.querySelector('#tts-play-replay-btn')?.addEventListener('click', () => {
      if (this.lastAudioUrl) {
        this.playExistingAudio(this.lastAudioUrl);
      }
    });

    // Download button
    this.container.querySelector('#tts-download-btn')?.addEventListener('click', () => {
      if (this.lastAudioUrl) {
        const a = document.createElement('a');
        a.href = this.lastAudioUrl;
        a.download = `hayol_edge_${Date.now()}.mp3`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    });
  }

  public selectEmotion(emoId: string): void {
    const emo = TTS_EMOTIONS.find((e) => e.id === emoId);
    if (!emo) return;

    this.selectedEmotionId = emoId;
    this.selectedRate = emo.rate;
    this.selectedPitch = emo.pitch;
    this.selectedVolume = emo.volume;

    // Update UI buttons
    this.container.querySelectorAll<HTMLButtonElement>('.tts-emotion-btn').forEach((b) => {
      const matches = b.getAttribute('data-emotion-id') === emoId;
      b.classList.toggle('active', matches);
      b.style.borderColor = matches ? '#3b82f6' : '#334155';
      b.style.background = matches ? 'rgba(59,130,246,0.25)' : '#0f172a';
      b.style.color = matches ? '#60a5fa' : '#94a3b8';
    });

    const descEl = this.container.querySelector<HTMLElement>('#tts-emotion-desc');
    if (descEl) descEl.textContent = emo.desc;

    // Update selects safely
    const rateSelect = this.container.querySelector<HTMLSelectElement>('#tts-rate-select');
    if (rateSelect) {
      const exists = Array.from(rateSelect.options).some((o) => o.value === emo.rate);
      if (!exists) {
        rateSelect.add(new Option(`${emo.rate}`, emo.rate));
      }
      rateSelect.value = emo.rate;
    }

    const pitchSelect = this.container.querySelector<HTMLSelectElement>('#tts-pitch-select');
    if (pitchSelect) {
      const exists = Array.from(pitchSelect.options).some((o) => o.value === emo.pitch);
      if (!exists) {
        pitchSelect.add(new Option(`${emo.pitch}`, emo.pitch));
      }
      pitchSelect.value = emo.pitch;
    }

    const voiceSelect = this.container.querySelector<HTMLSelectElement>('#tts-voice-select');
    if (voiceSelect && (this.selectedVoiceId === '7' || this.selectedVoiceId === '6' || this.selectedVoiceId === '1')) {
      this.selectedVoiceId = emo.recommendedVoice;
      voiceSelect.value = emo.recommendedVoice;
    }

    this.saveSettings();
    this.setStatus(`Emotsiya tanlandi: ${emo.name} (${emo.pitch}, ${emo.rate})`, '#38bdf8');
  }

  private polishTextWithEmotion(raw: string, emotionId: string): string {
    let text = raw.trim();
    text = text.replace(/<break\s+time="[^"]+"\s*\/?>/g, '').trim();

    if (emotionId === 'adam_narrator' || emotionId === 'adam') {
      text = text.replace(/([.?!])\s+/g, '$1 <break time="750ms"/> ');
      text = text.replace(/,\s+/g, ', <break time="180ms"/> ');
      text = text.replace(/:\s+/g, ': <break time="300ms"/> ');
    } else if (emotionId === 'fearful') {
      text = text.replace(/([.?!])\s+/g, '$1 <break time="450ms"/> ');
      text = text.replace(/,\s+/g, ', <break time="300ms"/> ');
      if (!text.startsWith('Wait...') && !text.startsWith('Shh!')) {
        text = 'Wait... <break time="400ms"/> ' + text;
      }
    } else if (emotionId === 'whisper') {
      text = text.replace(/([.?!])\s+/g, '$1 <break time="500ms"/> ');
      text = text.replace(/,\s+/g, ', <break time="350ms"/> ');
      if (!text.toLowerCase().includes('shh')) {
        text = 'Shh... <break time="400ms"/> ' + text;
      }
    } else if (emotionId === 'detective') {
      text = text.replace(/([.?!])\s+/g, '$1 <break time="600ms"/> ');
      text = text.replace(/,\s+/g, ', <break time="300ms"/> ');
    } else if (emotionId === 'cheerful') {
      text = text.replace(/([!])\s+/g, '! <break time="250ms"/> ');
      text = text.replace(/([.?])\s+/g, '$1 <break time="300ms"/> ');
    } else if (emotionId === 'sad') {
      text = text.replace(/([.?!])\s+/g, '... <break time="550ms"/> ');
      text = text.replace(/,\s+/g, ', <break time="400ms"/> ');
    } else {
      text = text.replace(/([.?!])\s+/g, '$1 <break time="350ms"/> ');
    }

    return text.replace(/\s{2,}/g, ' ');
  }

  /**
   * Synthesize speech via Microsoft Edge Neural TTS.
   */
  public async synthesizeAndPlay(
    text: string,
    voiceId: string,
    rate: string,
    pitch: string,
    emotionId: string
  ): Promise<void> {
    if (this.isGenerating) return;
    this.isGenerating = true;

    const generateBtn = this.container.querySelector<HTMLButtonElement>('#tts-generate-btn');
    const stopBtn = this.container.querySelector<HTMLButtonElement>('#tts-stop-btn');
    if (generateBtn) {
      generateBtn.disabled = true;
      generateBtn.innerHTML = '<span>⏳ Jonli ovoz yaratilmoqda...</span>';
    }
    this.setStatus('Microsoft Neural TTS emotsiyali ovoz yaratmoqda...', '#f59e0b');

    try {
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          engine: 'edge',
          voice: voiceId,
          rate,
          pitch,
          volume: this.selectedVolume,
          emotion: emotionId,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `Server xatosi: ${res.status}`);
      }

      const blob = await res.blob();
      this.lastAudioBlob = blob;
      if (this.lastAudioUrl) {
        URL.revokeObjectURL(this.lastAudioUrl);
      }
      const audioUrl = URL.createObjectURL(blob);
      this.lastAudioUrl = audioUrl;

      // Show player bar
      const playerContainer = this.container.querySelector<HTMLElement>('#tts-player-container');
      if (playerContainer) playerContainer.style.display = 'flex';
      if (stopBtn) stopBtn.style.display = 'inline-block';

      this.setStatus('✅ Emotsiyali ovoz tayyor! Eshittirilmoqda...', '#10b981');
      this.playExistingAudio(audioUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      this.setStatus(`Xatolik: ${msg}`, '#ef4444');
    } finally {
      this.isGenerating = false;
      if (generateBtn) {
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<span>🎙️ Jonli Ovozga Aylantirish & Eshittirish</span>';
      }
    }
  }

  private playExistingAudio(audioUrl: string): void {
    const replayBtn = this.container.querySelector<HTMLButtonElement>('#tts-play-replay-btn');
    const stopBtn = this.container.querySelector<HTMLButtonElement>('#tts-stop-btn');
    const progressBar = this.container.querySelector<HTMLElement>('#tts-progress-bar');
    const currentTimeEl = this.container.querySelector<HTMLElement>('#tts-current-time');
    const totalDurationEl = this.container.querySelector<HTMLElement>('#tts-total-duration');

    if (stopBtn) stopBtn.style.display = 'inline-block';
    if (replayBtn) replayBtn.textContent = '⏸';

    const audio = this.audioLipSync.playAudio(
      audioUrl,
      () => {
        this.setStatus('▶️ Jonli nutq eshittirilmoqda (Personaj og‘zi qimirlamoqda)...', '#38bdf8');
      },
      () => {
        this.setStatus('✅ Ijro yakunlandi.', '#10b981');
        if (replayBtn) replayBtn.textContent = '▶';
        if (stopBtn) stopBtn.style.display = 'none';
        if (progressBar) progressBar.style.width = '100%';
      }
    );

    audio.ontimeupdate = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        const pct = (audio.currentTime / audio.duration) * 100;
        if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;
        if (currentTimeEl) currentTimeEl.textContent = this.formatTime(audio.currentTime);
        if (totalDurationEl) totalDurationEl.textContent = this.formatTime(audio.duration);
      }
    };

    audio.onloadedmetadata = () => {
      if (totalDurationEl && !isNaN(audio.duration)) {
        totalDurationEl.textContent = this.formatTime(audio.duration);
      }
    };
  }

  public stop(): void {
    this.audioLipSync.stop();
    const replayBtn = this.container.querySelector<HTMLButtonElement>('#tts-play-replay-btn');
    const stopBtn = this.container.querySelector<HTMLButtonElement>('#tts-stop-btn');
    const progressBar = this.container.querySelector<HTMLElement>('#tts-progress-bar');
    if (replayBtn) replayBtn.textContent = '▶';
    if (stopBtn) stopBtn.style.display = 'none';
    if (progressBar) progressBar.style.width = '0%';
    this.setStatus('To‘xtatildi.', '#94a3b8');
  }

  private setStatus(msg: string, color: string = '#94a3b8'): void {
    const statusMsg = this.container.querySelector<HTMLElement>('#tts-status-msg');
    if (statusMsg) {
      statusMsg.innerHTML = `
        <span class="status-indicator" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${color};"></span>
        <span style="color:${color};">${msg}</span>
      `;
    }
  }

  private formatTime(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }
}
