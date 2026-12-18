// services/audioService.ts
class AudioService {
  private static instance: AudioService;
  private isUnlocked: boolean = false;
  private currentSpeed: number = 1.0;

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
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
      }
      this.isUnlocked = true;
    } catch (e) {
      console.warn('AudioContext init skipped:', e);
    }
  }

  public stop(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public speakWord(text: string, rate: number = 1.0): Promise<void> {
    this.unlock();
    this.stop();

    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-GB';
        utterance.rate = rate;

        const voices = window.speechSynthesis.getVoices();
        const targetVoice = voices.find(v => 
          v.lang === 'en-GB' && 
          (v.name.includes('Daniel') || v.name.includes('Serena') || v.name.includes('Kate'))
        ) || voices.find(v => v.lang.includes('en-GB'));
        
        if (targetVoice) {
          utterance.voice = targetVoice;
        }

        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();

        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(resolve, 400);
      }
    });
  }

  public async speakSequence(sequence: string[], intervalMs: number = 300): Promise<void> {
    for (const item of sequence) {
      await this.speakWord(item, this.currentSpeed);
      if (intervalMs > 0) {
        await new Promise(r => setTimeout(r, intervalMs));
      }
    }
  }
}

export const audioService = AudioService.getInstance();
