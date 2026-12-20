import { useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { ConstructionIllustration } from './components/ConstructionIllustration';
import { ContactModal } from './components/ContactModal';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './components/SocialIcons';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from './config/site';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen w-full bg-white text-[#151B44] flex flex-col">
      {/* Clean single-row top navigation */}
      <header className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pt-7 pb-3 flex items-center justify-between gap-8">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setIsContactOpen(true)}
          className="text-[15px] font-medium text-[#2A3154] whitespace-nowrap shrink-0 px-2 py-2 rounded-md transition-colors duration-150 hover:text-[#2B35A8] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
        >
          {SITE_CONFIG.headerActionLabel}
        </button>
      </header>

      {/* Main hero split matching reference composition */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 py-6 sm:py-10 lg:pt-4 lg:pb-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left column: Headline, subheadline, short copy, primary CTA */}
          <section className="lg:col-span-5 flex flex-col items-start text-left">
            <h1 className="font-display text-[clamp(4.1rem,8.2vw,6.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#151B44] text-balance">
              {SITE_CONFIG.headline}
            </h1>
            <p className="mt-2 font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#151B44] text-balance">
              {SITE_CONFIG.subheadline}
            </p>
            <p className="mt-5 max-w-[38ch] text-[16px] leading-[1.68] text-[#727991]">
              {SITE_CONFIG.description}
            </p>
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="mt-9 inline-flex items-center justify-center rounded-full bg-[#2B35A8] px-9 py-3.5 font-display text-[13.5px] font-bold tracking-[0.09em] text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#222B8C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(43,53,168,0.28)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] focus-visible:ring-offset-2"
            >
              {SITE_CONFIG.ctaLabel}
            </button>
          </section>

          {/* Right column: Animated under-construction vector scene */}
          <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
            <ConstructionIllustration />
          </div>
        </div>
      </main>

      {/* Quiet bottom row with direct contact details and social links */}
      <footer className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pb-6 pt-2 flex flex-col lg:flex-row items-center justify-between gap-3 text-[13px] text-[#727991]">
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-3 gap-y-1.5">
          <a
            href={buildWhatsAppUrl(
              SITE_CONFIG.whatsappDisplay,
              SITE_CONFIG.whatsappMessage
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap tabular-nums transition-colors duration-150 hover:text-[#151B44] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
          >
            {SITE_CONFIG.whatsappDisplay}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            ·
          </span>
          <a
            href={buildTelUrl(SITE_CONFIG.phoneDisplay)}
            className="whitespace-nowrap tabular-nums transition-colors duration-150 hover:text-[#151B44] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            ·
          </span>
          <a
            href={buildMailtoUrl(SITE_CONFIG.email, SITE_CONFIG.emailSubject)}
            className="whitespace-nowrap transition-colors duration-150 hover:text-[#151B44] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
          >
            {SITE_CONFIG.email}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            ·
          </span>
          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${SITE_CONFIG.address} in Google Maps`}
            className="whitespace-nowrap transition-colors duration-150 hover:text-[#2B35A8] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
          >
            {SITE_CONFIG.address}
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-3.5 gap-y-1.5">
          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on Facebook"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#5B627B] transition-colors duration-150 hover:text-[#1877F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] rounded px-1 py-1"
          >
            <FacebookIcon className="h-[16px] w-[16px] shrink-0" />
            <span>{SITE_CONFIG.facebookLabel}</span>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            ·
          </span>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on Instagram"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#5B627B] transition-colors duration-150 hover:text-[#C13584] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C] rounded px-1 py-1"
          >
            <InstagramIcon className="h-[16px] w-[16px] shrink-0" />
            <span>{SITE_CONFIG.instagramHandle}</span>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            ·
          </span>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on LinkedIn"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#5B627B] transition-colors duration-150 hover:text-[#0A66C2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2] rounded px-1 py-1"
          >
            <LinkedInIcon className="h-[16px] w-[16px] shrink-0" />
            <span>{SITE_CONFIG.linkedinLabel}</span>
          </a>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
