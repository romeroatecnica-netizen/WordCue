export interface CoreMetrics {
  words: number;
  charsWithSpaces: number;
  charsWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  uniqueWords: number;
  avgWordLength: number;
}

export interface ReadingTimeResult {
  totalSeconds: number;
  minutes: number;
  seconds: number;
}

export interface LimitIndicator {
  id: 'seoTitle' | 'metaDesc' | 'socialPost' | 'abstract';
  current: number;
  limit: number;
  percentage: number;
  status: 'within' | 'near' | 'over';
}

export interface AmbiguousCase {
  token: string;
  reason: 'hiatus_diphthong' | 'proper_noun' | 'acronym_foreign' | 'sinalefa_edge';
  line: number;
}

export interface WordSyllableBreakdown {
  word: string;
  syllables: string[];
  count: number;
}

export interface LineMetricSummary {
  lineNumber: number;
  text: string;
  grammaticalSyllables: number;
  sinalefas: number;
  metricSyllables: number;
  sinalefaPairs: string[];
}

export interface SpanishSyllableAnalysis {
  totalWordsAnalyzed: number;
  grammaticalSyllables: number;
  sinalefaCount: number;
  metricSyllables: number;
  sinalefaPairs: string[];
  wordBreakdowns: WordSyllableBreakdown[];
  lineSummaries: LineMetricSummary[];
  ambiguousCases: AmbiguousCase[];
}

export interface RepeatedItem {
  term: string;
  count: number;
  percentage: number;
}

export interface LongSentenceInfo {
  index: number;
  wordCount: number;
  preview: string;
}

export interface StyleAnalysis {
  repeatedWords: RepeatedItem[];
  repeatedBigrams: RepeatedItem[];
  repeatedTrigrams: RepeatedItem[];
  avgSentenceLength: number;
  longestSentenceLength: number;
  shortestSentenceLength: number;
  longSentences: LongSentenceInfo[];
  readabilityScore: number;
  readabilityBand: 'easy' | 'standard' | 'dense';
}

export interface ExtractedEntities {
  emails: string[];
  urls: string[];
  hashtags: string[];
}

const DEFAULT_STOPWORDS = new Set([
  // English
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'by', 'from', 'up', 'about', 'into', 'over', 'after', 'is', 'are', 'was', 'were',
  'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'shall', 'should', 'can', 'could', 'may', 'might', 'must', 'this', 'that', 'these',
  'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us',
  'them', 'my', 'your', 'his', 'its', 'our', 'their', 'what', 'which', 'who', 'whom',
  'when', 'where', 'why', 'how', 'all', 'each', 'every', 'both', 'few', 'more', 'most',
  'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than',
  'too', 'very', 'just', 'as', 'if', 'then', 'because', 'while', 'also',
  // Spanish
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'e', 'o', 'u', 'ni',
  'pero', 'mas', 'sino', 'aunque', 'de', 'del', 'a', 'al', 'en', 'con', 'por', 'para',
  'sin', 'sobre', 'entre', 'hasta', 'desde', 'hacia', 'según', 'tras', 'que', 'quien',
  'quienes', 'cual', 'cuales', 'cuyo', 'donde', 'cuando', 'como', 'cuanto', 'es',
  'son', 'era', 'eran', 'fue', 'fueron', 'ser', 'estar', 'está', 'están', 'estaba',
  'haber', 'ha', 'han', 'había', 'hay', 'tener', 'tiene', 'tienen', 'hacer', 'hace',
  'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'esos', 'esas', 'aquel', 'aquella',
  'yo', 'tú', 'él', 'ella', 'nosotros', 'vosotros', 'ellos', 'ellas', 'me', 'te', 'se',
  'nos', 'os', 'le', 'les', 'lo', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'nuestro',
  'nuestra', 'más', 'menos', 'muy', 'ya', 'no', 'sí', 'también', 'tampoco', 'solo',
  'sólo', 'todo', 'toda', 'todos', 'todas', 'algo', 'nada', 'cada', 'otro', 'otra',
  // French / German / Portuguese common connectors
  'le', 'les', 'des', 'du', 'une', 'et', 'ou', 'dans', 'sur', 'avec', 'pour', 'par',
  'est', 'sont', 'qui', 'ce', 'cette', 'der', 'die', 'das', 'ein', 'eine', 'und',
  'oder', 'mit', 'für', 'von', 'zu', 'ist', 'sind', 'nicht', 'um', 'uma', 'os', 'as',
  'dos', 'das', 'em', 'na', 'no', 'com', 'para', 'por', 'não', 'sim', 'mais',
]);

