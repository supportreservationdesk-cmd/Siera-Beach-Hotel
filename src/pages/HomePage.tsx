import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  MapPin,
  ParkingCircle,
  Star,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import {
  HERO_IMAGE,
  NEARBY_ATTRACTIONS,
  RESERVATION_GUIDELINES,
  ROOFTOP_HORIZON_IMAGE,
  ROOM_CATEGORIES,
  RUSHIKONDA_SHORE_IMAGE,
  SITE_INFO,
} from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { OptimizedImage } from '../components/OptimizedImage';
import { RoomCard } from '../components/RoomCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedRoomSlug, setSelectedRoomSlug] = useState(ROOM_CATEGORIES[1].slug);

  const handleCheckAvailability = (roomSlug: string) => {
    setSelectedRoomSlug(roomSlug);
    const el = document.getElementById('home-booking-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#0F2933] text-white overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={HERO_IMAGE}
            alt="SIERA BEACH HOTEL coastal resort terrace overlooking Rushikonda, Visakhapatnam"
            priority
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A21]/90 via-[#081A21]/45 to-[#081A21]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#AEE6EA] flex flex-wrap items-center gap-2">
              <span>{SITE_INFO.category}</span>
              <span aria-hidden="true">·</span>
              <span>Rushikonda, Visakhapatnam</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#F6D386]">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>
                  {SITE_INFO.googleRating}/5 ({SITE_INFO.googleReviewCountApprox} Google reviews)
                </span>
              </span>
            </p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.02em] leading-[1.06] text-balance">
              Coastal Calm at Rushikonda, Visakhapatnam
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#E2ECEE] leading-relaxed max-w-xl">
              Stay along Beach Road near IT SEZ in Pedda Rushikonda—minutes from Rushikonda Beach, scenic Eastern Ghats headlands, and Visakhapatnam’s iconic coastal landmarks.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#home-booking-enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('home-booking-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#0E858E] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Check Room Availability</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MakeMyTrip-inspired Floating Booking Enquiry Strip */}
      <section id="home-booking-enquiry" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 relative z-10">
        <BookingEnquiryForm
          key={selectedRoomSlug}
          defaultRoomSlug={selectedRoomSlug}
          compact
          heading="Direct Room Availability Enquiry"
        />
      </section>

      {/* Verified Core Amenities Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Waves, title: 'Outdoor Swimming Pool', sub: 'Plus private pool in Loft Suites' },
            { icon: Wifi, title: 'Complimentary Wi-Fi', sub: 'Across all rooms & suites' },
            { icon: UtensilsCrossed, title: 'Breakfast Included', sub: 'Full-board plans on suites' },
            { icon: ParkingCircle, title: 'Free On-Site Parking', sub: 'Direct Beach Rd access' },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#DCE4E6] rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#ECF6F7] text-[#0B6E75] flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#11242B]">{item.title}</h2>
                <p className="text-xs text-[#4A636C] mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms & Suites Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0B6E75]">Published Room Categories & Tariffs</p>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#11242B] text-balance">
              Rooms & Private Cottages at SIERA BEACH HOTEL
            </h2>
          </div>
          <a
            href="/rooms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/rooms');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E75] hover:text-[#08545A] whitespace-nowrap shrink-0"
          >
            <span>Compare All 6 Room Tiers</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOM_CATEGORIES.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onNavigate={onNavigate}
              onCheckAvailability={handleCheckAvailability}
            />
          ))}
        </div>
      </section>

      {/* Rushikonda Coastal Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full bg-[#EBF0F2]">
            <OptimizedImage
              src={ROOFTOP_HORIZON_IMAGE}
              alt="Shaded coastal hotel terrace overlooking Rushikonda green hills and Bay of Bengal"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#0B6E75]">Beach Rd · Pedda Rushikonda</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#11242B] text-balance">
              A Balanced Base for Coastal Holidays & Vizag Sightseeing
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#425A63] leading-relaxed">
              Positioned along Visakhapatnam’s scenic Beach Road near the Rushikonda IT SEZ corridor, SIERA BEACH HOTEL connects morning walks on Rushikonda Beach with effortless drives to ancient Buddhist ruins at Thotlakonda, family outings at Kambalakonda, and evening promenades along RK Beach.
            </p>
            <div className="mt-6 pt-5 border-t border-[#EBF0F2] space-y-2 text-xs text-[#3D5760]">
              <p className="font-semibold text-[#11242B]">Reservation Guidelines:</p>
              <p>1. {RESERVATION_GUIDELINES[0]}</p>
              <p>2. {RESERVATION_GUIDELINES[1]}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#11242B] hover:bg-[#1E3B46] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Read Our Rushikonda Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#DCE4E6] hover:bg-[#F4F7F8] text-[#11242B] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#0B6E75]" aria-hidden="true" />
                <span>Open Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Nearby Attractions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#0B6E75]">Explore Visakhapatnam Coastline</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#11242B]">
              12 Must-Visit Attractions Near Rushikonda
            </h2>
          </div>
          <a
            href="/attractions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/attractions');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E75] hover:text-[#08545A] whitespace-nowrap shrink-0"
          >
            <span>Explore All 12 Attractions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {NEARBY_ATTRACTIONS.slice(0, 4).map((spot) => (
            <article
              key={spot.id}
              className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#EBF0F2]">
                  <OptimizedImage
                    src={spot.image}
                    alt={`${spot.name} near SIERA BEACH HOTEL`}
                    objectPosition={spot.objectPosition || 'object-center'}
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#4A636C]">
                    {spot.distanceNote} · {spot.travelTimeNote}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#11242B] leading-snug">
                    {spot.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#425A63] leading-relaxed line-clamp-3">
                    {spot.description}
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4">
                <a
                  href={spot.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6E75] hover:text-[#08545A]"
                >
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Directions on Google Maps</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Coastal Highlight Banner */}
        <div className="mt-8 bg-[#F1F6F7] border border-[#DCE4E6] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden sm:block">
              <OptimizedImage
                src={RUSHIKONDA_SHORE_IMAGE}
                alt="Rushikonda shoreline"
                objectPosition="object-[50%_68%]"
              />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#11242B]">
                Planning Coastal Activities or Family Sightseeing?
              </h3>
              <p className="text-sm text-[#425A63] mt-1 max-w-2xl">
                View our curated guide distinguishing on-property resort leisure from nearby beaches, temples, nature trails, and third-party water recreation.
              </p>
            </div>
          </div>
          <a
            href="/activities"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/activities');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Activities Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
