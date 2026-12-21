import React from 'react';
import { Phone, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { AnimatedDiya } from './RoyalMotifs';
import { WatercolorPicture } from './WatercolorDecor';

export const FooterSection: React.FC = () => {
  const { bride, groom } = weddingData.couple;

  return (
    <footer className="relative bg-gradient-to-b from-[#6C0F23] to-[#480715] text-[#FAF3E3] pt-10 pb-14 px-4 sm:px-6 overflow-hidden border-t border-[#C8963E]/55">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Supplied Lotus Garland Ornament */}
        <WatercolorPicture
          webpSrc={weddingData.media.countdownBottomWebpPath}
          fallbackSrc={weddingData.media.countdownBottomPath}
          alt=""
          width={1942}
          height={295}
          decorative
          className="w-full max-w-xl mx-auto mb-6 opacity-85"
        />

        <div className="flex items-center justify-center gap-4 mb-2">
          <AnimatedDiya className="w-8 h-10" />
          <p className="font-serif text-base sm:text-lg text-[#F3D37A]">
            ॥ શુભ વિવાહ ॥
          </p>
          <AnimatedDiya className="w-8 h-10" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FFF4D2]">
          {bride.name}{' '}
          <span className="font-normal text-[#E5B95C]">&amp;</span>{' '}
          {groom.name}
        </h2>

        <p className="mt-2 font-serif text-base sm:text-lg text-[#FAF3E3]/88">
          અમારા આ શુભ પ્રસંગે પધારી શોભા વધારવા બદલ આપનો હૃદયપૂર્વક આભાર!
        </p>

        <p className="mt-1.5 text-xs sm:text-sm text-[#E5B95C]/90">
          25 – 26 જાન્યુઆરી 2027 • {weddingData.venue.nameGu}
        </p>

        <p className="mt-2 inline-flex items-center justify-center gap-2 text-xs text-[#FAF3E3]/80">
          <Phone className="w-3.5 h-3.5 text-[#F3D37A]" />
          <span>{weddingData.residence.phones.join(' / ')}</span>
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold border border-[#E5B95C]/60 text-[#FFF4D2] hover:bg-[#E5B95C]/15 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F3D37A]" />
            ઉપર જાઓ
          </a>
        </div>
      </div>
    </footer>
  );
};
