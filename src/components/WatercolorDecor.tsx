import React from 'react';
import { weddingData } from '../data/wedding';

interface WatercolorPictureProps {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  decorative?: boolean;
  priority?: boolean;
}

/**
 * Renders a responsive WebP-first image with transparent/original fallback
 * while preserving aspect ratio and preventing layout shift.
 */
export const WatercolorPicture: React.FC<WatercolorPictureProps> = ({
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  decorative = false,
  priority = false,
}) => (
  <picture
    className={`block ${decorative ? 'pointer-events-none select-none' : ''} ${className}`}
    aria-hidden={decorative || undefined}
  >
    <source srcSet={webpSrc} type="image/webp" />
    <img
      src={fallbackSrc}
      alt={decorative ? '' : alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={`w-full h-auto block ${imgClassName}`}
    />
  </picture>
);

interface CouplePortraitArchProps {
  className?: string;
}

/**
 * Displays the independent couple photograph framed behind the supplied
 * ornamental floral arch frame so the photo can be swapped independently.
 */
export const CouplePortraitArch: React.FC<CouplePortraitArchProps> = ({
  className = '',
}) => (
  <div
    className={`relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[410px] mx-auto aspect-[1212/1298] ${className}`}
  >
    {/* Independent couple photograph sitting cleanly inside the transparent arch opening */}
    <div className="absolute inset-x-[18.5%] top-[12.5%] bottom-[8.5%] overflow-hidden rounded-t-[48%] bg-[#F4EAD5]">
      <picture className="block w-full h-full">
        <source srcSet={weddingData.media.couplePhotoWebpPath} type="image/webp" />
        <img
          src={weddingData.media.couplePhotoPath}
          alt={`${weddingData.couple.bride.name} and ${weddingData.couple.groom.name} in traditional wedding attire`}
          width={1017}
          height={1280}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top block"
        />
      </picture>
    </div>

    {/* Transparent floral arch frame overlay */}
    <WatercolorPicture
      webpSrc={weddingData.media.pictureFrameWebpPath}
      fallbackSrc={weddingData.media.pictureFramePath}
      alt=""
      width={1212}
      height={1298}
      decorative
      className="relative z-10 w-full"
    />
  </div>
);

interface FloralLetterFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Reusable letter-style frame composed from the supplied floral top and bottom
 * watercolor borders connected by continuous antique-gold side rails over the
 * website's existing ivory background.
 */
export const FloralLetterFrame: React.FC<FloralLetterFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
}) => (
  <div className={`relative w-full ${className}`}>
    {/* Top floral lotus border */}
    <WatercolorPicture
      webpSrc={weddingData.media.messageTopWebpPath}
      fallbackSrc={weddingData.media.messageTopPath}
      alt=""
      width={1536}
      height={370}
      decorative
      className="relative z-10 w-full"
    />

    {/* Middle letter body flanked by continuous matching antique-gold rails */}
    <div className="relative -my-[6.5%] sm:-my-[7.5%]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[4.55%] w-[1.5px] sm:w-[2px] bg-gradient-to-b from-[#C8963E]/85 via-[#D5A752]/75 to-[#C8963E]/85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 right-[4.55%] w-[1.5px] sm:w-[2px] bg-gradient-to-b from-[#C8963E]/85 via-[#D5A752]/75 to-[#C8963E]/85"
      />

      <div
        className={`relative z-10 px-[10%] sm:px-[12%] py-10 sm:py-14 ${innerClassName}`}
      >
        {children}
      </div>
    </div>

    {/* Bottom floral lotus border */}
    <WatercolorPicture
      webpSrc={weddingData.media.messageBottomWebpPath}
      fallbackSrc={weddingData.media.messageBottomPath}
      alt=""
      width={1536}
      height={389}
      decorative
      className="relative z-10 w-full"
    />
  </div>
);
