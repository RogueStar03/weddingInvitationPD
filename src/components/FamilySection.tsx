import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { JharokhaDivider } from './RoyalMotifs';
import { CouplePortraitArch } from './WatercolorDecor';

export const FamilySection: React.FC = () => {
  const { bride, groom } = weddingData.couple;

  return (
    <section
      id="families"
      className="relative scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 overflow-hidden bg-[#FAF3E3]"
    >
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#966B20] font-semibold">
            Kanya Paksha • With Love &amp; Blessings
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            Our Families
          </h2>
          <JharokhaDivider label="Cordially Invited By" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Couple Photograph Framed Inside the Ornamental Floral Arch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <CouplePortraitArch />
            <p className="mt-3 text-center font-serif italic text-base sm:text-lg text-[#6B4B3B]">
              “Forever begins with blessings &amp; grace”
            </p>
          </motion.div>

          {/* Letter-like Family Invitation Composition on Existing Ivory Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="lg:col-span-7 relative px-4 sm:px-8 py-6 sm:py-8 text-center"
          >
            {/* Subtle antique-gold edge rules leaving the center uncluttered */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border-y border-[#C8963E]/35 sm:border border-[#C8963E]/35 rounded-2xl"
            />

            <div className="relative z-10 max-w-xl mx-auto">
              <p className="font-serif italic text-lg sm:text-xl text-[#5C3A28] leading-relaxed">
                With the divine grace of the Almighty and the blessings of our elders,
              </p>

              {/* Bride's Family Hosts */}
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#966B20] font-semibold">
                  Bride’s Parents
                </p>
                <p className="mt-1.5 font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#7D1128] leading-snug">
                  Shri {bride.father}
                  <span className="mx-2 text-[#9E7843] italic font-normal">&amp;</span>
                  Smt. {bride.mother}
                </p>
                <p className="mt-2 text-sm sm:text-base text-[#4E3629] leading-relaxed">
                  cordially invite you to celebrate the auspicious wedding of their beloved daughter
                </p>
              </div>

              {/* Couple Lockup */}
              <div className="my-6 flex items-center justify-center gap-3 sm:gap-4">
                <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C8963E]/65" />
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#7D1128]">
                  {bride.name}
                  <span className="mx-2.5 italic font-normal text-[#9E7843]">&amp;</span>
                  {groom.name}
                </div>
                <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C8963E]/65" />
              </div>

              {/* Groom's Family */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#58635A] font-semibold">
                  Groom’s Parents
                </p>
                <p className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#3B241C] leading-snug">
                  Shri {groom.father}
                  <span className="mx-2 text-[#9E7843] italic font-normal">&amp;</span>
                  Smt. {groom.mother}
                </p>
              </div>

              <p className="mt-6 pt-5 border-t border-[#C8963E]/25 font-serif italic text-base sm:text-lg text-[#6B4B3B]">
                “Your presence, warmth, and blessings will make this sacred celebration truly memorable.”
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
