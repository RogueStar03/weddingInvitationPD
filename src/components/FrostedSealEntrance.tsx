import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface FrostedSealEntranceProps {
  isOpen: boolean;
  onUnlock: (withMusic: boolean) => void;
}

export const FrostedSealEntrance: React.FC<FrostedSealEntranceProps> = ({
  isOpen,
  onUnlock,
}) => {
  const [opening, setOpening] = useState(false);

  const handleEnter = (withMusic: boolean) => {
    if (opening) return;
    setOpening(true);
    // Invoke audio unlock synchronously inside the click gesture for mobile browsers
    onUnlock(withMusic);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="frosted-seal"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center px-5 overflow-hidden bg-[#FAF3E3]/58 backdrop-blur-[5px] sm:backdrop-blur-[6px]"
          role="dialog"
          aria-modal="true"
          aria-label="શુભ વિવાહ નિમંત્રણ"
        >
          {/* Soft warm radial vignette so the temple watercolor softly frames the seal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,243,227,0.82)_0%,rgba(250,243,227,0.42)_52%,rgba(125,17,40,0.10)_100%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 1.06,
              y: -14,
              transition: { duration: 0.5, ease: 'easeInOut' },
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-md w-full"
          >
            <p className="font-serif text-sm sm:text-base font-semibold tracking-[0.06em] text-[#7D1128]">
              ॥ શ્રી ગણેશાય નમઃ ॥
            </p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-[#6B4B3B]">
              શુભ વિવાહ નિમંત્રણ • કન્યા પક્ષ
            </p>

            {/* Ornate Gold & Crimson Scalloped Wax Seal */}
            <motion.button
              type="button"
              onClick={() => handleEnter(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative mt-5 flex items-center justify-center w-44 h-44 sm:w-48 sm:h-48 cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8963E]"
              aria-label="નિમંત્રણ ખોલો"
            >
              {/* Subtle pulsing golden glow ring */}
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.12, 1], opacity: [0.32, 0.56, 0.32] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-1 rounded-full bg-[#E5B95C]/35 blur-xl"
              />

              <svg
                viewBox="0 0 200 200"
                className="relative w-full h-full drop-shadow-[0_18px_36px_rgba(125,17,40,0.38)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FCE6A2" />
                    <stop offset="48%" stopColor="#C8963E" />
                    <stop offset="100%" stopColor="#855A14" />
                  </linearGradient>
                  <radialGradient id="sealVelvet" cx="42%" cy="34%" r="68%">
                    <stop offset="0%" stopColor="#A61837" />
                    <stop offset="65%" stopColor="#7D1128" />
                    <stop offset="100%" stopColor="#4A0715" />
                  </radialGradient>
                </defs>
                {/* Scalloped outer gold crest */}
                <path
                  d="M100 10 C116 10, 126 22, 140 24 C154 26, 166 40, 168 54 C170 68, 184 82, 184 100 C184 118, 170 132, 168 146 C166 160, 154 174, 140 176 C126 178, 116 190, 100 190 C84 190, 74 178, 60 176 C46 174, 34 160, 32 146 C30 132, 16 118, 16 100 C16 82, 30 68, 32 54 C34 40, 46 26, 60 24 C74 22, 84 10, 100 10 Z"
                  fill="url(#sealGold)"
                />
                {/* Inner crimson velvet medallion */}
                <path
                  d="M100 20 C113 20, 122 30, 134 32 C146 34, 156 45, 158 58 C160 70, 172 84, 172 100 C172 116, 160 130, 158 142 C156 155, 146 166, 134 168 C122 170, 113 180, 100 180 C87 180, 78 170, 66 168 C54 166, 44 155, 42 142 C40 130, 28 116, 28 100 C28 84, 40 70, 42 58 C44 45, 54 34, 66 32 C78 30, 87 20, 100 20 Z"
                  fill="url(#sealVelvet)"
                  stroke="#FCE6A2"
                  strokeWidth="1.5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="58"
                  fill="none"
                  stroke="#E5B95C"
                  strokeOpacity="0.48"
                  strokeDasharray="3 4"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-serif text-[11px] sm:text-xs font-medium text-[#FCE6A2]/95 mb-0.5">
                  શુભ વિવાહ
                </span>
                <span className="font-serif text-3xl sm:text-[2.1rem] font-bold gold-shimmer-light tracking-wider leading-none">
                  P &amp; D
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] sm:text-xs text-[#FAF3E3]/95 group-hover:text-[#F3D37A] transition-colors">
                  <Sparkles className="w-3 h-3" />
                  <span>ટૅપ કરો</span>
                </span>
              </div>
            </motion.button>

            <h2 className="mt-5 font-serif text-2xl sm:text-3xl font-bold text-[#7D1128] leading-snug">
              પ્રિયાંશી{' '}
              <span className="font-normal text-[#9E7843]">&amp;</span>{' '}
              દર્શિતકુમાર
            </h2>
            <p className="mt-1 text-xs sm:text-sm font-medium text-[#4E3629]">
              25 – 26 જાન્યુઆરી 2027 • અંકલેશ્વર
            </p>

            {/* Simple Open button (starts background music on tap) */}
            <button
              type="button"
              onClick={() => handleEnter(true)}
              className="mt-5 inline-flex items-center justify-center rounded-full px-8 py-2.5 text-sm font-semibold bg-[#7D1128] text-[#FFF4D2] border border-[#C8963E]/80 shadow-[0_10px_24px_rgba(125,17,40,0.28)] hover:bg-[#610C1E] transition-colors cursor-pointer"
            >
              <span>ખોલો</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
