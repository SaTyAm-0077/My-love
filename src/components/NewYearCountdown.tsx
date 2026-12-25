import { useEffect, useRef, useState } from 'react';
import { COUNTDOWN_COPY, NEW_YEAR_TRANSITION_COPY } from '../data/wonderlandContent';
import { FireworksCanvas } from './FireworksCanvas';

interface TimeLeft {
  targetYear: number;
  isNewYearDay: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeNextNewYear(): TimeLeft {
  const now = new Date();
  const isNewYearDay = now.getMonth() === 0 && now.getDate() === 1;
  const targetYear = now.getFullYear() + 1;
  const target = new Date(targetYear, 0, 1, 0, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { targetYear, isNewYearDay, days, hours, minutes, seconds };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const CITY_BUILDINGS = [
  { x: 0, w: 46, h: 48 },
  { x: 42, w: 32, h: 74 },
  { x: 70, w: 54, h: 42 },
  { x: 120, w: 28, h: 88 },
  { x: 145, w: 44, h: 56 },
  { x: 185, w: 62, h: 36 },
  { x: 244, w: 34, h: 66 },
  { x: 274, w: 50, h: 44 },
  { x: 320, w: 36, h: 82 },
  { x: 352, w: 68, h: 38 },
  { x: 416, w: 32, h: 62 },
  { x: 444, w: 54, h: 46 },
  { x: 494, w: 42, h: 78 },
  { x: 532, w: 62, h: 34 },
  { x: 590, w: 38, h: 70 },
  { x: 624, w: 58, h: 48 },
  { x: 678, w: 42, h: 92 },
  { x: 716, w: 56, h: 52 },
  { x: 768, w: 36, h: 66 },
  { x: 800, w: 64, h: 42 },
  { x: 860, w: 40, h: 74 },
  { x: 896, w: 54, h: 40 },
  { x: 946, w: 54, h: 56 },
];

const CITY_LIGHTS = [
  { x: 52, y: 82 }, { x: 60, y: 98 }, { x: 130, y: 66 }, { x: 138, y: 92 },
  { x: 158, y: 88 }, { x: 256, y: 84 }, { x: 264, y: 102 }, { x: 332, y: 68 },
  { x: 342, y: 90 }, { x: 428, y: 88 }, { x: 508, y: 74 }, { x: 518, y: 96 },
  { x: 602, y: 82 }, { x: 612, y: 98 }, { x: 690, y: 60 }, { x: 700, y: 84 },
  { x: 732, y: 94 }, { x: 780, y: 84 }, { x: 874, y: 76 }, { x: 884, y: 96 },
  { x: 962, y: 92 },
];

export function NewYearCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeNextNewYear());
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeNextNewYear());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const units = [
    { label: 'Days', value: pad2(timeLeft.days) },
    { label: 'Hours', value: pad2(timeLeft.hours) },
    { label: 'Minutes', value: pad2(timeLeft.minutes) },
    { label: 'Seconds', value: pad2(timeLeft.seconds) },
  ];

  return (
    <section
      ref={sectionRef}
      id="new-year"
      aria-labelledby="countdown-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#070D18] via-[#0B162C] to-[#0B1714] pt-24 pb-28 sm:pt-28 sm:pb-32 px-5 sm:px-8 border-b border-[#D4AF6A]/15"
    >
      {/* Subtle twinkling stars & soft fireworks */}
      <FireworksCanvas intensity="soft" className="absolute inset-0 h-full w-full" />

      {/* Luminous Moon with soft atmospheric halo */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[10%] sm:right-[14%] sm:top-[12%]">
        <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-[#F5E9CE]/12 blur-2xl" />
        <svg
          width="74"
          height="74"
          viewBox="0 0 80 80"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_24px_rgba(245,233,206,0.5)]"
        >
          <path
            d="M46 12 A28 28 0 1 0 68 54 A23 23 0 1 1 46 12 Z"
            fill="#F6EBD2"
          />
        </svg>
      </div>

      {/* Subtle distant city skyline with softly twinkling warm lights */}
      <svg
        viewBox="0 0 1000 130"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 w-full opacity-65"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D192E" />
            <stop offset="100%" stopColor="#070E1A" />
          </linearGradient>
        </defs>
        {CITY_BUILDINGS.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={130 - b.h}
            width={b.w}
            height={b.h}
            fill="url(#skylineGrad)"
          />
        ))}
        {CITY_LIGHTS.map((pt, i) => (
          <rect
            key={i}
            x={pt.x}
            y={pt.y}
            width="2.6"
            height="3.2"
            rx="0.5"
            fill={i % 3 === 0 ? '#F4C881' : '#E6C98B'}
            className="animate-twinkle"
            style={{
              ['--dur' as string]: `${2.8 + (i % 5) * 0.6}s`,
              ['--delay' as string]: `${(i % 7) * 0.35}s`,
            }}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs tracking-[0.22em] text-[#E6C98B]/85">
          08 &middot; Stepping Into {timeLeft.targetYear}
        </p>

        {/* Emotional New Year Transition Heading & Sequential Lines */}
        <h2
          id="countdown-heading"
          className="mt-4 font-serif text-4xl sm:text-5xl md:text-[54px] font-normal text-[#FAF5EB] leading-[1.12]"
        >
          {NEW_YEAR_TRANSITION_COPY.heading}
        </h2>

        <div className="mx-auto mt-8 max-w-xl space-y-3 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#F2E9D8]/92">
          {NEW_YEAR_TRANSITION_COPY.lines.map((line, i) => (
            <p
              key={i}
              className={`${
                revealed ? 'animate-seq-reveal' : 'opacity-0'
              } ${
                i === NEW_YEAR_TRANSITION_COPY.lines.length - 1
                  ? 'text-[#F4D594] pt-2 text-2xl sm:text-[27px]'
                  : ''
              }`}
              style={revealed ? { ['--delay' as string]: `${0.15 + i * 0.42}s` } : undefined}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mx-auto my-10 h-px w-16 bg-[#D4AF6A]/45" aria-hidden="true" />

        {/* Elegant decorative countdown digits */}
        {timeLeft.isNewYearDay ? (
          <p className="mt-8 font-serif text-3xl sm:text-4xl italic text-[#F4D594]">
            {COUNTDOWN_COPY.newYearReachedLine}
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6">
            {units.map((u) => (
              <div
                key={u.label}
                className="border-y border-[#E6C98B]/28 py-5 px-3 backdrop-blur-[2px]"
              >
                <div className="font-mono text-4xl sm:text-5xl font-normal tracking-tight text-[#FAF5EB] tabular-nums">
                  {u.value}
                </div>
                <div className="mt-2 text-xs tracking-[0.18em] text-[#C8D3DC]/78">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 space-y-2 font-serif text-lg sm:text-xl italic leading-relaxed text-[#F2E9D8]/85">
          {COUNTDOWN_COPY.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
