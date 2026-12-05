import React, { useEffect, useRef, useState } from 'react';
import { LANDING_MEDIA } from './landingCopy';

/**
 * Full-bleed animated bird background graded into SmritiSaathi's original
 * deep navy (#002045) with Mind Gold (#F8BC4B) & Safety Orange (#FF6321) highlights
 * and a 2,048-dot interactive halftone cursor lens.
 */
export const HalftoneBirdHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    targetX: number;
    targetY: number;
  }>({
    x: 0.7,
    y: 0.45,
    targetX: 0.7,
    targetY: 0.45,
    active: false,
  });

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(320, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onWindowPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = Math.min(0.96, Math.max(0.04, (e.clientX - rect.left) / rect.width));
      const ny = Math.min(0.94, Math.max(0.06, (e.clientY - rect.top) / rect.height));
      pointerRef.current.active = true;
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
    };

    const onWindowPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    document.addEventListener('mouseleave', onWindowPointerLeave);

    const drawFrame = (timeMs: number) => {
      const cols = width < 520 ? 32 : 64;
      const rows = width < 520 ? 20 : 32;

      const p = pointerRef.current;
      if (!p.active && !reducedMotion) {
        const t = timeMs * 0.0005;
        p.targetX = 0.68 + Math.cos(t) * 0.12;
        p.targetY = 0.44 + Math.sin(t * 1.35) * 0.1;
      }
      p.x += (p.targetX - p.x) * 0.14;
      p.y += (p.targetY - p.y) * 0.14;

      ctx.clearRect(0, 0, width, height);

      const cellW = width / cols;
      const cellH = height / rows;
      const lensCenterX = p.x * width;
      const lensCenterY = p.y * height;
      const lensRadius = Math.min(width, height) * 0.26;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cellW;
          const cy = (r + 0.5) * cellH;
          const dist = Math.hypot(cx - lensCenterX, cy - lensCenterY);

          const inside = Math.max(0, 1 - dist / lensRadius);
          const wave = reducedMotion
            ? 0
            : Math.sin(c * 0.25 + r * 0.2 + timeMs * 0.002) * 0.35;
          const dotRadius = Math.max(0.65, 0.95 + inside * 2.8 + wave * 0.4);

          ctx.beginPath();
          ctx.arc(cx, cy, dotRadius, 0, Math.PI * 2);

          if (inside > 0.52) {
            ctx.fillStyle = `rgba(248, 188, 75, ${0.3 + inside * 0.42})`; // Mind Gold (#F8BC4B)
          } else if (inside > 0.08) {
            ctx.fillStyle = `rgba(255, 99, 33, ${0.14 + inside * 0.26})`; // Safety Orange (#FF6321)
          } else {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.09)';
          }
          ctx.fill();
        }
      }

      if (isVisible && !document.hidden && !reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const syncLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0);
        video?.pause();
        return;
      }
      if (isVisible && !document.hidden) {
        video?.play().catch(() => {});
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        video?.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        syncLoop();
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    document.addEventListener('visibilitychange', syncLoop);
    syncLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onWindowPointerMove);
      document.removeEventListener('mouseleave', onWindowPointerLeave);
      document.removeEventListener('visibilitychange', syncLoop);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#002045] via-[#092954] to-[#0a1128] pointer-events-none select-none"
    >
      {/* Full-bleed Bird Video graded into SmritiSaathi Navy */}
      <video
        ref={videoRef}
        src={LANDING_MEDIA.binarySwallow}
        title="SmritiSaathi animated swallow background"
        muted
        autoPlay={!reducedMotion}
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70 mix-blend-screen"
        style={{
          filter: 'contrast(1.18) saturate(1.05)',
        }}
      />

      {/* Readability Scrim: darker behind left text, clearer over right bird canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(0, 32, 69, 0.9) 0%, rgba(0, 32, 69, 0.72) 50%, rgba(0, 32, 69, 0.35) 100%)',
        }}
      />

      {/* Subtle Warm Gold Halation & Film Grain */}
      <div className="absolute inset-0 smriti-halation" />
      <div className="absolute inset-0 smriti-film-grain opacity-75" />

      {/* Interactive Halftone Cursor Lens Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
