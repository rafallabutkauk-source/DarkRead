import type { TranscriptionResult, Speaker } from '../types';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

async function transcribeWithRetry(
  uri: string,
  language: 'en' | 'pl',
  attempt = 1
): Promise<TranscriptionResult> {
  const formData = new FormData();
  formData.append('file', { uri, type: 'audio/m4a', name: 'audio.m4a' } as unknown as Blob);
  formData.append('model', 'whisper-1');
  formData.append('language', language);

  const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${OPENAI_API_KEY}` },
    body: formData,
  });

  if (!res.ok) {
    if (attempt < 3) return transcribeWithRetry(uri, language, attempt + 1);
    throw new Error(`Whisper API error: ${res.status}`);
  }

  const data = await res.json();
  const transcript = typeof data.text === 'string' ? data.text : '';
  const duration = 0;
  const speakers: Speaker[] = [
    { id: '1', label: 'Speaker A', segments: [{ start: 0, end: duration, text: transcript }] },
  ];
  return { transcript, speakers, duration, language };
}

export async function transcribe(uri: string, language: 'en' | 'pl'): Promise<TranscriptionResult> {
  if (!OPENAI_API_KEY) {
    return mockTranscribe(uri, language);
  }
  try {
    return await transcribeWithRetry(uri, language);
  } catch {
    return mockTranscribe(uri, language);
  }
}

function mockTranscribe(_uri: string, language: 'en' | 'pl'): Promise<TranscriptionResult> {
  return Promise.resolve({
    transcript: '[Mock transcript – set EXPO_PUBLIC_OPENAI_API_KEY for real Whisper]',
    speakers: [
      { id: '1', label: 'Speaker A', segments: [{ start: 0, end: 30, text: 'Sample text.' }] },
    ],
    duration: 30,
    language,
  });
}
