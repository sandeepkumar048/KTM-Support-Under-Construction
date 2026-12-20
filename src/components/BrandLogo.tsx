import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/ktm_c5476fe7.png`;

export function BrandLogo() {
  const [hasError, setHasError] = useState(false);

  return (
    <a
      href="#top"
      aria-label={`${SITE_CONFIG.brandName} home`}
      className="group inline-flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] focus-visible:ring-offset-4 rounded-md"
    >
      {hasError ? (
        <span className="font-display text-[17px] font-bold tracking-[0.22em] text-[#151B44] whitespace-nowrap shrink-0">
          {SITE_CONFIG.brandWordmark}
        </span>
      ) : (
        <span className="relative block w-[184px] sm:w-[224px] aspect-[4.15/1] overflow-hidden shrink-0 transition-transform duration-200 group-hover:scale-[1.02]">
          <img
            src={LOGO_SRC}
            alt="KTM Support Pvt. Ltd."
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="absolute left-[-9.6%] top-[-202.5%] w-[120.5%] max-w-none h-auto block select-none pointer-events-none mix-blend-multiply"
          />
        </span>
      )}
    </a>
  );
}
