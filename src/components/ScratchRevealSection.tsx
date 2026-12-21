import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarHeart, Download, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { downloadSessionIcs } from '../utils/calendar';
import { JharokhaDivider } from './RoyalMotifs';

interface ScratchRevealSectionProps {
  onCelebrate: () => void;
}

export const ScratchRevealSection: React.FC<ScratchRevealSectionProps> = ({
  onCelebrate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [scratchHintVisible, setScratchHintVisible] = useState(true);

  const weddingDay = weddingData.days[1];
  const weddingSession =
    weddingDay.sessions.find((s) => s.id === 'hast-melap') ??
    weddingDay.sessions[0];

  // Draw metallic crimson & antique gold glitter heart foil onto canvas
  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 300;
    const h = 276;
    canvas.width = w;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);

    // Clip to the exact symmetric heart path matching the underlying SVG plaque
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(150, 243);
    ctx.bezierCurveTo(24, 171, 6, 77, 78, 39);
    ctx.bezierCurveTo(123, 16, 150, 55, 150, 74);
    ctx.bezierCurveTo(150, 55, 177, 16, 222, 39);
    ctx.bezierCurveTo(294, 77, 276, 171, 150, 243);
    ctx.closePath();
    ctx.clip();

    // Royal gold + crimson shimmer base
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#966B20');
    grad.addColorStop(0.35, '#E5B95C');
    grad.addColorStop(0.65, '#C8963E');
    grad.addColorStop(1, '#7D1128');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Metallic glitter speckles
    for (let i = 0; i < 950; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      const r = 0.8 + Math.random() * 2.1;
      const pick = Math.random();
      ctx.fillStyle =
        pick < 0.45
          ? 'rgba(255, 244, 210, 0.72)'
          : pick < 0.75
            ? 'rgba(125, 17, 40, 0.35)'
            : 'rgba(255, 210, 120, 0.6)';
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center prompt on foil
    const drawLabel = () => {
      ctx.fillStyle = 'rgba(43, 24, 16, 0.86)';
      ctx.font = '700 18px "Noto Serif Gujarati", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('સ્ક્રૅચ કરો', w / 2, h * 0.49);
      ctx.font = '600 15px "Noto Serif Gujarati", serif';
      ctx.fillText('શુભ તારીખ', w / 2, h * 0.6);
    };
    drawLabel();

    ctx.restore();
  }, [revealed]);

  const checkCompletion = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let totalInside = 0;
    let cleared = 0;

    for (let y = 24; y < height - 24; y += 6) {
      for (let x = 24; x < width - 24; x += 6) {
        const idx = (y * width + x) * 4;
        const alpha = data[idx + 3];
        if (alpha > 0) {
          totalInside++;
        } else {
          cleared++;
        }
      }
    }

    const ratio = cleared / Math.max(1, totalInside + cleared);
    if (ratio >= 0.42) {
      triggerReveal();
    }
  };

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    setScratchHintVisible(false);
    onCelebrate();
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    if (scratchHintVisible) setScratchHintVisible(false);

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const brush = ctx.createRadialGradient(x, y, 4, x, y, 26);
    brush.addColorStop(0, 'rgba(0,0,0,1)');
    brush.addColorStop(0.7, 'rgba(0,0,0,0.92)');
    brush.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  return (
    <section
      id="save-the-date"
      className="relative scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs sm:text-sm tracking-[0.06em] text-[#966B20] font-semibold">
            {revealed ? 'નવા જીવનની શરૂઆત' : 'સ્નેહસભર યાદગીરી'}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#7D1128]">
            {revealed ? 'શુભ તારીખ' : 'તારીખ જાણવા સ્ક્રૅચ કરો'}
          </h2>
          <JharokhaDivider
            label={revealed ? '26 જાન્યુઆરી 2027' : 'શુભ લગ્ન તારીખ જુઓ'}
          />
        </motion.div>

        {/* Heart Card Container */}
        <div className="relative mt-4 mx-auto w-[300px] h-[276px] flex items-center justify-center select-none">
          {/* Revealed Heart Plaque Underneath */}
          <svg
            viewBox="0 0 300 276"
            className="absolute inset-0 w-full h-full drop-shadow-[0_14px_30px_rgba(125,17,40,0.14)]"
            aria-hidden="true"
          >
            <path
              d="M150 243 C24 171, 6 77, 78 39 C123 16, 150 55, 150 74 C150 55, 177 16, 222 39 C294 77, 276 171, 150 243 Z"
              fill="#FAF3E3"
              stroke="#C8963E"
              strokeWidth="2.5"
            />
            <path
              d="M150 233 C34 166, 16 82, 82 47 C121 26, 150 61, 150 79 C150 61, 179 26, 218 47 C284 82, 266 166, 150 233 Z"
              fill="none"
              stroke="#7D1128"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Revealed Text Content Inside Heart */}
          <div className="relative z-10 px-8 pt-2 text-center">
            <span className="text-[11px] text-[#966B20] font-semibold">
              તારીખ સાચવી રાખો
            </span>
            <p className="mt-1 font-serif text-2xl font-bold text-[#7D1128] leading-tight">
              26 જાન્યુ. 2027
            </p>
            <p className="text-xs font-medium text-[#0F4C5C] mt-1">
              મંગળવાર • સાંજે શુભ વિવાહ
            </p>
            <p className="text-xs text-[#5C3A28] mt-1">
              {weddingData.venue.cityGu}
            </p>
          </div>

          {/* Scratchable Foil Canvas */}
          <AnimatePresence>
            {!revealed && (
              <motion.canvas
                ref={canvasRef}
                exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.45 } }}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current) return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  checkCompletion();
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                }}
                className="absolute inset-0 z-20 w-[300px] h-[276px] cursor-crosshair touch-none"
                aria-label="શુભ લગ્ન તારીખ જોવા માટે સોનેરી હૃદયને ઘસો"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Helper / Revealed Muhurat Card & Save the Date CTA */}
        <div className="mt-5 flex flex-col items-center gap-5">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="scratch-hint"
                exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                <span className="text-xs sm:text-sm text-[#5C3A28] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8963E]" />
                  {scratchHintVisible
                    ? 'આંગળી કે કર્સરથી સોનેરી હૃદયને ઘસો'
                    : 'સંપૂર્ણ તારીખ જોવા ઘસતા રહો...'}
                </span>
                <button
                  type="button"
                  onClick={triggerReveal}
                  className="text-xs sm:text-sm font-semibold text-[#7D1128] underline underline-offset-4 hover:text-[#0F4C5C] cursor-pointer"
                >
                  અથવા અહીં ટૅપ કરો
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed-details"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
                className="w-full max-w-2xl flex flex-col items-center gap-5"
              >
                {/* Formatted Muhurat & Invitation Blessing Plaque */}
                <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#FFFBF2] to-[#FBF3E4] border border-[#C8963E]/60 px-6 sm:px-9 py-6 sm:py-8 shadow-[0_14px_34px_rgba(125,17,40,0.08)]">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#7D1128]/8 border border-[#C8963E]/50 px-4 py-1 text-xs sm:text-sm font-semibold text-[#7D1128] mb-4">
                    <Sparkles className="w-3.5 h-3.5 text-[#C8963E]" />
                    <span>સંવત 2083 • પોષ વદ પાંચમ • 26/01/2027</span>
                  </div>

                  <p className="font-serif text-base sm:text-lg md:text-[1.16rem] text-[#3B241C] leading-[1.9]">
                    સંવત 2083 ના પોષ વદ પાંચમને{' '}
                    <span className="font-semibold text-[#7D1128]">
                      મંગળવાર તા. 26/01/2027
                    </span>{' '}
                    ના શુભ દિને વેદાંતધ્વનીના ગુંજનમાં સપ્તતદીના ફેરા ફરી અગ્નિદેવની સાક્ષીએ દાંપત્ય જીવન સુત્રના બંધનમાં બંધાશે.
                  </p>

                  <div
                    className="my-5 flex items-center justify-center gap-3"
                    aria-hidden="true"
                  >
                    <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#C8963E]/65" />
                    <span className="text-[#C8963E] text-sm">❖</span>
                    <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#C8963E]/65" />
                  </div>

                  <p className="font-serif text-base sm:text-lg font-medium text-[#7D1128] leading-[1.85]">
                    “આ નવદંપતિને અંતરના આશીર્વાદ આપી અમારો આનંદ વધારવા આપની ઉપસ્થિતિ અમારા આંગણંનું આભુષણ બની રહેશે.”
                  </p>
                </div>

                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  type="button"
                  onClick={() =>
                    downloadSessionIcs(weddingDay.date, weddingSession)
                  }
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold bg-[#7D1128] text-[#FAF3E3] hover:bg-[#610C1E] transition-colors cursor-pointer"
                >
                  <CalendarHeart className="w-4 h-4 text-[#F3D37A]" />
                  <span>કૅલેન્ડરમાં ઉમેરો</span>
                  <Download className="w-3.5 h-3.5 opacity-80" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
