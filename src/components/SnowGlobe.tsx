import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ASSETS, SNOW_GLOBE_COPY } from '../data/wonderlandContent';

interface SnowGlobeProps {
  onSwirl: () => void;
}

interface GlobeFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  settled: boolean;
  settleY: number;
}

export function SnowGlobe({ onSwirl }: SnowGlobeProps) {
  const [shaking, setShaking] = useState(false);
  const [swirlCount, setSwirlCount] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const energyRef = useRef(0.32);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const flakes: GlobeFlake[] = Array.from({ length: 95 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 145;
      const x = 160 + Math.cos(angle) * dist;
      const y = 160 + Math.sin(angle) * dist;
      const normX = (x - 160) / 145;
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.55 + 0.2,
        r: Math.random() * 2.2 + 0.7,
        a: Math.random() * 0.65 + 0.3,
        settled: false,
        // Curved bottom snowbank height inside the glass dome
        settleY: 282 - Math.abs(normX) * Math.abs(normX) * 28 - Math.random() * 14,
      };
    });

    let animId = 0;
    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const energy = energyRef.current;
      // Gradually calm down so snow settles softly at the bottom
      energyRef.current = Math.max(0.08, energy * 0.992);

      for (const f of flakes) {
        if (energy > 0.45) {
          // Lift & swirl energetically around the globe
          f.settled = false;
          const dx = f.x - 160;
          const dy = f.y - 160;
          f.vx += (-dy * 0.00058 + (Math.random() - 0.5) * 0.16) * energy;
          f.vy += (dx * 0.00044 + (Math.random() - 0.5) * 0.13) * energy;
          f.vx *= 0.968;
          f.vy *= 0.968;
        } else if (!f.settled) {
          // Drift softly downward and settle
          f.vx = Math.sin(f.y * 0.045) * 0.22;
          f.vy = Math.min(0.95, f.vy * 0.97 + 0.024);
        }

        if (!f.settled) {
          f.x += f.vx;
          f.y += f.vy;

          // Keep gently inside circular glass dome
          const d = Math.hypot(f.x - 160, f.y - 160);
          if (d > 148) {
            const nx = (f.x - 160) / d;
            const ny = (f.y - 160) / d;
            f.x = 160 + nx * 145;
            f.y = 160 + ny * 145;
            f.vx *= -0.55;
            f.vy *= -0.55;
          }

          if (energy <= 0.45 && f.y >= f.settleY) {
            f.y = f.settleY;
            f.settled = true;
            f.vx = 0;
            f.vy = 0;
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        const alphaScale = f.settled ? 0.55 : Math.min(1, 0.5 + energy * 0.35);
        ctx.fillStyle = `rgba(255, 251, 240, ${f.a * alphaScale})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  const handleShake = () => {
    energyRef.current = 3.0;
    setSwirlCount((c) => c + 1);
    setShaking(false);
    window.requestAnimationFrame(() => setShaking(true));
    onSwirl();
  };

  return (
    <section
      id="snow-globe"
      className="relative py-18 sm:py-22 px-5 sm:px-8 bg-[#0E1E19] border-b border-[#D4AF6A]/12"
    >
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        {/* Interactive Snow Globe */}
        <div className="md:col-span-6 flex flex-col items-center">
          <div
            onAnimationEnd={() => setShaking(false)}
            className={`group relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border border-[#E6C98B]/28 shadow-[0_28px_70px_rgba(0,0,0,0.52)] transition-shadow hover:shadow-[0_28px_80px_rgba(212,175,106,0.24)] ${
              shaking ? 'animate-globe-shake' : ''
            }`}
          >
            {/* Base image clickable to swirl */}
            <button
              type="button"
              onClick={handleShake}
              aria-label="Shake the snow globe to make the snow swirl"
              className="block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E6C98B]"
            >
              {!imgError ? (
                <img
                  src={ASSETS.snowGlobeCabin}
                  alt="Miniature cosy winter cabin surrounded by snow-covered pines inside a glass snow globe"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full bg-[radial-gradient(circle_at_center,#2B4A68_0%,#111E32_100%)]" />
              )}
            </button>

            {/* Warm softly glowing miniature house windows aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[41%] top-[48%] h-14 w-16 rounded-full bg-[#F4C881]/24 blur-lg animate-light-flicker"
              style={{ ['--dur' as string]: '3.6s' }}
            />

            {/* Hidden clickable house window revealing secret message */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setWindowOpen(true);
              }}
              aria-label="Peek inside the glowing cabin window"
              title="Tap the glowing window"
              className="absolute left-[42%] top-[49%] z-20 h-11 w-12 rounded-md border border-transparent hover:border-[#F4D594]/65 hover:bg-[#F4C881]/18 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4D594]"
            />

            {/* Delicate rising chimney smoke puffs */}
            <div aria-hidden="true" className="pointer-events-none absolute left-[57%] top-[34%] z-10">
              <span className="absolute h-3 w-3 rounded-full bg-[#FAF5EB]/55 blur-[2px] animate-smoke-rise" style={{ ['--dur' as string]: '3.8s', ['--delay' as string]: '0s' }} />
              <span className="absolute h-3.5 w-3.5 rounded-full bg-[#FAF5EB]/45 blur-[2.5px] animate-smoke-rise" style={{ ['--dur' as string]: '4.4s', ['--delay' as string]: '1.4s' }} />
              <span className="absolute h-2.5 w-2.5 rounded-full bg-[#FAF5EB]/40 blur-[2px] animate-smoke-rise" style={{ ['--dur' as string]: '4.1s', ['--delay' as string]: '2.7s' }} />
            </div>

            {/* Swirling Canvas Snow that gradually settles */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-[11%] top-[7%] h-[71%] w-[78%] rounded-full z-10"
            />

            {/* Layered curved glass reflections */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[14%] top-[10%] z-10 h-[34%] w-[44%] rounded-full bg-gradient-to-br from-white/24 to-transparent blur-[2px] -rotate-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[16%] bottom-[26%] z-10 h-[20%] w-[18%] rounded-full bg-gradient-to-tl from-white/14 to-transparent blur-[3px] rotate-12"
            />
          </div>

          <p className="mt-4 text-xs tracking-[0.12em] text-[#E6C98B]/85 text-center">
            Tap the globe to swirl{swirlCount > 0 ? ` (${swirlCount})` : ''} &middot; Tap the cabin window to peek inside
          </p>
        </div>

        {/* Poetic Reflection Copy */}
        <div className="md:col-span-6 text-center md:text-left">
          <p className="text-xs tracking-[0.2em] text-[#E6C98B]/85">
            04 &middot; A Tiny Keepsake
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]">
            {SNOW_GLOBE_COPY.heading}
          </h2>
          <div className="mx-auto md:mx-0 my-6 h-px w-16 bg-[#D4AF6A]/45" aria-hidden="true" />
          <div className="space-y-4 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#F2E9D8]/92">
            {SNOW_GLOBE_COPY.lines.map((line, i) => (
              <p key={i}>&ldquo;{line}&rdquo;</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-3">
            <button
              type="button"
              onClick={handleShake}
              className="inline-flex items-center justify-center rounded-full border border-[#E6C98B]/50 bg-[#D4AF6A]/14 px-6 py-2.5 text-sm font-medium text-[#FAF5EB] transition-colors hover:bg-[#D4AF6A]/26 cursor-pointer"
            >
              Give It a Little Shake ❄️
            </button>
          </div>
        </div>
      </div>

      {/* Hidden Cabin Window Message Modal */}
      {windowOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="globe-window-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D0B]/75 p-5 backdrop-blur-sm"
          onClick={() => setWindowOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#D4AF6A]/45 bg-[#FAF5EB] p-8 text-center text-[#241D18] shadow-[0_28px_80px_rgba(0,0,0,0.55)] animate-reveal-up"
          >
            <button
              type="button"
              onClick={() => setWindowOpen(false)}
              aria-label="Close window note"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5A4B3E] transition-colors hover:bg-[#241D18]/8 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs tracking-[0.2em] text-[#873241]">
              A Little Secret Inside the Globe
            </p>
            <h3 id="globe-window-title" className="mt-2.5 font-serif text-3xl font-medium text-[#201914]">
              {SNOW_GLOBE_COPY.windowSecretTitle}
            </h3>
            <div className="mx-auto my-5 h-px w-12 bg-[#D4AF6A]/65" aria-hidden="true" />
            <p className="font-serif text-xl italic leading-relaxed text-[#3B2F27]">
              &ldquo;{SNOW_GLOBE_COPY.windowSecretMessage}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setWindowOpen(false)}
              className="mt-7 rounded-full bg-[#142B24] px-6 py-2.5 text-xs font-medium text-[#FAF5EB] transition-colors hover:bg-[#1E4337] cursor-pointer"
            >
              Warm &amp; Cosy ♡
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
