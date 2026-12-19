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
    // รองรับการทำงานต่อเนื่อง
  }

  public stop(): void {
    // หยุดเล่นเสียง
  }

  public async speakWord(text: string, rate: number = 1.0): Promise<void> {
    try {
      const response = await fetch('/.netlify/functions/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch audio from Azure');
      }

      const base64Audio = await response.json();
      const binaryString = window.atob(base64Audio.body);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const audioBlob = new Blob([bytes.buffer], { type: 'audio/mpeg' });
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.playbackRate = rate;

      await audio.play();
    } catch (err) {
      console.warn('Azure voice error, falling back:', err);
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
