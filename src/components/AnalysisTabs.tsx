import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FileText,
  Printer,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type { TranslationSet } from '../i18n/translations';
import type {
  ExtractedEntities,
  SpanishSyllableAnalysis,
  StyleAnalysis,
} from '../utils/textAnalysis';
import type { SavedDraft } from '../utils/storage';
import type { WorkspaceTab } from '../utils/shareState';

interface AnalysisTabsProps {
  t: TranslationSet;
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  text: string;
  onTextTransform: (newText: string) => void;
  spanishAnalysis: SpanishSyllableAnalysis;
  styleAnalysis: StyleAnalysis;
  extracted: ExtractedEntities;
  filterStopwords: boolean;
  onToggleFilterStopwords: (val: boolean) => void;
  customStopwords: string;
  onChangeCustomStopwords: (val: string) => void;
  drafts: SavedDraft[];
  onSaveDraft: (title: string, note: string) => void;
  onLoadDraft: (draft: SavedDraft) => void;
  onDeleteDraft: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
  onPrintReport: () => void;
  onCleanAll: () => void;
  onCollapseSpaces: () => void;
  onRemoveEmptyLines: () => void;
  onNormalizeBreaks: () => void;
  onUpper: () => void;
  onLower: () => void;
  onTitleCase: () => void;
  onSentenceCase: () => void;
}

