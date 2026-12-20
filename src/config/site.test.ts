import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  sanitizePhoneNumber,
  SITE_CONFIG,
} from './site';

test('sanitizePhoneNumber strips formatting characters and spaces', () => {
  assert.equal(sanitizePhoneNumber('+977 01-4546800'), '977014546800');
  assert.equal(sanitizePhoneNumber('+977 9848502505'), '9779848502505');
});

test('buildTelUrl produces E.164 tel link and drops Nepal trunk zero', () => {
  assert.equal(buildTelUrl('+977 01-4546800'), 'tel:+97714546800');
});

test('buildWhatsAppUrl handles bare 10-digit Nepal numbers and encoded text', () => {
  assert.equal(
    buildWhatsAppUrl('9848502505'),
    'https://wa.me/9779848502505'
  );
  assert.equal(
    buildWhatsAppUrl('+977 9848502505', 'Hello KTM Support!'),
    'https://wa.me/9779848502505?text=Hello%20KTM%20Support!'
  );
});

test('buildMailtoUrl encodes subject safely and trims email', () => {
  assert.equal(
    buildMailtoUrl('  supportktm@gmail.com  '),
    'mailto:supportktm@gmail.com'
  );
  assert.equal(
    buildMailtoUrl('supportktm@gmail.com', 'Help & Billing'),
    'mailto:supportktm@gmail.com?subject=Help%20%26%20Billing'
  );
});

test('SITE_CONFIG contains verified KTM Support contact details, map, and socials', () => {
  assert.equal(SITE_CONFIG.whatsappDisplay, '+977 9848502505');
  assert.equal(SITE_CONFIG.phoneDisplay, '+977 01-4546800');
  assert.equal(SITE_CONFIG.email, 'supportktm@gmail.com');
  assert.equal(SITE_CONFIG.address, 'Sukedhara 04, Kathmandu');
  assert.equal(SITE_CONFIG.mapsUrl, 'https://maps.app.goo.gl/bTmBAA2L7yrbtqan8');
  assert.equal(SITE_CONFIG.linkedinUrl, 'https://www.linkedin.com/in/ktmsupport/');
  assert.equal(
    SITE_CONFIG.facebookUrl,
    'https://www.facebook.com/profile.php?id=61595294284074'
  );
  assert.match(SITE_CONFIG.instagramUrl, /^https:\/\/www\.instagram\.com\/ktmsupport/);
});
