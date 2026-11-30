import { SyntheticEvent, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  fallbackTitle?: string;
  autoAdaptPortrait?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'object-center',
  priority = false,
  fallbackTitle,
  autoAdaptPortrait = false,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  const handleLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!autoAdaptPortrait) return;
    const img = e.currentTarget;
    if (img.naturalHeight > img.naturalWidth * 1.35) {
      setIsPortrait(true);
    } else {
      setIsPortrait(false);
    }
  };

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#E6F0F2] via-[#F2F6F7] to-[#D9E8EB] flex flex-col items-center justify-center p-4 text-center text-[#2B4B55]"
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[180px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  if (isPortrait) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#E9EFF1]">
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-45"
        />
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={() => setHasError(true)}
          className="relative z-10 w-full h-full object-contain object-center contrast-[1.03] saturate-[1.05]"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={() => setHasError(true)}
      className={`${className} ${objectPosition} contrast-[1.03] saturate-[1.05] brightness-[1.01]`}
    />
  );
}
