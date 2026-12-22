export type AudioMode = 'auto' | 'azure' | 'browser';
export type VoiceGender = 'female' | 'male';
export type VoiceId = 'mabel' | 'abel' | 'giselle' | 'gael';

export interface VoiceOption {
  id: VoiceId;
  label: string;
  locale: 'en-GB' | 'en-US';
  gender: VoiceGender;
  azureVoice: string;
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  lang?: string;
  voice?: VoiceId | string;
  gender?: VoiceGender;
}

const VOICE_ID_STORAGE_KEY = 'me_mates_voice_id';
const LEGACY_GENDER_STORAGE_KEY = 'me_mates_voice_gender';

const SUPABASE_SPEAK_ENDPOINT =
  'https://qavfptqtanddwnctoxgw.supabase.co/functions/v1/bright-service';

// Fallback anon key เผื่อ build บน GitHub Pages ไม่ได้ใส่ VITE_SUPABASE_ANON_KEY
const FALLBACK_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhdmZwdHF0YW5kZHduY3RveGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0ODgxNTAsImV4cCI6MjA4MjA2NDE1MH0.placeholder';

export const VOICE_OPTIONS: Record<VoiceId, VoiceOption> = {
  mabel: {
    id: 'mabel',
    label: 'Mabel',
    locale: 'en-GB',
    gender: 'female',
    azureVoice: 'en-GB-SoniaNeural',
  },
  abel: {
    id: 'abel',
    label: 'Abel',
    locale: 'en-GB',
    gender: 'male',
    azureVoice: 'en-GB-RyanNeural',
  },
  giselle: {
    id: 'giselle',
    label: 'Giselle',
    locale: 'en-US',
    gender: 'female',
    azureVoice: 'en-US-JennyNeural',
  },
  gael: {
    id: 'gael',
    label: 'Gael',
    locale: 'en-US',
    gender: 'male',
    azureVoice: 'en-US-GuyNeural',
  },
};

export const VOICE_LIST: VoiceOption[] = Object.values(VOICE_OPTIONS);

const DEFAULT_VOICE_ID: VoiceId = 'mabel';

const LEGACY_VOICE_FALLBACK_MAP: Record<string, string> = {
  'en-gb-adaneural': 'en-GB-SoniaNeural',
  'en-gb-ollieneural': 'en-GB-RyanNeural',
  'en-us-avamultilingualneural': 'en-US-JennyNeural',
  'en-us-andrewmultilingualneural': 'en-US-GuyNeural',
};

function normalizeAzureVoice(voiceName: string): string {
  const trimmed = voiceName.trim();
  const mapped = LEGACY_VOICE_FALLBACK_MAP[trimmed.toLowerCase()];
  return mapped ?? trimmed;
}

function isVoiceId(value: string): value is VoiceId {
  return value === 'mabel' || value === 'abel' || value === 'giselle' || value === 'gael';
}

function resolveSpeakEndpoint(): string {
  const envEndpoint =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SPEAK_ENDPOINT
      ? String(import.meta.env.VITE_SPEAK_ENDPOINT).trim()
      : '';
  return envEndpoint || SUPABASE_SPEAK_ENDPOINT;
}

function resolveSupabaseAnonKey(): string {
  const envKey =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY
      ? String(import.meta.env.VITE_SUPABASE_ANON_KEY).trim()
      : '';
  if (envKey) {
    return envKey;
  }

  return FALLBACK_SUPABASE_ANON_KEY.endsWith('.placeholder') ? '' : FALLBACK_SUPABASE_ANON_KEY;
}

class AudioService {
  private static instance: AudioService;
  private currentSpeed: number = 1.0;
  private mode: AudioMode = 'azure';
  private voiceId: VoiceId = DEFAULT_VOICE_ID;
  private voiceGender: VoiceGender = 'female';
  private currentAudio: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private activeAbortController: AbortController | null = null;
  private playbackToken: number = 0;
  private lastError: string | null = null;
  private onErrorCallback?: (message: string) => void;

  private constructor() {
    this.voiceId = this.loadSavedVoiceId();
    this.voiceGender = VOICE_OPTIONS[this.voiceId].gender;
  }

