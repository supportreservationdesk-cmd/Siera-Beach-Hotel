import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysIsoDate,
  buildWhatsAppBookingUrl,
  buildWhatsAppEnquiryMessage,
  calculateNights,
  formatInrEstimate,
  validateBookingEnquiry,
} from './booking';

test('calculateNights computes exact night count for valid dates', () => {
  assert.equal(calculateNights('2026-12-10', '2026-12-13'), 3);
  assert.equal(calculateNights('2026-12-10', '2026-12-10'), 0);
  assert.equal(calculateNights('2026-12-12', '2026-12-10'), 0);
});

test('addDaysIsoDate advances dates safely across month boundaries', () => {
  assert.equal(addDaysIsoDate('2026-11-29', 3), '2026-12-02');
});

test('validateBookingEnquiry catches missing guest name and inverted dates', () => {
  const res = validateBookingEnquiry(
    {
      checkIn: '2026-12-10',
      checkOut: '2026-12-09',
      adults: 2,
      children: 0,
      roomCategorySlug: 'ac-deluxe-room',
      guestName: ' ',
      notes: '',
    },
    '2026-12-01'
  );
  assert.equal(res.valid, false);
  assert.ok(res.errors.guestName);
  assert.ok(res.errors.checkOut);
});

test('validateBookingEnquiry accepts valid enquiry and computes nights', () => {
  const res = validateBookingEnquiry(
    {
      checkIn: '2026-12-10',
      checkOut: '2026-12-12',
      adults: 2,
      children: 1,
      roomCategorySlug: 'ac-family-room',
      guestName: 'Ananya Rao',
      notes: 'Early check-in enquiry',
    },
    '2026-12-01'
  );
  assert.equal(res.valid, true);
  assert.equal(res.nights, 2);
  assert.deepEqual(res.errors, {});
});

test('buildWhatsAppBookingUrl includes encoded guest details and official endpoint', () => {
  const msg = buildWhatsAppEnquiryMessage({
    checkIn: '2026-12-10',
    checkOut: '2026-12-12',
    adults: 2,
    children: 0,
    roomCategorySlug: 'ac-suites-loft-room',
    guestName: 'Karthik Reddy',
    notes: 'Airport transfer info needed',
  });
  const url = buildWhatsAppBookingUrl(msg);
  assert.ok(url.startsWith('https://wa.me/916207799112?text='));
  assert.ok(decodeURIComponent(url).includes('AC Suites Loft Room'));
  assert.ok(decodeURIComponent(url).includes('Karthik Reddy'));
  assert.ok(decodeURIComponent(url).includes('2 nights'));
});

test('formatInrEstimate formats tariff multiplied by nights', () => {
  assert.equal(formatInrEstimate(7500, 3), '₹22,500');
});
