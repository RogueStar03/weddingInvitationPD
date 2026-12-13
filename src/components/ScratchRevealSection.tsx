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
    weddingDay.sessions.find((s) => s.name === 'Wedding') ??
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
    ctx.fillStyle = 'rgba(43, 24, 16, 0.78)';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, h * 0.5);
    ctx.font = 'italic 15px "Cormorant Garamond", serif';
    ctx.fillText('Save the Date', w / 2, h * 0.6);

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

    // Sample every 6th pixel for fast, smooth performance
    for (let y = 24; y < height - 24; y += 6) {
      for (let x = 24; x < width - 24; x += 6) {
        const idx = (y * width + x) * 4;
        const alpha = data[idx + 3];
        // Count pixels that were originally part of the heart center region
        if (alpha > 0) {
          totalInside++;
        } else {
          cleared++;
        }
      }
    }

    // Estimate scratched ratio inside center bounding box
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
          <p className="text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            {revealed ? 'Our Forever Begins' : 'Interactive Keepsake'}
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#7D1128]">
            {revealed ? 'Date Revealed!' : 'Scratch to Reveal'}
          </h2>
          <JharokhaDivider
            label={revealed ? '26th January 2027' : 'Unveil The Auspicious Date'}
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
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#966B20] font-semibold">
              Save The Date
            </span>
            <p className="mt-1 font-[var(--font-serif)] text-2xl font-bold text-[#7D1128] leading-tight">
              26th Jan 2027
            </p>
            <p className="text-xs font-medium text-[#0F4C5C] mt-0.5">
              Tuesday • Evening Vivah
            </p>
            <p className="text-[11px] text-[#5C3A28] mt-1">
              Ankleshwar, Gujarat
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
                aria-label="Scratchable gold heart to reveal the wedding date"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Helper / Save the Date CTA */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {!revealed ? (
            <>
              <span className="text-xs text-[#5C3A28] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C8963E]" />
                {scratchHintVisible
                  ? 'Rub the golden heart with your finger or cursor'
                  : 'Keep scratching to reveal the full date...'}
              </span>
              <button
                type="button"
                onClick={triggerReveal}
                className="text-xs font-semibold text-[#7D1128] underline underline-offset-4 hover:text-[#0F4C5C] cursor-pointer"
              >
                Or tap to reveal
              </button>
            </>
          ) : (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              type="button"
              onClick={() => downloadSessionIcs(weddingDay.date, weddingSession)}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold bg-[#0F4C5C] text-[#FAF3E3] shadow-lg hover:bg-[#09323D] transition-colors cursor-pointer"
            >
              <CalendarHeart className="w-4 h-4 text-[#F3D37A]" />
              <span>Save the Date</span>
              <Download className="w-3.5 h-3.5 opacity-80" />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
};
