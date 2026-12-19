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

    const selectedVoice =
      typeof voice === 'string' && voice.trim()
        ? voice.trim()
        : process.env.AZURE_SPEECH_VOICE || 'en-GB-SoniaNeural';

    const prosodyRate = formatProsodyRate(rate);
    const safeText = escapeXml(text.trim().slice(0, 1000));

    const ssml = `<speak version="1.0" xml:lang="en-GB"><voice name="${escapeXml(selectedVoice)}"><prosody rate="${prosodyRate}">${safeText}</prosody></voice></speak>`;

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
