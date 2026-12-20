import { useEffect, useRef, useState } from 'react';
import { Check, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from '../config/site';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copiedTarget, setCopiedTarget] = useState<'whatsapp' | 'email' | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) {
      setCopiedTarget(null);
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.setAttribute('data-modal-open', 'true');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.removeAttribute('data-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copiedTarget) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCopiedTarget(null);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [copiedTarget]);

  if (!isOpen) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappDisplay,
    SITE_CONFIG.whatsappMessage
  );
  const telUrl = buildTelUrl(SITE_CONFIG.phoneDisplay);
  const mailtoUrl = buildMailtoUrl(SITE_CONFIG.email, SITE_CONFIG.emailSubject);

  const handleCopy = async (value: string, target: 'whatsapp' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedTarget(target);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      aria-describedby="contact-modal-subtitle"
    >
      {/* Smooth matte dimmed backdrop */}
      <button
        type="button"
        aria-label="Close contact dialog backdrop"
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-[#1B223C]/50 cursor-default border-0"
      />

      {/* Modal card */}
      <div className="animate-modal-in relative z-10 w-full max-w-[408px] rounded-2xl bg-white px-7 pt-9 pb-7 text-center shadow-[0_24px_64px_rgba(21,27,68,0.22)]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#8B92AA] transition-colors duration-150 hover:bg-[#F3F4F8] hover:text-[#151B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </button>

        <h2
          id="contact-modal-title"
          className="font-display text-[26px] font-bold tracking-tight text-[#151B44]"
        >
          {SITE_CONFIG.modalTitle}
        </h2>
        <p
          id="contact-modal-subtitle"
          className="mt-1.5 text-[14px] leading-relaxed text-[#727991]"
        >
          {SITE_CONFIG.modalSubtitle}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-3.5 rounded-xl bg-[#1EA855] px-5 py-3.5 text-white transition-all duration-150 hover:bg-[#189148] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1EA855] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-6 w-6 shrink-0" strokeWidth={2.2} />
            <span className="flex flex-col items-start text-left leading-tight">
              <span className="font-display text-[15px] font-bold whitespace-nowrap">
                WhatsApp Us
              </span>
              <span className="mt-0.5 text-[13px] font-medium text-white/95 tabular-nums whitespace-nowrap">
                {SITE_CONFIG.whatsappDisplay}
              </span>
            </span>
          </a>

          <a
            href={mailtoUrl}
            className="flex w-full items-center justify-center gap-3.5 rounded-xl bg-[#151B44] px-5 py-3.5 text-white transition-all duration-150 hover:bg-[#222B6B] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#151B44] focus-visible:ring-offset-2"
          >
            <Mail className="h-6 w-6 shrink-0" strokeWidth={2.2} />
            <span className="flex flex-col items-start text-left leading-tight">
              <span className="font-display text-[15px] font-bold whitespace-nowrap">
                Email Us
              </span>
              <span className="mt-0.5 text-[13px] font-medium text-white/90 whitespace-nowrap">
                {SITE_CONFIG.email}
              </span>
            </span>
          </a>
        </div>

        {/* Landline call + quick copy actions */}
        <div
          className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12px] text-[#727991]"
          aria-live="polite"
        >
          <a
            href={telUrl}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 font-medium text-[#47506D] transition-colors hover:text-[#151B44] hover:underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
          >
            <Phone className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <span aria-hidden="true" className="text-[#CBD2E4]">
            ·
          </span>
          <button
            type="button"
            onClick={() => handleCopy(SITE_CONFIG.whatsappDisplay, 'whatsapp')}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 transition-colors hover:text-[#151B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
          >
            {copiedTarget === 'whatsapp' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="text-[#16A34A] font-medium">Copied</span>
              </>
            ) : (
              <span>Copy WhatsApp</span>
            )}
          </button>
          <span aria-hidden="true" className="text-[#CBD2E4]">
            ·
          </span>
          <button
            type="button"
            onClick={() => handleCopy(SITE_CONFIG.email, 'email')}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 transition-colors hover:text-[#151B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
          >
            {copiedTarget === 'email' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="text-[#16A34A] font-medium">Copied</span>
              </>
            ) : (
              <span>Copy email</span>
            )}
          </button>
        </div>

        {/* Clickable Google Maps location */}
        <a
          href={SITE_CONFIG.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${SITE_CONFIG.address} in Google Maps`}
          className="mt-3 inline-flex items-center justify-center gap-1.5 rounded px-2 py-1 text-[13px] text-[#5B627B] transition-colors hover:text-[#2B35A8] hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B35A8]"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2B35A8]" aria-hidden="true" />
          <span>{SITE_CONFIG.address}</span>
        </a>

        {/* Social media links */}
        <div className="mt-4 border-t border-[#ECEFF6] pt-4 grid grid-cols-3 gap-2">
          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on Facebook"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E9F3] px-2.5 py-2.5 text-[12.5px] font-medium text-[#151B44] whitespace-nowrap transition-all duration-150 hover:border-[#1877F2]/40 hover:bg-[#1877F2]/[0.06] hover:text-[#1877F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
          >
            <FacebookIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{SITE_CONFIG.facebookLabel}</span>
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on Instagram"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E9F3] px-2.5 py-2.5 text-[12.5px] font-medium text-[#151B44] whitespace-nowrap transition-all duration-150 hover:border-[#E1306C]/40 hover:bg-[#E1306C]/[0.06] hover:text-[#C13584] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C]"
          >
            <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Instagram</span>
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KTM Support on LinkedIn"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E9F3] px-2.5 py-2.5 text-[12.5px] font-medium text-[#151B44] whitespace-nowrap transition-all duration-150 hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/[0.06] hover:text-[#0A66C2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{SITE_CONFIG.linkedinLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
