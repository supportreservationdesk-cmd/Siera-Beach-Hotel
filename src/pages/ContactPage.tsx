import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_EXTERIOR_IMAGE, SITE_INFO } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';
import { SieraLogo } from '../components/SieraLogo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
          onNavigate={onNavigate}
        />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0B6E75]">Reservations & Guest Support</p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
            Contact SIERA BEACH HOTEL
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#425A63] leading-relaxed">
            Reach our reservation desk directly via WhatsApp Booking, telephone, email, or our live chat widget for availability enquiries, directions, and advance payment guidance.
          </p>
        </div>
      </div>

      {/* Contact Channels + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden">
            <div className="aspect-[5/4] bg-[#EBF0F2]">
              <OptimizedImage
                src={HOTEL_EXTERIOR_IMAGE}
                alt="SIERA BEACH HOTEL exterior facade and signboard along Beach Road, Pedda Rushikonda, Visakhapatnam"
                objectPosition="object-[50%_44%]"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#EBF0F2] flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-[#11242B]">Pedda Rushikonda, Beach Rd</span>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B6E75] hover:text-[#08545A] inline-flex items-center gap-1 shrink-0"
              >
                <span>Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#DCE4E6] rounded-2xl p-6 space-y-5">
            <div className="space-y-3">
              <SieraLogo variant="full" tone="dark" />
              <h2 className="font-display text-xl font-semibold text-[#11242B]">Direct Channels</h2>
              <p className="text-xs text-[#4A636C]">
                Fastest response for room tariffs and date checks via WhatsApp Booking.
              </p>
            </div>

            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Booking</span>
            </a>

            <div className="space-y-4 pt-4 border-t border-[#EBF0F2] text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0B6E75] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-xs text-[#5A757E] block">Reservation Front Desk</span>
                  <a
                    href={SITE_INFO.frontDeskTel}
                    className="font-semibold text-[#11242B] hover:text-[#0B6E75] tabular-nums"
                  >
                    {SITE_INFO.frontDeskDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0B6E75] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-xs text-[#5A757E] block">Reservation Support Email</span>
                  <a
                    href={SITE_INFO.emailHref}
                    className="font-semibold text-[#11242B] hover:text-[#0B6E75] break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0B6E75] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-xs text-[#5A757E] block">Property Address</span>
                  <p className="text-[#2B4B55] leading-relaxed">{SITE_INFO.address}</p>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6E75] hover:text-[#08545A]"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingEnquiryForm heading="Send a Booking Enquiry via WhatsApp" />
        </div>
      </div>
    </div>
  );
}
