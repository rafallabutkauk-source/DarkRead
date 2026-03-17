export type Language = 'en' | 'pl' | 'bilingual';

export type Speaker = {
  id: string;
  label: string;
  segments: { start: number; end: number; text: string }[];
};

export type TranscriptionResult = {
  transcript: string;
  speakers: Speaker[];
  duration: number;
  language: string;
};

export type TacticFound = {
  name: string;
  confidence: number;
  quote: string;
  explanation: string;
  timestamp?: number;
  category?: string;
};

export type TimelineEvent = {
  time: number;
  event: string;
  tag: string;
  severity?: 'high' | 'med' | 'low';
};

export type ToneAnalysis = {
  deception?: number;
  stress?: number;
  confidence?: number;
};

export type AnalysisResult = {
  summary: string;
  riskScore?: number;
  tactics: TacticFound[];
  timeline: TimelineEvent[];
  toneAnalysis?: ToneAnalysis;
};

export type FileQueueItem = {
  id: string;
  uri: string;
  name: string;
  duration?: number;
  size?: number;
  language: 'en' | 'pl';
  status: 'QUEUED' | 'ANALYSING' | 'DONE';
  progress?: number;
  report?: AnalysisReport;
};

export type AnalysisReport = {
  id: string;
  audioUri: string;
  filename: string;
  language: Language;
  transcription: TranscriptionResult;
  analysis: AnalysisResult;
  createdAt: number;
};

export type WeeklyInsights = {
  weekStart: string;
  tacticsCount: number;
  peopleCount: number;
  sessionsCount: number;
  score: number;
  items: { icon: string; title: string; description: string }[];
};

export type ExportOptions = {
  includeTranscription: boolean;
  includeTacticBreakdown: boolean;
  includeToneCharts: boolean;
  includeDefenceAdvice: boolean;
};

export type TacticDefinition = {
  id: string;
  name: string;
  namepl: string;
  category: string;
  danger: 'HIGH' | 'MED' | 'LOW';
  description: string;
  descriptionpl: string;
  examples: string[];
  defence: string;
};
