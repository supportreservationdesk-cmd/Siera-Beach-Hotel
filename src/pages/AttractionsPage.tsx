import { useState } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { NEARBY_ATTRACTIONS } from '../data/hotelData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';

interface AttractionsPageProps {
  onNavigate: (path: string) => void;
}

type AttractionFilter = 'All' | 'Beaches & Parks' | 'Temples & Heritage' | 'Wildlife & Museums';

export function AttractionsPage({ onNavigate }: AttractionsPageProps) {
  const [filter, setFilter] = useState<AttractionFilter>('All');

  const filtered = NEARBY_ATTRACTIONS.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Beaches & Parks') {
      return ['Beach & Coastline', 'City Waterfront', 'Hilltop Viewpoint', 'Coastal Park', 'Coastal Landmark', 'Scenic Bay'].includes(item.category);
    }
    if (filter === 'Temples & Heritage') {
      return ['Ancient Heritage', 'Spiritual & Culture', 'Hilltop Shrine'].includes(item.category);
    }
    return ['Wildlife & Family', 'Maritime Museum', 'Nature & Trekking'].includes(item.category);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Nearby Attractions' }]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B6E75]">Visakhapatnam Sightseeing Guide</p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
              12 Nearby Tourist Attractions
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#425A63] leading-relaxed">
              From golden Rushikonda Beach minutes away to hilltop shrines, ancient Buddhist stupas, and RK Beach landmarks—explore the best of Vizag from SIERA BEACH HOTEL.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter nearby attractions"
            className="inline-flex flex-wrap gap-1.5 p-1 bg-[#EDF2F4] rounded-xl self-start"
          >
            {(['All', 'Beaches & Parks', 'Temples & Heritage', 'Wildlife & Museums'] as AttractionFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab
                      ? 'bg-white text-[#11242B] shadow-sm'
                      : 'text-[#4A636C] hover:text-[#11242B]'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((spot, idx) => (
          <article
            key={spot.id}
            className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] bg-[#EBF0F2]">
                <OptimizedImage
                  src={spot.image}
                  alt={`${spot.name} in Visakhapatnam near SIERA BEACH HOTEL Rushikonda`}
                  objectPosition={spot.objectPosition || 'object-center'}
                />
              </div>

              <div className="p-5 space-y-2.5">
                <p className="text-xs font-medium text-[#4A636C]">
                  {String(idx + 1).padStart(2, '0')}. {spot.category} · {spot.distanceNote} · {spot.travelTimeNote}
                </p>

                <h2 className="font-display text-xl font-semibold text-[#11242B] leading-snug">
                  {spot.name}
                </h2>

                <p className="text-xs text-[#3D5760] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0B6E75] shrink-0" aria-hidden="true" />
                  <span>{spot.location}</span>
                </p>

                <p className="text-sm text-[#425A63] leading-relaxed">{spot.description}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[#EBF0F2]">
              <a
                href={spot.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full px-4 py-2 rounded-xl border border-[#0B6E75] text-[#0B6E75] hover:bg-[#0B6E75] hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs text-[#5A757E]">
        Note: Approximate distances and driving times are measured along Visakhapatnam coastal and city routes from the Rushikonda area and may vary depending on traffic conditions.
      </p>
    </div>
  );
}
