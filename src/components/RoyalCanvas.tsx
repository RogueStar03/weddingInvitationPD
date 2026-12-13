import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  kind: 'marigold' | 'rose' | 'sparkle';
  alpha: number;
  swayOffset: number;
}

export const RoyalCanvas: React.FC<{ burstKey: number }> = ({ burstKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const makeParticle = (startTop = false): Particle => {
      const r = Math.random();
      const kind: Particle['kind'] =
        r < 0.42 ? 'marigold' : r < 0.72 ? 'rose' : 'sparkle';
      return {
        x: Math.random() * width,
        y: startTop ? -20 - Math.random() * 60 : Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: kind === 'sparkle' ? 0.25 + Math.random() * 0.45 : 0.45 + Math.random() * 0.85,
        size: kind === 'sparkle' ? 2 + Math.random() * 2.5 : 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        kind,
        alpha: kind === 'sparkle' ? 0.45 + Math.random() * 0.45 : 0.5 + Math.random() * 0.35,
        swayOffset: Math.random() * Math.PI * 2,
      };
    };

    const count = Math.min(34, Math.max(18, Math.floor(width / 48)));
    particlesRef.current = Array.from({ length: count }, () => makeParticle(false));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let tick = 0;
    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.x += p.vx + Math.sin(tick * 1.4 + p.swayOffset) * 0.32;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          // Keep base pool bounded if bursts added extra particles
          if (particlesRef.current.length > count) {
            particlesRef.current.splice(i, 1);
            i--;
            continue;
          }
          particlesRef.current[i] = makeParticle(true);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;

        if (p.kind === 'sparkle') {
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.2);
          glow.addColorStop(0, 'rgba(255, 240, 175, 1)');
          glow.addColorStop(0.5, 'rgba(200, 150, 62, 0.55)');
          glow.addColorStop(1, 'rgba(200, 150, 62, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'marigold') {
          ctx.fillStyle = '#E69A28';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#F6C253';
          ctx.beginPath();
          ctx.ellipse(-p.size * 0.15, -p.size * 0.1, p.size * 0.55, p.size * 0.25, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Rose petal
          ctx.fillStyle = '#A81C3B';
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.7);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.5,
            p.size * 0.85,
            p.size * 0.7,
            0,
            p.size * 0.75
          );
          ctx.bezierCurveTo(
            -p.size * 0.85,
            p.size * 0.7,
            -p.size * 0.9,
            -p.size * 0.5,
            0,
            -p.size * 0.7
          );
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Trigger celebratory shower when burstKey increments
  useEffect(() => {
    if (burstKey === 0) return;
    const width = window.innerWidth;
    for (let i = 0; i < 36; i++) {
      const r = Math.random();
      particlesRef.current.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: -15 - Math.random() * 90,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 1.5 + Math.random() * 2.2,
        size: r < 0.35 ? 3 + Math.random() * 2.5 : 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        kind: r < 0.45 ? 'marigold' : r < 0.78 ? 'rose' : 'sparkle',
        alpha: 0.85,
        swayOffset: Math.random() * Math.PI * 2,
      });
    }
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    />
  );
};
