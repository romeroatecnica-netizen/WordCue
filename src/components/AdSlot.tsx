import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT } from '../config/constants';

interface AdSlotProps {
  slotId: string;
  label: string;
  variant?: 'horizontal' | 'rectangle';
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  label,
  variant = 'horizontal',
}) => {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // Ad blockers or preview sandboxes may block adsbygoogle without affecting app functionality
    }
  }, []);

  const minHeightClass = variant === 'rectangle' ? 'min-h-[250px]' : 'min-h-[108px]';

  return (
    <aside
      aria-label={label}
      className={`print-hidden w-full bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 flex flex-col justify-center ${minHeightClass}`}
    >
      {/* Google AdSense Reserved Block (ca-pub-4319665628083464) — fixed min-height prevents CLS */}
      <div className="text-[11px] font-medium text-slate-400 mb-1.5 select-none">
        {label}
      </div>
      <div className="w-full overflow-hidden flex items-center justify-center">
        <ins
          className="adsbygoogle block w-full"
          style={{ display: 'block', minHeight: variant === 'rectangle' ? '210px' : '72px' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
