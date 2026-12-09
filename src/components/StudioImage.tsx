import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const StudioImage: React.FC<StudioImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FCEBF2] via-[#FFFDFD] to-[#F2EEFA] text-[#6B5668] p-4 text-center ${className}`}
      >
        <Smartphone className="w-7 h-7 text-[#D64D80] mb-1.5" strokeWidth={1.6} />
        <span className="text-xs font-medium">{alt}</span>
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
};
