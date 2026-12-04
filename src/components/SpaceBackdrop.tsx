import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  driftY: number;
}

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];

    const createStars = () => {
      const count = Math.min(90, Math.max(45, Math.floor((width * height) / 22000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() < 0.82 ? 0.8 + Math.random() * 0.6 : 1.5,
        baseAlpha: 0.14 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0004 + Math.random() * 0.0008,
        driftY: 0.015 + Math.random() * 0.035,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${star.baseAlpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        star.y -= star.driftY;
        if (star.y < -4) {
          star.y = height + 4;
          star.x = Math.random() * width;
        }
        const twinkle = Math.sin(time * star.speed + star.phase) * 0.12;
        const alpha = Math.max(0.08, Math.min(0.65, star.baseAlpha + twinkle));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    resize();
    if (prefersReducedMotion) {
      renderStatic();
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep tranquil night sky base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(23, 37, 72, 0.42) 0%, rgba(10, 15, 28, 0.85) 55%, #060911 100%)',
        }}
      />
      {/* Faint distant atmospheric horizon glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 100%, rgba(15, 23, 42, 0.45) 0%, transparent 75%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
