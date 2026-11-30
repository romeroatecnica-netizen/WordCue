import React, { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import type { EditorialBlock, FaqItem } from '../i18n/translations';

interface SeoEditorialSectionProps {
  editorialHeading: string;
  editorialSections: EditorialBlock[];
  faqHeading: string;
  faqItems: FaqItem[];
  privacyBanner: string;
}

export const SeoEditorialSection: React.FC<SeoEditorialSectionProps> = ({
  editorialHeading,
  editorialSections,
  faqHeading,
  faqItems,
  privacyBanner,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-10 print-hidden">
      {/* Privacy & 100% Client-Side Disclosure */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl px-5 py-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm text-slate-700 leading-relaxed">{privacyBanner}</p>
      </div>

      {/* Editorial Guide */}
      <section
        id="guide"
        aria-labelledby="editorial-guide-heading"
        className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
      >
        <h2
          id="editorial-guide-heading"
          className="text-2xl font-bold text-[#0F172A] tracking-tight mb-6 text-balance"
        >
          {editorialHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {editorialSections.map((block, index) => (
            <article
              key={block.title}
              className="pt-4 border-t border-[#E2E8F0]"
            >
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                <span className="font-mono text-xs text-[#1E40AF] me-2 tabular-nums">
                  0{index + 1}.
                </span>
                {block.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{block.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
      >
        <h2
          id="faq-heading"
          className="text-2xl font-bold text-[#0F172A] tracking-tight mb-6 text-balance"
        >
          {faqHeading}
        </h2>

        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-start hover:text-[#1E40AF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0F172A]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-4 pe-8 text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
