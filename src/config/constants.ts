export type LangCode = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'hi' | 'ru' | 'zh' | 'ja';

export const CANONICAL_ORIGIN = 'https://wordcue.bastelar.com';
export const ADSENSE_CLIENT = 'ca-pub-4319665628083464';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

export interface LanguageMeta {
  code: LangCode;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeLabel: 'Русский', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', nativeLabel: '中文', dir: 'ltr' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語', dir: 'ltr' },
];

export const DEFAULT_LANG: LangCode = 'en';

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return SUPPORTED_LANGUAGES.some((item) => item.code === value);
}

/**
 * Single source of truth for canonical & hreflang URLs.
 * Never uses window.location.origin, localhost, or *.pages.dev preview hosts.
 */
export function getCanonicalUrl(lang: LangCode): string {
  return lang === DEFAULT_LANG ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

/**
 * Forces every Amazon product or search link to point exclusively to https://www.amazon.es
 * with the affiliate tag=bastelar-21.
 */
export function buildAmazonEsAffiliateUrl(searchKeywordsOrPath: string): string {
  const trimmed = searchKeywordsOrPath.trim();
  let url: URL;

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      url = new URL(`https://www.amazon.es${parsed.pathname}${parsed.search}`);
    } catch {
      url = new URL('https://www.amazon.es/s');
      url.searchParams.set('k', trimmed);
    }
  } else if (trimmed.startsWith('/')) {
    url = new URL(`https://www.amazon.es${trimmed}`);
  } else {
    url = new URL('https://www.amazon.es/s');
    url.searchParams.set('k', trimmed);
  }

  url.protocol = 'https:';
  url.hostname = 'www.amazon.es';
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}
