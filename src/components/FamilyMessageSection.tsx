import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { FloralLetterFrame } from './WatercolorDecor';

export const FamilyMessageSection: React.FC = () => {
  const { blessingPoem } = weddingData;

  return (
    <section
      id="messages"
      className="relative scroll-mt-20 py-6 sm:py-9 px-3 sm:px-6 bg-[#FAF3E3] overflow-hidden"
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
            <h2 className="font-serif text-lg sm:text-2xl md:text-3xl font-bold text-[#7D1128] leading-snug">
              ॥ આશીર્વચન તને વ્હાલી દિકરી...{' '}
              <span className="whitespace-nowrap">પ્રિયાંશી... ॥</span>
            </h2>

            <div className="mt-4 sm:mt-5 space-y-1.5 font-serif text-[13.5px] sm:text-lg text-[#4E3629] leading-relaxed">
              {blessingPoem.stanza1.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="my-4 sm:my-5 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#C8963E]/50" />
              <span className="text-[#C8963E] text-sm">❖</span>
              <span className="h-px w-12 bg-[#C8963E]/50" />
            </div>

            <div className="space-y-1.5 font-serif text-[13.5px] sm:text-lg text-[#4E3629] leading-relaxed">
              {blessingPoem.stanza2.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-5 sm:mt-6 pt-4 border-t border-[#C8963E]/30">
              <p className="font-serif text-base sm:text-lg font-bold text-[#7D1128]">
                {blessingPoem.signature}
              </p>
            </div>
          </div>
        </FloralLetterFrame>
      </motion.div>
    </section>
  );
};
