interface SieraLogoProps {
  variant?: 'compact' | 'full';
  tone?: 'dark' | 'light';
}

export function SieraLogo({ variant = 'compact', tone = 'dark' }: SieraLogoProps) {
  const isLight = tone === 'light';
  const primaryText = isLight ? 'text-white' : 'text-[#11242B]';
  const secondaryText = isLight ? 'text-[#B8D7DC]' : 'text-[#0B6E75]';
  const emblemBg = isLight ? 'bg-white/15 border border-white/25' : 'bg-[#0B6E75]';

  if (variant === 'full') {
    return (
      <div className="inline-flex items-center gap-3 select-none">
        <div
          className={`w-11 h-11 rounded-xl ${emblemBg} flex items-center justify-center shrink-0 shadow-xs`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
            <path
              d="M7 17C12 12 17.5 12 21.5 16C25 19.5 29 19.5 33 17"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M6 24.5C11 20 16.5 20 20.5 23.5C24.5 27 29.5 27 34 23.5"
              stroke="#AEE6EA"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="28.5" cy="11.5" r="2.3" fill="#F6D386" />
            <path
              d="M10 30.5H30"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>
        </div>
        <div className="leading-none">
          <span className={`font-display text-xl sm:text-2xl font-bold tracking-[0.04em] block ${primaryText}`}>
            SIERA
          </span>
          <span className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-1 block ${secondaryText}`}>
            Beach Hotel · Rushikonda
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`w-8 h-8 rounded-lg ${emblemBg} inline-flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-5 h-5">
          <path
            d="M7 17C12 12 17.5 12 21.5 16C25 19.5 29 19.5 33 17"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M6 25C11 20.5 16.5 20.5 20.5 24C24.5 27.5 29.5 27.5 34 24"
            stroke="#AEE6EA"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="28.5" cy="11.5" r="2.4" fill="#F6D386" />
        </svg>
      </span>
      <span className={`font-display text-lg sm:text-xl font-bold tracking-[0.02em] ${primaryText}`}>
        SIERA BEACH HOTEL
      </span>
    </span>
  );
}
