import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { CornerFiligree, JharokhaDivider, RoyalMandalaSVG } from './RoyalMotifs';

export const FamilySection: React.FC = () => {
  const { bride, groom } = weddingData.couple;

  return (
    <section
      id="families"
      className="relative scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            Kanya Paksha • Bride’s Family Invitation
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            With Love &amp; Blessings
          </h2>
          <JharokhaDivider label="Cordially Invited By" />
        </motion.div>

        {/* Unified Bride's Family Royal Host Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[32px] bg-gradient-to-br from-[#0F4C5C] via-[#0C3F4D] to-[#082B34] text-[#FAF3E3] p-8 sm:p-12 shadow-[0_24px_60px_rgba(9,50,61,0.28)] overflow-hidden border-2 border-[#C8963E]/65 text-center"
        >
          <CornerFiligree position="tl" color="#E5B95C" />
          <CornerFiligree position="tr" color="#E5B95C" />
          <CornerFiligree position="bl" color="#E5B95C" />
          <CornerFiligree position="br" color="#E5B95C" />

          <div className="pointer-events-none absolute -top-20 -right-20 opacity-12">
            <RoyalMandalaSVG className="w-64 h-64 animate-mandala-slow" color="#F3D37A" />
          </div>
          <div className="pointer-events-none absolute -bottom-20 -left-20 opacity-12">
            <RoyalMandalaSVG className="w-64 h-64 animate-mandala-reverse" color="#F3D37A" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E5B95C]/15 border border-[#E5B95C]/45 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#F3D37A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Bride’s Family Hosts
            </span>

            <div className="mt-5 font-[var(--font-serif)] text-2xl sm:text-3xl md:text-4xl font-semibold text-[#FFF4D2] leading-snug">
              Shri {bride.father}
              <span className="mx-3 text-[#E5B95C] italic font-normal">&amp;</span>
              Smt. {bride.mother}
            </div>

            <p className="mt-4 font-[var(--font-serif)] italic text-lg sm:text-xl text-[#FAF3E3]/88 leading-relaxed">
              request the honour of your gracious presence and blessings at the auspicious wedding of their beloved daughter
            </p>

            {/* Couple Union Ribbon */}
            <div className="my-7 py-5 px-6 rounded-2xl bg-[#FAF3E3]/10 border border-[#E5B95C]/40 backdrop-blur-sm">
              <div className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold gold-shimmer-light">
                {bride.name}
              </div>
              <div className="my-2 flex items-center justify-center gap-3 text-[#E5B95C]">
                <span className="h-px w-10 bg-[#E5B95C]/60" />
                <HeartHandshake className="w-5 h-5" />
                <span className="h-px w-10 bg-[#E5B95C]/60" />
              </div>
              <div className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#FAF3E3]">
                {groom.name}
              </div>
              <p className="mt-2.5 text-xs sm:text-sm tracking-wide text-[#F3D37A]/90">
                Son of Shri {groom.father} &amp; Smt. {groom.mother}
              </p>
            </div>

            <p className="font-[var(--font-serif)] italic text-base sm:text-lg text-[#FAF3E3]/80">
              “Your presence, laughter, and warm blessings will make our daughter’s special days truly unforgettable.”
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
