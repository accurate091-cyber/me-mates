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

      // ไม่ใส่ await ก่อนสั่งพูด เพื่อให้ iPhone/iPad Safari ยอมรับการกดปุ่มทันที
      const wasBusy = synth.speaking || synth.pending;
      if (wasBusy) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.volume = 1;

      const voices = synth.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang === 'en-GB') ||
        voices.find((v) => v.lang.startsWith('en'));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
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
        alert(`เสียงพูด Error: ${e.error}`);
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
