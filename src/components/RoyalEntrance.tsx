import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, VolumeX, Sparkles } from 'lucide-react';
import { RoyalMandalaSVG, CornerFiligree } from './RoyalMotifs';

interface RoyalEntranceProps {
  isOpen: boolean;
  onUnlock: (withMusic: boolean) => void;
}

const PLEAT_GRADIENT =
  'repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.04) 22px, rgba(255,220,165,0.07) 44px, rgba(0,0,0,0.26) 66px)';

export const RoyalEntrance: React.FC<RoyalEntranceProps> = ({
  isOpen,
  onUnlock,
}) => {
  const [withMusic, setWithMusic] = useState(true);
  const [breaking, setBreaking] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setBreaking(false);
    }
  }, [isOpen]);

  const handleBreakSeal = () => {
    if (breaking) return;
    setBreaking(true);
    window.setTimeout(() => {
      onUnlock(withMusic);
    }, 360);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="royal-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, delay: 0.95 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Wedding Invitation Entrance"
        >
          {/* Left Pleated Velvet Curtain */}
          <motion.div
            initial={{ x: 0, skewY: 0 }}
            animate={
              breaking
                ? { x: '-102%', skewY: -1.5 }
                : { x: 0, skewY: 0 }
            }
            transition={{ duration: 1.35, ease: [0.76, 0, 0.24, 1], delay: 0.14 }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#5A0B1D] via-[#7D1128] to-[#3B0611] border-r-2 border-[#E5B95C]/85 shadow-[inset_-28px_0_70px_rgba(0,0,0,0.55)] overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-75 pointer-events-none"
              style={{ backgroundImage: PLEAT_GRADIENT }}
            />
            <div className="royal-jaali-bg absolute inset-0 opacity-25 pointer-events-none" />
            <CornerFiligree position="tl" color="#E5B95C" />
            <CornerFiligree position="bl" color="#E5B95C" />
            {/* Gold braided seam border */}
            <div className="absolute inset-y-0 right-1.5 w-1 bg-gradient-to-b from-[#966B20] via-[#F3D37A] to-[#966B20] opacity-75" />
            <div className="absolute top-1/2 -right-40 -translate-y-1/2 opacity-18 pointer-events-none">
              <RoyalMandalaSVG className="w-80 h-80 animate-mandala-slow" color="#F3D37A" />
            </div>
          </motion.div>

          {/* Right Pleated Velvet Curtain */}
          <motion.div
            initial={{ x: 0, skewY: 0 }}
            animate={
              breaking
                ? { x: '102%', skewY: 1.5 }
                : { x: 0, skewY: 0 }
            }
            transition={{ duration: 1.35, ease: [0.76, 0, 0.24, 1], delay: 0.14 }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#5A0B1D] via-[#7D1128] to-[#3B0611] border-l-2 border-[#E5B95C]/85 shadow-[inset_28px_0_70px_rgba(0,0,0,0.55)] overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-75 pointer-events-none"
              style={{ backgroundImage: PLEAT_GRADIENT }}
            />
            <div className="royal-jaali-bg absolute inset-0 opacity-25 pointer-events-none" />
            <CornerFiligree position="tr" color="#E5B95C" />
            <CornerFiligree position="br" color="#E5B95C" />
            <div className="absolute inset-y-0 left-1.5 w-1 bg-gradient-to-b from-[#966B20] via-[#F3D37A] to-[#966B20] opacity-75" />
            <div className="absolute top-1/2 -left-40 -translate-y-1/2 opacity-18 pointer-events-none">
              <RoyalMandalaSVG className="w-80 h-80 animate-mandala-reverse" color="#F3D37A" />
            </div>
          </motion.div>

          {/* Hanging Braided Gold Cord from Top Center */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={
              breaking
                ? { y: -120, opacity: 0 }
                : { y: 0, opacity: 1 }
            }
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[22vh] sm:h-[24vh] w-1.5 bg-gradient-to-b from-[#966B20] via-[#F3D37A] to-[#C8963E] shadow-[0_0_16px_rgba(243,211,122,0.5)] z-10"
          />

          {/* Center Scalloped Medallion & Royal Proclamation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={
              breaking
                ? { opacity: 0, scale: 1.18, y: -24, filter: 'blur(6px)' }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative z-20 flex flex-col items-center px-6 text-center max-w-xl"
          >
            <p className="font-[var(--font-devanagari)] text-[#F3D37A] text-sm sm:text-base tracking-widest mb-1.5">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#F3E6CC]/85 mb-5">
              Wedding Invitation • Kanya Paksha
            </span>

            {/* Hanging Scalloped Royal Medallion */}
            <motion.button
              type="button"
              onClick={handleBreakSeal}
              whileHover={{ scale: 1.05, rotate: 1.5 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex items-center justify-center w-44 h-48 sm:w-48 sm:h-52 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F3D37A] rounded-full"
              aria-label="Tap to open wedding invitation"
            >
              {/* Soft radiating golden aura */}
              <div className="absolute inset-2 rounded-full bg-[#E5B95C]/20 blur-2xl group-hover:bg-[#E5B95C]/35 transition-colors" />

              {/* Ornate Scalloped SVG Plaque */}
              <svg
                viewBox="0 0 200 220"
                className="w-full h-full drop-shadow-[0_20px_42px_rgba(0,0,0,0.65)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="medallionGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FCE6A2" />
                    <stop offset="45%" stopColor="#C8963E" />
                    <stop offset="100%" stopColor="#855A14" />
                  </linearGradient>
                  <radialGradient id="medallionVelvet" cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#A61837" />
                    <stop offset="65%" stopColor="#7D1128" />
                    <stop offset="100%" stopColor="#4A0715" />
                  </radialGradient>
                </defs>
                {/* Top cord ring */}
                <circle
                  cx="100"
                  cy="14"
                  r="8"
                  fill="none"
                  stroke="url(#medallionGold)"
                  strokeWidth="4"
                />
                {/* Scalloped outer gold crest */}
                <path
                  d="M100 22 C116 22, 126 34, 140 36 C154 38, 166 52, 168 66 C170 80, 182 94, 182 110 C182 126, 170 140, 168 154 C166 168, 154 182, 140 184 C126 186, 116 198, 100 198 C84 198, 74 186, 60 184 C46 182, 34 168, 32 154 C30 140, 18 126, 18 110 C18 94, 30 80, 32 66 C34 52, 46 38, 60 36 C74 34, 84 22, 100 22 Z"
                  fill="url(#medallionGold)"
                />
                {/* Inner velvet plaque */}
                <path
                  d="M100 31 C113 31, 122 41, 134 43 C146 45, 156 56, 158 69 C160 81, 170 95, 170 110 C170 125, 160 139, 158 151 C156 164, 146 175, 134 177 C122 179, 113 189, 100 189 C87 189, 78 179, 66 177 C54 175, 44 164, 42 151 C40 139, 30 125, 30 110 C30 95, 40 81, 42 69 C44 56, 54 45, 66 43 C78 41, 87 31, 100 31 Z"
                  fill="url(#medallionVelvet)"
                  stroke="#FCE6A2"
                  strokeWidth="1.5"
                />
                {/* Inner hairline ring */}
                <circle
                  cx="100"
                  cy="110"
                  r="54"
                  fill="none"
                  stroke="#E5B95C"
                  strokeOpacity="0.45"
                  strokeDasharray="3 4"
                />
              </svg>

              {/* Center Plaque Text */}
              <div className="absolute inset-0 pt-3 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[9px] uppercase tracking-[0.28em] text-[#F3D37A]/90 mb-1">
                  Shubh Vivah
                </span>
                <div className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold gold-shimmer-light tracking-wider">
                  P &amp; D
                </div>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] tracking-[0.22em] uppercase text-[#FAF3E3]/95 group-hover:text-[#F3D37A] transition-colors">
                  <Sparkles className="w-3 h-3" />
                  <span>Tap to Open</span>
                </div>
              </div>
            </motion.button>

            <h1 className="mt-5 font-[var(--font-serif)] text-3xl sm:text-4xl font-semibold text-[#FAF3E3] tracking-wide">
              Priyanshi <span className="text-[#E5B95C] italic font-normal">&amp;</span> Darshit
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#F3D37A]/85 sm:whitespace-nowrap">
              25th – 26th January 2027 • Ankleshwar
            </p>

            {/* Clean Music Toggle & Enter Button */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setWithMusic((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border transition-all cursor-pointer ${
                  withMusic
                    ? 'bg-[#E5B95C]/20 border-[#E5B95C]/70 text-[#FFF4D2]'
                    : 'bg-black/25 border-[#FAF3E3]/25 text-[#FAF3E3]/70'
                }`}
              >
                {withMusic ? (
                  <>
                    <Music className="w-3.5 h-3.5 text-[#F3D37A]" />
                    <span>Music: On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Music: Off</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBreakSeal}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] bg-gradient-to-r from-[#C8963E] via-[#E5B95C] to-[#C8963E] text-[#2B1810] shadow-lg hover:brightness-105 transition cursor-pointer"
              >
                Open Invitation
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
