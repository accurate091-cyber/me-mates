// services/audioService.ts
class AudioService {
  private static instance: AudioService;
  private isUnlocked: boolean = false;
  private currentSpeed: number = 1.0;
  private audioEl: HTMLAudioElement | null = null;
  private urlCache: Map<string, string | null> = new Map();

  private constructor() {}

  public static getInstance(): AudioService {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  private getAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
      this.audioEl.setAttribute('playsinline', 'true');
    }
    return this.audioEl;
  }

  public unlock(): void {
    if (this.isUnlocked || typeof window === 'undefined') return;
    const el = this.getAudioEl();
    if (!el) return;

    try {
      // เล่นไฟล์เสียงเงียบสั้น ๆ เพื่อให้ Safari บน iPadOS ยอมรับสิทธิ์เล่นเสียงของแท็กนี้
      el.src =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      el.muted = true;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          el.muted = false;
          this.isUnlocked = true;
        }).catch(() => {
          el.muted = false;
        });
      } else {
        el.muted = false;
        this.isUnlocked = true;
      }
    } catch {
      el.muted = false;
    }
  }

  public stop(): void {
    if (this.audioEl && !this.audioEl.src.startsWith('data:audio/wav')) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  private async fetchMp3Url(word: string): Promise<string | null> {
    const key = word.trim().toLowerCase();
    if (!key || key.includes(' ')) return null;
    if (this.urlCache.has(key)) return this.urlCache.get(key) ?? null;

    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`
      );
      if (!res.ok) {
        this.urlCache.set(key, null);
        return null;
      }
      const data = await res.json();
      const phonetics: Array<{ audio?: string }> = data?.[0]?.phonetics || [];
      const audios = phonetics
        .map((p) => p.audio)
        .filter((u): u is string => Boolean(u));

      const chosen =
        audios.find((u) => u.includes('-uk.mp3')) ||
        audios.find((u) => u.includes('-us.mp3')) ||
        audios[0] ||
        null;

      this.urlCache.set(key, chosen);
      return chosen;
    } catch {
      this.urlCache.set(key, null);
      return null;
    }
  }

  private speakFallback(text: string, rate: number): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      synth.speak(utterance);
    });
  }

  public async speakWord(text: string, rate: number = 1.0): Promise<void> {
    // หยุดเฉพาะเสียงคำศัพท์เดิมก่อน แล้วค่อยปลดล็อก
    this.stop();
    this.unlock();

    const cleanText = text.trim();
    const mp3Url = await this.fetchMp3Url(cleanText);
    const el = this.getAudioEl();

    if (mp3Url && el) {
      return new Promise((resolve) => {
        el.muted = false;
        el.src = mp3Url;
        el.playbackRate = rate;

        const finish = () => {
          el.onended = null;
          el.onerror = null;
          resolve();
        };

        el.onended = finish;
        el.onerror = () => {
          finish();
          this.speakFallback(cleanText, rate);
        };

        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            finish();
            this.speakFallback(cleanText, rate);
          });
        }
      });
    }

    return this.speakFallback(cleanText, rate);
  }

  public async speakSequence(
    sequence: string[],
    intervalMs: number = 300
  ): Promise<void> {
    for (const item of sequence) {
      await this.speakWord(item, this.currentSpeed);
      if (intervalMs > 0) {
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    }
  }
}

export const audioService = AudioService.getInstance();
