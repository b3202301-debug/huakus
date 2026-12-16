import React, { useState } from 'react';

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export const AppImage: React.FC<AppImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'pets',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary-container to-light-primary text-light-on-primary p-3 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined material-symbols-filled text-3xl text-light-secondary-container"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="mt-1 font-label text-label-sm text-light-on-primary-container truncate max-w-full">
            {fallbackLabel}
          </span>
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
};
