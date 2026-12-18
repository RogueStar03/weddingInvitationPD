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
import { JharokhaDivider } from './RoyalMotifs';
import { WatercolorPicture } from './WatercolorDecor';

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
      className="relative scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FAF3E3] via-[#F7ECDA]/70 to-[#FAF3E3]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#966B20] font-semibold">
            Destination &amp; Directions
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            The Wedding Venue
          </h2>
          <JharokhaDivider label="Ankleshwar, Gujarat" />
        </motion.div>

        {/* Supplied Watercolor Venue Mandap Pavilion Artwork */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="max-w-4xl mx-auto mb-8 sm:mb-10"
        >
          <WatercolorPicture
            webpSrc={weddingData.media.venueBannerWebpPath}
            fallbackSrc={weddingData.media.venueBannerPath}
            alt="Watercolor illustration of a floral wedding mandap pavilion with palms and lanterns"
            width={1921}
            height={819}
            imgClassName="object-contain"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-stretch">
          {/* Left: Venue Details + QR Code */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative rounded-3xl bg-[#FFFBF2] border border-[#C8963E]/55 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#58635A]/10 border border-[#58635A]/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475942] mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>Venue Hall</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#7D1128]">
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
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#7D1128] text-[#FAF3E3] hover:bg-[#610C1E] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4 text-[#F3D37A]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border border-[#C8963E]/70 text-[#7D1128] bg-[#FAF3E3] hover:bg-[#F3E6CC] transition-colors cursor-pointer"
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

            {/* Venue QR Plaque */}
            <div className="mt-8 pt-6 border-t border-[#C8963E]/30 flex items-center gap-5">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="group relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-2 bg-white border border-[#C8963E]/65 hover:scale-105 transition-transform cursor-pointer"
                aria-label="Enlarge Venue Location QR Code"
              >
                <img
                  src={weddingData.venue.qrCodePath}
                  alt="QR code for Raman Mulji Hall Google Maps location"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain rounded-lg"
                />
                <span className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#7D1128] text-[#FAF3E3] flex items-center justify-center">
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
                  className="mt-2 text-xs font-semibold text-[#7D1128] underline underline-offset-4 hover:text-[#475942] cursor-pointer"
                >
                  Enlarge QR Code
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#C8963E]/55 min-h-[340px] lg:min-h-[420px] bg-[#EFE3C8]"
          >
            {!qrModalOpen ? (
              <iframe
                title="Raman Mulji Hall Ankleshwar Location Map"
                src={`https://maps.google.com/maps?q=${weddingData.venue.embedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full min-h-[340px] lg:min-h-[420px] flex items-center justify-center bg-[#EFE3C8] text-sm font-serif italic text-[#7D1128]">
                {weddingData.venue.name}
              </div>
            )}

            <div className="pointer-events-none absolute top-4 left-4 right-4 flex justify-between items-start">
              <div className="pointer-events-auto rounded-full bg-[#FAF3E3]/95 border border-[#C8963E]/55 px-4 py-1.5 text-xs font-semibold text-[#7D1128]">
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
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged Venue QR Code"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-3xl bg-[#FAF3E3] border border-[#C8963E] p-7 text-center shadow-xl"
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
              <h4 className="mt-1 font-serif text-2xl font-bold text-[#7D1128]">
                {weddingData.venue.name}
              </h4>
              <div className="mt-4 bg-white p-4 rounded-2xl border border-[#C8963E]/50 inline-block">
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
                className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold bg-[#7D1128] text-[#FAF3E3] hover:bg-[#610C1E]"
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
