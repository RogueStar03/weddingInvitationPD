import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Maximize2,
  QrCode,
  X,
} from 'lucide-react';
import { weddingData } from '../data/wedding';
import { CornerFiligree, JharokhaDivider } from './RoyalMotifs';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const handleCopyAddress = async () => {
    const full = `${weddingData.venue.name}, ${weddingData.venue.address}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="relative scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-transparent via-[#F3E6CC]/65 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            Destination &amp; Directions
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            The Wedding Venue
          </h2>
          <JharokhaDivider label="Ankleshwar, Gujarat" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Venue Card + QR Plaque */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 relative rounded-3xl bg-[#FAF3E3] border-2 border-[#C8963E]/65 p-7 sm:p-8 shadow-[0_20px_50px_rgba(43,24,16,0.1)] flex flex-col justify-between overflow-hidden"
          >
            <CornerFiligree position="tl" color="#C8963E" />
            <CornerFiligree position="br" color="#C8963E" />

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F4C5C]/10 border border-[#0F4C5C]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F4C5C] mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>Venue Hall</span>
              </div>

              <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#7D1128]">
                {weddingData.venue.name}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#462E22] leading-relaxed">
                {weddingData.venue.address}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={weddingData.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#0F4C5C] text-[#FAF3E3] hover:bg-[#09323D] transition-colors shadow-md"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4 text-[#F3D37A]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border border-[#C8963E] text-[#7D1128] bg-[#FAF3E3] hover:bg-[#F3E6CC] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Authentic Venue QR Plaque */}
            <div className="mt-8 pt-6 border-t border-[#C8963E]/35 flex items-center gap-5">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="group relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-2 bg-white border-2 border-[#C8963E] shadow-md hover:scale-105 transition-transform cursor-pointer"
                aria-label="Enlarge Venue Location QR Code"
              >
                <img
                  src={weddingData.venue.qrCodePath}
                  alt="QR code for Raman Mulji Hall Google Maps location"
                  className="w-full h-full object-contain rounded-lg"
                />
                <span className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#7D1128] text-[#FAF3E3] flex items-center justify-center shadow">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </button>

              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#966B20]">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Scan for Navigation</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#5C3A28] leading-snug">
                  Scan this QR code with your phone camera for instant turn-by-turn directions to the hall.
                </p>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  className="mt-2 text-xs font-semibold text-[#7D1128] underline underline-offset-4 hover:text-[#0F4C5C] cursor-pointer"
                >
                  Enlarge QR Code
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Embedded Map Frame */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden border-2 border-[#C8963E]/65 shadow-[0_20px_50px_rgba(43,24,16,0.12)] min-h-[360px] lg:min-h-[440px] bg-[#EFE3C8]"
          >
            {!qrModalOpen ? (
              <iframe
                title="Raman Mulji Hall Ankleshwar Location Map"
                src={`https://maps.google.com/maps?q=${weddingData.venue.embedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[360px] lg:min-h-[440px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full min-h-[360px] lg:min-h-[440px] flex items-center justify-center bg-[#EFE3C8] text-sm font-[var(--font-serif)] italic text-[#7D1128]">
                {weddingData.venue.name}
              </div>
            )}
            {/* Floating Map Ribbon */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 flex justify-between items-start">
              <div className="pointer-events-auto rounded-full bg-[#FAF3E3]/95 backdrop-blur-sm border border-[#C8963E]/60 px-4 py-1.5 shadow-md text-xs font-semibold text-[#7D1128]">
                Raman Mulji Hall • Bharuchi Naka, Hansot Rd
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enlarged QR Modal */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQrModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged Venue QR Code"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-3xl bg-[#FAF3E3] border-2 border-[#C8963E] p-7 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#7D1128]/10 text-[#7D1128] flex items-center justify-center hover:bg-[#7D1128] hover:text-[#FAF3E3] transition-colors cursor-pointer"
                aria-label="Close QR Modal"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs uppercase tracking-[0.24em] text-[#966B20] font-semibold">
                Scan To Navigate
              </p>
              <h4 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[#7D1128]">
                {weddingData.venue.name}
              </h4>
              <div className="mt-4 bg-white p-4 rounded-2xl border border-[#C8963E]/50 inline-block shadow-inner">
                <img
                  src={weddingData.venue.qrCodePath}
                  alt="Large QR code for Raman Mulji Hall"
                  className="w-56 h-56 object-contain"
                />
              </div>
              <p className="mt-4 text-xs text-[#5C3A28]">
                {weddingData.venue.address}
              </p>
              <a
                href={weddingData.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold bg-[#0F4C5C] text-[#FAF3E3] hover:bg-[#09323D]"
              >
                <span>Open Maps Link Directly</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
