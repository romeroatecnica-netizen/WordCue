import type { LangCode } from '../config/constants';

export interface EditorialBlock {
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationSet {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  navAnalyzer: string;
  navSyllables: string;
  navGuide: string;
  navFaq: string;
  navGear: string;
  printReport: string;
  pastePlaceholder: string;
  sampleBtn: string;
  clearBtn: string;
  copyTextBtn: string;
  copied: string;
  words: string;
  charsWithSpaces: string;
  charsWithoutSpaces: string;
  sentences: string;
  paragraphs: string;
  lines: string;
  uniqueWords: string;
  avgWordLen: string;
  silentReading: string;
  aloudReading: string;
  wpmUnit: string;
  minShort: string;
  secShort: string;
  limitsHeading: string;
  seoTitleLabel: string;
  metaDescLabel: string;
  socialPostLabel: string;
  abstractLabel: string;
  withinLimit: string;
  nearLimit: string;
  overLimit: string;
  tabSyllables: string;
  tabStyle: string;
  tabTools: string;
  tabDrafts: string;
  syllablesHeading: string;
  syllablesSub: string;
  grammaticalSyllables: string;
  sinalefas: string;
  metricSyllables: string;
  ambiguityTitle: string;
  ambiguityDesc: string;
  reasonHiatus: string;
  reasonProperNoun: string;
  reasonAcronymForeign: string;
  reasonSinalefaEdge: string;
  lineBreakdown: string;
  wordBreakdown: string;
  noAmbiguities: string;
  repeatedWords: string;
  repeatedPhrases: string;
  filterStopwords: string;
  customStopwordsLabel: string;
  customStopwordsPlaceholder: string;
  rhythmReadability: string;
  avgSentenceLen: string;
  longSentencesCount: string;
  longestLabel: string;
  readabilityIndex: string;
  bandEasy: string;
  bandStandard: string;
  bandDense: string;
  orientativeNote: string;
  noRepetitions: string;
  cleanupHeading: string;
  cleanAll: string;
  collapseSpaces: string;
  removeEmptyLines: string;
  normalizeBreaks: string;
  caseHeading: string;
  upperCase: string;
  lowerCase: string;
  titleCase: string;
  sentenceCase: string;
  extractHeading: string;
  emailsLabel: string;
  urlsLabel: string;
  hashtagsLabel: string;
  copyList: string;
  noneFound: string;
  saveDraftTitle: string;
  draftTitlePlaceholder: string;
  draftNotePlaceholder: string;
  saveDraftBtn: string;
  savedDraftsHeading: string;
  loadDraft: string;
  deleteDraft: string;
  noDrafts: string;
  exportJson: string;
  importJson: string;
  importError: string;
  importSuccess: string;
  shareLink: string;
  shareWhatsApp: string;
  shareTruncatedWarning: string;
  svgCaption: string;
  svgStep1Title: string;
  svgStep1Sub: string;
  svgStep2Title: string;
  svgStep2Sub: string;
  svgStep3Title: string;
  svgStep3Sub: string;
  adLabel: string;
  affiliateHeading: string;
  affiliateSub: string;
  affiliateDisclosure: string;
  viewOnAmazon: string;
  priceApprox: string;
  editorialHeading: string;
  editorialSections: EditorialBlock[];
  faqHeading: string;
  faqItems: FaqItem[];
  privacyBanner: string;
  sampleText: string;
}

const en: TranslationSet = {
  metaTitle: 'WordCue — Online Word Counter, Characters, Syllables & Text Analyzer',
  metaDescription: 'Free 100% client-side online word counter. Check how many words your text has, character limits, Spanish syllables & sinalefas, silent/voiceover reading time, and repetitions.',
  h1: 'Online Word Counter, Syllables & Text Analyzer',
  subtitle: 'Instant counts for words, characters, SEO limits, silent & voiceover reading times, Spanish syllables with sinalefa detection, and text cleanup — 100% local in your browser.',
  navAnalyzer: 'Counter',
  navSyllables: 'Syllables',
  navGuide: 'Guide',
  navFaq: 'FAQ',
  navGear: 'Toolkit',
  printReport: 'Print Report',
  pastePlaceholder: 'Paste or type your article, script, SEO meta description, social post, or Spanish verse here...',
  sampleBtn: 'Load Sample',
  clearBtn: 'Clear',
  copyTextBtn: 'Copy Text',
  copied: 'Copied',
  words: 'Words',
  charsWithSpaces: 'Characters (with spaces)',
  charsWithoutSpaces: 'Characters (no spaces)',
  sentences: 'Sentences',
  paragraphs: 'Paragraphs',
  lines: 'Lines',
  uniqueWords: 'Unique words',
  avgWordLen: 'Avg. word length',
  silentReading: 'Silent Reading',
  aloudReading: 'Voiceover / Aloud',
  wpmUnit: 'WPM',
  minShort: 'm',
  secShort: 's',
  limitsHeading: 'Character Limit Checkers',
  seoTitleLabel: 'SEO Title',
  metaDescLabel: 'Meta Description',
  socialPostLabel: 'Short Social Post',
  abstractLabel: 'Summary / Abstract',
  withinLimit: 'Within limit',
  nearLimit: 'Near limit',
  overLimit: 'Over limit',
  tabSyllables: 'Syllables & Sinalefas (ES)',
  tabStyle: 'Style & Readability',
  tabTools: 'Cleanup & Extract',
  tabDrafts: 'Drafts & JSON',
  syllablesHeading: 'Spanish Syllables & Sinalefa Estimator',
  syllablesSub: 'Deterministic metric scansion with diphthong, hiatus, and inter-word sinalefa rules.',
  grammaticalSyllables: 'Grammatical Syllables',
  sinalefas: 'Sinalefas Detected',
  metricSyllables: 'Metric Total',
  ambiguityTitle: 'Ambiguous Cases to Review Manually',
  ambiguityDesc: 'Verify poetic license, hiatuses, proper names, acronyms, or loanwords that affect spoken meter.',
  reasonHiatus: 'Doubtful hiatus / diphthong',
  reasonProperNoun: 'Possible proper noun',
  reasonAcronymForeign: 'Acronym, number or loanword',
  reasonSinalefaEdge: 'Sinalefa with silent h / y / stressed vowel',
  lineBreakdown: 'Line-by-Line Scansion',
  wordBreakdown: 'Word Syllable Breakdown',
  noAmbiguities: 'No ambiguous vowel clusters, proper nouns, or acronyms flagged in the current text.',
  repeatedWords: 'Repeated Words',
  repeatedPhrases: 'Repeated Expressions (2–3 words)',
  filterStopwords: 'Filter common stopwords',
  customStopwordsLabel: 'Extra stopwords (comma-separated)',
  customStopwordsPlaceholder: 'e.g. basically, actually, entonces',
  rhythmReadability: 'Rhythm & Readability',
  avgSentenceLen: 'Avg. sentence length',
  longSentencesCount: 'Long sentences (25+ words)',
  longestLabel: 'Longest sentence',
  readabilityIndex: 'Orientative readability',
  bandEasy: 'Easy & Clear',
  bandStandard: 'Standard',
  bandDense: 'Dense / Technical',
  orientativeNote: 'Heuristic estimate based on sentence length and word length; review context before editing.',
  noRepetitions: 'Add more text to detect repeated words or phrases.',
  cleanupHeading: '1-Click Text Cleanup',
  cleanAll: 'Full Clean',
  collapseSpaces: 'Remove Double Spaces',
  removeEmptyLines: 'Remove Empty Lines',
  normalizeBreaks: 'Normalize Line Breaks',
  caseHeading: 'Case Conversion',
  upperCase: 'UPPERCASE',
  lowerCase: 'lowercase',
  titleCase: 'Title Case',
  sentenceCase: 'Sentence case',
  extractHeading: 'Extract Entities',
  emailsLabel: 'Email Addresses',
  urlsLabel: 'Links (HTTP / HTTPS)',
  hashtagsLabel: 'Hashtags (#)',
  copyList: 'Copy List',
  noneFound: 'None detected in current text.',
  saveDraftTitle: 'Save Draft Locally',
  draftTitlePlaceholder: 'Draft title (e.g. YouTube Intro Script)',
  draftNotePlaceholder: 'Optional editorial note or target channel...',
  saveDraftBtn: 'Save to Browser',
  savedDraftsHeading: 'Saved Local Drafts',
  loadDraft: 'Load',
  deleteDraft: 'Delete',
  noDrafts: 'No drafts saved yet. Drafts stay exclusively in your browser localStorage.',
  exportJson: 'Export JSON',
  importJson: 'Import JSON',
  importError: 'Invalid JSON backup file. Please export a valid WordCue workspace file.',
  importSuccess: 'Workspace JSON imported successfully.',
  shareLink: 'Copy Share Link',
  shareWhatsApp: 'Share on WhatsApp',
  shareTruncatedWarning: 'Long text trimmed to fit safely inside a shareable URL hash.',
  svgCaption: 'WordCue Architecture — Deterministic Client-Side Pipeline',
  svgStep1Title: 'Raw Text Input',
  svgStep1Sub: 'Editor, paste or #c= hash',
  svgStep2Title: 'Analysis Engine',
  svgStep2Sub: 'Counts, ES syllables & style',
  svgStep3Title: 'Actionable Output',
  svgStep3Sub: 'Limits, cleanups & share link',
  adLabel: 'Advertisement',
  affiliateHeading: 'Recommended Writing & Voiceover Gear',
  affiliateSub: 'Curated tools for editors, copywriters, podcasters, and voiceover creators.',
  affiliateDisclosure: 'Affiliate disclosure: As an Amazon Associate, WordCue earns from qualifying purchases on Amazon.es. Reference prices are indicative and may vary.',
  viewOnAmazon: 'View on Amazon.es',
  priceApprox: 'Approx.',
  editorialHeading: 'How to Count Words, Syllables, and Reading Time Accurately',
  editorialSections: [
    {
      title: 'How many words does my text have? Instant counting explained',
      body: 'Whether you are checking an essay, blog post, or product brief, knowing the exact word and character count prevents cut-offs and improves pacing. WordCue updates words, characters with and without spaces, sentences, and paragraphs on every keystroke using tabular numerals so figures never jump as you type.',
    },
    {
      title: 'Spanish syllables and sinalefas for verse and voiceover',
      body: 'Metric scansion in Spanish distinguishes grammatical syllables from metric syllables. When one word ends in a vowel and the next begins with a vowel or silent h, a sinalefa merges them into a single beat. WordCue computes both counts and flags ambiguous hiatuses, diphthongs, acronyms, loanwords, and proper nouns so you can verify edge cases manually.',
    },
    {
      title: 'Silent reading vs. voiceover and script timing',
      body: 'Readers scan silently at roughly 200 to 220 words per minute, whereas clear narration, video scripts, and live speeches flow closer to 130 to 150 words per minute. Adjust both speeds in WordCue to time YouTube intros, podcasts, or presentations down to the second.',
    },
    {
      title: 'SEO limits, repeated phrases, and sentence rhythm',
      body: 'Search snippets truncate titles past ~60 characters and meta descriptions past ~155 characters, while short social posts cap around 280. After checking character bars, switch to Style & Readability to spot overused filler words, repeated 2–3 word expressions, and overly long sentences above 25 words.',
    },
    {
      title: '1-click cleanup, extraction, and zero-backend sharing',
      body: 'Clean pasted documents by stripping double spaces, blank lines, and erratic line breaks, or convert headings to Title Case or Sentence case. You can extract emails, links, and hashtags in one click and share your draft via WhatsApp or a self-contained #c= URL hash without uploading text to any server.',
    },
    {
      title: 'Local drafts, JSON backups, and clean printing',
      body: 'Your active text, preferred reading speeds, custom stopwords, and saved drafts live strictly in browser localStorage. Export a full JSON backup anytime, import it on another device, or print a clean metrics report with menus and ads automatically hidden.',
    },
  ],
  faqHeading: 'Frequently Asked Questions',
  faqItems: [
    {
      q: 'How many words does my text have and is anything sent to a server?',
      a: 'WordCue counts your text instantly in your browser memory. Nothing is transmitted to an external backend or AI API, making it safe for confidential drafts, scripts, and client copy.',
    },
    {
      q: 'Why does the Spanish syllable counter flag ambiguous words?',
      a: 'Spanish poetry and speech sometimes divide or merge vowel combinations (hiatus vs. diphthong) depending on regional pronunciation or artistic license, and acronyms or foreign words do not follow standard Spanish spelling rules. Flagging them lets you verify the exact beat.',
    },
    {
      q: 'What is the difference between silent reading time and voiceover time?',
      a: 'Silent reading averages ~210 WPM, while speaking clearly for narration, audiobooks, or presentations averages ~140 WPM with pauses. Both rates can be tuned directly above the editor.',
    },
    {
      q: 'How does Share on WhatsApp and the #c= link work without a database?',
      a: 'WordCue encodes your text, selected language, and active tab directly inside the URL hash (#c=...) using UTF-8 safe encoding, keeping your text out of server logs.',
    },
    {
      q: 'Can I save multiple drafts and move them to another computer?',
      a: 'Yes. Save drafts with titles and notes in the Drafts & JSON tab, then use Export JSON to download a portable backup file you can import later.',
    },
  ],
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
  sampleText: `Caminante, no hay camino, se hace camino al andar.\nAl andar se hace el camino, y al volver la vista atrás...\n\nWrite crisp SEO titles under 60 characters and clear meta descriptions under 155 characters. Read your script aloud at 140 WPM to verify pacing, remove duplicate spaces, and share clean notes via hello@wordcue.bastelar.com or https://wordcue.bastelar.com #writing #seo`,
};

const es: TranslationSet = {
  metaTitle: 'WordCue — Contador de Palabras Online, Sílabas, Sinalefas y Analizador de Texto',
  metaDescription: '¿Cuántas palabras tiene mi texto? Contador de palabras online 100 % local: caracteres con/sin espacios, sílabas y sinalefas en español, tiempo de lectura y locución, límites SEO y limpieza.',
  h1: 'Contador de Palabras Online, Sílabas y Analizador de Texto',
  subtitle: 'Responde al instante a "¿cuántas palabras tiene mi texto?" con conteo exacto, sílabas y sinalefas en español, lectura silenciosa y en voz alta, límites de caracteres y limpieza en 1 clic.',
  navAnalyzer: 'Contador',
  navSyllables: 'Sílabas',
  navGuide: 'Guía',
  navFaq: 'Preguntas',
  navGear: 'Equipo',
  printReport: 'Imprimir Informe',
  pastePlaceholder: 'Pega o escribe aquí tu artículo, guion de locución, meta description, publicación o poema...',
  sampleBtn: 'Cargar ejemplo',
  clearBtn: 'Vaciar',
  copyTextBtn: 'Copiar texto',
  copied: 'Copiado',
  words: 'Palabras',
  charsWithSpaces: 'Caracteres (con espacios)',
  charsWithoutSpaces: 'Caracteres (sin espacios)',
  sentences: 'Oraciones',
  paragraphs: 'Párrafos',
  lines: 'Líneas',
  uniqueWords: 'Palabras únicas',
  avgWordLen: 'Long. media palabra',
  silentReading: 'Lectura silenciosa',
  aloudReading: 'En voz alta / Locución',
  wpmUnit: 'PPM',
  minShort: 'min',
  secShort: 's',
  limitsHeading: 'Límites de Caracteres Habituales',
  seoTitleLabel: 'Título SEO',
  metaDescLabel: 'Meta Description',
  socialPostLabel: 'Publicación Social Corta',
  abstractLabel: 'Resumen / Extracto',
  withinLimit: 'Dentro del límite',
  nearLimit: 'Cerca del tope',
  overLimit: 'Excede el límite',
  tabSyllables: 'Sílabas y Sinalefas (ES)',
  tabStyle: 'Estilo y Legibilidad',
  tabTools: 'Limpieza y Extracción',
  tabDrafts: 'Borradores y JSON',
  syllablesHeading: 'Estimador de Sílabas y Sinalefas en Español',
  syllablesSub: 'Cálculo métrico determinista con diptongos, hiatos y sinalefas entre palabras contiguas.',
  grammaticalSyllables: 'Sílabas gramaticales',
  sinalefas: 'Sinalefas detectadas',
  metricSyllables: 'Total métrico',
  ambiguityTitle: 'Casos ambiguos para revisar manualmente',
  ambiguityDesc: 'Comprueba hiatos o diptongos dudosos, nombres propios, siglas o extranjerismos que alteran el cómputo oral.',
  reasonHiatus: 'Hiato / diptongo dudoso',
  reasonProperNoun: 'Posible nombre propio',
  reasonAcronymForeign: 'Sigla, cifra o extranjerismo',
  reasonSinalefaEdge: 'Sinalefa con h muda / y / vocal tónica',
  lineBreakdown: 'Desglose métrico por verso / línea',
  wordBreakdown: 'Separación silábica por palabra',
  noAmbiguities: 'No se detectaron casos ambiguos ni nombres propios dudosos en el texto actual.',
  repeatedWords: 'Palabras repetidas',
  repeatedPhrases: 'Expresiones repetidas (2–3 palabras)',
  filterStopwords: 'Filtrar palabras vacías',
  customStopwordsLabel: 'Palabras vacías extra (separadas por coma)',
  customStopwordsPlaceholder: 'ej. entonces, básicamente, tema',
  rhythmReadability: 'Ritmo y Legibilidad',
  avgSentenceLen: 'Longitud media de oración',
  longSentencesCount: 'Frases largas (25+ palabras)',
  longestLabel: 'Oración más larga',
  readabilityIndex: 'Legibilidad orientativa',
  bandEasy: 'Fluida y clara',
  bandStandard: 'Estándar',
  bandDense: 'Densa / Técnica',
  orientativeNote: 'Indicador orientativo calculado por longitud de oración y palabra; revisa siempre el contexto.',
  noRepetitions: 'Escribe más texto para detectar muletillas o repeticiones.',
  cleanupHeading: 'Limpieza en 1 Clic',
  cleanAll: 'Limpieza completa',
  collapseSpaces: 'Quitar espacios dobles',
  removeEmptyLines: 'Eliminar líneas vacías',
  normalizeBreaks: 'Normalizar saltos',
  caseHeading: 'Mayúsculas y Minúsculas',
  upperCase: 'MAYÚSCULAS',
  lowerCase: 'minúsculas',
  titleCase: 'Tipo Título',
  sentenceCase: 'Tipo oración',
  extractHeading: 'Extraer Elementos',
  emailsLabel: 'Correos electrónicos',
  urlsLabel: 'Enlaces (HTTP / HTTPS)',
  hashtagsLabel: 'Etiquetas (#hashtags)',
  copyList: 'Copiar lista',
  noneFound: 'No se encontraron elementos en el texto.',
  saveDraftTitle: 'Guardar Borrador Local',
  draftTitlePlaceholder: 'Título del borrador (ej. Guion intro vídeo)',
  draftNotePlaceholder: 'Nota opcional o canal de destino...',
  saveDraftBtn: 'Guardar en navegador',
  savedDraftsHeading: 'Borradores Guardados',
  loadDraft: 'Cargar',
  deleteDraft: 'Eliminar',
  noDrafts: 'Aún no hay borradores guardados. Todo permanece en localStorage.',
  exportJson: 'Exportar JSON',
  importJson: 'Importar JSON',
  importError: 'Archivo JSON no válido. Usa una copia exportada desde WordCue.',
  importSuccess: 'Copia de seguridad JSON importada correctamente.',
  shareLink: 'Copiar enlace',
  shareWhatsApp: 'Enviar por WhatsApp',
  shareTruncatedWarning: 'Texto largo recortado para caber con seguridad en el enlace #c=.',
  svgCaption: 'Esquema WordCue — Flujo 100 % local en navegador',
  svgStep1Title: 'Texto de entrada',
  svgStep1Sub: 'Editor, pegado o enlace #c=',
  svgStep2Title: 'Motor lingüístico',
  svgStep2Sub: 'Métricas, sílabas ES y estilo',
  svgStep3Title: 'Salida lista',
  svgStep3Sub: 'Límites, limpieza y WhatsApp',
  adLabel: 'Publicidad',
  affiliateHeading: 'Herramientas recomendadas para escritura y locución',
  affiliateSub: 'Selección práctica para redactores, guionistas, docentes y creadores de voz.',
  affiliateDisclosure: 'Aviso de afiliación: En calidad de Afiliado de Amazon, WordCue obtiene ingresos por las compras adscritas en Amazon.es. Los precios son orientativos y pueden variar.',
  viewOnAmazon: 'Ver en Amazon.es',
  priceApprox: 'Aprox.',
  editorialHeading: 'Guía práctica: contar palabras, sílabas, sinalefas y tiempos de lectura',
  editorialSections: [
    {
      title: '¿Cuántas palabras tiene mi texto? Conteo instantáneo sin esperas',
      body: 'Este contador de palabras online calcula en tiempo real palabras, caracteres con y sin espacios, oraciones y párrafos mientras escribes o pegas cualquier borrador. Todos los contadores utilizan cifras tabulares (tabular-nums) para evitar saltos visuales.',
    },
    {
      title: 'Cálculo métrico de sílabas y sinalefas en español',
      body: 'Para poesía, letras musicales o locución rítmica, el motor silábico aplica reglas de diptongos, triptongos e hiatos y detecta sinalefas entre vocales contiguas de palabras seguidas (incluida la h muda). Cuando aparecen hiatos dudosos, siglas, extranjerismos o nombres propios, se muestra un aviso claro para revisarlos.',
    },
    {
      title: 'Lectura silenciosa frente a lectura en voz alta y locución',
      body: 'La lectura silenciosa media ronda las 200–220 palabras por minuto, mientras que un guion locutado, pódcast o discurso claro avanza a 130–150 palabras por minuto. Ajusta ambas velocidades para cuadrar la duración exacta de vídeos o ponencias.',
    },
    {
      title: 'Topes de caracteres SEO, repeticiones y ritmo de lectura',
      body: 'Comprueba de un vistazo si tu título SEO (~60), meta description (~155), publicación social (~280) o resumen (~300) encajan sin recortes. En Estilo y Legibilidad puedes filtrar palabras vacías para localizar muletillas y oraciones largas.',
    },
    {
      title: 'Limpieza en 1 clic, extracción y enlace compartible sin servidor',
      body: 'Elimina espacios dobles, líneas vacías o saltos irregulares, transforma a MAYÚSCULAS, minúsculas, Tipo Título o Tipo oración y extrae correos, URLs y #hashtags. Comparte el texto por WhatsApp o mediante enlace #c=... sin subir datos a ningún servidor.',
    },
    {
      title: 'Guardado local, exportación JSON e informe imprimible',
      body: 'Tus borradores, notas, velocidad preferida y palabras vacías personalizadas se almacenan en localStorage. Puedes exportar/importar todo en JSON o imprimir un informe limpio sin anuncios ni barras de menú.',
    },
  ],
  faqHeading: 'Preguntas frecuentes sobre WordCue',
  faqItems: [
    {
      q: '¿Cuántas palabras tiene mi texto y se guarda en algún servidor?',
      a: 'El conteo aparece al instante en pantalla. WordCue funciona al 100 % en tu navegador sin enviar tu texto a servidores externos ni APIs de IA.',
    },
    {
      q: '¿Por qué avisa de casos ambiguos en sílabas y sinalefas?',
      a: 'En español existen combinaciones vocálicas con doble interpretación métrica (diéresis o sinéresis), siglas y nombres propios o extranjeros cuya pronunciación real conviene confirmar manualmente.',
    },
    {
      q: '¿Qué velocidad usar para calcular un guion de vídeo o locución?',
      a: 'Para locución pausada y clara suele funcionar 130–150 PPM. Si lees rápido o con ritmo dinámico, puedes subirlo en el selector de velocidad sobre el editor.',
    },
    {
      q: '¿Cómo funciona compartir por WhatsApp o enlace sin base de datos?',
      a: 'El texto y el idioma se codifican en el fragmento #c= de la propia URL. Así puedes enviarlo por WhatsApp o copiar el enlace sin almacenar copias en servidores.',
    },
    {
      q: '¿Puedo guardar mis borradores y llevarlos a otro navegador?',
      a: 'Sí: guárdalos en la pestaña Borradores y JSON y pulsa Exportar JSON para descargar tu copia portátil.',
    },
  ],
  privacyBanner: 'Contador de palabras online, estimador de sílabas y analizador de texto 100 % en el navegador. Todos los conteos, limpiezas, borradores guardados y enlaces compartidos se ejecutan localmente sin backend ni llamadas a APIs de IA.',
  sampleText: `Caminante, no hay camino, se hace camino al andar.\nAl andar se hace el camino, y al volver la vista atrás...\n\nRedacta títulos SEO de hasta 60 caracteres y meta descriptions claras por debajo de 155 caracteres. Comprueba tu guion a 140 PPM, elimina espacios dobles y comparte notas limpias en contacto@wordcue.bastelar.com o https://wordcue.bastelar.com #redaccion #locucion`,
};

const fr: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — Compteur de Mots en Ligne, Caractères, Syllabes & Temps de Lecture',
  metaDescription: 'Compteur de mots en ligne 100 % local : comptage instantané de mots, caractères, limites SEO, syllabes/sinalèphes espagnoles, temps de lecture silencieuse et à voix haute.',
  h1: 'Compteur de Mots en Ligne et Analyseur de Texte',
  subtitle: 'Comptez instantanément mots, caractères, limites SEO, temps de lecture silencieuse et vocale, répétitions et nettoyage de texte — 100 % local dans votre navigateur.',
  navAnalyzer: 'Compteur',
  navSyllables: 'Syllabes',
  navGuide: 'Guide',
  navFaq: 'FAQ',
  navGear: 'Équipement',
  printReport: 'Imprimer',
  pastePlaceholder: 'Collez ou saisissez votre article, script vocal, méta-description ou texte ici...',
  sampleBtn: 'Exemple',
  clearBtn: 'Effacer',
  copyTextBtn: 'Copier',
  copied: 'Copié',
  words: 'Mots',
  charsWithSpaces: 'Caractères (avec espaces)',
  charsWithoutSpaces: 'Caractères (sans espaces)',
  sentences: 'Phrases',
  paragraphs: 'Paragraphes',
  lines: 'Lignes',
  uniqueWords: 'Mots uniques',
  avgWordLen: 'Long. moy. mot',
  silentReading: 'Lecture silencieuse',
  aloudReading: 'À voix haute / Voix off',
  wpmUnit: 'MPM',
  limitsHeading: 'Limites de Caractères',
  seoTitleLabel: 'Titre SEO',
  metaDescLabel: 'Méta-description',
  socialPostLabel: 'Post social court',
  abstractLabel: 'Résumé',
  withinLimit: 'Dans la limite',
  nearLimit: 'Proche du maximum',
  overLimit: 'Dépassement',
  tabSyllables: 'Syllabes & Sinalèphes (ES)',
  tabStyle: 'Style & Lisibilité',
  tabTools: 'Nettoyage & Extraction',
  tabDrafts: 'Brouillons & JSON',
  shareLink: 'Copier le lien',
  shareWhatsApp: 'Partager sur WhatsApp',
  adLabel: 'Publicité',
  affiliateHeading: 'Équipement recommandé pour rédaction et voix off',
  affiliateDisclosure: 'Mention d’affiliation : En tant que Partenaire Amazon, WordCue perçoit une commission sur les achats éligibles sur Amazon.es. Prix indicatifs.',
  viewOnAmazon: 'Voir sur Amazon.es',
  priceApprox: 'Env.',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const de: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — Online-Wortzähler, Zeichen, Silben & Lesezeit-Rechner',
  metaDescription: '100 % lokaler Online-Wortzähler: Wörter, Zeichen mit/ohne Leerzeichen, SEO-Limits, stille & Vorlesezeit, Wiederholungen und Textbereinigung direkt im Browser.',
  h1: 'Online-Wortzähler, Zeichenlimits & Textanalyse',
  subtitle: 'Sofortige Zählung von Wörtern, Zeichen, SEO-Limits, Lese- und Sprechzeit, Stilwiederholungen und Textbereinigung — 100 % lokal im Browser.',
  navAnalyzer: 'Zähler',
  navSyllables: 'Silben',
  navGuide: 'Leitfaden',
  navFaq: 'FAQ',
  navGear: 'Ausrüstung',
  printReport: 'Drucken',
  pastePlaceholder: 'Fügen Sie hier Ihren Artikel, Ihr Sprecherskript, Ihre Meta-Description oder Ihren Text ein...',
  sampleBtn: 'Beispiel',
  clearBtn: 'Leeren',
  copyTextBtn: 'Kopieren',
  copied: 'Kopiert',
  words: 'Wörter',
  charsWithSpaces: 'Zeichen (mit Leerzeichen)',
  charsWithoutSpaces: 'Zeichen (ohne Leerzeichen)',
  sentences: 'Sätze',
  paragraphs: 'Absätze',
  lines: 'Zeilen',
  uniqueWords: 'Einzigartige Wörter',
  avgWordLen: 'Ø Wortlänge',
  silentReading: 'Stilles Lesen',
  aloudReading: 'Lautes Lesen / Sprecher',
  wpmUnit: 'WPM',
  limitsHeading: 'Zeichenlimits im Überblick',
  seoTitleLabel: 'SEO-Titel',
  metaDescLabel: 'Meta-Description',
  socialPostLabel: 'Kurzer Social-Post',
  abstractLabel: 'Zusammenfassung',
  withinLimit: 'Im Limit',
  nearLimit: 'Nahe am Limit',
  overLimit: 'Limit überschritten',
  tabSyllables: 'Silben & Synalöphe (ES)',
  tabStyle: 'Stil & Lesbarkeit',
  tabTools: 'Bereinigen & Extrakt',
  tabDrafts: 'Entwürfe & JSON',
  shareLink: 'Link kopieren',
  shareWhatsApp: 'Per WhatsApp teilen',
  adLabel: 'Anzeige',
  affiliateHeading: 'Empfohlene Schreib- & Sprecher-Ausstattung',
  affiliateDisclosure: 'Affiliate-Hinweis: Als Amazon-Partner verdient WordCue an qualifizierten Käufen auf Amazon.es. Preisangaben sind unverbindliche Richtwerte.',
  viewOnAmazon: 'Auf Amazon.es ansehen',
  priceApprox: 'Ca.',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const pt: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — Contador de Palavras Online, Caracteres, Sílabas e Tempo de Leitura',
  metaDescription: 'Contador de palavras online 100% no navegador: caracteres, limites SEO, sílabas e sinalefas em espanhol, tempo de leitura silenciosa e em voz alta.',
  h1: 'Contador de Palavras Online e Analisador de Texto',
  subtitle: 'Conte palavras, caracteres, limites de SEO, tempo de leitura silenciosa e locução, repetições e limpeza em 1 clique — 100% local no navegador.',
  navAnalyzer: 'Contador',
  navSyllables: 'Sílabas',
  navGuide: 'Guia',
  navFaq: 'FAQ',
  navGear: 'Equipamento',
  printReport: 'Imprimir',
  pastePlaceholder: 'Cole ou escreva aqui o seu artigo, roteiro de locução, meta description ou texto...',
  sampleBtn: 'Exemplo',
  clearBtn: 'Limpar',
  copyTextBtn: 'Copiar',
  copied: 'Copiado',
  words: 'Palavras',
  charsWithSpaces: 'Caracteres (com espaços)',
  charsWithoutSpaces: 'Caracteres (sem espaços)',
  sentences: 'Frases',
  paragraphs: 'Parágrafos',
  lines: 'Linhas',
  uniqueWords: 'Palavras únicas',
  avgWordLen: 'Tam. médio palavra',
  silentReading: 'Leitura silenciosa',
  aloudReading: 'Em voz alta / Locução',
  wpmUnit: 'PPM',
  limitsHeading: 'Indicadores de Limite',
  seoTitleLabel: 'Título SEO',
  metaDescLabel: 'Meta Description',
  socialPostLabel: 'Post Social Curto',
  abstractLabel: 'Resumo',
  withinLimit: 'Dentro do limite',
  nearLimit: 'Perto do limite',
  overLimit: 'Acima do limite',
  tabSyllables: 'Sílabas e Sinalefas (ES)',
  tabStyle: 'Estilo e Legibilidade',
  tabTools: 'Limpeza e Extração',
  tabDrafts: 'Rascunhos e JSON',
  shareLink: 'Copiar link',
  shareWhatsApp: 'Partilhar no WhatsApp',
  adLabel: 'Publicidade',
  affiliateHeading: 'Equipamento recomendado para escrita e locução',
  affiliateDisclosure: 'Divulgação de afiliados: Como Associado da Amazon, o WordCue recebe comissões por compras qualificadas na Amazon.es. Preços indicativos.',
  viewOnAmazon: 'Ver na Amazon.es',
  priceApprox: 'Aprox.',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const ar: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — عداد الكلمات والحروف والمقاطع ووقت القراءة عبر الإنترنت',
  metaDescription: 'عداد كلمات مجاني يعمل بالكامل في المتصفح: حساب الكلمات والحروف وحدود السيو ووقت القراءة الصامتة والجهرية وتنظيف النص ومشاركته عبر واتساب.',
  h1: 'عداد الكلمات والحروف ومحلل النصوص الفوري',
  subtitle: 'احسب الكلمات والحروف وحدود السيو ووقت القراءة الصامتة والجهرية واكشف التكرارات ونظّف النص بنقرة واحدة — محليًا 100% في متصفحك.',
  navAnalyzer: 'العداد',
  navSyllables: 'المقاطع',
  navGuide: 'الدليل',
  navFaq: 'الأسئلة',
  navGear: 'الأدوات',
  printReport: 'طباعة التقرير',
  pastePlaceholder: 'الصق أو اكتب المقال أو النص الصوتي أو الوصف التعريفي هنا...',
  sampleBtn: 'نص تجريبي',
  clearBtn: 'مسح',
  copyTextBtn: 'نسخ النص',
  copied: 'تم النسخ',
  words: 'الكلمات',
  charsWithSpaces: 'الحروف (مع المسافات)',
  charsWithoutSpaces: 'الحروف (بدون مسافات)',
  sentences: 'الجمل',
  paragraphs: 'الفقرات',
  lines: 'الأسطر',
  uniqueWords: 'كلمات فريدة',
  avgWordLen: 'متوسط طول الكلمة',
  silentReading: 'قراءة صامتة',
  aloudReading: 'قراءة جهرية / تعليق صوتي',
  wpmUnit: 'كلمة/د',
  minShort: 'د',
  secShort: 'ث',
  limitsHeading: 'مؤشرات حدود الأحرف',
  seoTitleLabel: 'عنوان السيو',
  metaDescLabel: 'الوصف التعريفي',
  socialPostLabel: 'منشور قصير',
  abstractLabel: 'ملخص',
  withinLimit: 'ضمن الحد',
  nearLimit: 'قريب من الحد',
  overLimit: 'تجاوز الحد',
  tabSyllables: 'المقاطع الإسبانية',
  tabStyle: 'الأسلوب والقابلية',
  tabTools: 'التنظيف والاستخراج',
  tabDrafts: 'المسودات و JSON',
  shareLink: 'نسخ رابط المشاركة',
  shareWhatsApp: 'مشاركة عبر واتساب',
  adLabel: 'إعلان',
  affiliateHeading: 'معدات موصى بها للكتابة والتعليق الصوتي',
  affiliateDisclosure: 'إفصاح الشراكة: بصفتنا شريكًا في Amazon، يحصل WordCue على عمولة من المشتريات المؤهلة عبر Amazon.es. الأسعار المعروضة تقريبية.',
  viewOnAmazon: 'عرض في Amazon.es',
  priceApprox: 'تقريبًا',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const hi: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — ऑनलाइन वर्ड काउंटर, अक्षर, शब्दांश और रीडिंग टाइम',
  metaDescription: '100% ब्राउज़र-आधारित वर्ड काउंटर: शब्द, अक्षर सीमा, मूक और वॉइसओवर पढ़ने का समय, दोहराए गए शब्द और 1-क्लिक टेक्स्ट क्लीनअप।',
  h1: 'ऑनलाइन वर्ड काउंटर और टेक्स्ट एनालाइज़र',
  subtitle: 'शब्द, अक्षर, SEO सीमा, पढ़ने और बोलने का समय, और टेक्स्ट क्लीनअप तुरंत देखें — 100% आपके ब्राउज़र में।',
  navAnalyzer: 'काउंटर',
  navSyllables: 'शब्दांश',
  navGuide: 'गाइड',
  navFaq: 'सवाल',
  navGear: 'उपकरण',
  printReport: 'प्रिंट रिपोर्ट',
  pastePlaceholder: 'अपना लेख, स्क्रिप्ट, SEO विवरण या टेक्स्ट यहाँ पेस्ट करें...',
  sampleBtn: 'उदाहरण लोड करें',
  clearBtn: 'साफ़ करें',
  copyTextBtn: 'कॉपी करें',
  copied: 'कॉपी हुआ',
  words: 'शब्द',
  charsWithSpaces: 'अक्षर (स्पेस सहित)',
  charsWithoutSpaces: 'अक्षर (बिना स्पेस)',
  sentences: 'वाक्य',
  paragraphs: 'अनुच्छेद',
  lines: 'पंक्तियाँ',
  uniqueWords: 'अद्वितीय शब्द',
  avgWordLen: 'औसत शब्द लंबाई',
  silentReading: 'मौन पठन',
  aloudReading: 'वॉइसओवर / ज़ोर से',
  wpmUnit: 'WPM',
  limitsHeading: 'अक्षर सीमा संकेतक',
  seoTitleLabel: 'SEO शीर्षक',
  metaDescLabel: 'मेटा विवरण',
  socialPostLabel: 'सोशल पोस्ट',
  abstractLabel: 'सारांश',
  withinLimit: 'सीमा के भीतर',
  nearLimit: 'सीमा के करीब',
  overLimit: 'सीमा से अधिक',
  tabSyllables: 'स्पेनिश शब्दांश',
  tabStyle: 'शैली और पठनीयता',
  tabTools: 'सफाई और निष्कर्षण',
  tabDrafts: 'ड्राफ्ट और JSON',
  shareLink: 'लिंक कॉपी करें',
  shareWhatsApp: 'WhatsApp पर साझा करें',
  adLabel: 'विज्ञापन',
  affiliateHeading: 'लेखन और वॉइसओवर के लिए अनुशंसित गियर',
  affiliateDisclosure: 'एफिलिएट सूचना: Amazon एसोसिएट के रूप में, WordCue Amazon.es पर योग्य खरीदारी से आय अर्जित करता है। कीमतें सांकेतिक हैं।',
  viewOnAmazon: 'Amazon.es पर देखें',
  priceApprox: 'लगभग',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const ru: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — Онлайн-счётчик слов, символов, слогов и времени чтения',
  metaDescription: '100% локальный счётчик слов в браузере: количество слов и символов, SEO-лимиты, время чтения про себя и вслух, очистка текста и отправка в WhatsApp.',
  h1: 'Онлайн-счётчик слов и анализатор текста',
  subtitle: 'Мгновенный подсчёт слов, символов, SEO-лимитов, времени чтения и озвучки, повторов и очистка текста — полностью в вашем браузере.',
  navAnalyzer: 'Счётчик',
  navSyllables: 'Слоги',
  navGuide: 'Гайд',
  navFaq: 'FAQ',
  navGear: 'Инструменты',
  printReport: 'Печать отчёта',
  pastePlaceholder: 'Вставьте или введите статью, сценарий для озвучки, мета-описание или текст...',
  sampleBtn: 'Пример',
  clearBtn: 'Очистить',
  copyTextBtn: 'Копировать',
  copied: 'Скопировано',
  words: 'Слова',
  charsWithSpaces: 'Символы (с пробелами)',
  charsWithoutSpaces: 'Символы (без пробелов)',
  sentences: 'Предложения',
  paragraphs: 'Абзацы',
  lines: 'Строки',
  uniqueWords: 'Уникальные слова',
  avgWordLen: 'Ср. длина слова',
  silentReading: 'Чтение про себя',
  aloudReading: 'Вслух / Озвучка',
  wpmUnit: 'сл/мин',
  limitsHeading: 'Проверка лимитов символов',
  seoTitleLabel: 'SEO-заголовок',
  metaDescLabel: 'Meta Description',
  socialPostLabel: 'Короткий пост',
  abstractLabel: 'Аннотация',
  withinLimit: 'В пределах нормы',
  nearLimit: 'Близко к лимиту',
  overLimit: 'Превышение лимита',
  tabSyllables: 'Слоги и синалефы (ES)',
  tabStyle: 'Стиль и читаемость',
  tabTools: 'Очистка и извлечение',
  tabDrafts: 'Черновики и JSON',
  shareLink: 'Копировать ссылку',
  shareWhatsApp: 'Поделиться в WhatsApp',
  adLabel: 'Реклама',
  affiliateHeading: 'Рекомендуемые товары для авторов и дикторов',
  affiliateDisclosure: 'Партнёрское уведомление: как участник партнёрской программы Amazon, WordCue получает вознаграждение за подходящие покупки на Amazon.es. Цены ориентировочные.',
  viewOnAmazon: 'Смотреть на Amazon.es',
  priceApprox: 'Около',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const zh: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — 在线字数统计、字符限制、音节与朗读时间分析器',
  metaDescription: '100% 本地浏览器运行的在线字数统计工具：即时统计字词数、字符数、SEO 长度限制、默读与配音朗读时间、重复词检查及一键清理。',
  h1: '在线字数统计与文本分析工具',
  subtitle: '即时统计字词数、字符数、SEO 限制、默读与配音朗读时长、西班牙语音节与连音（Sinalefa）及一键文本清理 — 纯本地运行。',
  navAnalyzer: '计数器',
  navSyllables: '音节',
  navGuide: '指南',
  navFaq: '常见问题',
  navGear: '装备',
  printReport: '打印报告',
  pastePlaceholder: '在此粘贴或输入您的文章、配音脚本、SEO 元描述或文本...',
  sampleBtn: '加载示例',
  clearBtn: '清空',
  copyTextBtn: '复制文本',
  copied: '已复制',
  words: '字词数',
  charsWithSpaces: '字符数（含空格）',
  charsWithoutSpaces: '字符数（不含空格）',
  sentences: '句子数',
  paragraphs: '段落数',
  lines: '行数',
  uniqueWords: '不重复词数',
  avgWordLen: '平均词长',
  silentReading: '默读时间',
  aloudReading: '朗读 / 配音时间',
  wpmUnit: '词/分',
  minShort: '分',
  secShort: '秒',
  limitsHeading: '字符长度限制检查',
  seoTitleLabel: 'SEO 标题',
  metaDescLabel: 'Meta 描述',
  socialPostLabel: '社交短帖',
  abstractLabel: '摘要',
  withinLimit: '符合限制',
  nearLimit: '接近上限',
  overLimit: '超出限制',
  tabSyllables: '西班牙语音节与连音',
  tabStyle: '风格与可读性',
  tabTools: '清理与提取',
  tabDrafts: '草稿与 JSON',
  shareLink: '复制分享链接',
  shareWhatsApp: '分享到 WhatsApp',
  adLabel: '广告',
  affiliateHeading: '推荐写作与配音装备',
  affiliateDisclosure: '联盟披露：作为 Amazon 合作伙伴，WordCue 可从 Amazon.es 的符合条件购买中获得佣金。显示价格仅供参考。',
  viewOnAmazon: '在 Amazon.es 查看',
  priceApprox: '约',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

const ja: TranslationSet = {
  ...en,
  metaTitle: 'WordCue — オンライン文字数・単語数カウンター＆読み上げ時間計算',
  metaDescription: 'ブラウザ完結の100%ローカル文字数・単語数カウンター。文字数制限、黙読・ナレーション時間、繰り返し語句の検出、テキスト整形に対応。',
  h1: 'オンライン単語・文字数カウンター＆テキスト分析',
  subtitle: '単語数、文字数、SEO文字数制限、黙読・音声読み上げ時間、スペイン語音節とシナレファ分析、テキスト整形をブラウザ上で即座に実行。',
  navAnalyzer: 'カウンター',
  navSyllables: '音節',
  navGuide: 'ガイド',
  navFaq: 'FAQ',
  navGear: '推奨機材',
  printReport: 'レポート印刷',
  pastePlaceholder: '記事、ナレーション原稿、SEOメタディスクリプション、またはテキストを貼り付けてください...',
  sampleBtn: 'サンプル読込',
  clearBtn: 'クリア',
  copyTextBtn: 'コピー',
  copied: 'コピー済み',
  words: '単語数',
  charsWithSpaces: '文字数（空白含む）',
  charsWithoutSpaces: '文字数（空白除く）',
  sentences: '文数',
  paragraphs: '段落数',
  lines: '行数',
  uniqueWords: 'ユニーク単語',
  avgWordLen: '平均単語長',
  silentReading: '黙読時間',
  aloudReading: '音読 / ナレーション',
  wpmUnit: '語/分',
  minShort: '分',
  secShort: '秒',
  limitsHeading: '文字数制限チェッカー',
  seoTitleLabel: 'SEOタイトル',
  metaDescLabel: 'メタディスクリプション',
  socialPostLabel: 'SNS短文投稿',
  abstractLabel: '要約・抜粋',
  withinLimit: '制限内',
  nearLimit: '上限間近',
  overLimit: '制限超過',
  tabSyllables: '音節・シナレファ (ES)',
  tabStyle: '文体・読みやすさ',
  tabTools: '整形・抽出',
  tabDrafts: '下書き・JSON',
  shareLink: '共有リンクをコピー',
  shareWhatsApp: 'WhatsAppで共有',
  adLabel: '広告',
  affiliateHeading: '執筆・ナレーション向け推奨アイテム',
  affiliateDisclosure: 'アフィリエイト開示：Amazonアソシエイトとして、WordCueはAmazon.esの適格販売により収入を得ています。表示価格は参考値です。',
  viewOnAmazon: 'Amazon.es で見る',
  priceApprox: '約',
  privacyBanner: '100% client-side online word counter, syllable estimator, and text analyzer. All counts, cleanups, saved drafts, and shared links run locally in your browser without a backend or AI API calls.',
};

export const TRANSLATIONS: Record<LangCode, TranslationSet> = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};
