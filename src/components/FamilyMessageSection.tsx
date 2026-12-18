import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { FloralLetterFrame } from './WatercolorDecor';

export const FamilyMessageSection: React.FC = () => {
  const { bride, groom } = weddingData.couple;

  return (
    <section
      id="messages"
      className="relative scroll-mt-20 py-14 sm:py-20 px-3 sm:px-6 bg-[#FAF3E3] overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto"
      >
        <FloralLetterFrame>
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#966B20] font-semibold">
              With Warmth &amp; Gratitude
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#7D1128]">
              A Message from Our Families
            </h2>

            <div className="mt-5 space-y-4 font-serif text-lg sm:text-xl text-[#4E3629] leading-relaxed">
              <p>
                We are truly delighted to share this joyous occasion with our cherished family and friends. Your gracious presence, laughter, and heartfelt blessings mean the world to us as{' '}
                <span className="font-semibold text-[#7D1128]">
                  {bride.name}
                </span>{' '}
                &amp;{' '}
                <span className="font-semibold text-[#7D1128]">
                  {groom.name}
                </span>{' '}
                begin their new journey together.
              </p>
              <p className="italic text-[#6B4B3B] text-base sm:text-lg">
                We look forward to welcoming you warmly to Ankleshwar and celebrating every auspicious moment by your side.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#C8963E]/30 space-y-1">
              <p className="font-serif text-base sm:text-lg font-semibold text-[#7D1128]">
                — With love, The Kayasth Families
              </p>
              <p className="text-xs sm:text-sm text-[#5C3A28]">
                Shri {bride.father} &amp; Smt. {bride.mother} • Shri {groom.father} &amp; Smt. {groom.mother}
              </p>
            </div>
          </div>
        </FloralLetterFrame>
      </motion.div>
    </section>
  );
};
