import { useState } from 'react';
import { ArrowLeft, Check, Info } from 'lucide-react';
import { RESERVATION_GUIDELINES, ROOM_CATEGORIES } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface RoomDetailsPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function RoomDetailsPage({ slug, onNavigate }: RoomDetailsPageProps) {
  const room = ROOM_CATEGORIES.find((r) => r.slug === slug);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  if (!room) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#11242B]">Room Category Not Found</h1>
        <p className="text-sm text-[#425A63]">
          The requested room category could not be located. Please view all published rooms & suites at SIERA BEACH HOTEL.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/rooms')}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B6E75] text-white text-sm font-semibold cursor-pointer"
        >
          View All Rooms
        </button>
      </div>
    );
  }

  const otherRooms = ROOM_CATEGORIES.filter((r) => r.slug !== room.slug).slice(0, 3);
  const quickWhatsAppUrl = buildWhatsAppBookingUrl(
    `Hello SIERA BEACH HOTEL Reservation Desk, I would like to enquire about booking the ${room.name} (${room.priceLabel}).`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Rooms & Suites', to: '/rooms' },
            { label: room.name },
          ]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4A636C]">
              {room.occupancy} · {room.viewType} · {room.mealPlan}
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
              {room.name}
            </h1>
          </div>

          <div className="md:text-right">
            <span className="text-xs text-[#4A636C] block">Published Tariff from</span>
            <span className="text-2xl sm:text-3xl font-bold text-[#0B6E75] tabular-nums">
              {room.priceLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Photo Showcase + Room Specifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE4E6] bg-[#EBF0F2]">
            <OptimizedImage
              src={room.images[activePhotoIndex] || room.images[0]}
              alt={`${room.name} view ${activePhotoIndex + 1} at SIERA BEACH HOTEL`}
              objectPosition={room.imagePositions?.[activePhotoIndex] || 'object-center'}
              priority
            />
          </div>

          {room.images.length > 1 && (
            <div className="grid grid-cols-5 gap-2.5">
              {room.images.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`Select photo ${idx + 1} of ${room.name}`}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activePhotoIndex === idx
                      ? 'border-[#0B6E75] ring-2 ring-[#0B6E75]/20'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <OptimizedImage
                    src={imgSrc}
                    alt={`${room.name} thumbnail ${idx + 1}`}
                    objectPosition={room.imagePositions?.[idx] || 'object-center'}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#DCE4E6] rounded-2xl p-6 sm:p-7 space-y-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#11242B]">Room Overview</h2>
            <p className="mt-2.5 text-sm text-[#425A63] leading-relaxed">{room.fullDescription}</p>
          </div>

          <div className="pt-4 border-t border-[#EBF0F2]">
            <h2 className="font-display text-lg font-semibold text-[#11242B] mb-3">
              Included Facilities
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2B4B55]">
              {room.facilities.map((facility) => (
                <li key={facility} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#0B6E75] shrink-0" aria-hidden="true" />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F5F8F9] border border-[#E2EAEC] rounded-xl p-4 text-xs text-[#3D5760] space-y-1.5">
            <p className="font-semibold text-[#11242B] flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#0B6E75]" aria-hidden="true" />
              <span>Reservation Guidelines</span>
            </p>
            <p>1. {RESERVATION_GUIDELINES[0]}</p>
            <p>2. {RESERVATION_GUIDELINES[1]}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <button
              type="button"
              onClick={() =>
                document.getElementById('room-detail-enquiry-form')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl border border-[#DCE4E6] hover:bg-[#F4F7F8] text-[#11242B] text-sm font-semibold transition-colors cursor-pointer"
            >
              Fill Custom Dates Below
            </button>
          </div>
        </div>
      </div>

      {/* Room Specific Enquiry Form */}
      <section id="room-detail-enquiry-form">
        <BookingEnquiryForm
          key={room.slug}
          defaultRoomSlug={room.slug}
          heading={`Enquire About ${room.name}`}
        />
      </section>

      {/* Other Categories */}
      <section className="pt-4 border-t border-[#E2EAEC]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl font-semibold text-[#11242B]">
            Explore Other Room Categories
          </h2>
          <a
            href="/rooms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/rooms');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E75] hover:text-[#08545A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All 6 Rooms</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherRooms.map((item) => (
            <a
              key={item.id}
              href={`/rooms/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/rooms/${item.slug}`);
              }}
              className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden hover:shadow-md transition-shadow block"
            >
              <div className="aspect-[4/3]">
                <OptimizedImage src={item.images[0]} alt={item.name} />
              </div>
              <div className="p-4">
                <p className="text-xs text-[#4A636C]">{item.occupancy}</p>
                <h3 className="font-display text-lg font-semibold text-[#11242B] mt-0.5">{item.name}</h3>
                <p className="text-sm font-bold text-[#0B6E75] mt-1 tabular-nums">{item.priceLabel}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
