import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Eraser,
  Globe,
  Link2,
  MessageCircle,
  Printer,
  Sparkles,
} from 'lucide-react';
import {
  CANONICAL_ORIGIN,
  DEFAULT_LANG,
  getCanonicalUrl,
  isSupportedLang,
  SUPPORTED_LANGUAGES,
  type LangCode,
} from './config/constants';
import { TRANSLATIONS } from './i18n/translations';
import {
  analyzeSpanishMetrics,
  analyzeStyle,
  cleanAllFormatting,
  collapseSpaces,
  computeCoreMetrics,
  computeLimitIndicators,
  estimateReadingTime,
  extractEntities,
  normalizeLineBreaks,
  removeEmptyLines,
  toLowerCaseText,
  toSentenceCaseText,
  toTitleCaseText,
  toUpperCaseText,
} from './utils/textAnalysis';
import {
  buildShareHashUrl,
  buildWhatsAppShareUrl,
  parseShareHash,
  type WorkspaceTab,
} from './utils/shareState';
import {
  loadWorkspace,
  saveWorkspace,
  validateWorkspaceObject,
  type SavedDraft,
  type StoredWorkspace,
} from './utils/storage';
import { AnalysisTabs } from './components/AnalysisTabs';
import { WordCueSvg } from './components/WordCueSvg';
import { AdSlot } from './components/AdSlot';
import { AffiliateShelf } from './components/AffiliateShelf';
import { SeoEditorialSection } from './components/SeoEditorialSection';

function detectInitialLang(storedLang?: LangCode, hashLang?: LangCode): LangCode {
  if (hashLang) return hashLang;
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isSupportedLang(queryLang)) return queryLang;
  }
  if (storedLang && isSupportedLang(storedLang)) {
    return storedLang;
  }
  if (typeof navigator !== 'undefined') {
    const nav = navigator.language.toLowerCase().split('-')[0];
    if (isSupportedLang(nav)) return nav;
  }
  return DEFAULT_LANG;
}

