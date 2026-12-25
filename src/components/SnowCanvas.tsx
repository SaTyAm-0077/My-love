import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  density?: number;
  speedMultiplier?: number;
  opacity?: number;
  tint?: string;
  className?: string;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  wobblePhase: number;
  wobbleSpeed: number;
}

export function SnowCanvas({
  density = 65,
  speedMultiplier = 1,
  opacity = 0.72,
  tint = '250, 245, 235',
  className = '',
}: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.max(16, Math.round((density * Math.min(width, 1600)) / 1280));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.3 + 0.7,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() * 0.55 + 0.28) * speedMultiplier,
          alpha: Math.random() * 0.55 + 0.25,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.012 + 0.004,
        }));
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tint}, ${f.alpha * opacity})`;
        ctx.fill();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.wobblePhase += f.wobbleSpeed;
        f.x += f.vx + Math.sin(f.wobblePhase) * 0.35;
        f.y += f.vy;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tint}, ${f.alpha * opacity})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReduced) {
      drawStatic();
    } else {
      animId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [density, speedMultiplier, opacity, tint]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
