import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '64kb' }));

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));

// แมปชื่อแฟนตาซี -> Azure Neural Voice ID (รุ่น Multilingual ปกติ ไม่ใช้ HD)
const VOICE_MAP = {
  mabel: {
    label: 'Mabel',
    locale: 'en-GB',
    gender: 'female',
    voiceName: 'en-GB-AdaMultilingualNeural',
  },
  abel: {
    label: 'Abel',
    locale: 'en-GB',
    gender: 'male',
    voiceName: 'en-GB-OllieMultilingualNeural',
  },
  giselle: {
    label: 'Giselle',
    locale: 'en-US',
    gender: 'female',
    voiceName: 'en-US-AvaMultilingualNeural',
  },
  gael: {
    label: 'Gael',
    locale: 'en-US',
    gender: 'male',
    voiceName: 'en-US-AndrewMultilingualNeural',
  },
};

const DEFAULT_VOICE_KEY = 'mabel';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatProsodyRate(rate) {
  const numeric = Number(rate);
  if (!Number.isFinite(numeric) || numeric <= 0) return '0%';
  const clamped = Math.min(Math.max(numeric, 0.5), 2.0);
  const pct = Math.round((clamped - 1) * 100);
  return pct >= 0 ? `+${pct}%` : `${pct}%`;
}

function resolveVoice(voiceInput) {
  if (typeof voiceInput === 'string' && voiceInput.trim()) {
    const normalized = voiceInput.trim().toLowerCase();
    if (VOICE_MAP[normalized]) {
      return { key: normalized, ...VOICE_MAP[normalized] };
    }
    // รองรับกรณีส่ง Azure voiceName ตรง ๆ เฉพาะที่อยู่ใน allowlist
    const matchedEntry = Object.entries(VOICE_MAP).find(
      ([, cfg]) => cfg.voiceName.toLowerCase() === normalized
    );
    if (matchedEntry) {
      const [key, cfg] = matchedEntry;
      return { key, ...cfg };
    }
  }

  const fallbackEnv = process.env.AZURE_SPEECH_VOICE?.trim();
  if (fallbackEnv) {
    const matchedEnv = Object.entries(VOICE_MAP).find(
      ([, cfg]) => cfg.voiceName.toLowerCase() === fallbackEnv.toLowerCase()
    );
    if (matchedEnv) {
      const [key, cfg] = matchedEnv;
      return { key, ...cfg };
    }
  }

  return { key: DEFAULT_VOICE_KEY, ...VOICE_MAP[DEFAULT_VOICE_KEY] };
}

app.get('/api/voices', (_req, res) => {
  const voices = Object.entries(VOICE_MAP).map(([id, cfg]) => ({
    id,
    label: cfg.label,
    locale: cfg.locale,
    gender: cfg.gender,
  }));
  return res.json({ defaultVoice: DEFAULT_VOICE_KEY, voices });
});

app.post('/api/speak', async (req, res) => {
  try {
    const { text, rate = 1.0, voice } = req.body ?? {};
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Missing text' });
    }

    const key = process.env.AZURE_SPEECH_KEY;
    const region = process.env.AZURE_SPEECH_REGION;
    if (!key || !region) {
      return res.status(500).json({ error: 'Missing AZURE_SPEECH_KEY or AZURE_SPEECH_REGION' });
    }

    const selectedVoice = resolveVoice(voice);
    const prosodyRate = formatProsodyRate(rate);
    const safeText = escapeXml(text.trim().slice(0, 1000));

    const ssml = `<speak version="1.0" xml:lang="${selectedVoice.locale}"><voice name="${escapeXml(selectedVoice.voiceName)}"><prosody rate="${prosodyRate}">${safeText}</prosody></voice></speak>`;

    const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
    const azureRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'me-mates-railway',
      },
      body: ssml,
    });

    if (!azureRes.ok) {
      const errText = await azureRes.text();
      return res.status(azureRes.status).json({
        error: 'Azure Speech request failed',
        voice: selectedVoice.voiceName,
        detail: errText.slice(0, 500),
      });
    }

    const audioBuffer = Buffer.from(await azureRes.arrayBuffer());
    res.set('Content-Type', 'audio/mpeg');
    res.set('Cache-Control', 'no-store');
    return res.send(audioBuffer);
  } catch (err) {
    console.error('TTS error:', err);
    return res.status(500).json({ error: 'Internal TTS error' });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
