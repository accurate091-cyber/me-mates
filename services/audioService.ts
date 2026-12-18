// services/audioService.ts
class AudioService {
  private static instance: AudioService;
  private isUnlocked: boolean = false;
  private currentSpeed: number = 1.0;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  private constructor() {}

  public static getInstance(): AudioService {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  public unlock(): void {
    if (this.isUnlocked || typeof window === 'undefined') return;
    try {
      if ('AudioContext' in window || 'webkitAudioContext' in window) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
      }
      if ('speechSynthesis' in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      this.isUnlocked = true;
    } catch (e) {
      console.warn('AudioContext init skipped:', e);
    }
  }

  public stop(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
  }

  public speakWord(text: string, rate: number = 1.0): Promise<void> {
    this.unlock();

    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setTimeout(resolve, 400);
        return;
      }

      const synth = window.speechSynthesis;
      if (synth.paused) {
        synth.resume();
      }

      // ยกเลิกเฉพาะเมื่อกำลังพูดหรือมีคิวค้างอยู่ เพื่อกันบั๊กเสียงหายบน Safari iPadOS
      const wasBusy = synth.speaking || synth.pending;
      if (wasBusy) {
        synth.cancel();
      }

      const doSpeak = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-GB';
        utterance.rate = rate;
        utterance.volume = 1;

        const voices = synth.getVoices();
        const targetVoice =
          voices.find(
            (v) =>
              v.lang === 'en-GB' &&
              (v.name.includes('Daniel') || v.name.includes('Serena') || v.name.includes('Kate'))
          ) ||
          voices.find((v) => v.lang.includes('en-GB')) ||
          voices.find((v) => v.lang.startsWith('en'));

        if (targetVoice) {
          utterance.voice = targetVoice;
        }

        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          this.currentUtterance = null;
          resolve();
        };

        // กันกรณี onend ไม่ทำงานบน iOS Safari
        const fallbackTimer = setTimeout(finish, Math.max(2500, text.length * 200));

        utterance.onend = () => {
          clearTimeout(fallbackTimer);
          finish();
        };
        utterance.onerror = () => {
          clearTimeout(fallbackTimer);
          finish();
        };

        // เก็บอ้างอิงไว้บน instance กันถูก garbage collect บน Safari
        this.currentUtterance = utterance;
        synth.speak(utterance);
      };

      if (wasBusy) {
        setTimeout(doSpeak, 60);
      } else {
        doSpeak();
      }
    });
  }

  public async speakSequence(sequence: string[], intervalMs: number = 300): Promise<void> {
    for (const item of sequence) {
      await this.speakWord(item, this.currentSpeed);
      if (intervalMs > 0) {
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    }
  }
}

export const audioService = AudioService.getInstance();
