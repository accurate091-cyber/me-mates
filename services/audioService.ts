// services/audioService.ts
class AudioService {
  private static instance: AudioService;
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

  public unlock(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  public stop(): void {
    if (this.audioEl) {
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

  public async speakWord(text: string, rate: number = 1.0): Promise<void> {
    this.stop();
    const cleanText = text.trim();
    const triedSpeech =
      typeof window !== 'undefined' && 'speechSynthesis' in window;

    const mp3Url = await this.fetchMp3Url(cleanText);

    if (mp3Url) {
      if (!this.audioEl) {
        this.audioEl = new Audio();
        this.audioEl.setAttribute('playsinline', 'true');
      }
      this.audioEl.src = mp3Url;
      this.audioEl.playbackRate = rate;
      try {
        await this.audioEl.play();
        return;
      } catch (err) {
        alert(`เล่น MP3 ไม่ได้: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    if (triedSpeech) {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.onerror = (e) => {
        alert(`เล่นเสียงพูดไม่ได้: ${e.error}`);
      };
      synth.speak(utterance);
    } else {
      alert('เบราว์เซอร์นี้ไม่รองรับการเล่นเสียง');
    }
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
