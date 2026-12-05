// ============================================================================
// AUDIO, LIP-SYNC & UZBEK SUBTITLES SYSTEM
// Web Speech API, Phonetic Lip-Sync & Letterbox Subtitles
// ============================================================================

import { SubtitleCue } from '../poses/poseRegistry';

export class AudioLipSyncManager {
  private isSpeaking: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private activeSubtitleText: string = '';
  private mouthEl: SVGElement | null = null;
  private subtitleEl: SVGElement | HTMLElement | null = null;
  private subBgEl: SVGElement | HTMLElement | null = null;
  private cues: SubtitleCue[] = [];
  private currentAudio: HTMLAudioElement | null = null;
  private animFrameId: number | null = null;

  constructor(
    mouthEl?: SVGElement | null,
    subtitleEl?: SVGElement | HTMLElement | null,
    subBgEl?: SVGElement | HTMLElement | null,
    cues: SubtitleCue[] = []
  ) {
    this.mouthEl = mouthEl ?? null;
    this.subtitleEl = subtitleEl ?? null;
    this.subBgEl = subBgEl ?? null;
    this.cues = cues;
  }

  public setMouthElement(el: SVGElement | null): void {
    this.mouthEl = el;
  }

  public setCues(cues: SubtitleCue[]): void {
    this.cues = cues;
  }

  /**
   * Updates subtitles and phonetic mouth shape for current timestamp.
   */
  public update(timeSec: number, cues?: SubtitleCue[]): void {
    const list = cues || this.cues;
    const activeCue = list.find((c) => timeSec >= c.from && timeSec <= c.to);
    const newText = activeCue ? activeCue.text : '';
    this.activeSubtitleText = newText;

    if (this.subtitleEl) {
      this.subtitleEl.textContent = newText;
      this.subtitleEl.setAttribute('opacity', newText ? '1' : '0');
    }
    if (this.subBgEl) {
      this.subBgEl.setAttribute('opacity', newText ? '0.75' : '0');
    }

    const inDialogueWindow = Boolean(activeCue);
    const ry = this.getMouthRy(timeSec, inDialogueWindow);
    if (this.mouthEl) {
      this.mouthEl.setAttribute('ry', String(ry.toFixed(1)));
    }
  }

  /**
   * Speaks all dialogue cues in sequence.
   */
  public speakAllDialogues(cues?: SubtitleCue[]): void {
    const list = cues || this.cues;
    if (!list || list.length === 0) return;
    const speechLines = list.map((c) => c.text).join('. ');
    this.speak(speechLines);
  }

  /**
   * Updates the subtitle text on the screen based on the current playback time.
   */
  public updateSubtitles(
    cues: SubtitleCue[],
    timeSec: number,
    textElement?: SVGTextElement | HTMLElement | null
  ): string {
    const activeCue = cues.find((c) => timeSec >= c.from && timeSec <= c.to);
    const newText = activeCue ? activeCue.text : '';
    this.activeSubtitleText = newText;

    if (textElement) {
      textElement.textContent = newText;
    }
    return newText;
  }

  /**
   * Calculates the mouth openness height (ry for SVG ellipse) for lip-sync.
   */
  public getMouthRy(timeSec: number, inDialogueWindow: boolean): number {
    const shouldSpeak = this.isSpeaking || inDialogueWindow;
    if (!shouldSpeak) return 2.0;
    // Natural human speech oscillation formula
    return 2.0 + Math.abs(Math.sin(timeSec * 24)) * 9.0;
  }

