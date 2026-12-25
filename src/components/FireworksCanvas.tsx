import { useEffect, useRef } from 'react';

interface FireworksCanvasProps {
  className?: string;
  intensity?: 'soft' | 'celebration';
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface StarDot {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

const PALETTE = ['#F4D594', '#E8B4BC', '#FAF5EB', '#D4AF6A', '#C8D3DC'];

export function FireworksCanvas({ className = '', intensity = 'soft' }: FireworksCanvasProps) {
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
    let sparks: Spark[] = [];
    let stars: StarDot[] = [];
    let nextBurst = 80;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: 75 }, () => ({
        x: Math.random() * width,
        y: Math.random() * (height * 0.78),
        r: Math.random() * 1.45 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
      }));
    };

    const spawnBurst = () => {
      const cx = width * (0.14 + Math.random() * 0.72);
      const cy = height * (0.12 + Math.random() * 0.36);
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = intensity === 'celebration' ? 38 : 24;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (Math.random() * 1.7 + 0.65) * (intensity === 'celebration' ? 1.25 : 0.9);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 75 + Math.random() * 45,
          color: i % 5 === 0 ? '#FAF5EB' : color,
          size: Math.random() * 1.8 + 0.9,
        });
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const a = 0.25 + (Math.sin(s.phase) + 1) * 0.32;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 245, 235, ${a})`;
        ctx.fill();
      }

      if (prefersReduced) return;

      nextBurst -= 1;
      if (nextBurst <= 0) {
        spawnBurst();
        nextBurst = intensity === 'celebration' ? 58 + Math.random() * 45 : 140 + Math.random() * 110;
      }

      sparks = sparks.filter((sp) => sp.life < sp.maxLife);
      for (const sp of sparks) {
        sp.life += 1;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.985;
        sp.vy *= 0.985;
        sp.vy += 0.012; // gentle gravity

        const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = alpha * 0.82;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = window.requestAnimationFrame(drawFrame);
    };

    resize();
    if (!prefersReduced) {
      spawnBurst();
    }
    drawFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
