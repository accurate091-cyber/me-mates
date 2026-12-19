// services/audioService.ts
export type AudioMode = 'auto' | 'azure' | 'browser';
export type VoiceGender = 'female' | 'male';

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  lang?: string;
  voice?: string;
  gender?: VoiceGender;
}

const VOICE_STORAGE_KEY = 'me_mates_voice_gender';

const AZURE_VOICES: Record<VoiceGender, string> = {
  female: 'en-GB-AdaMultilingualNeural',
  male: 'en-GB-OllieMultilingualNeural',
};

class AudioService {
  private static instance: AudioService;
  private currentSpeed: number = 1.0;
  private mode: AudioMode = 'auto';
  private voiceGender: VoiceGender = 'female';
  private currentAudio: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private activeAbortController: AbortController | null = null;
  private playbackToken: number = 0;

  private constructor() {
    this.voiceGender = this.loadSavedGender();
  }

  public static getInstance(): AudioService {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  private loadSavedGender(): VoiceGender {
    if (typeof window === 'undefined') return 'female';
    try {
      const saved = window.localStorage.getItem(VOICE_STORAGE_KEY);
      return saved === 'male' ? 'male' : 'female';
    } catch {
      return 'female';
    }
  }

  public setSpeed(rate: number): void {
    this.currentSpeed = Math.min(Math.max(rate, 0.5), 2.0);
  }

  public setMode(mode: AudioMode): void {
    this.mode = mode;
  }

  public getMode(): AudioMode {
    return this.mode;
  }

  public setVoiceGender(gender: VoiceGender): void {
    this.voiceGender = gender === 'male' ? 'male' : 'female';
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(VOICE_STORAGE_KEY, this.voiceGender);
      } catch {
        // ignore storage errors
      }
    }
  }

  public getVoiceGender(): VoiceGender {
    return this.voiceGender;
  }

  public getAzureVoice(gender: VoiceGender = this.voiceGender): string {
    return AZURE_VOICES[gender];
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    } catch {
      // ignore unlock errors on restricted browsers
    }
  }

  public stop(): void {
    this.playbackToken += 1;

    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }

    if (this.currentAudio) {
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }

    if (this.currentUrl) {
      URL.revokeObjectURL(this.currentUrl);
      this.currentUrl = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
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

  private speakWithBrowserFallback(
    text: string,
    token: number,
    options: Required<Pick<SpeakOptions, 'rate' | 'pitch' | 'lang'>> & {
      gender: VoiceGender;
    }
  ): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }
      if (token !== this.playbackToken) {
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options.lang;
      utterance.rate = Math.min(Math.max(options.rate, 0.1), 10);
      utterance.pitch = options.pitch;

      const voices = window.speechSynthesis.getVoices();
      const genderHints =
        options.gender === 'male'
          ? ['male', 'daniel', 'oliver', 'arthur', 'ryan', 'george']
          : ['female', 'kate', 'serena', 'martha', 'sonia', 'libby'];

      const ukVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en-gb'));
      const matchedGender = ukVoices.find((v) =>
        genderHints.some((hint) => v.name.toLowerCase().includes(hint))
      );
      const preferred =
        matchedGender ||
        ukVoices[0] ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));

      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    });
  }

  public async speakWord(
    text: string,
    rateOrOptions: number | SpeakOptions = this.currentSpeed
  ): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    const options: SpeakOptions =
      typeof rateOrOptions === 'number' ? { rate: rateOrOptions } : rateOrOptions;
    const rate = options.rate ?? this.currentSpeed;
    const pitch = options.pitch ?? 1.0;
    const lang = options.lang ?? 'en-GB';
    const gender = options.gender ?? this.voiceGender;
    const selectedVoice = options.voice ?? AZURE_VOICES[gender];

    this.stop();
    const token = this.playbackToken;

    if (this.mode === 'browser') {
      await this.speakWithBrowserFallback(trimmed, token, { rate, pitch, lang, gender });
      return;
    }

    const controller = new AbortController();
    this.activeAbortController = controller;

    try {
      const response = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          rate,
          voice: selectedVoice,
        }),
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
      console.warn('Azure voice error:', err);
      if (this.mode === 'auto') {
        await this.speakWithBrowserFallback(trimmed, token, { rate, pitch, lang, gender });
      }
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
