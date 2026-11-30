import { DEFAULT_LANG, isSupportedLang, type LangCode } from '../config/constants';

export interface SavedDraft {
  id: string;
  title: string;
  text: string;
  note: string;
  updatedAt: string;
  wordCount: number;
}

export interface WorkspacePreferences {
  lang: LangCode;
  silentWpm: number;
  aloudWpm: number;
  filterStopwords: boolean;
  customStopwords: string;
}

export interface StoredWorkspace {
  version: 1;
  currentText: string;
  preferences: WorkspacePreferences;
  drafts: SavedDraft[];
}

const STORAGE_KEY = 'wordcue_workspace_v1';

export const DEFAULT_PREFERENCES: WorkspacePreferences = {
  lang: DEFAULT_LANG,
  silentWpm: 210,
  aloudWpm: 140,
  filterStopwords: true,
  customStopwords: '',
};

export function loadWorkspace(): StoredWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        version: 1,
        currentText: '',
        preferences: { ...DEFAULT_PREFERENCES },
        drafts: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredWorkspace>;
    return validateWorkspaceObject(parsed);
  } catch {
    return {
      version: 1,
      currentText: '',
      preferences: { ...DEFAULT_PREFERENCES },
      drafts: [],
    };
  }
}

export function saveWorkspace(data: StoredWorkspace): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors gracefully in private browsing modes
  }
}

export function validateWorkspaceObject(parsed: Partial<StoredWorkspace>): StoredWorkspace {
  const prefs = parsed.preferences ?? ({} as Partial<WorkspacePreferences>);
  const lang = isSupportedLang(prefs.lang) ? prefs.lang : DEFAULT_LANG;
  const silentWpm =
    typeof prefs.silentWpm === 'number' && prefs.silentWpm >= 80 && prefs.silentWpm <= 450
      ? Math.round(prefs.silentWpm)
      : DEFAULT_PREFERENCES.silentWpm;
  const aloudWpm =
    typeof prefs.aloudWpm === 'number' && prefs.aloudWpm >= 60 && prefs.aloudWpm <= 300
      ? Math.round(prefs.aloudWpm)
      : DEFAULT_PREFERENCES.aloudWpm;

  const drafts: SavedDraft[] = Array.isArray(parsed.drafts)
    ? parsed.drafts
        .filter(
          (d): d is SavedDraft =>
            typeof d === 'object' &&
            d !== null &&
            typeof d.id === 'string' &&
            typeof d.title === 'string' &&
            typeof d.text === 'string'
        )
        .map((d) => ({
          id: d.id,
          title: d.title,
          text: d.text,
          note: typeof d.note === 'string' ? d.note : '',
          updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : new Date().toISOString(),
          wordCount: typeof d.wordCount === 'number' ? d.wordCount : 0,
        }))
    : [];

  return {
    version: 1,
    currentText: typeof parsed.currentText === 'string' ? parsed.currentText : '',
    preferences: {
      lang,
      silentWpm,
      aloudWpm,
      filterStopwords:
        typeof prefs.filterStopwords === 'boolean' ? prefs.filterStopwords : true,
      customStopwords: typeof prefs.customStopwords === 'string' ? prefs.customStopwords : '',
    },
    drafts,
  };
}
