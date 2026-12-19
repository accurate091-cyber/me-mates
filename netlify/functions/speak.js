import { sdk } from 'microsoft-cognitiveservices-speech-sdk';

export const handler = async (event) => {
  const { text } = JSON.parse(event.body || '{}');

  const speechConfig = sdk.SpeechConfig.fromSubscription(
    process.env.AZURE_SPEECH_KEY,
    process.env.AZURE_SPEECH_REGION
  );
  speechConfig.speechSynthesisLanguage = 'en-GB';
  speechConfig.speechSynthesisVoiceName = 'en-GB-RyanNeural';

  const synthesizer = new sdk.SpeechSynthesizer(speechConfig);

  return new Promise((resolve, reject) => {
    synthesizer.speakTextAsync(
      text,
      (result) => {
        if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
          resolve({
            statusCode: 200,
            headers: { 'Content-Type': 'audio/mpeg' },
            body: result.audioData.toString('base64'),
            isBase64Encoded: true,
          });
        } else {
          resolve({ statusCode: 500, body: result.errorDetails });
        }
        synthesizer.close();
      },
      (error) => {
        synthesizer.close();
        resolve({ statusCode: 500, body: error.toString() });
      }
    );
  });
};
