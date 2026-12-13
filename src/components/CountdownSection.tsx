import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { AnimatedDiya, RoyalMandalaSVG } from './RoyalMotifs';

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
      {/* Jharokha Arch Card */}
      <div className="relative w-20 h-24 sm:w-28 sm:h-32 rounded-t-[44px] rounded-b-2xl bg-gradient-to-b from-[#FAF3E3] to-[#F1DFBA] border-2 border-[#E5B95C] shadow-[0_18px_35px_rgba(0,0,0,0.38),inset_0_2px_10px_rgba(200,150,62,0.28)] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-1.5 inset-x-3 h-px bg-gradient-to-r from-transparent via-[#C8963E]/70 to-transparent" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#7D1128] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#F3D37A] font-semibold">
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
      className="relative scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-[#5A0B1D] via-[#7D1128] to-[#4E0817] text-[#FAF3E3] overflow-hidden border-y-2 border-[#C8963E]/60"
    >
      <div className="royal-jaali-bg absolute inset-0 opacity-25 pointer-events-none" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
        <RoyalMandalaSVG className="w-[520px] h-[520px] animate-mandala-slow" color="#F3D37A" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <AnimatedDiya className="w-10 h-12 hidden sm:block" />
            <p className="text-xs uppercase tracking-[0.34em] text-[#F3D37A] font-semibold">
              Counting Down To Shubh Vivah
            </p>
            <AnimatedDiya className="w-10 h-12 hidden sm:block" />
          </div>

          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold gold-shimmer-light">
            Until The Sacred Vows
          </h2>
          <p className="mt-2 font-[var(--font-serif)] italic text-lg text-[#FAF3E3]/85">
            26th January 2027 • Evening • Raman Mulji Hall, Ankleshwar
          </p>
        </motion.div>

        {timeLeft.isPast ? (
          <div className="mt-8 inline-block rounded-full bg-[#E5B95C]/20 border border-[#E5B95C] px-8 py-4 font-[var(--font-serif)] text-2xl text-[#FFF4D2]">
            The Grand Celebration Has Begun!
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-9 grid grid-cols-2 max-w-[230px] mx-auto sm:max-w-none sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-5 sm:gap-7"
          >
            <DialCard value={timeLeft.days} label="Days" />
            <DialCard value={timeLeft.hours} label="Hours" />
            <DialCard value={timeLeft.minutes} label="Minutes" />
            <DialCard value={timeLeft.seconds} label="Seconds" />
          </motion.div>
        )}
      </div>
    </section>
  );
};
