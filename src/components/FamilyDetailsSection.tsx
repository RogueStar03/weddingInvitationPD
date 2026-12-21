import React from 'react';
import { motion } from 'framer-motion';
import { FamilyPair, weddingData } from '../data/wedding';
import { JharokhaDivider } from './RoyalMotifs';

const NamePairGrid: React.FC<{ pairs: FamilyPair[] }> = ({ pairs }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-center md:text-left">
    {pairs.map((pair, idx) => (
      <React.Fragment key={`${pair.left}-${idx}`}>
        <p className="font-serif text-sm sm:text-base text-[#3B241C] md:text-right md:pr-2">
          {pair.left}
        </p>
        <p className="font-serif text-sm sm:text-base text-[#3B241C] md:text-left md:pl-2 pb-2 md:pb-0 border-b border-[#C8963E]/20 md:border-b-0 last:border-b-0">
          {pair.right}
        </p>
      </React.Fragment>
    ))}
  </div>
);

export const FamilyDetailsSection: React.FC = () => {
  const { mosaal, mithoTahuko } = weddingData;

  return (
    <section
      id="family-directory"
      className="relative scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FAF3E3] via-[#F7ECDA]/65 to-[#FAF3E3] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* હરખના હૈયે આવકારતા મોસાળ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl bg-[#FFFBF2] border border-[#C8963E]/50 p-6 sm:p-9 text-center"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#7D1128]">
            {mosaal.title}
          </h2>
          <JharokhaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-[#5C3A28] max-w-2xl mx-auto leading-relaxed mb-6">
            {mosaal.verse}
          </p>
          <NamePairGrid pairs={mosaal.pairs} />
        </motion.div>

        {/* મીઠો ટહુકો */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl bg-gradient-to-b from-[#FDF5E2] to-[#FFFBF2] border border-[#D99B38]/45 p-6 sm:p-9 text-center"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#7D1128]">
            {mithoTahuko.title}
          </h2>
          <JharokhaDivider className="my-4" />
          <div className="max-w-2xl mx-auto space-y-5">
            <p className="font-serif text-base sm:text-lg text-[#3B241C] leading-relaxed">
              {mithoTahuko.abhishek}
            </p>
            <div className="h-px w-24 mx-auto bg-[#C8963E]/45" />
            <p className="font-serif text-base sm:text-lg text-[#4E3629] leading-relaxed">
              {mithoTahuko.kids}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
