import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { WatercolorPicture } from './WatercolorDecor';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(weddingData.weddingTimestampIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

const DialCard: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-20 h-24 sm:w-28 sm:h-32 rounded-t-[44px] rounded-b-2xl bg-[#FFFBF2] border border-[#C8963E]/65 shadow-[0_10px_26px_rgba(125,17,40,0.07)] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-1.5 inset-x-3 h-px bg-gradient-to-r from-transparent via-[#C8963E]/55 to-transparent" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="font-serif text-3xl sm:text-5xl font-bold text-[#7D1128] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#6B4B3B] font-semibold">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      className="relative scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-[#FAF3E3] via-[#F9EFE0] to-[#FAF3E3] overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Top Hanging Lotus & Floral Garland Artwork */}
        <WatercolorPicture
          webpSrc={weddingData.media.countdownTopWebpPath}
          fallbackSrc={weddingData.media.countdownTopPath}
          alt=""
          width={1942}
          height={435}
          decorative
          className="w-full max-w-3xl mx-auto mb-4 sm:mb-6"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            Counting Down To Shubh Vivah
          </p>

          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            The Big Day is Almost Here
          </h2>

          <p className="mt-2 font-serif italic text-base sm:text-lg text-[#5C3A28]">
            26th January 2027 • Evening • {weddingData.venue.name}
          </p>
        </motion.div>

        {timeLeft.isPast ? (
          <div className="mt-8 inline-block rounded-full bg-[#FFFBF2] border border-[#C8963E] px-8 py-4 font-serif text-2xl text-[#7D1128]">
            The Grand Celebration Has Begun!
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-7 sm:mt-8 grid grid-cols-2 max-w-[230px] mx-auto sm:max-w-none sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-5 sm:gap-7"
          >
            <DialCard value={timeLeft.days} label="Days" />
            <DialCard value={timeLeft.hours} label="Hours" />
            <DialCard value={timeLeft.minutes} label="Minutes" />
            <DialCard value={timeLeft.seconds} label="Seconds" />
          </motion.div>
        )}

        {/* Bottom Floral & Lotus Crest Artwork */}
        <WatercolorPicture
          webpSrc={weddingData.media.countdownBottomWebpPath}
          fallbackSrc={weddingData.media.countdownBottomPath}
          alt=""
          width={1942}
          height={295}
          decorative
          className="w-full max-w-3xl mx-auto mt-6 sm:mt-8"
        />
      </div>
    </section>
  );
};
