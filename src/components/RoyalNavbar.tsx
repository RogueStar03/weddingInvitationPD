import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

interface RoyalNavbarProps {
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: '#families', label: 'Families' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#events', label: 'Ceremonies' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export const RoyalNavbar: React.FC<RoyalNavbarProps> = ({
  musicPlaying,
  onToggleMusic,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* Golden Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="h-1 origin-left bg-gradient-to-r from-[#C8963E] via-[#F3D37A] to-[#7D1128]"
      />

      <div className="bg-[#FAF3E3]/82 backdrop-blur-md border-b border-[#C8963E]/35 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 group"
            aria-label="Back to top"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7D1128] to-[#4B0715] border border-[#E5B95C] flex items-center justify-center shadow-sm">
              <span className="font-[var(--font-display)] text-xs font-bold text-[#F3D37A]">
                P&amp;D
              </span>
            </div>
            <span className="hidden sm:inline font-[var(--font-serif)] text-lg font-semibold text-[#7D1128] group-hover:text-[#0F4C5C] transition-colors">
              Priyanshi &amp; Darshit
            </span>
          </a>

          <nav
            aria-label="Invitation sections"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C3A28] hover:text-[#7D1128] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={
                musicPlaying ? 'Mute music' : 'Play music'
              }
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                musicPlaying
                  ? 'bg-[#7D1128] text-[#FFF4D2] border-[#C8963E]'
                  : 'bg-[#FAF3E3] text-[#7D1128] border-[#C8963E]/65 hover:bg-[#F3E6CC]'
              }`}
            >
              {musicPlaying ? (
                <>
                  <Music className="w-3.5 h-3.5 text-[#F3D37A] animate-pulse" />
                  <span className="hidden sm:inline">Music On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Music Off</span>
                </>
              )}
            </button>

            <a
              href="#rsvp"
              className="md:hidden inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold bg-[#7D1128] text-[#FAF3E3]"
            >
              RSVP
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
