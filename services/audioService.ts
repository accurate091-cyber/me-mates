// services/audioService.ts
class AudioService {
  private static instance: AudioService;
  private currentSpeed: number = 1.0;
  private currentAudio: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private activeAbortController: AbortController | null = null;
  private playbackToken: number = 0;

  private constructor() {}

  public static getInstance(): AudioService {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  public setSpeed(rate: number): void {
    this.currentSpeed = rate;
  }

  public unlock(): void {
    // เรียกใน event ที่ผู้ใช้แตะหน้าจอครั้งแรกได้ หากต้องการปลดล็อกเสียงบน iOS/Safari
  }

  public stop(): void {
    this.playbackToken += 1;
    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (this.currentUrl) {
      URL.revokeObjectURL(this.currentUrl);
      this.currentUrl = null;
    }
  }

  private base64ToBlob(base64: string, mimeType: string = 'audio/mpeg'): Blob {
    const cleanBase64 = base64.includes(',') ? base64.split(',')[1] : base64;
    const binaryString = window.atob(cleanBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return new Blob([bytes.buffer], { type: mimeType });
  }

  public async speakWord(text: string, rate: number = this.currentSpeed): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    this.stop();
    const token = this.playbackToken;
    const controller = new AbortController();
    this.activeAbortController = controller;

    try {
      const response = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, rate }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from /api/speak`);
      }

      const contentType = response.headers.get('content-type') || '';
      let audioBlob: Blob;

      if (contentType.includes('audio/')) {
        audioBlob = await response.blob();
      } else {
        const data = await response.json();
        const rawBase64 = data?.audio ?? data?.body;
        if (typeof rawBase64 !== 'string' || !rawBase64) {
          throw new Error('Invalid audio payload from /api/speak');
        }
        audioBlob = this.base64ToBlob(rawBase64, data?.mimeType || 'audio/mpeg');
      }

      if (token !== this.playbackToken) return;

      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.playbackRate = rate;

      this.currentUrl = audioUrl;
      this.currentAudio = audio;

      await new Promise<void>((resolve, reject) => {
        audio.onended = () => resolve();
        audio.onerror = () => reject(new Error('Audio playback failed'));
        audio.play().catch(reject);
      });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      console.warn('Azure voice error, falling back:', err);
    } finally {
      if (this.currentUrl) {
        URL.revokeObjectURL(this.currentUrl);
        this.currentUrl = null;
      }
      if (this.activeAbortController === controller) {
        this.activeAbortController = null;
      }
      this.currentAudio = null;
    }
  }

  public async speakSequence(
    sequence: string[],
    intervalMs: number = 300,
    rate: number = this.currentSpeed
  ): Promise<void> {
    const token = this.playbackToken;

    for (const item of sequence) {
      if (token !== this.playbackToken) break;
      await this.speakWord(item, rate);
      if (token !== this.playbackToken) break;
      if (intervalMs > 0) {
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    }
  }
}

export const audioService = AudioService.getInstance();