export const AnalysisTabs: React.FC<AnalysisTabsProps> = ({
  t,
  activeTab,
  onTabChange,
  text,
  spanishAnalysis,
  styleAnalysis,
  extracted,
  filterStopwords,
  onToggleFilterStopwords,
  customStopwords,
  onChangeCustomStopwords,
  drafts,
  onSaveDraft,
  onLoadDraft,
  onDeleteDraft,
  onExportJson,
  onImportJson,
  onPrintReport,
  onCleanAll,
  onCollapseSpaces,
  onRemoveEmptyLines,
  onNormalizeBreaks,
  onUpper,
  onLower,
  onTitleCase,
  onSentenceCase,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [importFeedback, setImportFeedback] = useState<'ok' | 'error' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyList = async (key: string, items: string[]) => {
    if (items.length === 0) return;
    try {
      await navigator.clipboard.writeText(items.join('\n'));
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const cleanTitle =
      draftTitle.trim() || `${text.trim().slice(0, 32)}${text.trim().length > 32 ? '…' : ''}`;
    onSaveDraft(cleanTitle, draftNote.trim());
    setDraftTitle('');
    setDraftNote('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const ok = onImportJson(content);
      setImportFeedback(ok ? 'ok' : 'error');
      window.setTimeout(() => setImportFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const reasonLabel = (reason: SpanishSyllableAnalysis['ambiguousCases'][number]['reason']) => {
    switch (reason) {
      case 'hiatus_diphthong':
        return t.reasonHiatus;
      case 'proper_noun':
        return t.reasonProperNoun;
      case 'acronym_foreign':
        return t.reasonAcronymForeign;
      case 'sinalefa_edge':
        return t.reasonSinalefaEdge;
    }
  };

  const bandLabel = (band: StyleAnalysis['readabilityBand']) => {
    switch (band) {
      case 'easy':
        return t.bandEasy;
      case 'standard':
        return t.bandStandard;
      case 'dense':
        return t.bandDense;
    }
  };

  const tabs: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'syllables', label: t.tabSyllables },
    { id: 'style', label: t.tabStyle },
    { id: 'tools', label: t.tabTools },
    { id: 'drafts', label: t.tabDrafts },
  ];

  return (
    <section
      id="syllables"
      className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden print-break-avoid"
    >
      {/* Segmented Tab Bar */}
      <div
        role="tablist"
        aria-label="Analysis tabs"
        className="print-hidden flex items-center gap-1 p-2 bg-[#F8FAFC] border-b border-[#E2E8F0] overflow-x-auto"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                isActive
                  ? 'bg-[#1E40AF] text-white'
                  : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6">
        {/* TAB 1: SPANISH SYLLABLES & SINALEFAS */}
        {activeTab === 'syllables' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">{t.syllablesHeading}</h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.syllablesSub}</p>
            </div>

            {/* 3 Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <div className="text-xs font-medium text-slate-500">
                  {t.grammaticalSyllables}
                </div>
                <div className="text-2xl font-bold text-[#0F172A] font-mono tabular-nums mt-1">
                  {spanishAnalysis.grammaticalSyllables}
                </div>
              </div>
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <div className="text-xs font-medium text-slate-500">{t.sinalefas}</div>
                <div className="text-2xl font-bold text-[#1E40AF] font-mono tabular-nums mt-1">
                  {spanishAnalysis.sinalefaCount}
                </div>
              </div>
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <div className="text-xs font-medium text-slate-500">{t.metricSyllables}</div>
                <div className="text-2xl font-bold text-[#059669] font-mono tabular-nums mt-1">
                  {spanishAnalysis.metricSyllables}
                </div>
              </div>
            </div>

            {/* Explicit Ambiguity Warning Box */}
            {spanishAnalysis.ambiguousCases.length > 0 ? (
              <div
                role="status"
                className="p-4 bg-[#FFFBEB] border border-[#FCD34D] rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#92400E]">{t.ambiguityTitle}</h3>
                    <p className="text-xs text-[#92400E]/90 mt-0.5">{t.ambiguityDesc}</p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-xs text-start border-collapse">
                        <tbody>
                          {spanishAnalysis.ambiguousCases.slice(0, 12).map((item, idx) => (
                            <tr
                              key={`${item.token}-${item.line}-${idx}`}
                              className="border-t border-[#FDE68A]"
                            >
                              <td className="py-1.5 pe-3 font-mono font-semibold text-[#78350F]">
                                {item.token}
                              </td>
                              <td className="py-1.5 pe-3 text-[#92400E]">
                                {reasonLabel(item.reason)}
                              </td>
                              <td className="py-1.5 text-end font-mono tabular-nums text-[#92400E]">
                                L{item.line}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-600">
                {t.noAmbiguities}
              </div>
            )}

            {/* Line-by-line Scansion */}
            {spanishAnalysis.lineSummaries.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] mb-3">{t.lineBreakdown}</h3>
                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-xs sm:text-sm text-start border-collapse">
                    <thead className="bg-[#F8FAFC] text-slate-500 border-b border-[#E2E8F0]">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold text-start w-12">#</th>
                        <th className="py-2.5 px-3 font-semibold text-start">Text</th>
                        <th className="py-2.5 px-3 font-semibold text-end whitespace-nowrap">
                          {t.grammaticalSyllables}
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-end whitespace-nowrap">
                          {t.sinalefas}
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-end whitespace-nowrap">
                          {t.metricSyllables}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {spanishAnalysis.lineSummaries.map((line) => (
                        <tr key={line.lineNumber} className="hover:bg-slate-50">
                          <td className="py-2 px-3 font-mono tabular-nums text-slate-500">
                            {line.lineNumber}
                          </td>
                          <td className="py-2 px-3 text-[#0F172A]">
                            <div>{line.text}</div>
                            {line.sinalefaPairs.length > 0 && (
                              <div className="text-[11px] font-mono text-[#1E40AF] mt-0.5">
                                {line.sinalefaPairs.join(' · ')}
                              </div>
                            )}
                          </td>
                          <td className="py-2 px-3 font-mono tabular-nums text-end text-slate-700">
                            {line.grammaticalSyllables}
                          </td>
                          <td className="py-2 px-3 font-mono tabular-nums text-end text-[#1E40AF]">
                            {line.sinalefas}
                          </td>
                          <td className="py-2 px-3 font-mono tabular-nums text-end font-bold text-[#059669]">
                            {line.metricSyllables}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Word-by-word Syllable Breakdown */}
            {spanishAnalysis.wordBreakdowns.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">{t.wordBreakdown}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
                  {spanishAnalysis.wordBreakdowns.slice(0, 64).map((wb, idx) => (
                    <div
                      key={`${wb.word}-${idx}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md"
                    >
                      <span className="font-mono text-[#0F172A] truncate">
                        {wb.syllables.join('·')}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 shrink-0">
                        {wb.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: STYLE & READABILITY */}
        {activeTab === 'style' && (
          <div className="space-y-6">
            {/* Stopword Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F172A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterStopwords}
                  onChange={(e) => onToggleFilterStopwords(e.target.checked)}
                  className="w-4 h-4 accent-[#1E40AF] rounded cursor-pointer"
                />
                <span>{t.filterStopwords}</span>
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 md:max-w-md">
                <label
                  htmlFor="custom-stopwords"
                  className="text-xs font-medium text-slate-600 whitespace-nowrap"
                >
                  {t.customStopwordsLabel}:
                </label>
                <input
                  id="custom-stopwords"
                  type="text"
                  value={customStopwords}
                  onChange={(e) => onChangeCustomStopwords(e.target.value)}
                  placeholder={t.customStopwordsPlaceholder}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-[#E2E8F0] rounded-md text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>
            </div>

            {/* Rhythm & Readability */}
            <div>
              <h3 className="text-base font-bold text-[#0F172A] mb-3">{t.rhythmReadability}</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <div className="text-xs text-slate-500">{t.avgSentenceLen}</div>
                  <div className="text-xl font-bold text-[#0F172A] font-mono tabular-nums mt-1">
                    {styleAnalysis.avgSentenceLength}
                  </div>
                </div>
                <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <div className="text-xs text-slate-500">{t.longSentencesCount}</div>
                  <div
                    className={`text-xl font-bold font-mono tabular-nums mt-1 ${
                      styleAnalysis.longSentences.length > 0 ? 'text-[#D97706]' : 'text-[#059669]'
                    }`}
                  >
                    {styleAnalysis.longSentences.length}
                  </div>
                </div>
                <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <div className="text-xs text-slate-500">{t.longestLabel}</div>
                  <div className="text-xl font-bold text-[#0F172A] font-mono tabular-nums mt-1">
                    {styleAnalysis.longestSentenceLength}
                  </div>
                </div>
                <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <div className="text-xs text-slate-500">{t.readabilityIndex}</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-bold text-[#1E40AF] font-mono tabular-nums">
                      {styleAnalysis.readabilityScore}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      · {bandLabel(styleAnalysis.readabilityBand)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2">{t.orientativeNote}</p>
            </div>

            {/* Repeated Words & Expressions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] mb-3">{t.repeatedWords}</h3>
                {styleAnalysis.repeatedWords.length === 0 ? (
                  <p className="text-xs text-slate-500 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {t.noRepetitions}
                  </p>
                ) : (
                  <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
                    <table className="w-full text-xs sm:text-sm border-collapse">
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {styleAnalysis.repeatedWords.map((item) => (
                          <tr key={item.term} className="hover:bg-slate-50">
                            <td className="py-2 px-3 font-medium text-[#0F172A]">{item.term}</td>
                            <td className="py-2 px-3 font-mono tabular-nums text-end text-[#1E40AF] font-semibold">
                              {item.count}×
                            </td>
                            <td className="py-2 px-3 font-mono tabular-nums text-end text-slate-500 w-20">
                              {item.percentage}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0F172A] mb-3">{t.repeatedPhrases}</h3>
                {styleAnalysis.repeatedBigrams.length === 0 &&
                styleAnalysis.repeatedTrigrams.length === 0 ? (
                  <p className="text-xs text-slate-500 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {t.noRepetitions}
                  </p>
                ) : (
                  <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
                    <table className="w-full text-xs sm:text-sm border-collapse">
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {[...styleAnalysis.repeatedTrigrams, ...styleAnalysis.repeatedBigrams]
                          .slice(0, 10)
                          .map((item) => (
                            <tr key={item.term} className="hover:bg-slate-50">
                              <td className="py-2 px-3 font-medium text-[#0F172A]">{item.term}</td>
                              <td className="py-2 px-3 font-mono tabular-nums text-end text-[#1E40AF] font-semibold">
                                {item.count}×
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Long Sentences List */}
            {styleAnalysis.longSentences.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] mb-2">{t.longSentencesCount}</h3>
                <ul className="space-y-2">
                  {styleAnalysis.longSentences.slice(0, 6).map((ls) => (
                    <li
                      key={ls.index}
                      className="p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-xs text-[#78350F] flex items-start justify-between gap-3"
                    >
                      <span>{ls.preview}</span>
                      <span className="font-mono tabular-nums font-bold shrink-0">
                        {ls.wordCount} {t.words.toLowerCase()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CLEANUP & EXTRACTION */}
        {activeTab === 'tools' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 1-Click Cleanup */}
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg space-y-3">
                <h3 className="text-sm font-bold text-[#0F172A]">{t.cleanupHeading}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onCleanAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.cleanAll}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onCollapseSpaces}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.collapseSpaces}
                  </button>
                  <button
                    type="button"
                    onClick={onRemoveEmptyLines}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.removeEmptyLines}
                  </button>
                  <button
                    type="button"
                    onClick={onNormalizeBreaks}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.normalizeBreaks}
                  </button>
                </div>
              </div>

              {/* Case Conversion */}
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg space-y-3">
                <h3 className="text-sm font-bold text-[#0F172A]">{t.caseHeading}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onUpper}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.upperCase}
                  </button>
                  <button
                    type="button"
                    onClick={onLower}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.lowerCase}
                  </button>
                  <button
                    type="button"
                    onClick={onTitleCase}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.titleCase}
                  </button>
                  <button
                    type="button"
                    onClick={onSentenceCase}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.sentenceCase}
                  </button>
                </div>
              </div>
            </div>

            {/* Extracted Emails, URLs, Hashtags */}
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] mb-3">{t.extractHeading}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(
                  [
                    { key: 'emails', label: t.emailsLabel, items: extracted.emails },
                    { key: 'urls', label: t.urlsLabel, items: extracted.urls },
                    { key: 'hashtags', label: t.hashtagsLabel, items: extracted.hashtags },
                  ] as const
                ).map((group) => (
                  <div
                    key={group.key}
                    className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-[#0F172A]">
                          {group.label} ·{' '}
                          <span className="font-mono tabular-nums text-[#1E40AF]">
                            {group.items.length}
                          </span>
                        </span>
                        <button
                          type="button"
                          disabled={group.items.length === 0}
                          onClick={() => handleCopyList(group.key, group.items)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                            copiedKey === group.key
                              ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                              : 'bg-white text-slate-700 border border-[#E2E8F0] hover:bg-slate-100'
                          }`}
                        >
                          {copiedKey === group.key ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              <span>{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>{t.copyList}</span>
                            </>
                          )}
                        </button>
                      </div>

                      {group.items.length === 0 ? (
                        <p className="text-xs text-slate-500">{t.noneFound}</p>
                      ) : (
                        <ul className="space-y-1 max-h-36 overflow-y-auto text-xs font-mono text-slate-700">
                          {group.items.map((entry) => (
                            <li key={entry} className="truncate" title={entry}>
                              {entry}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DRAFTS, JSON BACKUP & PRINT */}
        {activeTab === 'drafts' && (
          <div className="space-y-6">
            {/* Save Draft Form */}
            <form
              onSubmit={handleDraftSubmit}
              className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg space-y-3"
            >
              <h3 className="text-sm font-bold text-[#0F172A]">{t.saveDraftTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder={t.draftTitlePlaceholder}
                  className="px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
                />
                <input
                  type="text"
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder={t.draftNotePlaceholder}
                  className="px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.saveDraftBtn}</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onExportJson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.exportJson}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.importJson}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={onPrintReport}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.printReport}</span>
                  </button>
                </div>
              </div>

              {importFeedback === 'error' && (
                <p className="text-xs font-medium text-[#D97706]">{t.importError}</p>
              )}
              {importFeedback === 'ok' && (
                <p className="text-xs font-medium text-[#059669]">{t.importSuccess}</p>
              )}
            </form>

            {/* Saved Drafts List */}
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] mb-3">{t.savedDraftsHeading}</h3>
              {drafts.length === 0 ? (
                <p className="text-xs text-slate-500 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  {t.noDrafts}
                </p>
              ) : (
                <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
                  {drafts.map((draft) => (
                    <div
                      key={draft.id}
                      className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                          <FileText className="w-4 h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
                          <span className="truncate">{draft.title}</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                          <span className="font-mono tabular-nums">
                            {draft.wordCount} {t.words.toLowerCase()}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {new Date(draft.updatedAt).toLocaleDateString()}
                          </span>
                          {draft.note && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate max-w-xs">{draft.note}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onLoadDraft(draft)}
                          className="px-3 py-1.5 text-xs font-semibold text-[#1E40AF] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.loadDraft}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDraft(draft.id)}
                          aria-label={t.deleteDraft}
                          className="p-1.5 text-slate-500 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