  /**
   * Speaks the dialogue using the Web Speech API and triggers mouth movement.
   */
  public speak(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ): boolean {
    if (!('speechSynthesis' in window)) {
      console.warn('Web Speech API is not supported in this browser.');
      return false;
    }

    try {
      window.speechSynthesis.cancel();

      // Clean text from emoji prefixes
      const cleanText = text.replace(/^[^\w\s"']+/u, '').replace(/^[A-Za-z0-9_]+:\s*/, '').replace(/["']/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(cleanText || text);

      // Best phonetic match for Uzbek speech
      utterance.lang = 'tr-TR';
      utterance.pitch = 0.88;
      utterance.rate = 0.95;

      // Select voice if available
      const voices = window.speechSynthesis.getVoices();
      const uzVoice = voices.find((v) => v.lang.startsWith('uz') || v.lang.startsWith('tr'));
      if (uzVoice) {
        utterance.voice = uzVoice;
      }

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.currentUtterance = utterance;
        onStart?.();
      };

      utterance.onend = () => {
        this.isSpeaking = false;
        this.currentUtterance = null;
        onEnd?.();
      };

      utterance.onerror = (err) => {
        console.warn('SpeechSynthesis error:', err);
        this.isSpeaking = false;
        this.currentUtterance = null;
        onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch (e) {
      console.error('Failed to trigger speech synthesis:', e);
      this.isSpeaking = false;
      return false;
    }
  }

  /**
   * Plays audio from a URL or Blob, driving character mouth/jaw lip-sync while playing.
   */
  public playAudio(
    audioSource: string | Blob,
    onStart?: () => void,
    onEnd?: () => void
  ): HTMLAudioElement {
    this.stop();

    const url = typeof audioSource === 'string' ? audioSource : URL.createObjectURL(audioSource);
    const audio = new Audio(url);
    this.currentAudio = audio;

    const startLipSyncAnimation = () => {
      this.isSpeaking = true;
      onStart?.();

      const animate = () => {
        if (!this.isSpeaking || audio.paused || audio.ended) {
          this.resetMouth();
          return;
        }

        const currentTime = audio.currentTime;
        const ry = this.getMouthRy(currentTime, true);

        // Animate hero mouth ellipse if present
        if (this.mouthEl) {
          this.mouthEl.setAttribute('ry', String(ry.toFixed(1)));
        }

        // Animate any active character jaw elements on stage
        const jaws = document.querySelectorAll<SVGElement>('[id$="jaw"], #heroMouth');
        jaws.forEach((jaw) => {
          if (jaw.tagName.toLowerCase() === 'ellipse') {
            jaw.setAttribute('ry', String(ry.toFixed(1)));
          } else {
            const rot = Math.min(22, (ry - 2) * 2.2);
            const dropY = Math.min(5, (ry - 2) * 0.4);
            jaw.setAttribute('transform', `translate(0, ${dropY.toFixed(1)}) rotate(${rot.toFixed(1)})`);
          }
        });

        this.animFrameId = requestAnimationFrame(animate);
      };

      this.animFrameId = requestAnimationFrame(animate);
    };

    audio.onplay = () => {
      startLipSyncAnimation();
    };

    audio.onended = () => {
      this.isSpeaking = false;
      this.resetMouth();
      onEnd?.();
    };

    audio.onerror = (e) => {
      console.warn('[AudioLipSync] Audio playback error:', e);
      this.isSpeaking = false;
      this.resetMouth();
      onEnd?.();
    };

    audio.play().catch((err) => {
      console.warn('[AudioLipSync] Audio play() blocked or failed:', err);
      this.isSpeaking = false;
      this.resetMouth();
      onEnd?.();
    });

    return audio;
  }

  /**
   * Generates speech via Microsoft Edge Neural TTS endpoint and plays it with full lip-sync.
   */
  public async speakWithMicrosoftTTS(
    text: string,
    voice: string = '1',
    rate: string = '+0%',
    onStart?: () => void,
    onEnd?: () => void
  ): Promise<{ success: boolean; audioUrl?: string; error?: string }> {
    try {
      const response = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice, rate }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `Server xatosi: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      this.playAudio(audioUrl, onStart, onEnd);

      return { success: true, audioUrl };
    } catch (err: unknown) {
      console.warn('[Microsoft TTS] API xatosi, Web Speech fallback ishlatilmoqda:', err);
      const fallbackSuccess = this.speak(text, onStart, onEnd);
      return {
        success: fallbackSuccess,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  private resetMouth(): void {
    if (this.mouthEl) {
      this.mouthEl.setAttribute('ry', '2.0');
    }
    const jaws = document.querySelectorAll<SVGElement>('[id$="jaw"]');
    jaws.forEach((jaw) => {
      if (jaw.tagName.toLowerCase() !== 'ellipse') {
        jaw.setAttribute('transform', 'translate(0, 0) rotate(0)');
      }
    });
  }

  /**
   * Stops any active speech (both audio player and Web Speech).
   */
  public stop(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.currentUtterance = null;
    this.resetMouth();
  }

  public isCurrentlySpeaking(): boolean {
    return this.isSpeaking;
  }

  public getActiveSubtitle(): string {
    return this.activeSubtitleText;
  }
}
