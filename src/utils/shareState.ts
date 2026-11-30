import { isSupportedLang, type LangCode } from '../config/constants';

export type WorkspaceTab = 'syllables' | 'style' | 'tools' | 'drafts';

export interface SharePayload {
  t: string;
  l: LangCode;
  tab: WorkspaceTab;
}

export const MAX_SAFE_URL_HASH_CHARS = 3200;

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildShareHashUrl(
  text: string,
  lang: LangCode,
  tab: WorkspaceTab
): { url: string; truncated: boolean } {
  const currentBase = `${window.location.origin}${window.location.pathname}`;
  let workingText = text;
  let truncated = false;

  const tryEncode = (candidate: string) =>
    utf8ToBase64Url(JSON.stringify({ t: candidate, l: lang, tab }));

  let encoded = tryEncode(workingText);
  if (encoded.length > MAX_SAFE_URL_HASH_CHARS) {
    truncated = true;
    // Binary search largest prefix that fits safely in URL hash
    let low = 0;
    let high = workingText.length;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (tryEncode(workingText.slice(0, mid)).length <= MAX_SAFE_URL_HASH_CHARS) {
        low = mid;
      } else {
        high = mid - 1;
      }
    }
    workingText = workingText.slice(0, low);
    encoded = tryEncode(workingText);
  }

  return {
    url: `${currentBase}#c=${encoded}`,
    truncated,
  };
}

export function parseShareHash(hash: string): Partial<SharePayload> | null {
  if (!hash || !hash.includes('c=')) return null;
  const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
  const params = new URLSearchParams(cleanHash);
  const raw = params.get('c');
  if (!raw) return null;

  try {
    const parsed = JSON.parse(base64UrlToUtf8(raw)) as Record<string, unknown>;
    const result: Partial<SharePayload> = {};
    if (typeof parsed.t === 'string') result.t = parsed.t;
    if (typeof parsed.l === 'string' && isSupportedLang(parsed.l)) result.l = parsed.l;
    if (
      parsed.tab === 'syllables' ||
      parsed.tab === 'style' ||
      parsed.tab === 'tools' ||
      parsed.tab === 'drafts'
    ) {
      result.tab = parsed.tab;
    }
    return result;
  } catch {
    return null;
  }
}

export function buildWhatsAppShareUrl(summaryText: string, shareUrl: string): string {
  const message = `${summaryText}\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
