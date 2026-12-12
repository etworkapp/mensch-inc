import { useState } from 'react';
import { FileText } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#111114] border border-[#242429] p-8 text-center ${className}`}
      >
        <FileText className="w-8 h-8 text-[#EF4444] mb-3" aria-hidden="true" />
        <p className="font-display text-base font-semibold text-[#F4F4F5]">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#A1A1AA] mt-1 max-w-xs">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
