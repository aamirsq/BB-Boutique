import {useEffect, useState} from 'react';
import {resolveAssetUrl} from '../utils/boutique';

interface BoutiqueImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackCategory?: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Displays a boutique image resolved safely against Vite's BASE_URL.
 * If the image path is empty or fails to load, displays an intentional
 * archway textile placeholder so no broken image frame ever appears.
 */
export function BoutiqueImage({
  src,
  alt,
  fallbackTitle,
  fallbackCategory,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
}: BoutiqueImageProps) {
  const resolvedSrc = src ? resolveAssetUrl(src, import.meta.env.BASE_URL) : '';
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#EFEAE2] px-6 text-center text-[#5C534C] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 140"
          className="mb-4 h-24 w-20 text-[#8C6B3D]/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M16 128V62C16 34 60 12 60 12C60 12 104 34 104 62V128" />
          <path d="M26 128V66C26 44 60 26 60 26C60 26 94 44 94 66V128" strokeOpacity="0.6" />
          <circle cx="60" cy="70" r="10" strokeOpacity="0.7" />
          <path d="M60 52V58M60 82V88M42 70H48M72 70H78" strokeOpacity="0.7" />
          <path d="M12 128H108" />
        </svg>
        <p className="font-display text-lg font-medium leading-snug text-[#1F1C1A]">
          {fallbackTitle}
        </p>
        {fallbackCategory ? (
          <p className="mt-1 text-xs tracking-wide text-[#5C534C]">{fallbackCategory}</p>
        ) : null}
        <p className="mt-2 text-[11px] text-[#5C534C]/80">Photo coming soon</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE2] ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        style={{objectPosition}}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
