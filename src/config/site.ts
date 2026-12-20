export interface SiteConfig {
  brandName: string;
  brandWordmark: string;
  companyLegalName: string;
  headline: string;
  subheadline: string;
  description: string;
  ctaLabel: string;
  headerActionLabel: string;
  modalTitle: string;
  modalSubtitle: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  phoneDisplay: string;
  email: string;
  emailSubject: string;
  address: string;
  mapsUrl: string;
  facebookUrl: string;
  facebookLabel: string;
  instagramUrl: string;
  instagramHandle: string;
  linkedinUrl: string;
  linkedinLabel: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'KTM Support',
  brandWordmark: 'KTM SUPPORT',
  companyLegalName: 'KTM Support PVT. LTD.',
  headline: 'Oops!',
  subheadline: 'Under construction',
  description:
    'We are working hard to launch the new KTM Support portal. If you need assistance right now, reach out to our team directly.',
  ctaLabel: 'MORE INFO',
  headerActionLabel: 'Contact us',
  modalTitle: 'Get in touch!',
  modalSubtitle: 'We are still building, but you can talk to us here:',
  whatsappDisplay: '+977 9848502505',
  whatsappMessage: 'Hello KTM Support, I need some assistance.',
  phoneDisplay: '+977 01-4546800',
  email: 'supportktm@gmail.com',
  emailSubject: 'Support Inquiry — KTM Support',
  address: 'Sukedhara 04, Kathmandu',
  mapsUrl: 'https://maps.app.goo.gl/bTmBAA2L7yrbtqan8',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61595294284074',
  facebookLabel: 'Facebook',
  instagramUrl:
    'https://www.instagram.com/ktmsupport?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==',
  instagramHandle: '@ktmsupport',
  linkedinUrl: 'https://www.linkedin.com/in/ktmsupport/',
  linkedinLabel: 'LinkedIn',
};

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Formats a phone number into a dialable E.164 tel: URI.
 * Drops the Nepal domestic trunk prefix '0' after country code 977 (e.g. +977 01-4546800 -> tel:+97714546800).
 */
export function buildTelUrl(phone: string): string {
  const digits = sanitizePhoneNumber(phone);
  const normalized = digits.startsWith('9770')
    ? `977${digits.slice(4)}`
    : digits;
  return `tel:+${normalized}`;
}

/**
 * Formats a mobile number into a WhatsApp wa.me link.
 * Automatically prepends Nepal country code 977 when given a bare 10-digit local number.
 */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = sanitizePhoneNumber(phone);
  const withCountry = digits.length === 10 ? `977${digits}` : digits;
  const baseUrl = `https://wa.me/${withCountry}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

export function buildGmailComposeUrl(email: string, subject?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email.trim(),
  });
  if (subject && subject.trim()) {
    params.set('su', subject.trim());
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
}
