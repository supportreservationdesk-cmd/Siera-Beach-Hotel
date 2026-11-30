import {
  AirVent,
  CarFront,
  Headphones,
  Home,
  Info,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import { BALCONY_BREAKFAST_IMAGE, POOL_IMAGE, VERIFIED_AMENITIES } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface AmenitiesPageProps {
  onNavigate: (path: string) => void;
}

const ICON_MAP: Record<string, typeof Waves> = {
  'swimming-pool': Waves,
  'free-parking': CarFront,
  'free-wifi': Wifi,
  'breakfast-dining': UtensilsCrossed,
  'climate-entertainment': AirVent,
  'private-cottages': Home,
  'front-desk-assistance': Headphones,
};

export function AmenitiesPage({ onNavigate }: AmenitiesPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Amenities & Facilities' }]}
          onNavigate={onNavigate}
        />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0B6E75]">Verified Resort Provisions</p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
            Amenities & Facilities
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#425A63] leading-relaxed">
            Every amenity highlighted below reflects verified public hotel listings and our published room specifications at SIERA BEACH HOTEL, Rushikonda.
          </p>
        </div>
      </div>

      {/* Visual Highlight Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden">
          <div className="aspect-[4/3]">
            <OptimizedImage
              src={POOL_IMAGE}
              alt="Outdoor swimming pool at SIERA BEACH HOTEL Rushikonda"
              priority
            />
          </div>
          <div className="p-5">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              Swimming Pool & Courtyard
            </h2>
            <p className="mt-1.5 text-sm text-[#425A63]">
              Guests enjoy access to our outdoor swimming pool, while the AC Suites Loft Room also includes a private swimming pool within its cottage enclosure.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden">
          <div className="aspect-[4/3]">
            <OptimizedImage
              src={BALCONY_BREAKFAST_IMAGE}
              alt="South Indian breakfast overlooking Rushikonda coastline at SIERA BEACH HOTEL"
              objectPosition="object-[50%_62%]"
            />
          </div>
          <div className="p-5">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              Breakfast & Room Meal Plans
            </h2>
            <p className="mt-1.5 text-sm text-[#425A63]">
              Breakfast is included across all six room categories. Double and Family rooms include Breakfast & Lunch, while Suite tiers include Breakfast, Lunch & Dinner.
            </p>
          </div>
        </div>
      </div>

      {/* Verified Amenities Grid */}
      <section aria-labelledby="verified-amenities-heading" className="space-y-6">
        <h2 id="verified-amenities-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#11242B]">
          Complete Facility Directory
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {VERIFIED_AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.id] || Waves;
            return (
              <article
                key={amenity.id}
                className="bg-white border border-[#DCE4E6] rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#ECF6F7] text-[#0B6E75] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#4A636C]">{amenity.category}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#11242B]">
                    {amenity.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#425A63] leading-relaxed">
                    {amenity.description}
                  </p>
                </div>

                <p className="pt-3 border-t border-[#EBF0F2] text-xs text-[#0B6E75] font-medium">
                  {amenity.verifiedNote}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Operational Timings Placeholder (Never invented) */}
      <section className="bg-[#F2F6F7] border border-[#DCE4E6] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-3 max-w-2xl">
          <Info className="w-5 h-5 text-[#0B6E75] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5 text-sm text-[#3D5760]">
            <h2 className="font-display text-xl font-semibold text-[#11242B]">
              Check-in, Dining & Pool Hours
            </h2>
            <p>
              [OPERATIONAL HOURS PLACEHOLDER: Exact check-in/check-out timings, swimming pool hours, and breakfast serving schedule should be confirmed with the Reservation Front Desk prior to arrival.]
            </p>
          </div>
        </div>
        <a
          href={buildWhatsAppBookingUrl('Hello SIERA BEACH HOTEL Reservation Desk, could you share current check-in, breakfast, and pool timings?')}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Booking</span>
        </a>
      </section>
    </div>
  );
}