  public static getInstance(): AudioService {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  public setOnError(cb?: (message: string) => void): void {
    this.onErrorCallback = cb;
  }

  public getLastError(): string | null {
    return this.lastError;
  }

  private loadSavedVoiceId(): VoiceId {
    if (typeof window === 'undefined') return DEFAULT_VOICE_ID;
    try {
      const savedVoice = window.localStorage.getItem(VOICE_ID_STORAGE_KEY)?.trim().toLowerCase();
      if (savedVoice && isVoiceId(savedVoice)) {
        return savedVoice;
      }

      const legacyGender = window.localStorage.getItem(LEGACY_GENDER_STORAGE_KEY)?.trim().toLowerCase();
      if (legacyGender === 'male') return 'abel';
      if (legacyGender === 'female') return 'mabel';
    } catch {
      // ignore storage errors
    }
    return DEFAULT_VOICE_ID;
  }

  private resolveVoiceOption(voice?: VoiceId | string, gender?: VoiceGender): VoiceOption {
    if (typeof voice === 'string' && voice.trim()) {
      const normalized = voice.trim().toLowerCase();
      if (isVoiceId(normalized)) {
        return VOICE_OPTIONS[normalized];
      }
      const mappedAzure = normalizeAzureVoice(normalized).toLowerCase();
      const matchedByAzure = VOICE_LIST.find(
        (opt) => opt.azureVoice.toLowerCase() === mappedAzure
      );
      if (matchedByAzure) {
        return matchedByAzure;
      }
    }

    if (gender) {
      const currentOption = VOICE_OPTIONS[this.voiceId];
      if (currentOption.gender === gender) {
        return currentOption;
      }
      if (currentOption.locale === 'en-US') {
        return gender === 'male' ? VOICE_OPTIONS.gael : VOICE_OPTIONS.giselle;
      }
      return gender === 'male' ? VOICE_OPTIONS.abel : VOICE_OPTIONS.mabel;
    }

    return VOICE_OPTIONS[this.voiceId];
  }

  public setSpeed(rate: number): void {
    this.currentSpeed = Math.min(Math.max(rate, 0.5), 2.0);
  }

  public setMode(_mode: AudioMode): void {
    // บังคับใช้ Azure เสมอ เพื่อไม่ให้หลุดไปเป็นเสียงเครื่อง
    this.mode = 'azure';
  }

  public getMode(): AudioMode {
    return this.mode;
  }

  public setVoice(voiceId: VoiceId): void {
    const nextVoice: VoiceId = isVoiceId(voiceId) ? voiceId : DEFAULT_VOICE_ID;
    this.voiceId = nextVoice;
    this.voiceGender = VOICE_OPTIONS[nextVoice].gender;

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(VOICE_ID_STORAGE_KEY, this.voiceId);
        window.localStorage.setItem(LEGACY_GENDER_STORAGE_KEY, this.voiceGender);
      } catch {
        // ignore storage errors
      }
    }
  }

  public getVoice(): VoiceId {
    return this.voiceId;
  }

  public getVoiceOption(voiceId: VoiceId = this.voiceId): VoiceOption {
    return VOICE_OPTIONS[voiceId];
  }

  public setVoiceGender(gender: VoiceGender): void {
    const nextOption = this.resolveVoiceOption(undefined, gender);
    this.setVoice(nextOption.id);
  }

  public getVoiceGender(): VoiceGender {
    return this.voiceGender;
  }

  public getAzureVoice(gender: VoiceGender = this.voiceGender): string {
    return this.resolveVoiceOption(undefined, gender).azureVoice;
  }

  public unlock(): void {
    // เก็บเมธอดไว้เพื่อไม่ให้จุดที่เรียกใช้เดิม error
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

  public async speakWord(
    text: string,
    rateOrOptions: number | SpeakOptions = this.currentSpeed
  ): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    const options: SpeakOptions =
      typeof rateOrOptions === 'number' ? { rate: rateOrOptions } : rateOrOptions;
    const rate = options.rate ?? this.currentSpeed;
    const voiceOption = this.resolveVoiceOption(options.voice, options.gender);
    const lang = options.lang ?? voiceOption.locale;
    const gender = options.gender ?? voiceOption.gender;

    this.stop();
    this.lastError = null;
    const token = this.playbackToken;

    const controller = new AbortController();
    this.activeAbortController = controller;
    let audioUrl: string | null = null;

    try {
      let azureVoiceToUse = normalizeAzureVoice(voiceOption.azureVoice);
      if (lang.toLowerCase().includes('th')) {
        azureVoiceToUse = gender === 'male' ? 'th-TH-NiwatNeural' : 'th-TH-PremwadeeNeural';
      }

      const endpoint = resolveSpeakEndpoint();
      const anonKey = resolveSupabaseAnonKey();
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (anonKey) {
        headers.apikey = anonKey;
        headers.Authorization = `Bearer ${anonKey}`;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text: trimmed,
          rate,
          voice: azureVoiceToUse,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const rawErr = await response.text().catch(() => '');
        let detail = '';
        if (rawErr) {
          try {
            const parsed = JSON.parse(rawErr) as { detail?: string; error?: string };
            detail = parsed.detail || parsed.error || rawErr.slice(0, 160);
          } catch {
            detail = rawErr.slice(0, 160);
          }
        }
        throw new Error(
          detail
            ? `HTTP ${response.status} from ${endpoint} (${detail})`
            : `HTTP ${response.status} from ${endpoint}`
        );
      }

      const contentType = response.headers.get('content-type') || '';
      let audioBlob: Blob;

      if (contentType.includes('audio/')) {
        audioBlob = await response.blob();
      } else {
        const data = await response.json();
        const rawBase64 = data?.audio ?? data?.body;
        if (typeof rawBase64 !== 'string' || !rawBase64) {
          throw new Error('Invalid audio payload from speak endpoint');
        }
        audioBlob = this.base64ToBlob(rawBase64, data?.mimeType || 'audio/mpeg');
      }

      if (token !== this.playbackToken) return;

      audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.playbackRate = 1.0;

      this.currentUrl = audioUrl;
      this.currentAudio = audio;

      await new Promise<void>((resolve, reject) => {
        audio.onended = () => resolve();
        audio.onerror = () => reject(new Error('Audio playback failed'));
        audio.play().catch(reject);
      });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      const message =
        err instanceof Error ? err.message : 'ไม่สามารถเชื่อมต่อเสียง Azure ได้';
      this.lastError = message;
      console.warn('Azure voice error:', err);
      this.onErrorCallback?.(message);
    } finally {
      if (audioUrl && this.currentUrl === audioUrl) {
        URL.revokeObjectURL(audioUrl);
        this.currentUrl = null;
      }
      if (this.activeAbortController === controller) {
        this.activeAbortController = null;
      }
      if (this.currentAudio && this.currentAudio.src === audioUrl) {
        this.currentAudio = null;
      }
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
