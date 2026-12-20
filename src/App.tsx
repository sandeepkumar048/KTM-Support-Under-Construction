import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { ConstructionIllustration } from './components/ConstructionIllustration';
import { ContactModal } from './components/ContactModal';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './components/SocialIcons';
import {
  buildGmailComposeUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from './config/site';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen w-full bg-white text-[#151B44] flex flex-col">

      {/* Header */}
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

      {/* Main Hero Section */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pt-2 pb-6 sm:py-10 lg:pt-4 lg:pb-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-8 lg:gap-6">

          {/* Text Content */}
          <section className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-start text-left">

            <h1 className="font-display text-[clamp(3.6rem,8.2vw,6.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#151B44] text-balance">
              {SITE_CONFIG.headline}
            </h1>

            <p className="mt-2 font-display text-[clamp(1.65rem,3vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#151B44] text-balance">
              {SITE_CONFIG.subheadline}
            </p>

            <p className="mt-4 sm:mt-5 max-w-[38ch] text-[15.5px] sm:text-[16px] leading-[1.65] text-[#727991]">
              {SITE_CONFIG.description}
            </p>

            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="mt-6 sm:mt-9 inline-flex items-center justify-center rounded-full bg-[#2B35A8] px-9 py-3.5 font-display text-[13.5px] font-bold tracking-[0.09em] text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#222B8C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(43,53,168,0.28)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] focus-visible:ring-offset-2"
            >
              {SITE_CONFIG.ctaLabel}
            </button>

          </section>

          {/* Construction Illustration */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center lg:justify-end">
            <ConstructionIllustration />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pb-5 pt-2">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-3 text-[13px] text-[#727991]">

          {/* Contact Details */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">

            {/* Updated WhatsApp */}
            <a
              href={buildWhatsAppUrl(
                '+977 9746221982',
                SITE_CONFIG.whatsappMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
              className="inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums transition-colors duration-150 hover:text-[#1EA855] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1EA855] rounded"
            >
              <MessageCircle className="h-[15px] w-[15px] shrink-0 text-[#1EA855]" aria-hidden="true" />
              <span>+977 9746221982</span>
            </a>

            {/* Phone */}
            <a
              href={buildTelUrl(SITE_CONFIG.phoneDisplay)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums transition-colors duration-150 hover:text-[#151B44] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
            >
              <Phone className="h-[14px] w-[14px] shrink-0 text-[#2B35A8]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            {/* Email */}
            <a
              href={buildGmailComposeUrl(SITE_CONFIG.email, SITE_CONFIG.emailSubject)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-150 hover:text-[#151B44] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
            >
              <Mail className="h-[15px] w-[15px] shrink-0 text-[#151B44]" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>

            {/* Address */}
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${SITE_CONFIG.address} in Google Maps`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-150 hover:text-[#2B35A8] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8] rounded"
            >
              <MapPin className="h-[15px] w-[15px] shrink-0 text-[#2B35A8]" aria-hidden="true" />
              <span>{SITE_CONFIG.address}</span>
            </a>

          </div>

          {/* Social Media */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-3.5 gap-y-1.5">

            {/* Facebook */}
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

            <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">·</span>

            {/* Instagram */}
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

            <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">·</span>

            {/* LinkedIn */}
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
        </div>

        {/* Copyright & Developer Credit */}
        <div className="mt-4 pt-3 border-t border-[#F1F3F8] flex flex-col sm:flex-row items-center justify-center gap-1.5 text-center text-[12.5px] text-[#7D849B]">

          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyLegalName} All rights reserved.
          </p>

          <span aria-hidden="true" className="hidden sm:inline text-[#CBD2E4]">
            |
          </span>

          <p>
            Constructed<span className="text-red-500"></span> by{' '}
            <a
              href="https://wa.me/9779746221982?text=Hello%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more."
              className="font-semibold text-[#2B35A8] hover:text-[#1EA855] hover:underline underline-offset-4 transition-colors duration-150"
            >
              Syneo Labs Pvt. Ltd.
            </a>
          </p>

        </div>

      </footer>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

    </div>
  );
}
