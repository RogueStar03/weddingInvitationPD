import React from 'react';

export const RoyalMandalaSVG: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-64 h-64', color = '#C8963E' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke={color} strokeWidth="0.9" opacity="0.85">
      <circle cx="120" cy="120" r="112" strokeDasharray="3 4" />
      <circle cx="120" cy="120" r="102" />
      <circle cx="120" cy="120" r="82" strokeDasharray="2 3" />
      <circle cx="120" cy="120" r="58" />
      <circle cx="120" cy="120" r="34" />
      <circle cx="120" cy="120" r="14" fill={color} fillOpacity="0.16" />

      {/* 16 outer lotus petals */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 10 C128 28, 128 42, 120 58 C112 42, 112 28, 120 10 Z"
              fill={color}
              fillOpacity="0.08"
            />
            <circle cx="120" cy="18" r="2.2" fill={color} />
            <path d="M120 62 L125 84 L120 96 L115 84 Z" fill={color} fillOpacity="0.14" />
          </g>
        );
      })}

      {/* 8 inner ornate diamonds */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8 + 22.5;
        return (
          <g key={`in-${i}`} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 68 Q132 88 120 104 Q108 88 120 68 Z"
              fill={color}
              fillOpacity="0.12"
            />
            <circle cx="120" cy="40" r="3" />
          </g>
        );
      })}
    </g>
  </svg>
);

export const AnimatedDiya: React.FC<{ className?: string }> = ({
  className = 'w-10 h-12',
}) => (
  <svg
    viewBox="0 0 64 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="diyaGlow" cx="50%" cy="35%" r="50%">
        <stop offset="0%" stopColor="#FFE99A" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="flameGrad" x1="32" y1="10" x2="32" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="45%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <linearGradient id="brassGrad" x1="10" y1="42" x2="54" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3D37A" />
        <stop offset="50%" stopColor="#C8963E" />
        <stop offset="100%" stopColor="#7C5314" />
      </linearGradient>
    </defs>

    {/* Ambient halo */}
    <circle cx="32" cy="28" r="26" fill="url(#diyaGlow)" />

    {/* Flickering flame */}
    <g className="animate-diya-flame">
      <path
        d="M32 10 C38 20, 41 27, 37.5 34 C35.5 37.5, 28.5 37.5, 26.5 34 C23 27, 26 20, 32 10 Z"
        fill="url(#flameGrad)"
      />
      <path
        d="M32 18 C35 23, 36 28, 34 32 C33 34, 31 34, 30 32 C28 28, 29 23, 32 18 Z"
        fill="#FFFBEB"
      />
    </g>

    {/* Brass Diya Lamp Base */}
    <path
      d="M11 43 C15 54, 24 58, 32 58 C40 58, 49 54, 53 43 C47 46, 39 47, 32 47 C25 47, 17 46, 11 43 Z"
      fill="url(#brassGrad)"
      stroke="#7C5314"
      strokeWidth="1"
    />
    <ellipse cx="32" cy="43" rx="21" ry="4.5" fill="#966B20" stroke="#F3D37A" strokeWidth="0.9" />
    <path d="M24 57 L40 57 L43 64 L21 64 Z" fill="url(#brassGrad)" />
  </svg>
);

export const JharokhaDivider: React.FC<{
  label?: string;
  className?: string;
}> = ({ label, className = '' }) => (
  <div className={`flex items-center justify-center gap-3.5 sm:gap-4 my-3.5 sm:my-4 ${className}`}>
    <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[#C8963E]/60 to-[#C8963E]" />
    <div className="flex items-center gap-2.5 text-[#966B20]">
      <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2L14.8 8.2L21 11L14.8 13.8L12 20L9.2 13.8L3 11L9.2 8.2L12 2Z"
          fill="#C8963E"
          fillOpacity="0.28"
          stroke="#C8963E"
          strokeWidth="1.2"
        />
      </svg>
      {label && (
        <>
          <span className="font-serif tracking-[0.04em] text-sm sm:text-base font-medium text-[#7D1128]">
            {label}
          </span>
          <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2L14.8 8.2L21 11L14.8 13.8L12 20L9.2 13.8L3 11L9.2 8.2L12 2Z"
              fill="#C8963E"
              fillOpacity="0.28"
              stroke="#C8963E"
              strokeWidth="1.2"
            />
          </svg>
        </>
      )}
    </div>
    <div className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent via-[#C8963E]/60 to-[#C8963E]" />
  </div>
);

export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position, color = '#C8963E' }) => {
  const rotate =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';

  const posClass =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
        ? 'top-2.5 right-2.5'
        : position === 'bl'
          ? 'bottom-2.5 left-2.5'
          : 'bottom-2.5 right-2.5';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none absolute ${posClass} w-8 h-8 sm:w-10 sm:h-10 ${rotate}`}
      aria-hidden="true"
    >
      <path
        d="M4 40 L4 14 C4 8 8 4 14 4 L40 4"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <path
        d="M10 30 L10 16 C10 12 12 10 16 10 L30 10"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <circle cx="8" cy="8" r="2.5" fill={color} fillOpacity="0.8" />
    </svg>
  );
};
