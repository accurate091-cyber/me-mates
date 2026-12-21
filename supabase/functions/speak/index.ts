const ALLOWED_ORIGIN = 'https://accurate091-cyber.github.io';

function corsHeaders(origin: string | null) {
  const allowOrigin = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, apikey',
  };
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: corsHeaders(origin),
    });
  }

  const key = Deno.env.get('AZURE_SPEECH_KEY');
  const region = Deno.env.get('AZURE_SPEECH_REGION');
  if (!key || !region) {
    return new Response(JSON.stringify({ error: 'Missing Azure config' }), {
      status: 500,
      headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
    });
  }

  const { text, rate = 1.0, voice = 'en-GB-AdaNeural' } = await req.json();
  const safeText = String(text ?? '').trim();
  if (!safeText) {
    return new Response(JSON.stringify({ error: 'Missing text' }), {
      status: 400,
      headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
    });
  }

  const ratePct = `${Math.round((Number(rate) - 1) * 100)}%`;
  const ssml = `<speak version='1.0' xml:lang='en-US'><voice name='${voice}'><prosody rate='${ratePct}'>${safeText}</prosody></voice></speak>`;

  const ttsRes = await fetch(
    `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      },
      body: ssml,
    }
  );

  if (!ttsRes.ok) {
    return new Response(JSON.stringify({ error: `Azure ${ttsRes.status}` }), {
      status: 502,
      headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
    });
  }

  const audioBuffer = await ttsRes.arrayBuffer();
  return new Response(audioBuffer, {
    status: 200,
    headers: {
      ...corsHeaders(origin),
      'Content-Type': 'audio/mpeg',
    },
  });
});
