import { useState, useEffect } from 'react';
import { ASSETS, OPENING_COPY } from '../data/wonderlandContent';
import { SnowCanvas } from './SnowCanvas';

interface OpeningScreenProps {
  onEnter: () => void;
  onPlaySleigh: () => void;
}

export function OpeningScreen({ onEnter, onPlaySleigh }: OpeningScreenProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [imageError, setImageError] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const handleEnterClick = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      onEnter();
    }, 520);
  };

  return (
    <section
      aria-label="Opening welcome"
      className={`relative min-h-screen w-full overflow-hidden bg-[#0B1714] flex items-center justify-center transition-all duration-700 ease-out ${
        leaving ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background winter parlor photograph with subtle parallax */}
      <div
        className="absolute inset-[-24px] transition-transform duration-700 ease-out will-change-transform"
        style={{
          transform: `translate3d(${parallax.x * -12}px, ${parallax.y * -9}px, 0) scale(1.05)`,
        }}
      >
        {!imageError ? (
          <img
            src={ASSETS.openingRoom}
            alt="Cosy winter cabin parlor with a glowing evergreen tree, wrapped presents, and snow falling outside an arched window"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,#1C3D33_0%,#0B1714_65%,#07100D_100%)]" />
        )}
      </div>

      {/* Measured contrast scrim so ivory serif typography always shines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#07100D]/60 via-[#08120F]/55 to-[#0B1714]/88"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.10)_0%,rgba(8,18,15,0.45)_60%,rgba(7,16,13,0.82)_100%)]"
      />

      {/* Multiple parallax layers of snowfall with different speeds & sizes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-12px] transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${parallax.x * -4}px, ${parallax.y * -3}px, 0)` }}
      >
        <SnowCanvas density={48} speedMultiplier={0.48} opacity={0.42} className="absolute inset-0 h-full w-full" />
      </div>
      <SnowCanvas density={42} speedMultiplier={0.85} opacity={0.68} className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-16px] transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${parallax.x * 7}px, ${parallax.y * 5}px, 0)` }}
      >
        <SnowCanvas density={18} speedMultiplier={1.38} opacity={0.85} tint="255, 250, 238" className="absolute inset-0 h-full w-full" />
      </div>

      {/* Gently flickering warm background lights (candles & fairy glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${parallax.x * -16}px, ${parallax.y * -12}px, 0)` }}
      >
        <div
          className="absolute top-[18%] left-[16%] h-44 w-44 rounded-full bg-[#E3A857]/18 blur-3xl animate-light-flicker"
          style={{ ['--dur' as string]: '4.2s', ['--delay' as string]: '0s' }}
        />
        <div
          className="absolute top-[42%] left-[22%] h-24 w-24 rounded-full bg-[#F4C881]/22 blur-2xl animate-light-flicker"
          style={{ ['--dur' as string]: '2.9s', ['--delay' as string]: '0.8s' }}
        />
        <div
          className="absolute bottom-[22%] right-[14%] h-48 w-48 rounded-full bg-[#E8B4BC]/12 blur-3xl animate-light-flicker"
          style={{ ['--dur' as string]: '5.1s', ['--delay' as string]: '1.4s' }}
        />
        <div
          className="absolute top-[30%] right-[24%] h-28 w-28 rounded-full bg-[#F2C379]/14 blur-2xl animate-light-flicker"
          style={{ ['--dur' as string]: '3.6s', ['--delay' as string]: '0.4s' }}
        />
      </div>

      {/* Editorial centered welcome copy appearing sequentially */}
      <div className="relative z-10 mx-auto max-w-2xl px-6 py-16 text-center">
        <p
          className="mb-4 text-xs tracking-[0.22em] text-[#E6C98B]/90 animate-seq-reveal"
          style={{ ['--delay' as string]: '0.1s' }}
        >
          For the end of the year &middot; With all my love
        </p>

        <h1
          className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#FAF5EB] leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] animate-seq-reveal"
          style={{ ['--delay' as string]: '0.32s' }}
        >
          {OPENING_COPY.greeting}
        </h1>

        <p
          className="mt-4 font-serif text-2xl sm:text-3xl italic text-[#F2E6CF] font-normal animate-seq-reveal"
          style={{ ['--delay' as string]: '0.62s' }}
        >
          {OPENING_COPY.subtitle}
        </p>

        <div
          className="mx-auto my-8 h-px w-20 bg-[#D4AF6A]/45 animate-seq-reveal"
          style={{ ['--delay' as string]: '0.88s' }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-xl space-y-4 text-base sm:text-lg leading-relaxed text-[#F2E9D8]/92">
          {OPENING_COPY.lines.map((line, i) => (
            <p
              key={i}
              className="animate-seq-reveal"
              style={{ ['--delay' as string]: `${1.05 + i * 0.28}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        <div
          className="mt-11 flex flex-col sm:flex-row items-center justify-center gap-3.5 animate-seq-reveal"
          style={{ ['--delay' as string]: '1.68s' }}
        >
          <button
            type="button"
            onClick={handleEnterClick}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#E6C98B]/60 bg-[#D4AF6A]/18 px-9 py-4 text-base font-medium tracking-wide text-[#FAF5EB] backdrop-blur-sm transition-all duration-300 hover:bg-[#D4AF6A]/30 hover:border-[#F2CC82] hover:shadow-[0_0_32px_rgba(212,175,106,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FAF5EB]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative">{OPENING_COPY.ctaLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (leaving) return;
              setLeaving(true);
              window.setTimeout(() => {
                onPlaySleigh();
              }, 420);
            }}
            className="inline-flex items-center justify-center rounded-full border border-[#FAF5EB]/24 bg-[#0B1714]/45 px-7 py-4 text-sm font-medium tracking-wide text-[#F2E6CF] backdrop-blur-sm transition-all duration-300 hover:border-[#E6C98B]/60 hover:bg-[#0B1714]/70 hover:text-[#FAF5EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            Play Sleigh Game ✦
          </button>
        </div>
      </div>
    </section>
  );
}
