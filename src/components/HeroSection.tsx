import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Calendar, MapPin } from 'lucide-react';
import { weddingData } from '../data/wedding';

function formatWeddingDateRange(): string {
  const days = weddingData.days;
  if (days.length >= 2) {
    const firstDayToken = days[0].displayDate.split(' ')[0];
    return `${firstDayToken} – ${days[days.length - 1].displayDate}`;
  }
  return days[0]?.displayDate ?? '';
}

function getVenueParts(): { venueName: string; location: string } {
  const fullName = weddingData.venue.name;
  const parts = fullName.split(',').map((part) => part.trim());
  if (parts.length >= 2) {
    return {
      venueName: parts[0],
      location: `${parts.slice(1).join(', ')}, Gujarat`,
    };
  }
  return {
    venueName: fullName,
    location: 'Ankleshwar, Gujarat',
  };
}

export const HeroSection: React.FC = () => {
  const { bride, groom } = weddingData.couple;
  const dateLabel = formatWeddingDateRange();
  const { venueName, location } = getVenueParts();

  return (
    <section
      id="top"
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden pt-5 sm:pt-7 md:min-h-[100svh] flex flex-col justify-end bg-gradient-to-b from-[#FAF3E3] via-[#FCF5E8] to-[#FAF3E3]"
    >
      {/* Full-Width, Full-Bleed Ambaji Temple Watercolor Artwork */}
      <picture
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full z-0 block"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 89%, rgba(0, 0, 0, 0.78) 93%, rgba(0, 0, 0, 0.35) 97%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 89%, rgba(0, 0, 0, 0.78) 93%, rgba(0, 0, 0, 0.35) 97%, transparent 100%)',
        }}
      >
        <source
          media="(max-width: 767px)"
          srcSet={weddingData.media.heroTempleMobileWebpPath}
          type="image/webp"
        />
        <source
          srcSet={weddingData.media.heroTempleWebpPath}
          type="image/webp"
        />
        <img
          src={weddingData.media.heroTemplePath}
          alt="Full-width watercolor illustration of Ambaji Temple with its central golden shikhara and marble mandapam"
          width={1672}
          height={941}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-auto block"
        />
      </picture>

      {/* Invitation Typography Positioned in the Open Watercolor Sky Above the Temple */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 pt-1.5 sm:pt-2 pb-[calc(56.28vw*0.715)] flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="flex flex-col items-center w-full"
        >
          {/* Separate Ganesha Illustration */}
          <picture className="block">
            <source srcSet={weddingData.media.ganeshaWebpPath} type="image/webp" />
            <img
              src={weddingData.media.ganeshaPath}
              alt="Lord Ganesha"
              width={384}
              height={399}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-11 sm:w-13 md:w-[54px] h-auto mx-auto select-none"
            />
          </picture>

          {/* Auspicious Invocation */}
          <p className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#6B4B3B] font-medium">
            Om Shri Ganeshaya Namah
          </p>

          {/* Short Family Invitation Message */}
          <p className="mt-1.5 sm:mt-2 max-w-[300px] sm:max-w-2xl font-serif text-[15px] sm:text-[1.1rem] leading-snug text-[#4E3629]">
            Together with the Kayasth families, we cordially invite you to celebrate the auspicious wedding of
          </p>

          {/* Bride & Groom Names — Visual Focal Point */}
          <h1 className="mt-1 sm:mt-1.5 flex flex-col sm:flex-row items-center justify-center gap-0 sm:gap-5 font-serif font-semibold text-[#7D1128] tracking-tight">
            <span className="text-[2.45rem] leading-[1.02] sm:text-[3.1rem] md:text-[3.35rem]">
              {bride.name}
            </span>

            <span
              className="flex items-center gap-2.5 my-0.5 sm:my-0"
              aria-hidden="true"
            >
              <span className="sm:hidden h-px w-8 bg-[#B88F4A]/55" />
              <span className="font-serif italic font-normal text-2xl sm:text-3xl text-[#9E7843]">
                &amp;
              </span>
              <span className="sm:hidden h-px w-8 bg-[#B88F4A]/55" />
            </span>
            <span className="sr-only">&amp;</span>

            <span className="text-[2.45rem] leading-[1.02] sm:text-[3.1rem] md:text-[3.35rem]">
              {groom.name}
            </span>
          </h1>

          {/* Minimal Antique-Gold Hairline Divider */}
          <div
            className="mt-1.5 flex items-center justify-center gap-2.5 w-36 sm:w-44"
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B88F4A]/65" />
            <svg
              viewBox="0 0 24 12"
              className="w-5 h-2.5 text-[#B88F4A]"
              fill="none"
            >
              <path
                d="M12 1C13.8 4 15.5 6 19 6C15.5 6 13.8 8 12 11C10.2 8 8.5 6 5 6C8.5 6 10.2 4 12 1Z"
                fill="currentColor"
                fillOpacity="0.75"
              />
            </svg>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B88F4A]/65" />
          </div>

          {/* Wedding Date & Venue */}
          <div className="mt-1.5 flex flex-col items-center gap-0.5">
            <p className="inline-flex items-center gap-1.5 font-serif text-[1.1rem] sm:text-[1.22rem] font-semibold text-[#3B241C] tracking-wide">
              <Calendar
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7D1128]/80 shrink-0"
                aria-hidden="true"
              />
              <span>{dateLabel}</span>
            </p>
            <p className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#58635A] tracking-wide">
              <MapPin
                className="w-3.5 h-3.5 text-[#7D1128]/75 shrink-0"
                aria-hidden="true"
              />
              <span>
                <span className="font-medium text-[#4E3629]">{venueName}</span>
                <span className="mx-1.5 text-[#B88F4A]" aria-hidden="true">
                  •
                </span>
                <span>{location}</span>
              </span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Navigation Cue */}
      <a
        href="#families"
        aria-label="Scroll to family invitation"
        className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FAF3E3]/90 border border-[#B88F4A]/65 text-[#7D1128] flex items-center justify-center shadow-sm hover:bg-[#FAF3E3] hover:border-[#7D1128]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1128]"
      >
        <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </a>
    </section>
  );
};
