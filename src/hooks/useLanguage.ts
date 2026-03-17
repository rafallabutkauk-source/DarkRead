import { useAppStore } from '../store/useAppStore';
import { strings, type StringKey } from '../i18n/strings';

export function useLanguage() {
  const language = useAppStore((s) => s.language);
  const lang = language === 'pl' ? 'pl' : 'en';
  const fallback: Record<string, string> = strings.en as unknown as Record<string, string>;
  return {
    lang,
    t: (key: StringKey) => strings[lang][key] ?? strings.en[key],
    tStr: (key: string) => (strings[lang] as Record<string, string>)[key] ?? fallback[key] ?? key,
    strings: strings[lang],
  };
}
