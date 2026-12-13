import React from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, MapPin, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { AnimatedDiya, CornerFiligree, RoyalMandalaSVG } from './RoyalMotifs';

export const HeroSection: React.FC = () => {
  const { bride, groom } = weddingData.couple;

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Top Scalloped Velvet & Gold Valance Drape */}
      <div className="pointer-events-none absolute top-14 inset-x-0 z-0 overflow-hidden opacity-90">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 md:h-20"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroValanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5A0B1D" />
              <stop offset="100%" stopColor="#7D1128" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,34 Q1320,92 1200,34 Q1080,92 960,34 Q840,92 720,34 Q600,92 480,34 Q360,92 240,34 Q120,92 0,34 Z"
            fill="url(#heroValanceGrad)"
          />
          <path
            d="M0,34 Q120,92 240,34 Q360,92 480,34 Q600,92 720,34 Q840,92 960,34 Q1080,92 1200,34 Q1320,92 1440,34"
            fill="none"
            stroke="#E5B95C"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Background slow-spinning mandalas */}
      <div className="pointer-events-none absolute -top-28 -left-28 opacity-15">
        <RoyalMandalaSVG className="w-[380px] h-[380px] animate-mandala-slow" />
      </div>
      <div className="pointer-events-none absolute -bottom-28 -right-28 opacity-15">
        <RoyalMandalaSVG className="w-[420px] h-[420px] animate-mandala-reverse" color="#0F4C5C" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Proclamation Column (Bride's family framing first) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Auspicious Sanskrit & Gujarati Header */}
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 px-4 py-1.5 rounded-full bg-[#7D1128]/8 border border-[#C8963E]/45 mb-5">
            <span className="font-[var(--font-devanagari)] text-sm font-semibold text-[#7D1128]">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <span className="text-[#C8963E]">•</span>
            <span className="font-[var(--font-gujarati)] text-xs sm:text-sm font-medium text-[#0F4C5C]">
              શુભ લગ્નોત્સવ
            </span>
          </div>

          {/* Bride's Parents Invitation Lead */}
          <p className="font-[var(--font-serif)] text-lg sm:text-xl italic text-[#5C3A28] leading-relaxed max-w-xl">
            With the divine grace of the Almighty and blessings of our elders,
          </p>
          <p className="mt-2 text-sm sm:text-base font-medium text-[#2B1810] max-w-xl">
            <span className="text-[#0F4C5C] font-semibold">
              Shri {bride.father}
            </span>{' '}
            &amp;{' '}
            <span className="text-[#0F4C5C] font-semibold">
              Smt. {bride.mother}
            </span>
            <span className="block text-[#5C3A28] font-normal mt-0.5">
              cordially invite you to celebrate the auspicious wedding of their beloved daughter
            </span>
          </p>

          {/* Grand Couple Title */}
          <div className="mt-6 mb-4 relative">
            <h1 className="font-[var(--font-display)] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08]">
              <span className="gold-shimmer-text block">{bride.name}</span>
              <span className="font-[var(--font-serif)] italic font-normal text-3xl sm:text-4xl text-[#7D1128] my-1 block">
                weds
              </span>
              <span className="text-[#7D1128] block">{groom.name}</span>
            </h1>
          </div>

          {/* Groom's Parents Subtitle */}
          <p className="text-sm sm:text-base text-[#5C3A28] max-w-lg">
            Beloved son of{' '}
            <span className="font-semibold text-[#7D1128]">
              Shri {groom.father}
            </span>{' '}
            &amp;{' '}
            <span className="font-semibold text-[#7D1128]">
              Smt. {groom.mother}
            </span>
          </p>

          {/* Save the Date Royal Pill */}
          <div className="mt-7 w-full max-w-md rounded-2xl bg-[#FAF3E3]/90 border border-[#C8963E]/55 p-4 shadow-[0_12px_32px_rgba(125,17,40,0.08)] backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
              <div className="flex items-start gap-2.5">
                <CalendarHeart className="w-5 h-5 text-[#7D1128] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#966B20] font-semibold">
                    Auspicious Dates
                  </p>
                  <p className="font-[var(--font-serif)] text-lg font-semibold text-[#2B1810]">
                    25th – 26th January 2027
                  </p>
                </div>
              </div>
              <div className="h-px sm:h-9 sm:w-px bg-[#C8963E]/35" />
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#966B20] font-semibold">
                    Celebration Venue
                  </p>
                  <p className="font-[var(--font-serif)] text-lg font-semibold text-[#2B1810]">
                    Ankleshwar, Gujarat
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide bg-gradient-to-r from-[#7D1128] via-[#961834] to-[#7D1128] text-[#FAF3E3] shadow-[0_12px_28px_rgba(125,17,40,0.3)] hover:shadow-[0_16px_34px_rgba(125,17,40,0.42)] hover:-translate-y-0.5 transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#F3D37A]" />
              <span>View Celebrations</span>
            </a>
            <a
              href="#rsvp"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide border-2 border-[#C8963E] text-[#7D1128] bg-[#FAF3E3]/70 hover:bg-[#C8963E]/15 hover:-translate-y-0.5 transition-all"
            >
              <span>RSVP &amp; Blessings</span>
            </a>
          </div>
        </motion.div>

        {/* Right Couple Portrait Showcase inside Royal Jharokha Arch Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-6 flex justify-center relative"
        >
          <div className="relative w-full max-w-[440px]">
            {/* Ambient warm gold & crimson aura */}
            <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-b from-[#E5B95C]/30 via-[#0F4C5C]/15 to-[#7D1128]/25 blur-2xl pointer-events-none" />

            {/* Outer Ornate Frame */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="relative rounded-[28px] p-3 sm:p-4 bg-gradient-to-b from-[#E5B95C] via-[#C8963E] to-[#966B20] shadow-[0_28px_65px_rgba(43,24,16,0.28)]"
            >
              <div className="relative rounded-[22px] overflow-hidden bg-[#FAF3E3] border-2 border-[#FAF3E3]/80">
                <img
                  src={weddingData.media.couplePhotoPath}
                  alt="Priyanshi and Darshit in traditional wedding attire beneath a floral palace arch"
                  className="w-full h-auto object-cover block"
                />
                {/* Soft bottom vignette caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1810]/85 via-[#2B1810]/35 to-transparent pt-12 pb-4 px-5 text-center">
                  <p className="font-[var(--font-serif)] italic text-lg sm:text-xl text-[#FFF4D2] tracking-wide">
                    “Forever begins with blessings &amp; grace”
                  </p>
                </div>
              </div>

              <CornerFiligree position="tl" color="#FAF3E3" />
              <CornerFiligree position="tr" color="#FAF3E3" />
              <CornerFiligree position="bl" color="#FAF3E3" />
              <CornerFiligree position="br" color="#FAF3E3" />
            </motion.div>

            {/* Animated Brass Diyas flanking bottom corners */}
            <div className="hidden sm:block absolute -left-8 -bottom-5 pointer-events-none drop-shadow-lg">
              <AnimatedDiya className="w-14 h-16" />
            </div>
            <div className="hidden sm:block absolute -right-8 -bottom-5 pointer-events-none drop-shadow-lg">
              <AnimatedDiya className="w-14 h-16" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
