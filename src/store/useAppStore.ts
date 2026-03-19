import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Language, FileQueueItem, AnalysisReport, WeeklyInsights } from '../types';

const STORAGE_KEYS = {
  language: '@darkread/language',
  onboarding: '@darkread/onboarding',
  legalAcceptedAt: '@darkread/legalAcceptedAt',
  isPro: '@darkread/isPro',
  analysisCount: '@darkread/analysisCount',
};

type AppState = {
  language: Language;
  isPro: boolean;
  analysisCount: number;
  onboardingComplete: boolean;
  legalAcceptedAt: number | null;
  recordingQueue: FileQueueItem[];
  reports: AnalysisReport[];
  weeklyInsights: WeeklyInsights | null;
  setLanguage: (l: Language) => void;
  completedOnboarding: () => void;
  acceptLegal: () => void;
  addToQueue: (item: Omit<FileQueueItem, 'id' | 'status'>) => void;
  updateQueueItem: (id: string, update: Partial<FileQueueItem>) => void;
  addReport: (report: AnalysisReport) => void;
  removeQueueItem: (id: string) => void;
  incrementAnalysis: () => void;
  upgradeToPro: () => void;
  hydrate: () => Promise<void>;
};

export const useAppStore = create<AppState>((set, get) => ({
  language: 'en',
  isPro: false,
  analysisCount: 0,
  onboardingComplete: false,
  legalAcceptedAt: null,
  recordingQueue: [],
  reports: [],
  weeklyInsights: null,

  setLanguage: (language) => {
    set({ language });
    AsyncStorage.setItem(STORAGE_KEYS.language, language);
  },

  completedOnboarding: () => {
    set({ onboardingComplete: true });
    AsyncStorage.setItem(STORAGE_KEYS.onboarding, 'true');
  },

  acceptLegal: () => {
    const now = Date.now();
    set({ legalAcceptedAt: now });
    AsyncStorage.setItem(STORAGE_KEYS.legalAcceptedAt, String(now));
  },

  addToQueue: (item) => {
    const newItem: FileQueueItem = {
      ...item,
      id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      status: 'QUEUED',
    };
    set((s) => ({ recordingQueue: [...s.recordingQueue, newItem] }));
  },

  updateQueueItem: (id, update) => {
    set((s) => ({
      recordingQueue: s.recordingQueue.map((i) => (i.id === id ? { ...i, ...update } : i)),
    }));
  },

  addReport: (report) => {
    set((s) => ({ reports: [report, ...s.reports] }));
  },

  removeQueueItem: (id) => {
    set((s) => ({ recordingQueue: s.recordingQueue.filter((i) => i.id !== id) }));
  },

  incrementAnalysis: () => {
    set((s) => {
      const n = s.analysisCount + 1;
      AsyncStorage.setItem(STORAGE_KEYS.analysisCount, String(n));
      return { analysisCount: n };
    });
  },

  upgradeToPro: () => {
    set({ isPro: true });
    AsyncStorage.setItem(STORAGE_KEYS.isPro, 'true');
  },

  hydrate: async () => {
    try {
      const [lang, onboarding, legalAt, isPro, count] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.language),
        AsyncStorage.getItem(STORAGE_KEYS.onboarding),
        AsyncStorage.getItem(STORAGE_KEYS.legalAcceptedAt),
        AsyncStorage.getItem(STORAGE_KEYS.isPro),
        AsyncStorage.getItem(STORAGE_KEYS.analysisCount),
      ]);
      set({
        language: (lang as Language) || 'en',
        onboardingComplete: onboarding === 'true',
        legalAcceptedAt: legalAt ? parseInt(legalAt, 10) : null,
        isPro: isPro === 'true',
        analysisCount: parseInt(count || '0', 10),
      });
    } catch {
      /* ignore hydrate errors */
    }
  },
}));
