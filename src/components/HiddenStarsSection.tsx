import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  HIDDEN_STARS,
  HIDDEN_STARS_COPY,
  type HiddenStarWish,
} from '../data/wonderlandContent';

interface HiddenStarsSectionProps {
  discoveredStarIds: string[];
  onDiscoverStar: (id: string) => void;
}

const AMBIENT_DOTS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  x: (i * 23 + 7) % 98,
  y: (i * 37 + 11) % 92,
  size: i % 5 === 0 ? 2.4 : 1.3,
  dur: `${2.4 + (i % 6) * 0.55}s`,
  delay: `${(i % 7) * 0.4}s`,
}));

export function HiddenStarsSection({
  discoveredStarIds,
  onDiscoverStar,
}: HiddenStarsSectionProps) {
  const [activeStar, setActiveStar] = useState<HiddenStarWish | null>(null);
  const allFound = discoveredStarIds.length >= HIDDEN_STARS.length;

  const handleStarClick = (star: HiddenStarWish) => {
    setActiveStar(star);
    onDiscoverStar(star.id);
  };

  return (
    <section
      id="stars"
      aria-labelledby="hidden-stars-heading"
      className="relative py-18 sm:py-22 px-5 sm:px-8 bg-gradient-to-b from-[#0E1E19] via-[#0B1628] to-[#0B1220] border-b border-[#C8D3DC]/10"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.2em] text-[#C8D3DC]/80">
            05 &middot; Hidden Stars &middot; {discoveredStarIds.length} of {HIDDEN_STARS.length} found
          </p>
          <h2
            id="hidden-stars-heading"
            className="mt-2.5 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]"
          >
            {HIDDEN_STARS_COPY.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C8D3DC]/80">
            {HIDDEN_STARS_COPY.description}
          </p>
        </div>

        {/* Interactive Night Sky Panel */}
        <div className="relative mt-9 h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#C8D3DC]/18 bg-[radial-gradient(circle_at_50%_20%,#1A2D4D_0%,#0B1424_62%,#070C17_100%)] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Subtle constellation threads connecting the five stars */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polyline
              points={HIDDEN_STARS.map((s) => `${s.xPercent},${s.yPercent}`).join(' ')}
              fill="none"
              stroke="#E6C98B"
              strokeOpacity={allFound ? '0.48' : '0.12'}
              strokeWidth="0.35"
              strokeDasharray="1.5 1.5"
              className="transition-all duration-700"
            />
          </svg>

          {/* Ambient faint twinkling dots */}
          {AMBIENT_DOTS.map((d) => (
            <span
              key={d.id}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-[#FAF5EB]/55 animate-twinkle"
              style={{
                left: `${d.x}%`,
                top: `${d.y}%`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                ['--dur' as string]: d.dur,
                ['--delay' as string]: d.delay,
              }}
            />
          ))}

          {/* 5 Clickable Hidden Stars */}
          {HIDDEN_STARS.map((star, i) => {
            const found = discoveredStarIds.includes(star.id);
            const selected = activeStar?.id === star.id;
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(star)}
                aria-label={found ? `Re-read wish from ${star.label}` : `Discover hidden star: ${star.label}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4D594] ${
                  selected ? 'scale-125' : 'hover:scale-120'
                }`}
                style={{ left: `${star.xPercent}%`, top: `${star.yPercent}%` }}
              >
                <svg
                  width={star.size + 6}
                  height={star.size + 6}
                  viewBox="0 0 36 36"
                  fill="none"
                  className={
                    found
                      ? 'drop-shadow-[0_0_12px_rgba(244,213,148,0.9)]'
                      : 'animate-twinkle drop-shadow-[0_0_8px_rgba(250,245,235,0.6)]'
                  }
                  style={
                    found
                      ? undefined
                      : { ['--dur' as string]: `${2.5 + i * 0.4}s`, ['--delay' as string]: `${i * 0.3}s` }
                  }
                  aria-hidden="true"
                >
                  <path
                    d="M18 3 L21.4 13.6 L32 18 L21.4 22.4 L18 33 L14.6 22.4 L4 18 L14.6 13.6 Z"
                    fill={found ? '#F4D594' : '#FAF5EB'}
                    fillOpacity={found ? '1' : '0.82'}
                  />
                </svg>
                {found && (
                  <span className="absolute -bottom-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#142B24] border border-[#E6C98B]/70 text-[#F4D594]">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Star Wish Display */}
        {activeStar && (
          <div className="mt-6 rounded-xl border border-[#E6C98B]/25 bg-[#101C32]/75 px-6 py-4 text-center animate-reveal-up">
            <p className="text-[11px] tracking-[0.2em] text-[#E6C98B]/85">
              {activeStar.label}
            </p>
            <p className="mt-1.5 font-serif text-xl sm:text-2xl italic text-[#FAF5EB] leading-snug">
              &ldquo;{activeStar.wish}&rdquo;
            </p>
          </div>
        )}

        {/* Reveal after discovering all 5 stars */}
        {allFound && (
          <div className="mt-6 rounded-2xl border border-[#E6C98B]/40 bg-gradient-to-r from-[#1A2942]/80 via-[#222B3F]/85 to-[#1A2942]/80 px-6 py-5 text-center shadow-[0_0_36px_rgba(244,213,148,0.12)] animate-reveal-up">
            <p className="text-[11px] tracking-[0.22em] text-[#F4D594] mb-1.5">
              All five stars discovered
            </p>
            <p className="font-serif text-2xl sm:text-[26px] italic text-[#FAF5EB] leading-snug">
              &ldquo;{HIDDEN_STARS_COPY.allFoundMessage}&rdquo;
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
