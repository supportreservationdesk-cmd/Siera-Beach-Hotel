import { useState } from 'react';
import { Info } from 'lucide-react';
import { RESERVATION_GUIDELINES, ROOM_CATEGORIES } from '../data/hotelData';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RoomCard } from '../components/RoomCard';

interface RoomsPageProps {
  onNavigate: (path: string) => void;
}

type RoomFilter = 'all' | 'ac' | 'suites' | 'non-ac';

export function RoomsPage({ onNavigate }: RoomsPageProps) {
  const [filter, setFilter] = useState<RoomFilter>('all');
  const [selectedSlug, setSelectedSlug] = useState(ROOM_CATEGORIES[1].slug);

  const filteredRooms = ROOM_CATEGORIES.filter((room) => {
    if (filter === 'all') return true;
    if (filter === 'non-ac') return room.slug === 'non-ac-room';
    if (filter === 'suites') return room.slug.includes('suite');
    return room.coolingType === 'Air Conditioning';
  });

  const handleCheckAvailability = (slug: string) => {
    setSelectedSlug(slug);
    document.getElementById('rooms-booking-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Rooms & Suites' }]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B6E75]">Our Accommodations</p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
              Rooms & Suites Tariff List
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#425A63] leading-relaxed">
              Every room category and nightly tariff listed below reflects our official published room rate card. Select any category to inspect full amenities or send a direct WhatsApp booking enquiry.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter room categories"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#EDF2F4] rounded-xl self-start"
          >
            {[
              { id: 'all', label: 'All Rooms (6)' },
              { id: 'ac', label: 'AC Rooms' },
              { id: 'suites', label: 'Private Cottages & Suites' },
              { id: 'non-ac', label: 'Non-AC Room' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as RoomFilter)}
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

      {/* Reservation Guidelines Callout */}
      <div className="bg-[#F2F6F7] border border-[#DCE4E6] rounded-2xl p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#0B6E75] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5 text-sm text-[#2B4B55]">
          <p className="font-semibold text-[#11242B]">Please Note — Reservation Guidelines</p>
          <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm">
            <li>{RESERVATION_GUIDELINES[0]}</li>
            <li>{RESERVATION_GUIDELINES[1]}</li>
          </ol>
        </div>
      </div>

      {/* Room Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onNavigate={onNavigate}
            onCheckAvailability={handleCheckAvailability}
          />
        ))}
      </div>

      {/* Enquiry Form */}
      <section id="rooms-booking-enquiry" className="pt-4">
        <BookingEnquiryForm
          key={selectedSlug}
          defaultRoomSlug={selectedSlug}
          heading="Send a Room Availability Enquiry"
        />
      </section>
    </div>
  );
}
