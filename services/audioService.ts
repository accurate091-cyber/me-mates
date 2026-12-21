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

export const VOICE_OPTIONS: Record<VoiceId, VoiceOption> = {
  mabel: {
    id: 'mabel',
    label: 'Mabel',
    locale: 'en-GB',
    gender: 'female',
    azureVoice: 'en-GB-AdaNeural',
  },
  abel: {
    id: 'abel',
    label: 'Abel',
    locale: 'en-GB',
    gender: 'male',
    azureVoice: 'en-GB-OllieNeural',
  },
  giselle: {
    id: 'giselle',
    label: 'Giselle',
    locale: 'en-US',
    gender: 'female',
    azureVoice: 'en-US-AvaMultilingualNeural',
  },
  gael: {
    id: 'gael',
    label: 'Gael',
    locale: 'en-US',
    gender: 'male',
    azureVoice: 'en-US-AndrewMultilingualNeural',
  },
};

export const VOICE_LIST: VoiceOption[] = Object.values(VOICE_OPTIONS);

const DEFAULT_VOICE_ID: VoiceId = 'mabel';

function isVoiceId(value: string): value is VoiceId {
  return value === 'mabel' || value === 'abel' || value === 'giselle' || value === 'gael';
}

function resolveSpeakEndpoint(): string {
  const envBase =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
      ? String(import.meta.env.VITE_API_BASE_URL).trim()
      : '';
  if (envBase) {
    return `${envBase.replace(/\/+$/, '')}/api/speak`;
  }

  if (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')) {
    return 'https://me-mates-production.up.railway.app/api/speak';
  }

  return '/api/speak';
}

class AudioService {
  private static instance: AudioService;
  private currentSpeed: number = 1.0;
  private mode: AudioMode = 'auto';
  private voiceId: VoiceId = DEFAULT_VOICE_ID;
  private voiceGender: VoiceGender = 'female';
  private currentAudio: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private activeAbortController: AbortController | null = null;
  private playbackToken: number = 0;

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
      const matchedByAzure = VOICE_LIST.find(
        (opt) => opt.azureVoice.toLowerCase() === normalized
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

  public setMode(mode: AudioMode): void {
    this.mode = mode;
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

      let targetLang = options.lang;
      const voices = window.speechSynthesis.getVoices();

      if (targetLang.toLowerCase().includes('th')) {
        targetLang = 'th-TH';
        const thVoice =
          voices.find(
            (v) =>
              v.lang.toLowerCase().includes('th') &&
              v.name.toLowerCase().includes(options.gender === 'male' ? 'male' : 'female')
          ) || voices.find((v) => v.lang.toLowerCase().includes('th'));
        if (thVoice) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.voice = thVoice;
          utterance.lang = 'th-TH';
          utterance.rate = Math.min(Math.max(options.rate, 0.4), 2.0);
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(utterance);
          return;
        }
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      utterance.rate = Math.min(Math.max(options.rate, 0.1), 10);
      utterance.pitch = options.pitch;

      const genderHints =
        options.gender === 'male'
          ? ['male', 'daniel', 'oliver', 'arthur', 'ryan', 'george', 'andrew']
          : ['female', 'kate', 'serena', 'martha', 'sonia', 'libby', 'ava'];

      const localePrefix = options.lang.toLowerCase().startsWith('en-us') ? 'en-us' : 'en-gb';
      const localeVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(localePrefix));
      const matchedGender = localeVoices.find((v) =>
        genderHints.some((hint) => v.name.toLowerCase().includes(hint))
      );
      const preferred =
        matchedGender ||
        localeVoices[0] ||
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
    const voiceOption = this.resolveVoiceOption(options.voice, options.gender);
    const lang = options.lang ?? voiceOption.locale;
    const gender = options.gender ?? voiceOption.gender;

    this.stop();
    const token = this.playbackToken;

    if (this.mode === 'browser') {
      await this.speakWithBrowserFallback(trimmed, token, { rate, pitch, lang, gender });
      return;
    }

    const controller = new AbortController();
    this.activeAbortController = controller;
    let audioUrl: string | null = null;

    try {
      let azureVoiceToUse = voiceOption.azureVoice;
      if (lang.toLowerCase().includes('th')) {
        azureVoiceToUse = gender === 'male' ? 'th-TH-NiwatNeural' : 'th-TH-PremwadeeNeural';
      }

      const endpoint = resolveSpeakEndpoint();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          rate,
          voice: azureVoiceToUse,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from ${endpoint}`);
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
      console.warn('Azure voice error:', err);
      if (this.mode === 'auto') {
        await this.speakWithBrowserFallback(trimmed, token, { rate, pitch, lang, gender });
      }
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
