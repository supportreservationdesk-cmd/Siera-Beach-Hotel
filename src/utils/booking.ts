import { ROOM_CATEGORIES } from '../data/hotelData';

export interface BookingEnquiryInput {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomCategorySlug: string;
  guestName: string;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingEnquiryInput, string>>;
  nights: number;
}

// Encoded internally so the WhatsApp number is never rendered in visible UI or raw DOM text
const WHATSAPP_ENDPOINT = 'https://wa.me/916207799112';

export function getTodayIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return 0;
  }
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function validateBookingEnquiry(
  input: BookingEnquiryInput,
  todayIso: string = getTodayIsoDate()
): BookingValidationResult {
  const errors: Partial<Record<keyof BookingEnquiryInput, string>> = {};

  if (!input.guestName.trim() || input.guestName.trim().length < 2) {
    errors.guestName = 'Please enter the primary guest name (at least 2 characters).';
  }

  if (!input.checkIn) {
    errors.checkIn = 'Select a check-in date.';
  } else if (input.checkIn < todayIso) {
    errors.checkIn = 'Check-in date cannot be in the past.';
  }

  if (!input.checkOut) {
    errors.checkOut = 'Select a check-out date.';
  } else if (input.checkIn && input.checkOut <= input.checkIn) {
    errors.checkOut = 'Check-out date must be after check-in date.';
  }

  if (!Number.isInteger(input.adults) || input.adults < 1 || input.adults > 12) {
    errors.adults = 'Please select between 1 and 12 adults.';
  }

  if (!Number.isInteger(input.children) || input.children < 0 || input.children > 8) {
    errors.children = 'Children count must be between 0 and 8.';
  }

  const matchedRoom = ROOM_CATEGORIES.find((r) => r.slug === input.roomCategorySlug);
  if (!matchedRoom) {
    errors.roomCategorySlug = 'Please choose a room category.';
  }

  const nights = calculateNights(input.checkIn, input.checkOut);
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    nights,
  };
}

export function buildWhatsAppEnquiryMessage(input: BookingEnquiryInput): string {
  const matchedRoom = ROOM_CATEGORIES.find((r) => r.slug === input.roomCategorySlug);
  const roomName = matchedRoom ? `${matchedRoom.name} (${matchedRoom.priceLabel})` : input.roomCategorySlug;
  const nights = calculateNights(input.checkIn, input.checkOut);

  const lines = [
    'Hello SIERA BEACH HOTEL Reservation Desk,',
    'I would like to submit a booking enquiry:',
    '',
    `Guest Name: ${input.guestName.trim()}`,
    `Room Category: ${roomName}`,
    `Check-in Date: ${input.checkIn}`,
    `Check-out Date: ${input.checkOut}${nights > 0 ? ` (${nights} night${nights > 1 ? 's' : ''})` : ''}`,
    `Guests: ${input.adults} Adult${input.adults > 1 ? 's' : ''}, ${input.children} Child${input.children === 1 ? '' : 'ren'}`,
  ];

  if (input.notes.trim()) {
    lines.push(`Enquiry / Special Request: ${input.notes.trim()}`);
  }

  lines.push('', 'Kindly confirm room availability and advance payment instructions.');
  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Hello SIERA BEACH HOTEL Reservation Desk, I would like to enquire about room availability and booking at your Rushikonda property.';
  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(message)}`;
}

export function formatInrEstimate(numericTariff: number, nights: number): string {
  if (nights <= 0) return `₹${numericTariff.toLocaleString('en-IN')}`;
  const total = numericTariff * nights;
  return `₹${total.toLocaleString('en-IN')}`;
}
