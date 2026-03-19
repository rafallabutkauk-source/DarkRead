import type { AnalysisResult } from '../types';

const ANTHROPIC_API_KEY = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;

const SYSTEM_PROMPT_EN = `You are an analyst familiar with patterns described in psychological and communication research (e.g. persuasion, influence, manipulation). Your role is to suggest possible patterns only—never to diagnose or advise. Rules: (1) Use cautious language: "may suggest", "could indicate", "patterns sometimes associated with"; (2) Do not make definitive claims about intent or character; (3) Base observations on patterns described in established research; (4) If uncertain, say so or omit; (5) Output is for educational awareness only, not professional advice. Analyse the transcript and return ONLY valid JSON: { "summary": string (one short paragraph, indicative only), "riskScore": number (0-100), "tactics": [{ "name": string, "confidence": number (0-1), "quote": string, "explanation": string (reference "patterns described in research" where relevant), "timestamp": number, "category": string }], "timeline": [{ "time": number, "event": string, "tag": string, "severity": "high"|"med"|"low" }], "toneAnalysis": { "deception": number, "stress": number, "confidence": number } }`;
const SYSTEM_PROMPT_PL = `Jesteś analitykiem znającym wzorce opisywane w badaniach psychologicznych i komunikacyjnych (perswazja, wpływ, manipulacja). Twoja rola to wyłącznie sugerowanie możliwych wzorców—nigdy diagnoza ani porada. Zasady: (1) Używaj ostrożnego języka: "może sugerować", "może wskazywać na", "wzorce niekiedy łączone z"; (2) Nie formułuj definitywnych twierdzeń o intencjach lub charakterze; (3) Opieraj obserwacje na wzorcach z badań; (4) W razie wątpliwości napisz to lub pomiń; (5) Wynik służy wyłącznie edukacji i świadomości, nie poradzie specjalistycznej. Przeanalizuj transkrypcję i zwróć TYLKO poprawny JSON: { "summary": string (krótki akapit, orientacyjnie), "riskScore": number (0-100), "tactics": [{ "name": string, "confidence": number (0-1), "quote": string, "explanation": string (odwołaj się do "wzorców opisywanych w badaniach" gdzie stosowne), "timestamp": number, "category": string }], "timeline": [{ "time": number, "event": string, "tag": string, "severity": "high"|"med"|"low" }], "toneAnalysis": { "deception": number, "stress": number, "confidence": number } }`;

export async function analyse(transcript: string, language: 'en' | 'pl'): Promise<AnalysisResult> {
  if (!ANTHROPIC_API_KEY) return mockAnalyse(transcript, language);

  const systemPrompt = language === 'pl' ? SYSTEM_PROMPT_PL : SYSTEM_PROMPT_EN;
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: systemPrompt,
        messages: [{ role: 'user', content: transcript }],
      }),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}`);
    const data = await res.json();
    const text = data.content?.[0]?.text ?? '';
    const parsed = parseAnalysisJson(text);
    return parsed ?? mockAnalyse(transcript, language);
  } catch {
    return mockAnalyse(transcript, language);
  }
}

function parseAnalysisJson(text: string): AnalysisResult | null {
  try {
    const jsonStr = text
      .replace(/```json?\s*/g, '')
      .replace(/```\s*$/g, '')
      .trim();
    const o = JSON.parse(jsonStr);
    return {
      summary: o.summary ?? '',
      riskScore: o.riskScore,
      tactics: Array.isArray(o.tactics) ? o.tactics : [],
      timeline: Array.isArray(o.timeline) ? o.timeline : [],
      toneAnalysis: o.toneAnalysis,
    };
  } catch {
    return null;
  }
}

function mockAnalyse(_transcript: string, language: 'en' | 'pl'): AnalysisResult {
  return {
    summary:
      language === 'pl'
        ? '[Mock – ustaw EXPO_PUBLIC_ANTHROPIC_API_KEY]'
        : '[Mock – set EXPO_PUBLIC_ANTHROPIC_API_KEY for real analysis]',
    riskScore: 42,
    tactics: [
      {
        name: 'Gaslighting',
        confidence: 0.7,
        quote: 'Sample quote',
        explanation: 'Mock explanation',
        timestamp: 0,
        category: 'Mind Control',
      },
    ],
    timeline: [{ time: 0, event: 'Sample event', tag: 'manipulation', severity: 'med' }],
    toneAnalysis: { deception: 0.5, stress: 0.3, confidence: 0.6 },
  };
}