const WORD_REGEX = /[\u4e00-\u9fff\u3040-\u30ff]|[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu;

export function tokenizeWords(text: string): string[] {
  if (!text.trim()) return [];
  return text.match(WORD_REGEX) ?? [];
}

export function computeCoreMetrics(text: string): CoreMetrics {
  const wordsArr = tokenizeWords(text);
  const words = wordsArr.length;
  const charsWithSpaces = text.length;
  const charsWithoutSpaces = text.replace(/\s/g, '').length;

  const trimmed = text.trim();
  let sentences = 0;
  if (trimmed.length > 0) {
    const splitSentences = trimmed
      .split(/[.!?。！？…]+/)
      .map((s) => s.trim())
      .filter((s) => /[\p{L}\p{N}]/u.test(s));
    sentences = Math.max(1, splitSentences.length);
  }

  const paragraphs = trimmed.length === 0
    ? 0
    : trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length;

  const lines = trimmed.length === 0 ? 0 : text.split(/\r?\n/).length;

  const uniqueSet = new Set(wordsArr.map((w) => w.toLowerCase()));
  const totalWordChars = wordsArr.reduce((acc, w) => acc + w.length, 0);
  const avgWordLength = words > 0 ? Number((totalWordChars / words).toFixed(1)) : 0;

  return {
    words,
    charsWithSpaces,
    charsWithoutSpaces,
    sentences,
    paragraphs,
    lines,
    uniqueWords: uniqueSet.size,
    avgWordLength,
  };
}

export function estimateReadingTime(words: number, wpm: number): ReadingTimeResult {
  if (words <= 0 || wpm <= 0) {
    return { totalSeconds: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.max(1, Math.round((words / wpm) * 60));
  return {
    totalSeconds,
    minutes: Math.floor(totalSeconds / 60),
    seconds: totalSeconds % 60,
  };
}

export function computeLimitIndicators(charsWithSpaces: number): LimitIndicator[] {
  const specs: Array<{ id: LimitIndicator['id']; limit: number }> = [
    { id: 'seoTitle', limit: 60 },
    { id: 'metaDesc', limit: 155 },
    { id: 'socialPost', limit: 280 },
    { id: 'abstract', limit: 300 },
  ];

  return specs.map(({ id, limit }) => {
    const rawPct = (charsWithSpaces / limit) * 100;
    const percentage = Math.min(100, Math.round(rawPct));
    let status: LimitIndicator['status'] = 'within';
    if (charsWithSpaces > limit) {
      status = 'over';
    } else if (charsWithSpaces >= Math.round(limit * 0.85)) {
      status = 'near';
    }
    return {
      id,
      current: charsWithSpaces,
      limit,
      percentage,
      status,
    };
  });
}

// ---------- Spanish Syllable & Sinalefa Engine ----------

const STRONG_VOWELS = new Set(['a', 'e', 'o', 'á', 'é', 'ó']);
const WEAK_STRESSED = new Set(['í', 'ú']);
const WEAK_UNSTRESSED = new Set(['i', 'u', 'ü']);
const ALL_VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú', 'ü']);
const ONSET_CLUSTERS = new Set([
  'bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'pl', 'pr', 'tr',
  'ch', 'll', 'rr',
]);

function isVowelChar(ch: string, prev?: string, next?: string, isWordEnd?: boolean): boolean {
  if (ALL_VOWELS.has(ch)) return true;
  if (ch === 'y') {
    if (isWordEnd) return true;
    if (!prev && !next) return true;
    if (next && !ALL_VOWELS.has(next)) return true;
  }
  return false;
}

function formsHiatus(v1: string, v2: string): boolean {
  const v1Strong = STRONG_VOWELS.has(v1);
  const v2Strong = STRONG_VOWELS.has(v2);
  const v1WeakStressed = WEAK_STRESSED.has(v1);
  const v2WeakStressed = WEAK_STRESSED.has(v2);

  if (v1Strong && v2Strong) return true;
  if (v1WeakStressed && (v2Strong || v2WeakStressed || WEAK_UNSTRESSED.has(v2))) return true;
  if (v2WeakStressed && (v1Strong || v1WeakStressed || WEAK_UNSTRESSED.has(v1))) return true;
  return false;
}

export function syllabifySpanishWord(rawWord: string): string[] {
  const clean = rawWord
    .toLowerCase()
    .replace(/[^a-záéíóúüñ]/g, '');

  if (!clean) return [];
  if (clean.length === 1) return [clean];

  // Represent silent 'u' in qu / gu (+ e/i) as part of the consonant token so it does not form a vowel nucleus.
  interface Unit {
    text: string;
    isVowel: boolean;
    vowelChar: string;
  }

  const units: Unit[] = [];
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    const next2 = clean[i + 2];

    if ((ch === 'q' || ch === 'g') && next === 'u' && (next2 === 'e' || next2 === 'i' || next2 === 'é' || next2 === 'í')) {
      units.push({ text: ch + 'u', isVowel: false, vowelChar: '' });
      i++; // skip silent u
      continue;
    }

    const prev = clean[i - 1];
    const isEnd = i === clean.length - 1;
    const vowel = isVowelChar(ch, prev, next, isEnd);
    units.push({
      text: ch,
      isVowel: vowel,
      vowelChar: vowel ? (ch === 'y' ? 'i' : ch) : '',
    });
  }

  // Group vowel nuclei (handling diphthongs, triphthongs, and hiatuses)
  interface Nucleus {
    startUnitIdx: number;
    endUnitIdx: number;
  }

  const nuclei: Nucleus[] = [];
  let idx = 0;
  while (idx < units.length) {
    if (!units[idx].isVowel) {
      idx++;
      continue;
    }
    const start = idx;
    let end = idx;
    while (end + 1 < units.length && units[end + 1].isVowel) {
      const vPrev = units[end].vowelChar;
      const vNext = units[end + 1].vowelChar;
      if (formsHiatus(vPrev, vNext)) {
        break;
      }
      end++;
    }
    nuclei.push({ startUnitIdx: start, endUnitIdx: end });
    idx = end + 1;
  }

  if (nuclei.length <= 1) {
    return [clean];
  }

  // Determine syllable split positions in `units`
  const splitBeforeUnit: number[] = [];
  for (let n = 0; n < nuclei.length - 1; n++) {
    const currEnd = nuclei[n].endUnitIdx;
    const nextStart = nuclei[n + 1].startUnitIdx;
    const consonantCount = nextStart - currEnd - 1;

    if (consonantCount === 0) {
      splitBeforeUnit.push(nextStart);
    } else if (consonantCount === 1) {
      splitBeforeUnit.push(currEnd + 1);
    } else if (consonantCount === 2) {
      const c1 = units[currEnd + 1].text;
      const c2 = units[currEnd + 2].text;
      const pair = c1 + c2;
      if (ONSET_CLUSTERS.has(pair)) {
        splitBeforeUnit.push(currEnd + 1);
      } else {
        splitBeforeUnit.push(currEnd + 2);
      }
    } else if (consonantCount === 3) {
      const c2 = units[currEnd + 2].text;
      const c3 = units[currEnd + 3].text;
      if (ONSET_CLUSTERS.has(c2 + c3)) {
        splitBeforeUnit.push(currEnd + 2);
      } else {
        splitBeforeUnit.push(currEnd + 3);
      }
    } else {
      splitBeforeUnit.push(currEnd + 3);
    }
  }

  const syllables: string[] = [];
  let prevSlice = 0;
  for (const splitPos of splitBeforeUnit) {
    syllables.push(
      units
        .slice(prevSlice, splitPos)
        .map((u) => u.text)
        .join('')
    );
    prevSlice = splitPos;
  }
  syllables.push(
    units
      .slice(prevSlice)
      .map((u) => u.text)
      .join('')
  );

  return syllables.filter(Boolean);
}

function endsWithVowelSound(word: string): boolean {
  const lower = word.toLowerCase().replace(/[^a-záéíóúüñy]/g, '');
  if (!lower) return false;
  const last = lower[lower.length - 1];
  return ALL_VOWELS.has(last) || last === 'y';
}

function startsWithVowelSound(word: string): { isVowelStart: boolean; viaSilentH: boolean } {
  const lower = word.toLowerCase().replace(/[^a-záéíóúüñy]/g, '');
  if (!lower) return { isVowelStart: false, viaSilentH: false };
  const first = lower[0];
  if (ALL_VOWELS.has(first)) {
    return { isVowelStart: true, viaSilentH: false };
  }
  if (first === 'h' && lower.length > 1 && ALL_VOWELS.has(lower[1])) {
    // Check h + ue / ui / ie / ia (often consonantal / diphthongal edge case, still flagged)
    return { isVowelStart: true, viaSilentH: true };
  }
  if (lower === 'y') {
    return { isVowelStart: true, viaSilentH: false };
  }
  return { isVowelStart: false, viaSilentH: false };
}

function detectWordAmbiguity(
  rawToken: string,
  isMidSentenceCapital: boolean,
  lineNum: number
): AmbiguousCase | null {
  const lettersOnly = rawToken.replace(/[^\p{L}]/gu, '');
  if (!lettersOnly) return null;

  // Acronym / all-caps >= 2 letters
  if (lettersOnly.length >= 2 && lettersOnly === lettersOnly.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(lettersOnly)) {
    return { token: rawToken, reason: 'acronym_foreign', line: lineNum };
  }

  const lower = lettersOnly.toLowerCase();

  // Foreign spelling indicators in Spanish text
  if (/[kw]/.test(lower) || /(sh|th|ph|ck|tt|ss|mm|nn|zz)/.test(lower)) {
    return { token: rawToken, reason: 'acronym_foreign', line: lineNum };
  }

  // Proper noun mid-sentence
  if (isMidSentenceCapital) {
    return { token: rawToken, reason: 'proper_noun', line: lineNum };
  }

  // Ambiguous hiatus/diphthong patterns in Spanish:
  // - ui / iu (often treated as diphthong or hiatus depending on word/poetic license: huir, ruido, jesuita, viuda)
  // - silent intercalated h between vowels (ahorro, alcohol, prohibir, búho, rehén)
  // - known monosyllable/bisillable dual-scansion pairs (guion, truhan, crie, frio, lio, pio, rio, hui)
  if (
    /(ui|iu|uí|iú)/.test(lower) ||
    /[aeiouáéíóú]h[aeiouáéíóú]/.test(lower) ||
    /^(guion|truhan|fui|crie|fio|lio|pio|rio|hui|guionizar)$/.test(lower)
  ) {
    return { token: rawToken, reason: 'hiatus_diphthong', line: lineNum };
  }

  return null;
}

export function analyzeSpanishMetrics(text: string): SpanishSyllableAnalysis {
  if (!text.trim()) {
    return {
      totalWordsAnalyzed: 0,
      grammaticalSyllables: 0,
      sinalefaCount: 0,
      metricSyllables: 0,
      sinalefaPairs: [],
      wordBreakdowns: [],
      lineSummaries: [],
      ambiguousCases: [],
    };
  }

  const lines = text.split(/\r?\n/);
  let totalWordsAnalyzed = 0;
  let grammaticalSyllables = 0;
  let sinalefaCount = 0;
  const sinalefaPairs: string[] = [];
  const wordBreakdowns: WordSyllableBreakdown[] = [];
  const lineSummaries: LineMetricSummary[] = [];
  const ambiguousCases: AmbiguousCase[] = [];
  const seenAmbiguous = new Set<string>();

  lines.forEach((lineText, idx) => {
    const lineNum = idx + 1;
    if (!lineText.trim()) return;

    // Match words and punctuation gaps between them
    const tokenMatches = [...lineText.matchAll(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)];
    if (tokenMatches.length === 0) return;

    let lineGrammatical = 0;
    let lineSinalefas = 0;
    const linePairs: string[] = [];

    for (let i = 0; i < tokenMatches.length; i++) {
      const match = tokenMatches[i];
      const token = match[0];
      const matchStart = match.index ?? 0;

      // Check if capitalized mid-sentence
      const prefix = lineText.slice(0, matchStart);
      const isSentenceStart =
        i === 0 || /[.!?¿¡…:\n]\s*["'«(]*$/.test(prefix);
      const startsUpper = /^\p{Lu}/u.test(token);
      const isMidSentenceCapital = startsUpper && !isSentenceStart && !/^\p{Lu}+$/u.test(token);

      const syllables = syllabifySpanishWord(token);
      if (syllables.length > 0) {
        totalWordsAnalyzed++;
        lineGrammatical += syllables.length;
        grammaticalSyllables += syllables.length;
        if (wordBreakdowns.length < 180) {
          wordBreakdowns.push({
            word: token,
            syllables,
            count: syllables.length,
          });
        }
      } else if (/\d+/.test(token)) {
        // Pure number token -> flag as ambiguous for spoken syllable count
        const key = `${token}:acronym_foreign:${lineNum}`;
        if (!seenAmbiguous.has(key)) {
          seenAmbiguous.add(key);
          ambiguousCases.push({ token, reason: 'acronym_foreign', line: lineNum });
        }
      }

      const amb = detectWordAmbiguity(token, isMidSentenceCapital, lineNum);
      if (amb) {
        const key = `${amb.token.toLowerCase()}:${amb.reason}`;
        if (!seenAmbiguous.has(key)) {
          seenAmbiguous.add(key);
          ambiguousCases.push(amb);
        }
      }

      // Check sinalefa with next word on the same line
      if (i + 1 < tokenMatches.length) {
        const nextMatch = tokenMatches[i + 1];
        const nextToken = nextMatch[0];
        const nextStart = nextMatch.index ?? 0;
        const between = lineText.slice(matchStart + token.length, nextStart);

        // Only whitespace (no punctuation pause like comma, period, semicolon, dash)
        const hasPausePunctuation = /[,.;:!?—–()«»"'…]/.test(between);
        if (!hasPausePunctuation && endsWithVowelSound(token)) {
          const nextVowelInfo = startsWithVowelSound(nextToken);
          if (nextVowelInfo.isVowelStart) {
            lineSinalefas++;
            sinalefaCount++;
            const pairLabel = `${token} ‿ ${nextToken}`;
            linePairs.push(pairLabel);
            sinalefaPairs.push(pairLabel);

            // Flag edge cases (silent h or conjunction 'y' or stressed initial vowel)
            const nextLower = nextToken.toLowerCase();
            if (nextVowelInfo.viaSilentH || token.toLowerCase() === 'y' || nextLower === 'y' || /^[íú]/.test(nextLower)) {
              const key = `${pairLabel.toLowerCase()}:sinalefa_edge`;
              if (!seenAmbiguous.has(key)) {
                seenAmbiguous.add(key);
                ambiguousCases.push({
                  token: pairLabel,
                  reason: 'sinalefa_edge',
                  line: lineNum,
                });
              }
            }
          }
        }
      }
    }

    lineSummaries.push({
      lineNumber: lineNum,
      text: lineText.trim(),
      grammaticalSyllables: lineGrammatical,
      sinalefas: lineSinalefas,
      metricSyllables: Math.max(0, lineGrammatical - lineSinalefas),
      sinalefaPairs: linePairs,
    });
  });

  return {
    totalWordsAnalyzed,
    grammaticalSyllables,
    sinalefaCount,
    metricSyllables: Math.max(0, grammaticalSyllables - sinalefaCount),
    sinalefaPairs,
    wordBreakdowns,
    lineSummaries,
    ambiguousCases,
  };
}

// ---------- Style, Repetitions & Readability ----------

export function analyzeStyle(
  text: string,
  filterStopwords: boolean,
  customStopwordsRaw: string
): StyleAnalysis {
  const words = tokenizeWords(text).map((w) => w.toLowerCase());
  const totalWords = words.length;

  const customStops = new Set(
    customStopwordsRaw
      .split(/[,;\s\n]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );

  const isStop = (w: string) =>
    (filterStopwords && DEFAULT_STOPWORDS.has(w)) || customStops.has(w);

  // Word frequency
  const wordFreq = new Map<string, number>();
  for (const w of words) {
    if (w.length < 2 && !/[\u4e00-\u9fff\u3040-\u30ff]/.test(w)) continue;
    if (isStop(w)) continue;
    wordFreq.set(w, (wordFreq.get(w) ?? 0) + 1);
  }

  const repeatedWords: RepeatedItem[] = [...wordFreq.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)
    .map(([term, count]) => ({
      term,
      count,
      percentage: totalWords > 0 ? Number(((count / totalWords) * 100).toFixed(1)) : 0,
    }));

  // N-grams (bigrams & trigrams) within sentences/lines
  const bigramFreq = new Map<string, number>();
  const trigramFreq = new Map<string, number>();
  const sentenceBlocks = text
    .split(/[.!?。！？…\n]+/)
    .map((s) => tokenizeWords(s).map((w) => w.toLowerCase()))
    .filter((arr) => arr.length >= 2);

  for (const sWords of sentenceBlocks) {
    for (let i = 0; i < sWords.length - 1; i++) {
      const w1 = sWords[i];
      const w2 = sWords[i + 1];
      if (filterStopwords && isStop(w1) && isStop(w2)) continue;
      const bg = `${w1} ${w2}`;
      bigramFreq.set(bg, (bigramFreq.get(bg) ?? 0) + 1);

      if (i + 2 < sWords.length) {
        const w3 = sWords[i + 2];
        if (filterStopwords && isStop(w1) && isStop(w2) && isStop(w3)) continue;
        const tg = `${w1} ${w2} ${w3}`;
        trigramFreq.set(tg, (trigramFreq.get(tg) ?? 0) + 1);
      }
    }
  }

  const repeatedBigrams: RepeatedItem[] = [...bigramFreq.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([term, count]) => ({
      term,
      count,
      percentage: totalWords > 0 ? Number(((count * 2 / totalWords) * 100).toFixed(1)) : 0,
    }));

  const repeatedTrigrams: RepeatedItem[] = [...trigramFreq.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([term, count]) => ({
      term,
      count,
      percentage: totalWords > 0 ? Number(((count * 3 / totalWords) * 100).toFixed(1)) : 0,
    }));

  // Sentence rhythm & readability
  const rawSentences = text.trim()
    ? text
        .split(/(?<=[.!?。！？…])\s+|\n+/)
        .map((s) => s.trim())
        .filter((s) => tokenizeWords(s).length > 0)
    : [];

  const sentenceLengths = rawSentences.map((s) => tokenizeWords(s).length);
  const avgSentenceLength =
    sentenceLengths.length > 0
      ? Number((sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length).toFixed(1))
      : 0;
  const longestSentenceLength = sentenceLengths.length > 0 ? Math.max(...sentenceLengths) : 0;
  const shortestSentenceLength = sentenceLengths.length > 0 ? Math.min(...sentenceLengths) : 0;

  const longSentences: LongSentenceInfo[] = [];
  rawSentences.forEach((s, idx) => {
    const wc = sentenceLengths[idx];
    if (wc >= 25) {
      longSentences.push({
        index: idx + 1,
        wordCount: wc,
        preview: s.length > 110 ? `${s.slice(0, 107)}...` : s,
      });
    }
  });

  // Orientative readability score (Flesch-inspired using average sentence length & average chars/word)
  const avgCharsPerWord =
    totalWords > 0 ? words.reduce((acc, w) => acc + w.length, 0) / totalWords : 0;
  let readabilityScore = 0;
  let readabilityBand: StyleAnalysis['readabilityBand'] = 'standard';

  if (totalWords > 0) {
    // Approximate syllables/word from average characters/word (~chars/2.35)
    const approxSyllablesPerWord = Math.max(1, avgCharsPerWord / 2.35);
    const rawScore = 206.835 - 1.015 * avgSentenceLength - 84.6 * approxSyllablesPerWord;
    readabilityScore = Math.max(0, Math.min(100, Math.round(rawScore)));
    if (readabilityScore >= 65) readabilityBand = 'easy';
    else if (readabilityScore >= 40) readabilityBand = 'standard';
    else readabilityBand = 'dense';
  }

  return {
    repeatedWords,
    repeatedBigrams,
    repeatedTrigrams,
    avgSentenceLength,
    longestSentenceLength,
    shortestSentenceLength,
    longSentences,
    readabilityScore,
    readabilityBand,
  };
}

// ---------- Cleanup, Case Transforms & Extractors ----------

export function collapseSpaces(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').trimEnd())
    .join('\n');
}

export function removeEmptyLines(text: string): string {
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0)
    .join('\n');
}

export function normalizeLineBreaks(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function cleanAllFormatting(text: string): string {
  return normalizeLineBreaks(collapseSpaces(text));
}

export function toUpperCaseText(text: string): string {
  return text.toUpperCase();
}

export function toLowerCaseText(text: string): string {
  return text.toLowerCase();
}

export function toTitleCaseText(text: string): string {
  return text.replace(/\p{L}+/gu, (word) => {
    const first = word.slice(0, 1).toUpperCase();
    const rest = word.slice(1).toLowerCase();
    return first + rest;
  });
}

export function toSentenceCaseText(text: string): string {
  const lower = text.toLowerCase();
  return lower.replace(/(^\s*|[.!?…]\s+|\n\s*)(\p{L})/gu, (_m, prefix, letter) => {
    return `${prefix}${letter.toUpperCase()}`;
  });
}

export function extractEntities(text: string): ExtractedEntities {
  const emailMatches = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? [];
  const urlMatches = text.match(/https?:\/\/[^\s<>"')]+/gi) ?? [];
  const hashtagMatches = text.match(/#[\p{L}\p{N}_-]+/gu) ?? [];

  return {
    emails: [...new Set(emailMatches)],
    urls: [...new Set(urlMatches.map((u) => u.replace(/[.,;:!?]+$/, '')))],
    hashtags: [...new Set(hashtagMatches)],
  };
}
