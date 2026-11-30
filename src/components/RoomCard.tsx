import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { RoomCategory } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { OptimizedImage } from './OptimizedImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RoomCardProps {
  room: RoomCategory;
  onNavigate: (path: string) => void;
  onCheckAvailability?: (roomSlug: string) => void;
}

export function RoomCard({ room, onNavigate, onCheckAvailability }: RoomCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const totalImages = room.images.length;

  const prevImg = () => setImageIndex((i) => (i - 1 + totalImages) % totalImages);
  const nextImg = () => setImageIndex((i) => (i + 1) % totalImages);

  const directWhatsAppUrl = buildWhatsAppBookingUrl(
    `Hello SIERA BEACH HOTEL Reservation Desk, I would like to check availability for the ${room.name} (${room.priceLabel}).`
  );

  return (
    <article className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md">
      <div>
        <div className="relative aspect-[4/3] bg-[#EBF0F2] overflow-hidden group">
          <OptimizedImage
            src={room.images[imageIndex]}
            alt={`${room.name} photo ${imageIndex + 1} at SIERA BEACH HOTEL Rushikonda`}
            objectPosition={room.imagePositions?.[imageIndex] || 'object-center'}
            fallbackTitle={room.name}
          />
          {totalImages > 1 && (
            <>
              <button
                type="button"
                onClick={prevImg}
                aria-label={`Previous photo for ${room.name}`}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextImg}
                aria-label={`Next photo for ${room.name}`}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 text-white text-[11px] font-medium tabular-nums">
                {imageIndex + 1} / {totalImages}
              </div>
            </>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-[#4A636C] mb-1.5">
            <span>{room.occupancy}</span>
            <span aria-hidden="true">·</span>
            <span>{room.viewType}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-[#11242B] leading-snug">
            <a
              href={`/rooms/${room.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/rooms/${room.slug}`);
              }}
              className="hover:text-[#0B6E75] transition-colors"
            >
              {room.name}
            </a>
          </h3>

          <p className="mt-2 text-sm text-[#425A63] leading-relaxed">{room.shortDescription}</p>

          <ul className="mt-4 pt-3.5 border-t border-[#ECF1F2] grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-[#2B4B55]">
            {room.facilities.map((fac) => (
              <li key={fac} className="truncate flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#0B6E75] shrink-0" aria-hidden="true" />
                <span className="truncate">{fac}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#ECF1F2] bg-[#FAFBFB] space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="text-[11px] font-medium text-[#5A757E] block">Tariff from</span>
            <span className="text-lg font-bold text-[#11242B] tabular-nums">{room.priceLabel}</span>
          </div>
          <a
            href={`/rooms/${room.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/rooms/${room.slug}`);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6E75] hover:text-[#08545A] whitespace-nowrap shrink-0"
          >
            <span>Room Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (onCheckAvailability) {
                onCheckAvailability(room.slug);
              } else {
                onNavigate(`/rooms/${room.slug}`);
              }
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#0B6E75] text-[#0B6E75] hover:bg-[#0B6E75]/5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Check Availability
          </button>
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>
    </article>
  );
}