export default function App() {
  const initialData = useMemo(() => {
    const stored = loadWorkspace();
    const shared = typeof window !== 'undefined' ? parseShareHash(window.location.hash) : null;
    const hasStoredBefore =
      typeof window !== 'undefined' && Boolean(localStorage.getItem('wordcue_workspace_v1'));

    const initialLang = detectInitialLang(
      hasStoredBefore ? stored.preferences.lang : undefined,
      shared?.l
    );

    return {
      stored,
      shared,
      initialLang,
    };
  }, []);

  const [lang, setLang] = useState<LangCode>(initialData.initialLang);
  const [text, setText] = useState<string>(
    initialData.shared?.t ?? initialData.stored.currentText ?? ''
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    initialData.shared?.tab ?? 'syllables'
  );
  const [silentWpm, setSilentWpm] = useState<number>(initialData.stored.preferences.silentWpm);
  const [aloudWpm, setAloudWpm] = useState<number>(initialData.stored.preferences.aloudWpm);
  const [filterStopwords, setFilterStopwords] = useState<boolean>(
    initialData.stored.preferences.filterStopwords
  );
  const [customStopwords, setCustomStopwords] = useState<string>(
    initialData.stored.preferences.customStopwords
  );
  const [drafts, setDrafts] = useState<SavedDraft[]>(initialData.stored.drafts);

  const [copiedText, setCopiedText] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [shareTruncated, setShareTruncated] = useState(false);

  const t = TRANSLATIONS[lang];
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];

  // Persist workspace locally in localStorage
  useEffect(() => {
    const payload: StoredWorkspace = {
      version: 1,
      currentText: text,
      preferences: {
        lang,
        silentWpm,
        aloudWpm,
        filterStopwords,
        customStopwords,
      },
      drafts,
    };
    saveWorkspace(payload);
  }, [text, lang, silentWpm, aloudWpm, filterStopwords, customStopwords, drafts]);

  // Synchronize HTML lang/dir, canonical URL, OpenGraph, and JSON-LD (pinned to CANONICAL_ORIGIN)
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.metaTitle;

    const canonicalHref = getCanonicalUrl(lang);
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalHref);

    setMeta('meta[name="description"]', t.metaDescription);
    setMeta('meta[property="og:url"]', canonicalHref);
    setMeta('meta[property="og:title"]', t.metaTitle);
    setMeta('meta[property="og:description"]', t.metaDescription);
    setMeta('meta[name="twitter:title"]', t.metaTitle);
    setMeta('meta[name="twitter:description"]', t.metaDescription);

    const jsonLdEl = document.getElementById('wordcue-jsonld');
    if (jsonLdEl) {
      const schemaGraph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: 'WordCue',
            url: canonicalHref,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            inLanguage: lang,
            description: t.metaDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'EUR',
            },
          },
          {
            '@type': 'HowTo',
            name: t.h1,
            url: `${CANONICAL_ORIGIN}/`,
            step: t.editorialSections.slice(0, 3).map((sec) => ({
              '@type': 'HowToStep',
              name: sec.title,
              text: sec.body,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.faqItems.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          },
        ],
      };
      jsonLdEl.textContent = JSON.stringify(schemaGraph);
    }
  }, [lang, langMeta.dir, t]);

  // Real-time deterministic calculations
  const core = useMemo(() => computeCoreMetrics(text), [text]);
  const silentTime = useMemo(
    () => estimateReadingTime(core.words, silentWpm),
    [core.words, silentWpm]
  );
  const aloudTime = useMemo(
    () => estimateReadingTime(core.words, aloudWpm),
    [core.words, aloudWpm]
  );
  const limits = useMemo(
    () => computeLimitIndicators(core.charsWithSpaces),
    [core.charsWithSpaces]
  );
  const spanishAnalysis = useMemo(() => analyzeSpanishMetrics(text), [text]);
  const styleAnalysis = useMemo(
    () => analyzeStyle(text, filterStopwords, customStopwords),
    [text, filterStopwords, customStopwords]
  );
  const extracted = useMemo(() => extractEntities(text), [text]);

  const limitLabels: Record<string, string> = {
    seoTitle: t.seoTitleLabel,
    metaDesc: t.metaDescLabel,
    socialPost: t.socialPostLabel,
    abstract: t.abstractLabel,
  };

  const handleCopyText = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Clipboard blocked gracefully
    }
  };

  const handleCopyShareLink = async () => {
    const { url, truncated } = buildShareHashUrl(text, lang, activeTab);
    setShareTruncated(truncated);
    window.history.replaceState(null, '', url.slice(url.indexOf('#')));
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Fallback: hash is already updated in address bar
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const whatsAppUrl = useMemo(() => {
    const { url } = buildShareHashUrl(text, lang, activeTab);
    const summary = `WordCue — ${core.words} ${t.words.toLowerCase()}, ${core.charsWithSpaces} ${t.charsWithSpaces.toLowerCase()} (${silentTime.minutes}${t.minShort} ${silentTime.seconds}${t.secShort} / ${aloudTime.minutes}${t.minShort} ${aloudTime.seconds}${t.secShort})`;
    return buildWhatsAppShareUrl(summary, url);
  }, [text, lang, activeTab, core.words, core.charsWithSpaces, silentTime, aloudTime, t]);

  const handleSaveDraft = (title: string, note: string) => {
    const newDraft: SavedDraft = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      text,
      note,
      updatedAt: new Date().toISOString(),
      wordCount: core.words,
    };
    setDrafts((prev) => [newDraft, ...prev].slice(0, 30));
  };

  const handleExportJson = () => {
    const data: StoredWorkspace = {
      version: 1,
      currentText: text,
      preferences: {
        lang,
        silentWpm,
        aloudWpm,
        filterStopwords,
        customStopwords,
      },
      drafts,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wordcue-workspace-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as Partial<StoredWorkspace>;
      const valid = validateWorkspaceObject(parsed);
      setText(valid.currentText);
      setLang(valid.preferences.lang);
      setSilentWpm(valid.preferences.silentWpm);
      setAloudWpm(valid.preferences.aloudWpm);
      setFilterStopwords(valid.preferences.filterStopwords);
      setCustomStopwords(valid.preferences.customStopwords);
      setDrafts(valid.drafts);
      return true;
    } catch {
      return false;
    }
  };

  const formatDuration = (min: number, sec: number) =>
    `${min}${t.minShort} ${sec.toString().padStart(2, '0')}${t.secShort}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="print-hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <a
            href={getCanonicalUrl(lang)}
            className="text-xl font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            WordCue
          </a>

          {/* Zone 2: 4–5 single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#analyzer"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navAnalyzer}
            </a>
            <a
              href="#syllables"
              onClick={() => setActiveTab('syllables')}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navSyllables}
            </a>
            <a
              href="#guide"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navGuide}
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navFaq}
            </a>
            <a
              href="#gear"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navGear}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (Language Switcher) */}
          <div className="flex items-center shrink-0">
            <label htmlFor="lang-select" className="sr-only">
              Language
            </label>
            <div className="relative inline-flex items-center">
              <Globe
                className="w-4 h-4 text-slate-500 absolute start-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => {
                  const next = e.target.value;
                  if (isSupportedLang(next)) setLang(next);
                }}
                className="ps-9 pe-7 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg hover:border-slate-300 focus:outline-none focus:border-[#1E40AF] cursor-pointer whitespace-nowrap shrink-0"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero / H1 */}
        <section id="analyzer" className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight text-balance">
            {t.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {t.subtitle}
          </p>
        </section>

        {/* Core Instant Metrics Strip */}
        <section aria-label="Core counts" className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">{t.words}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#1E40AF] font-mono tabular-nums mt-1">
              {core.words}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">{t.charsWithSpaces}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-mono tabular-nums mt-1">
              {core.charsWithSpaces}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">{t.charsWithoutSpaces}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-mono tabular-nums mt-1">
              {core.charsWithoutSpaces}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">{t.sentences}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-mono tabular-nums mt-1">
              {core.sentences}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">{t.paragraphs}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-mono tabular-nums mt-1">
              {core.paragraphs}
            </div>
          </div>
        </section>

        {/* Primary Workspace Grid: Editor + Reading Time & Limits */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Textarea & Quick Action Bar */}
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 space-y-4">
            {/* Toolbar */}
            <div className="print-hidden flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setText(t.sampleText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                  <span>{t.sampleBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setText('')}
                  disabled={!text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.clearBtn}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  disabled={!text}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    copiedText
                      ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                      : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:bg-slate-100'
                  }`}
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.copyTextBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    copiedShare
                      ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                      : 'bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE] hover:bg-[#DBEAFE]'
                  }`}
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.shareLink}</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.shareWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.printReport}</span>
                </button>
              </div>
            </div>

            {shareTruncated && (
              <div className="print-hidden flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg">
                <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>{t.shareTruncatedWarning}</span>
              </div>
            )}

            <label htmlFor="wordcue-editor" className="sr-only">
              {t.h1}
            </label>
            <textarea
              id="wordcue-editor"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (shareTruncated) setShareTruncated(false);
              }}
              placeholder={t.pastePlaceholder}
              rows={13}
              className="w-full min-h-[290px] p-4 text-sm sm:text-base leading-relaxed text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg resize-y focus:outline-none focus:bg-white focus:border-[#1E40AF] transition-colors"
            />

            {/* Secondary inline text metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 pt-1">
              <div className="flex flex-wrap items-center gap-2.5 tabular-nums">
                <span>
                  {t.lines}: <strong className="font-mono text-[#0F172A]">{core.lines}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.uniqueWords}:{' '}
                  <strong className="font-mono text-[#0F172A]">{core.uniqueWords}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.avgWordLen}:{' '}
                  <strong className="font-mono text-[#0F172A]">{core.avgWordLength}</strong>
                </span>
              </div>
              <div className="font-mono tabular-nums text-slate-600">
                ES {t.metricSyllables}:{' '}
                <strong className="text-[#1E40AF]">{spanishAnalysis.metricSyllables}</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Reading Times & Character Limit Bars */}
          <div className="lg:col-span-4 space-y-5">
            {/* Silent & Voiceover Reading Times */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">{t.silentReading}</span>
                  <div className="flex items-center gap-1.5">
                    <input
                      aria-label={t.silentReading}
                      type="number"
                      min={100}
                      max={400}
                      step={10}
                      value={silentWpm}
                      onChange={(e) =>
                        setSilentWpm(Math.max(100, Math.min(400, Number(e.target.value) || 210)))
                      }
                      className="w-16 px-2 py-1 text-xs font-mono tabular-nums text-end bg-[#F8FAFC] border border-[#E2E8F0] rounded focus:outline-none focus:border-[#1E40AF]"
                    />
                    <span className="text-[11px] text-slate-500">{t.wpmUnit}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#0F172A] font-mono tabular-nums">
                  {formatDuration(silentTime.minutes, silentTime.seconds)}
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">{t.aloudReading}</span>
                  <div className="flex items-center gap-1.5">
                    <input
                      aria-label={t.aloudReading}
                      type="number"
                      min={80}
                      max={250}
                      step={5}
                      value={aloudWpm}
                      onChange={(e) =>
                        setAloudWpm(Math.max(80, Math.min(250, Number(e.target.value) || 140)))
                      }
                      className="w-16 px-2 py-1 text-xs font-mono tabular-nums text-end bg-[#F8FAFC] border border-[#E2E8F0] rounded focus:outline-none focus:border-[#1E40AF]"
                    />
                    <span className="text-[11px] text-slate-500">{t.wpmUnit}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#1E40AF] font-mono tabular-nums">
                  {formatDuration(aloudTime.minutes, aloudTime.seconds)}
                </div>
              </div>
            </div>

            {/* Character Limits Progress Bars */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-bold text-[#0F172A]">{t.limitsHeading}</h2>
              <div className="space-y-3.5">
                {limits.map((lim) => {
                  const barColor =
                    lim.status === 'over'
                      ? 'bg-[#D97706]'
                      : lim.status === 'near'
                      ? 'bg-[#D97706]'
                      : 'bg-[#059669]';
                  const statusTextColor =
                    lim.status === 'within' ? 'text-[#059669]' : 'text-[#D97706]';
                  const statusLabel =
                    lim.status === 'over'
                      ? t.overLimit
                      : lim.status === 'near'
                      ? t.nearLimit
                      : t.withinLimit;

                  return (
                    <div key={lim.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#0F172A] truncate">
                          {limitLabels[lim.id]}
                        </span>
                        <span className="font-mono tabular-nums text-slate-600 shrink-0">
                          {lim.current} / {lim.limit}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-150 ${barColor}`}
                          style={{ width: `${lim.percentage}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className={`font-medium ${statusTextColor}`}>{statusLabel}</span>
                        <span className="font-mono tabular-nums text-slate-500">
                          {Math.round((lim.current / lim.limit) * 100)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Tabs: Spanish Syllables/Sinalefas, Style/Readability, Cleanup/Extract, Drafts/JSON */}
        <AnalysisTabs
          t={t}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          text={text}
          onTextTransform={setText}
          spanishAnalysis={spanishAnalysis}
          styleAnalysis={styleAnalysis}
          extracted={extracted}
          filterStopwords={filterStopwords}
          onToggleFilterStopwords={setFilterStopwords}
          customStopwords={customStopwords}
          onChangeCustomStopwords={setCustomStopwords}
          drafts={drafts}
          onSaveDraft={handleSaveDraft}
          onLoadDraft={(draft) => setText(draft.text)}
          onDeleteDraft={(id) => setDrafts((prev) => prev.filter((d) => d.id !== id))}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onPrintReport={() => window.print()}
          onCleanAll={() => setText((prev) => cleanAllFormatting(prev))}
          onCollapseSpaces={() => setText((prev) => collapseSpaces(prev))}
          onRemoveEmptyLines={() => setText((prev) => removeEmptyLines(prev))}
          onNormalizeBreaks={() => setText((prev) => normalizeLineBreaks(prev))}
          onUpper={() => setText((prev) => toUpperCaseText(prev))}
          onLower={() => setText((prev) => toLowerCaseText(prev))}
          onTitleCase={() => setText((prev) => toTitleCaseText(prev))}
          onSentenceCase={() => setText((prev) => toSentenceCaseText(prev))}
        />

        {/* Static SVG Pipeline Schematic (WordCueSvg) */}
        <WordCueSvg
          caption={t.svgCaption}
          step1Title={t.svgStep1Title}
          step1Sub={t.svgStep1Sub}
          step2Title={t.svgStep2Title}
          step2Sub={t.svgStep2Sub}
          step3Title={t.svgStep3Title}
          step3Sub={t.svgStep3Sub}
        />

        {/* AdSense Reserved Block 1 (Between Analyzer/SVG and Editorial SEO Guide — Zero CLS) */}
        <AdSlot slotId="1001001001" label={t.adLabel} variant="horizontal" />

        {/* Contextual Amazon.es Affiliate Showcase */}
        <AffiliateShelf
          heading={t.affiliateHeading}
          subheading={t.affiliateSub}
          disclosure={t.affiliateDisclosure}
          ctaLabel={t.viewOnAmazon}
          priceApproxLabel={t.priceApprox}
        />

        {/* Editorial SEO Guide & Interactive FAQ */}
        <SeoEditorialSection
          editorialHeading={t.editorialHeading}
          editorialSections={t.editorialSections}
          faqHeading={t.faqHeading}
          faqItems={t.faqItems}
          privacyBanner={t.privacyBanner}
        />

        {/* AdSense Reserved Block 2 (Bottom of page — Zero CLS) */}
        <AdSlot slotId="1001001002" label={t.adLabel} variant="rectangle" />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="print-hidden bg-white border-t border-[#E2E8F0] mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <strong className="text-[#0F172A]">WordCue</strong> ·{' '}
            <a
              href={`${CANONICAL_ORIGIN}/`}
              className="hover:text-[#1E40AF] underline underline-offset-2"
            >
              wordcue.bastelar.com
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {SUPPORTED_LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`hover:text-[#1E40AF] cursor-pointer ${
                  lang === l.code ? 'font-bold text-[#1E40AF]' : ''
                }`}
              >
                {l.nativeLabel}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
