import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface MediaWithFallbackProps {
  src: string;
  alt: string;
  title?: string;
  attribution?: string;
  className?: string;
  aspectClass?: string;
  showAttribution?: boolean;
  zoomOnHover?: boolean;
}

export function MediaWithFallback({
  src,
  alt,
  title = 'Ustad Manzoor Sweet & Bakers',
  attribution,
  className = '',
  aspectClass = 'aspect-4/3',
  showAttribution = false,
  zoomOnHover = false,
}: MediaWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#24150f] ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            zoomOnHover ? 'group-hover:scale-105' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#362118] via-[#24150f] to-[#180d09] p-6 text-center text-[#faf6f0]">
          <Utensils className="h-7 w-7 text-[#d6a95c]" />
          <p className="font-display text-lg font-semibold">{title}</p>
          <p className="text-xs text-[#faf6f0]/70">Machli Bazaar, Bahawalpur</p>
        </div>
      )}

      {showAttribution && attribution && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#180d09]/80 via-[#180d09]/35 to-transparent px-3.5 pb-2.5 pt-6">
          <p className="text-[11px] font-medium text-[#faf6f0]/90">{attribution}</p>
        </div>
      )}
    </div>
  );
}
