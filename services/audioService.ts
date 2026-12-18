// services/audioService.ts
class AudioService {
  private static instance: AudioService;
  private currentSpeed: number = 1.0;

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
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  private pickBestUkVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
    const enGbVoices = voices.filter(
      (v) => v.lang.toLowerCase() === 'en-gb' || v.lang.toLowerCase().startsWith('en_gb')
    );
    const pool = enGbVoices.length > 0
      ? enGbVoices
      : voices.filter((v) => v.lang.toLowerCase().startsWith('en'));

    if (pool.length === 0) return null;

    // เรียงลำดับเสียงที่เป็นธรรมชาติที่สุดก่อน
    const score = (v: SpeechSynthesisVoice): number => {
      const name = v.name.toLowerCase();
      if (name.includes('premium')) return 100;
      if (name.includes('natural')) return 95;
      if (name.includes('google uk english female')) return 90;
      if (name.includes('google uk english male')) return 88;
      if (name.includes('enhanced')) return 85;
      if (name.includes('serena') || name.includes('kate') || name.includes('daniel')) return 70;
      if (name.includes('microsoft libby') || name.includes('microsoft sonia')) return 85;
      return 10;
    };

    return [...pool].sort((a, b) => score(b) - score(a))[0];
  }

  public speakWord(text: string, rate: number = 1.0): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      const synth = window.speechSynthesis;
      if (synth.paused) {
        synth.resume();
      }

      if (synth.speaking || synth.pending) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.volume = 1;

      const bestVoice = this.pickBestUkVoice(synth.getVoices());
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        resolve();
      };

      const fallbackTimer = setTimeout(finish, Math.max(2500, text.length * 200));

      utterance.onend = () => {
        clearTimeout(fallbackTimer);
        finish();
      };

      utterance.onerror = (e) => {
        clearTimeout(fallbackTimer);
        if (e.error !== 'interrupted' && e.error !== 'canceled') {
          console.warn('Speech synthesis error:', e.error);
        }
        finish();
      };

      synth.speak(utterance);
    });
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
