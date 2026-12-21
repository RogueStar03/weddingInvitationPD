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
      className="relative scroll-mt-20 py-8 sm:py-11 px-4 sm:px-6 overflow-hidden bg-[#FAF3E3]"
    >
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6 sm:mb-8"
        >
          <p className="text-xs sm:text-sm tracking-[0.06em] text-[#966B20] font-semibold">
            કન્યા પક્ષ • સ્નેહ અને આશીર્વાદ સાથે
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            અમારા પરિવારો
          </h2>
          <JharokhaDivider label="સ્નેહભર્યું નિમંત્રણ" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Couple Photograph Framed Inside the Ornamental Floral Arch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <CouplePortraitArch />
            <p className="mt-3 text-center font-serif text-base sm:text-lg text-[#6B4B3B]">
              “આશીર્વાદ અને સ્નેહ સાથે નવા જીવનની શરૂઆત”
            </p>
          </motion.div>

          {/* Letter-like Family Invitation Composition on Existing Ivory Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="order-1 lg:order-2 lg:col-span-7 relative px-4 sm:px-8 py-6 sm:py-8 text-center"
          >
            {/* Subtle antique-gold edge rules leaving the center uncluttered */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border-y border-[#C8963E]/35 sm:border sm:border-[#C8963E]/35 rounded-2xl"
            />

            <div className="relative z-10 max-w-xl mx-auto">
              <p className="font-serif text-base sm:text-lg text-[#5C3A28] leading-relaxed">
                અમારા કુળદેવી શ્રી નવદુર્ગા માતાજીની અસીમ કૃપાથી અને વડીલોના આશીર્વાદથી,
              </p>

              {/* Bride's Family Hosts */}
              <div className="mt-5">
                <p className="text-xs tracking-[0.06em] text-[#966B20] font-semibold">
                  કન્યાના માતા-પિતા
                </p>
                <div className="mt-1.5 font-serif text-lg sm:text-[1.4rem] font-semibold text-[#7D1128] leading-snug space-y-0.5">
                  <p>શ્રી {bride.father}</p>
                  <p className="text-sm sm:text-base text-[#9E7843] font-normal">
                    તથા
                  </p>
                  <p>અ.સૌ. {bride.mother}</p>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-[#4E3629] leading-relaxed">
                  ની લાડકવાયી સુપુત્રીના શુભ લગ્ન પ્રસંગે આપ સૌને ભાવભર્યું નિમંત્રણ છે
                </p>
              </div>

              {/* Couple Lockup */}
              <div className="my-5 flex items-center justify-center gap-2.5 sm:gap-4">
                <span className="h-px w-6 sm:w-12 bg-gradient-to-r from-transparent to-[#C8963E]/65 shrink-0" />
                <div className="font-serif text-lg sm:text-2xl md:text-[1.75rem] font-bold text-[#7D1128] whitespace-nowrap">
                  {bride.displayTitle}
                  <span className="mx-1.5 sm:mx-2.5 font-normal text-[#9E7843]">
                    &amp;
                  </span>
                  {groom.displayTitle}
                </div>
                <span className="h-px w-6 sm:w-12 bg-gradient-to-l from-transparent to-[#C8963E]/65 shrink-0" />
              </div>

              {/* Groom's Family */}
              <div>
                <p className="text-xs tracking-[0.06em] text-[#966B20] font-semibold">
                  વરરાજાના માતા-પિતા ({groom.city})
                </p>
                <div className="mt-1.5 font-serif text-lg sm:text-[1.4rem] font-semibold text-[#7D1128] leading-snug space-y-0.5">
                  <p>શ્રી {groom.father}</p>
                  <p className="text-sm sm:text-base text-[#9E7843] font-normal">
                    તથા
                  </p>
                  <p>અ.સૌ. {groom.mother}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
