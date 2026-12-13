import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { AnimatedDiya, RoyalMandalaSVG } from './RoyalMotifs';

export const FooterSection: React.FC<{ onReplayEntrance: () => void }> = ({
  onReplayEntrance,
}) => (
  <footer className="relative bg-gradient-to-b from-[#4E0817] to-[#2F040D] text-[#FAF3E3] py-14 px-4 sm:px-6 overflow-hidden border-t-2 border-[#C8963E]/70">
    <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 opacity-10">
      <RoyalMandalaSVG className="w-80 h-80" color="#F3D37A" />
    </div>

    <div className="relative z-10 max-w-4xl mx-auto text-center">
      <div className="flex items-center justify-center gap-4 mb-3">
        <AnimatedDiya className="w-9 h-11" />
        <p className="font-[var(--font-devanagari)] text-lg text-[#F3D37A]">
          ॥ शुभ विवाह ॥
        </p>
        <AnimatedDiya className="w-9 h-11" />
      </div>

      <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold gold-shimmer-light">
        Priyanshi &amp; Darshit
      </h2>
      <p className="mt-2 font-[var(--font-serif)] italic text-lg text-[#FAF3E3]/85">
        With warm regards from Shri Sanjaykumar &amp; Smt. Pratimaben Kayasth &amp; Family
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#E5B95C]/85">
        25th – 26th January 2027 • Raman Mulji Hall, Ankleshwar
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold border border-[#E5B95C]/60 text-[#FFF4D2] hover:bg-[#E5B95C]/15 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F3D37A]" />
          Back to Top
        </a>
        <button
          type="button"
          onClick={onReplayEntrance}
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold bg-[#E5B95C]/20 border border-[#E5B95C]/60 text-[#FFF4D2] hover:bg-[#E5B95C]/30 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#F3D37A]" />
          Replay Curtain Reveal
        </button>
      </div>
    </div>
  </footer>
);
