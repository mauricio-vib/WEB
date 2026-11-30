import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#37718E] via-[#254E70] to-[#18354d] text-sky-100 p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Imatge corporativa'}
      >
        <Building2 className="w-8 h-8 text-[#C33C54] mb-2 opacity-90" />
        <span className="text-xs font-semibold text-white line-clamp-2 max-w-xs">
          {fallbackTitle || alt || 'Pisoteca Tarragona'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      {...props}
    />
  );
};
