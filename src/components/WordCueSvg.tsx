import React from 'react';

interface WordCueSvgProps {
  caption: string;
  step1Title: string;
  step1Sub: string;
  step2Title: string;
  step2Sub: string;
  step3Title: string;
  step3Sub: string;
}

export const WordCueSvg: React.FC<WordCueSvgProps> = ({
  caption,
  step1Title,
  step1Sub,
  step2Title,
  step2Sub,
  step3Title,
  step3Sub,
}) => {
  return (
    <figure className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-avoid">
      <figcaption className="text-xs font-semibold text-slate-500 mb-3 tracking-normal">
        {caption}
      </figcaption>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 920 168"
          role="img"
          aria-label={caption}
          className="w-full min-w-[640px] h-auto block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id="wordcue-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Subtle connecting baseline */}
          <line
            x1="278"
            y1="84"
            x2="332"
            y2="84"
            stroke="#1E40AF"
            strokeWidth="2"
            strokeDasharray="4 3"
            markerEnd="url(#wordcue-arrow)"
          />
          <line
            x1="588"
            y1="84"
            x2="642"
            y2="84"
            stroke="#1E40AF"
            strokeWidth="2"
            strokeDasharray="4 3"
            markerEnd="url(#wordcue-arrow)"
          />

          {/* Stage 1: Raw Text Input */}
          <g transform="translate(12, 18)">
            <rect
              width="264"
              height="132"
              rx="10"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="16" y="16" width="28" height="28" rx="6" fill="#E2E8F0" />
            <path
              d="M23 26 H37 M23 31 H34 M23 36 H31"
              stroke="#1E40AF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="56"
              y="29"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              01. {step1Title}
            </text>
            <text
              x="56"
              y="46"
              fill="#475569"
              fontSize="11.5"
              fontFamily="DM Sans, sans-serif"
            >
              {step1Sub}
            </text>
            <line x1="16" y1="62" x2="248" y2="62" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="16"
              y="84"
              fill="#334155"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              UTF-8 · localStorage · #c=
            </text>
            <text
              x="16"
              y="105"
              fill="#64748B"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
            >
              100% browser memory · 0 KB uploaded
            </text>
          </g>

          {/* Stage 2: Metrics, Syllables & Style Engine */}
          <g transform="translate(336, 18)">
            <rect
              width="250"
              height="132"
              rx="10"
              fill="#EFF6FF"
              stroke="#1E40AF"
              strokeWidth="1.75"
            />
            <rect x="16" y="16" width="28" height="28" rx="6" fill="#1E40AF" />
            <path
              d="M24 35 V29 M30 35 V24 M36 35 V27"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <text
              x="56"
              y="29"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              02. {step2Title}
            </text>
            <text
              x="56"
              y="46"
              fill="#1E40AF"
              fontSize="11.5"
              fontFamily="DM Sans, sans-serif"
            >
              {step2Sub}
            </text>
            <line x1="16" y1="62" x2="234" y2="62" stroke="#BFDBFE" strokeWidth="1" />
            <text
              x="16"
              y="84"
              fill="#1E3A8A"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              Words · WPM · Sílabas/Sinalefas
            </text>
            <text
              x="16"
              y="105"
              fill="#334155"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
            >
              Stopwords · N-grams · Ambiguity rules
            </text>
          </g>

          {/* Stage 3: Clean Output, Limits & Share Link */}
          <g transform="translate(646, 18)">
            <rect
              width="262"
              height="132"
              rx="10"
              fill="#F8FAFC"
              stroke="#059669"
              strokeWidth="1.5"
            />
            <rect x="16" y="16" width="28" height="28" rx="6" fill="#ECFDF5" />
            <path
              d="M23 30 L28 35 L37 25"
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="56"
              y="29"
              fill="#0F172A"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              03. {step3Title}
            </text>
            <text
              x="56"
              y="46"
              fill="#059669"
              fontSize="11.5"
              fontFamily="DM Sans, sans-serif"
            >
              {step3Sub}
            </text>
            <line x1="16" y1="62" x2="246" y2="62" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="16"
              y="84"
              fill="#334155"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              SEO 60/155 · WhatsApp · JSON · Print
            </text>
            <text
              x="16"
              y="105"
              fill="#64748B"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
            >
              1-click cleanup · Emails · URLs · Tags
            </text>
          </g>
        </svg>
      </div>
    </figure>
  );
};
