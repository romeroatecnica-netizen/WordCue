import React, { useState } from 'react';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { buildAmazonEsAffiliateUrl } from '../config/constants';
import micImg from '../assets/images/product_usb_mic_1796021258941.jpg';
import bookImg from '../assets/images/product_writing_book_1796021259936.jpg';
import notebookImg from '../assets/images/product_notebook_pens_1796021260128.jpg';
import headphonesImg from '../assets/images/product_headphones_1796021261123.jpg';

interface AffiliateShelfProps {
  heading: string;
  subheading: string;
  disclosure: string;
  ctaLabel: string;
  priceApproxLabel: string;
}

interface AffiliateProduct {
  id: string;
  title: string;
  category: string;
  note: string;
  priceEur: string;
  amazonQuery: string;
  imageSrc: string;
  imageAlt: string;
}

const AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'usb-mic',
    title: 'Micrófono USB Condensador de Estudio',
    category: 'Locución y pódcast',
    note: 'Captura vocal nítida para leer guiones, dictado por voz y locución.',
    priceEur: '99,00 €',
    amazonQuery: 'microfono usb condensador estudio podcast',
    imageSrc: micImg,
    imageAlt: 'Studio USB condenser microphone on desktop stand',
  },
  {
    id: 'style-manual',
    title: 'Manual de Estilo, Redacción y Oratoria',
    category: 'Redacción y ortografía',
    note: 'Guía práctica de sintaxis, ritmo, puntuación y claridad editorial.',
    priceEur: '19,90 €',
    amazonQuery: 'manual estilo redaccion ortografia libro',
    imageSrc: bookImg,
    imageAlt: 'Hardcover editorial style and writing manual book',
  },
  {
    id: 'notebook-pens',
    title: 'Cuaderno Punteado Tapa Dura + Rotuladores',
    category: 'Notas y esquemas',
    note: 'Papel grueso de 120 g/m² para escaletas, versos y lluvia de ideas.',
    priceEur: '16,50 €',
    amazonQuery: 'cuaderno punteado tapa dura rotuladores calibrados',
    imageSrc: notebookImg,
    imageAlt: 'Hardcover dotted notebook with fine-liner pens',
  },
  {
    id: 'anc-headphones',
    title: 'Auriculares Inalámbricos Cancelación Activa',
    category: 'Concentración y edición',
    note: 'Aislamiento acústico para escribir sin distracciones y revisar audio.',
    priceEur: '149,00 €',
    amazonQuery: 'auriculares inalambricos cancelacion ruido',
    imageSrc: headphonesImg,
    imageAlt: 'Matte slate wireless noise-cancelling headphones',
  },
];

export const AffiliateShelf: React.FC<AffiliateShelfProps> = ({
  heading,
  subheading,
  disclosure,
  ctaLabel,
  priceApproxLabel,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="gear"
      aria-labelledby="affiliate-heading"
      className="print-hidden bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-[#E2E8F0]">
        <div>
          <h2
            id="affiliate-heading"
            className="text-xl font-bold text-[#0F172A] tracking-tight"
          >
            {heading}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{subheading}</p>
        </div>
        <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
          Amazon.es · tag=bastelar-21
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {AFFILIATE_PRODUCTS.map((product) => {
          const affiliateHref = buildAmazonEsAffiliateUrl(product.amazonQuery);
          const hasFailed = failedImages[product.id];

          return (
            <article
              key={product.id}
              className="flex flex-col justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg overflow-hidden transition-colors hover:border-slate-300"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-[#E2E8F0]">
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-slate-500 bg-gradient-to-br from-slate-100 to-slate-200">
                      <ShoppingBag className="w-7 h-7 text-[#1E40AF]" />
                      <span className="text-xs font-medium text-center">{product.title}</span>
                    </div>
                  ) : (
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="p-4">
                  <div className="text-xs font-medium text-slate-500 mb-1">
                    {product.category}
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] leading-snug mb-1.5">
                    {product.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {product.note}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-slate-200/70">
                <div className="tabular-nums">
                  <span className="text-[11px] text-slate-500 block leading-none">
                    {priceApproxLabel}
                  </span>
                  <span className="text-base font-bold text-[#0F172A] font-mono">
                    {product.priceEur}
                  </span>
                </div>
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <span>{ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-5 pt-4 border-t border-[#E2E8F0] text-xs text-slate-500 leading-relaxed">
        {disclosure}
      </p>
    </section>
  );
};
