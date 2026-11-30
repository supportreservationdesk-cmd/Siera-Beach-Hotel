import { FormEvent, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Info, Users } from 'lucide-react';
import { RESERVATION_GUIDELINES, ROOM_CATEGORIES } from '../data/hotelData';
import {
  addDaysIsoDate,
  BookingEnquiryInput,
  buildWhatsAppBookingUrl,
  buildWhatsAppEnquiryMessage,
  formatInrEstimate,
  getTodayIsoDate,
  validateBookingEnquiry,
} from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingEnquiryFormProps {
  defaultRoomSlug?: string;
  compact?: boolean;
  heading?: string;
}

export function BookingEnquiryForm({
  defaultRoomSlug = ROOM_CATEGORIES[1].slug,
  compact = false,
  heading = 'Check Availability & Booking Enquiry',
}: BookingEnquiryFormProps) {
  const today = useMemo(() => getTodayIsoDate(), []);
  const defaultCheckIn = useMemo(() => addDaysIsoDate(today, 1), [today]);
  const defaultCheckOut = useMemo(() => addDaysIsoDate(today, 3), [today]);

  const [formState, setFormState] = useState<BookingEnquiryInput>({
    checkIn: defaultCheckIn,
    checkOut: defaultCheckOut,
    adults: 2,
    children: 0,
    roomCategorySlug: defaultRoomSlug,
    guestName: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingEnquiryInput, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const selectedRoom = useMemo(
    () => ROOM_CATEGORIES.find((r) => r.slug === formState.roomCategorySlug) || ROOM_CATEGORIES[0],
    [formState.roomCategorySlug]
  );

  const validationPreview = useMemo(
    () => validateBookingEnquiry({ ...formState, guestName: formState.guestName || 'Guest' }, today),
    [formState, today]
  );

  const nights = validationPreview.nights;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateBookingEnquiry(formState, today);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const message = buildWhatsAppEnquiryMessage(formState);
    const waUrl = buildWhatsAppBookingUrl(message);
    setSubmittedUrl(waUrl);
  };

  return (
    <div className="bg-white border border-[#DCE4E6] rounded-2xl p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#EBF0F2]">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#11242B]">{heading}</h2>
          <p className="text-xs sm:text-sm text-[#4A636C] mt-1">
            Submit your dates and room preference directly to our reservation team on WhatsApp.
          </p>
        </div>
        {nights > 0 && (
          <div className="text-right tabular-nums">
            <span className="text-xs text-[#4A636C] block">
              Published tariff ({nights} night{nights > 1 ? 's' : ''})
            </span>
            <span className="text-base sm:text-lg font-semibold text-[#0B6E75]">
              {formatInrEstimate(selectedRoom.numericTariff, nights)}{' '}
              <span className="text-xs font-normal text-[#4A636C]">{selectedRoom.taxNote}</span>
            </span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className={`grid gap-4 ${compact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
          <div>
            <label htmlFor="enquiry-checkin" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
              Check-in Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#5A757E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="enquiry-checkin"
                type="date"
                min={today}
                value={formState.checkIn}
                onChange={(e) => {
                  const nextIn = e.target.value;
                  setFormState((prev) => ({
                    ...prev,
                    checkIn: nextIn,
                    checkOut: prev.checkOut <= nextIn ? addDaysIsoDate(nextIn, 1) : prev.checkOut,
                  }));
                  setSubmittedUrl(null);
                }}
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
              />
            </div>
            {errors.checkIn && <p className="mt-1 text-xs text-red-700">{errors.checkIn}</p>}
          </div>

          <div>
            <label htmlFor="enquiry-checkout" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
              Check-out Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#5A757E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="enquiry-checkout"
                type="date"
                min={formState.checkIn ? addDaysIsoDate(formState.checkIn, 1) : today}
                value={formState.checkOut}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, checkOut: e.target.value }));
                  setSubmittedUrl(null);
                }}
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
              />
            </div>
            {errors.checkOut && <p className="mt-1 text-xs text-red-700">{errors.checkOut}</p>}
          </div>

          <div>
            <label htmlFor="enquiry-room" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
              Room Category
            </label>
            <select
              id="enquiry-room"
              value={formState.roomCategorySlug}
              onChange={(e) => {
                setFormState((prev) => ({ ...prev, roomCategorySlug: e.target.value }));
                setSubmittedUrl(null);
              }}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
            >
              {ROOM_CATEGORIES.map((room) => (
                <option key={room.slug} value={room.slug}>
                  {room.name} — {room.priceLabel}
                </option>
              ))}
            </select>
            {errors.roomCategorySlug && <p className="mt-1 text-xs text-red-700">{errors.roomCategorySlug}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="enquiry-adults" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
                Adults
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-[#5A757E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <select
                  id="enquiry-adults"
                  value={formState.adults}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, adults: Number(e.target.value) }));
                    setSubmittedUrl(null);
                  }}
                  className="w-full min-h-[44px] pl-9 pr-2 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} Adult{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
              {errors.adults && <p className="mt-1 text-xs text-red-700">{errors.adults}</p>}
            </div>

            <div>
              <label htmlFor="enquiry-children" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
                Children
              </label>
              <select
                id="enquiry-children"
                value={formState.children}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, children: Number(e.target.value) }));
                  setSubmittedUrl(null);
                }}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Child' : 'Children'}
                  </option>
                ))}
              </select>
              {errors.children && <p className="mt-1 text-xs text-red-700">{errors.children}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="enquiry-guest-name" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
              Guest Name
            </label>
            <input
              id="enquiry-guest-name"
              type="text"
              placeholder="Enter full name"
              value={formState.guestName}
              onChange={(e) => {
                setFormState((prev) => ({ ...prev, guestName: e.target.value }));
                if (errors.guestName) {
                  setErrors((prev) => ({ ...prev, guestName: undefined }));
                }
                setSubmittedUrl(null);
              }}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] placeholder:text-[#7B929A] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
            />
            {errors.guestName && <p className="mt-1 text-xs text-red-700">{errors.guestName}</p>}
          </div>

          <div className={compact ? 'sm:col-span-2 lg:col-span-1' : 'sm:col-span-2'}>
            <label htmlFor="enquiry-notes" className="block text-xs font-semibold text-[#2B4B55] mb-1.5">
              Booking Enquiry / Special Requests
            </label>
            <input
              id="enquiry-notes"
              type="text"
              placeholder="E.g. Arrival time, extra bed, pickup"
              value={formState.notes}
              onChange={(e) => {
                setFormState((prev) => ({ ...prev, notes: e.target.value }));
                setSubmittedUrl(null);
              }}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F8FAFB] border border-[#CFDADF] rounded-xl text-[#11242B] placeholder:text-[#7B929A] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]/30 focus:border-[#0B6E75]"
            />
          </div>
        </div>

        <div className="bg-[#F5F8F9] border border-[#E2EAEC] rounded-xl p-3.5 text-xs text-[#3D5760] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#0B6E75] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#11242B]">Reservation Policy Notice</p>
            <p>
              {RESERVATION_GUIDELINES[0]} {RESERVATION_GUIDELINES[1]} All submissions send a direct availability enquiry to our reservation desk—rooms are confirmed only after hotel confirmation and advance payment.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Prepare WhatsApp Booking Enquiry</span>
          </button>

          <span className="text-xs text-[#4A636C]">
            Selected: <strong className="text-[#11242B]">{selectedRoom.name}</strong> · {selectedRoom.occupancy}
          </span>
        </div>
      </form>

      {submittedUrl && (
        <div
          className="mt-5 p-4 rounded-xl bg-[#ECF7F5] border border-[#B8E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          role="status"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#0B6E75] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#11242B]">
                Enquiry Ready for {formState.guestName.trim()}
              </p>
              <p className="text-xs text-[#3D5760] mt-0.5">
                {selectedRoom.name} · {formState.checkIn} to {formState.checkOut} ({nights} night{nights > 1 ? 's' : ''}) ·{' '}
                {formState.adults} Adult{formState.adults > 1 ? 's' : ''}, {formState.children} Child{formState.children === 1 ? '' : 'ren'}
              </p>
            </div>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      )}
    </div>
  );
}
