import { useState } from 'react';
import { Building2, Compass, Info } from 'lucide-react';
import { ACTIVITIES_LIST } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ActivitiesPageProps {
  onNavigate: (path: string) => void;
}

type ActivityFilter = 'all' | 'hotel' | 'third-party';

export function ActivitiesPage({ onNavigate }: ActivitiesPageProps) {
  const [filter, setFilter] = useState<ActivityFilter>('all');

  const visibleActivities = ACTIVITIES_LIST.filter((act) =>
    filter === 'all' ? true : act.providerType === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Activities & Experiences' }]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B6E75]">Rushikonda Experiences</p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
              Activities & Coastal Experiences
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#425A63] leading-relaxed">
              Balance quiet resort hours at SIERA BEACH HOTEL with sunrise walks, coastal photography, nature reserves, cultural shrines, and independent water recreation along Rushikonda.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter activities by provider"
            className="inline-flex flex-wrap gap-1.5 p-1 bg-[#EDF2F4] rounded-xl self-start"
          >
            {[
              { id: 'all', label: 'All Experiences' },
              { id: 'hotel', label: 'Hotel Facilities' },
              { id: 'third-party', label: 'Nearby Third-Party & Public' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as ActivityFilter)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#11242B] shadow-sm'
                    : 'text-[#4A636C] hover:text-[#11242B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clear Distinction Banner */}
      <div className="bg-[#F2F6F7] border border-[#DCE4E6] rounded-2xl p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#0B6E75] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#2B4B55] leading-relaxed">
          <strong className="text-[#11242B]">On-Property vs. Nearby Third-Party Distinction:</strong> Swimming pool access and breakfast/meal dining are provided directly by SIERA BEACH HOTEL. Public beach walks, hilltop sightseeing, temple darshan, wildlife sanctuaries, and water-based recreation at Rushikonda Beach are operated independently by public authorities or licensed third-party operators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleActivities.map((activity) => {
          const isHotel = activity.providerType === 'hotel';
          return (
            <article
              key={activity.id}
              className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#EBF0F2]">
                  <OptimizedImage
                    src={activity.image}
                    alt={activity.title}
                    objectPosition={activity.objectPosition || 'object-center'}
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    {isHotel ? (
                      <span className="inline-flex items-center gap-1.5 text-[#0B6E75]">
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{activity.providerLabel}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[#4A636C]">
                        <Compass className="w-3.5 h-3.5 text-[#0B6E75]" aria-hidden="true" />
                        <span>{activity.providerLabel}</span>
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl font-semibold text-[#11242B]">
                    {activity.title}
                  </h2>

                  <p className="text-xs text-[#5A757E]">Recommended Time: {activity.bestTime}</p>

                  <p className="text-sm text-[#425A63] leading-relaxed">{activity.description}</p>

                  <ul className="pt-2 space-y-1 text-xs text-[#2B4B55]">
                    {activity.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#0B6E75]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="bg-white border border-[#DCE4E6] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#11242B]">
            Need Local Sightseeing Directions During Your Stay?
          </h2>
          <p className="text-sm text-[#425A63] mt-1">
            Message our reservation team on WhatsApp or check our 12 Nearby Attractions guide for Google Maps routes.
          </p>
        </div>
        <a
          href={buildWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Booking</span>
        </a>
      </div>
    </div>
  );
}
