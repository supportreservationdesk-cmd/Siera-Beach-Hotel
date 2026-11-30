import { ArrowRight, MapPin, Star } from 'lucide-react';
import {
  HOTEL_EXTERIOR_IMAGE,
  KING_SUITE_DECOR_IMAGE,
  RUSHIKONDA_SHORE_IMAGE,
  SITE_INFO,
  THOTLAKONDA_IMAGE,
} from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';
import { SieraLogo } from '../components/SieraLogo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'About the Hotel' }]}
          onNavigate={onNavigate}
        />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0B6E75]">
            {SITE_INFO.category} · {SITE_INFO.shortLocation}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#11242B] text-balance">
            Stay Where the Eastern Ghats Meet the Rushikonda Coast
          </h1>
          <p className="mt-4 text-base text-[#425A63] leading-relaxed">
            Situated along Beach Road near the IT SEZ corridor in Pedda Rushikonda, SIERA BEACH HOTEL offers leisure travellers, families, and coastal visitors an accessible resort retreat in Visakhapatnam, Andhra Pradesh.
          </p>
        </div>
      </div>

      {/* Main Feature Visual Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#DCE4E6] aspect-[5/4] lg:aspect-auto lg:min-h-[460px] bg-[#EBF0F2]">
          <OptimizedImage
            src={HOTEL_EXTERIOR_IMAGE}
            alt="SIERA BEACH HOTEL facade and entrance signboard along Beach Road, Rushikonda"
            objectPosition="object-[50%_42%]"
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-[#DCE4E6] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <SieraLogo variant="full" tone="dark" />
            <div className="flex items-center gap-2 text-sm font-medium text-[#11242B]">
              <Star className="w-4 h-4 text-[#B47B2B] fill-current" aria-hidden="true" />
              <span>
                Google Rating: {SITE_INFO.googleRating}/5 (approximately {SITE_INFO.googleReviewCountApprox} reviews)
              </span>
            </div>

            <h2 className="font-display text-2xl font-semibold text-[#11242B]">
              Verified Location & Coastal Setting
            </h2>
            <p className="text-sm text-[#425A63] leading-relaxed">
              Located at <strong>{SITE_INFO.address}</strong>, the property sits along Visakhapatnam’s northern coastal stretch—equally convenient for guests visiting Rushikonda Beach, Bheemili Road heritage sites, or nearby corporate campuses in Rushikonda IT SEZ.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#EBF0F2]">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DCE4E6] hover:bg-[#F4F7F8] text-sm font-semibold text-[#11242B] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#0B6E75]" aria-hidden="true" />
              <span>Verify Location on Google Maps</span>
            </a>
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Narrative Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col">
          <div className="aspect-[4/3]">
            <OptimizedImage
              src={RUSHIKONDA_SHORE_IMAGE}
              alt="Gentle waves along Rushikonda Beach near SIERA BEACH HOTEL"
              objectPosition="object-[50%_68%]"
            />
          </div>
          <div className="p-6 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              The Rushikonda Beach Holiday Rhythm
            </h2>
            <p className="text-sm text-[#425A63] leading-relaxed">
              Rushikonda is celebrated across Andhra Pradesh for its curved golden bay framed by lush green hills. Guests wake to fresh sea air along the eastern coast, enjoy morning walks by the water, and return to poolside calm away from crowded downtown traffic.
            </p>
          </div>
        </article>

        <article className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col">
          <div className="aspect-[4/3]">
            <OptimizedImage
              src={KING_SUITE_DECOR_IMAGE}
              alt="King-size coastal bedroom interior with teal cushions and warm lighting at SIERA BEACH HOTEL"
            />
          </div>
          <div className="p-6 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              Family Holidays & Flexible Stays
            </h2>
            <p className="text-sm text-[#425A63] leading-relaxed">
              From practical Non-AC and AC Deluxe rooms for two guests to spacious AC Family Rooms, Private Cottage Suites, and Loft Suites with a private swimming pool, our six room categories support weekend breaks, family holidays, and extended Vizag stays.
            </p>
          </div>
        </article>

        <article className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col">
          <div className="aspect-[4/3]">
            <OptimizedImage
              src={THOTLAKONDA_IMAGE}
              alt="Ancient Thotlakonda Buddhist Monastery overlooking the Bay of Bengal near Rushikonda"
            />
          </div>
          <div className="p-6 space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              Local Culture & Coastal Heritage
            </h2>
            <p className="text-sm text-[#425A63] leading-relaxed">
              Visakhapatnam blends coastal scenery with deep spiritual and maritime heritage. Within a short drive from our Pedda Rushikonda address, visitors reach the ancient hilltop ruins of Thotlakonda, ISKCON Sagar Nagar, Sri Venkateswara Swamy Temple, and the INS Kursura Submarine Museum.
            </p>
          </div>
        </article>
      </div>

      {/* Transparency Note */}
      <section className="bg-[#F2F6F7] border border-[#DCE4E6] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#11242B]">
            Ready to Plan Your Visit to Rushikonda?
          </h2>
          <p className="text-sm text-[#425A63] leading-relaxed">
            Browse our published room tariffs and verified amenities, or send an availability enquiry directly to our reservation team. All bookings require advance confirmation and payment directly with the hotel.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="/rooms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/rooms');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Explore Rooms & Suites</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/attractions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/attractions');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#DCE4E6] hover:bg-[#F8FAFB] text-[#11242B] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Nearby Attractions</span>
          </a>
        </div>
      </section>
    </div>
  );
}
