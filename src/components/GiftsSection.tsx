import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Check, Sparkles } from 'lucide-react';
import { SECRET_GIFT, TWELVE_GIFTS, type GiftItem } from '../data/wonderlandContent';

interface GiftsSectionProps {
  openedGiftIds: number[];
  onOpenGift: (id: number) => void;
}

const HEARTS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 7.2) % 76)}%`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 9)}px`,
  dur: `${2.1 + (i % 4) * 0.35}s`,
  delay: `${(i % 5) * 0.14}s`,
  rot: `${(i % 2 === 0 ? -10 : 10)}deg`,
  rotEnd: `${(i % 2 === 0 ? 14 : -14)}deg`,
  color: i % 3 === 0 ? '#E8B4BC' : i % 3 === 1 ? '#E6C98B' : '#FAF5EB',
}));

export function GiftsSection({ openedGiftIds, onOpenGift }: GiftsSectionProps) {
  const [activeGift, setActiveGift] = useState<GiftItem | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (!activeGift) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGift(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGift]);

  const allTwelveOpened = TWELVE_GIFTS.every((g) => openedGiftIds.includes(g.id));

  const getLidAnimationClass = (giftId: number) => {
    const modes = ['animate-lid-pop', 'animate-lid-flip', 'animate-lid-spring', 'animate-lid-tilt'];
    return modes[(giftId - 1) % modes.length];
  };

  const handleSelectGift = (gift: GiftItem) => {
    setActiveGift(gift);
    setBurstKey((k) => k + 1);
    onOpenGift(gift.id);
  };

  const handleStep = (delta: number) => {
    if (!activeGift) return;
    const pool = allTwelveOpened ? [...TWELVE_GIFTS, SECRET_GIFT] : TWELVE_GIFTS;
    const idx = pool.findIndex((g) => g.id === activeGift.id);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    handleSelectGift(pool[nextIdx]);
  };

  return (
    <section
      id="gifts"
      className="relative scroll-mt-20 py-20 sm:py-24 px-5 sm:px-8 bg-[#0E1E19] border-b border-[#D4AF6A]/12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.2em] text-[#E6C98B]/85">
            02 &middot; Beneath the Tree &middot; {openedGiftIds.length} of {TWELVE_GIFTS.length} unwrapped
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]">
            Twelve Little Gifts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F2E9D8]/80">
            Twelve tiny presents wrapped just for you. Tap any box to untie the ribbon and see what is waiting inside.
          </p>
        </div>

        {/* 12 Wrapped Presents Grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8 items-end">
          {TWELVE_GIFTS.map((gift) => {
            const isOpened = openedGiftIds.includes(gift.id);
            return (
              <button
                key={gift.id}
                type="button"
                onClick={() => handleSelectGift(gift)}
                aria-label={
                  isOpened
                    ? `Re-open ${gift.title}`
                    : `Open ${gift.title}`
                }
                className="group relative flex flex-col items-center rounded-2xl border border-[#FAF5EB]/8 bg-[#122620]/65 px-4 pt-6 pb-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E6C98B]/45 hover:bg-[#163028]/85 hover:shadow-[0_18px_38px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98B] cursor-pointer"
              >
                <div className="relative flex h-28 w-full items-end justify-center">
                  <GiftBoxSvg gift={gift} isOpened={isOpened} />
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#F2E9D8]/88">
                  <span className="tabular-nums">{gift.title}</span>
                  {isOpened && (
                    <span className="inline-flex items-center gap-0.5 text-[#E6C98B]">
                      <span aria-hidden="true">&middot;</span>
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <span className="mt-1 text-[11px] text-[#F2E9D8]/52">
                  {isOpened ? 'Opened' : 'Tap to unwrap'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secret 13th Gift — Unlocked after opening all 12 */}
        {allTwelveOpened && (
          <div className="mt-10 flex justify-center animate-reveal-up">
            <button
              type="button"
              onClick={() => handleSelectGift(SECRET_GIFT)}
              className="group relative flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-[#E6C98B]/55 bg-gradient-to-r from-[#2D1A28]/85 via-[#1C2A24]/90 to-[#2D1A28]/85 px-8 py-6 text-center sm:text-left shadow-[0_0_42px_rgba(212,175,106,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4D594] hover:shadow-[0_0_52px_rgba(244,200,129,0.34)] cursor-pointer max-w-xl w-full"
            >
              <div className="shrink-0">
                <GiftBoxSvg gift={SECRET_GIFT} isOpened={openedGiftIds.includes(SECRET_GIFT.id)} />
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-[#F4D594]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unlocked Secret Surprise</span>
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#FAF5EB]">
                  One Extra Gift Hidden Beneath the Ribbon
                </h3>
                <p className="mt-1 text-xs text-[#F2E9D8]/75">
                  You opened all twelve presents—tap to reveal the secret thirteenth gift.
                </p>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Gift Reveal Modal with Floating Hearts & Sparkles */}
      {activeGift && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="active-gift-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D0B]/78 p-5 backdrop-blur-sm"
          onClick={() => setActiveGift(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E6C98B]/35 bg-[#12251F] p-8 sm:p-10 text-center shadow-[0_32px_90px_rgba(0,0,0,0.6)] animate-reveal-up"
          >
            {/* Floating hearts & sparkles burst */}
            <div
              key={burstKey}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-16 h-40 overflow-visible"
            >
              {HEARTS.map((h) => (
                <span
                  key={h.id}
                  className="absolute bottom-0 text-lg animate-heart-rise"
                  style={{
                    left: h.left,
                    color: h.color,
                    ['--drift' as string]: h.drift,
                    ['--dur' as string]: h.dur,
                    ['--delay' as string]: h.delay,
                    ['--rot' as string]: h.rot,
                    ['--rot-end' as string]: h.rotEnd,
                  }}
                >
                  {h.id % 2 === 0 ? '♡' : '✦'}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveGift(null)}
              aria-label="Close gift message"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF5EB]/15 text-[#F2E9D8]/80 transition-colors hover:border-[#E6C98B]/50 hover:text-[#FAF5EB] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Open gift box preview with varied animation */}
            <div className="mx-auto mb-5 flex h-24 w-28 items-end justify-center">
              <GiftBoxSvg
                gift={activeGift}
                isOpened
                animateLid
                lidAnimClass={getLidAnimationClass(activeGift.id)}
              />
            </div>

            <p className="text-xs tracking-[0.2em] text-[#E6C98B]/90">
              {activeGift.title} &middot; For Arushi
            </p>

            {/* Tiny animated keepsake illustration inside select gifts */}
            <div className="my-3 flex justify-center">
              <MiniGiftIllustration giftId={activeGift.id} />
            </div>

            <h3 id="active-gift-title" className="sr-only">
              {activeGift.title}
            </h3>

            <p className="mt-2 font-serif text-2xl sm:text-[28px] leading-snug text-[#FAF5EB]">
              &ldquo;{activeGift.message}&rdquo;
            </p>

            <div className="mx-auto my-7 h-px w-14 bg-[#D4AF6A]/40" aria-hidden="true" />

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="inline-flex items-center gap-1 rounded-full border border-[#FAF5EB]/18 px-4 py-2 text-xs font-medium text-[#F2E9D8]/85 transition-colors hover:border-[#E6C98B]/50 hover:text-[#FAF5EB] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveGift(null)}
                className="rounded-full bg-[#D4AF6A] px-5 py-2 text-xs font-medium text-[#0B1714] transition-colors hover:bg-[#E6C98B] cursor-pointer"
              >
                Keep Exploring
              </button>

              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex items-center gap-1 rounded-full border border-[#FAF5EB]/18 px-4 py-2 text-xs font-medium text-[#F2E9D8]/85 transition-colors hover:border-[#E6C98B]/50 hover:text-[#FAF5EB] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function GiftBoxSvg({
  gift,
  isOpened,
  animateLid = false,
  lidAnimClass = 'animate-lid-pop',
}: {
  gift: GiftItem;
  isOpened: boolean;
  animateLid?: boolean;
  lidAnimClass?: string;
}) {
  const height = gift.size === 'lg' ? 104 : gift.size === 'md' ? 92 : 80;
  const width = gift.size === 'lg' ? 112 : gift.size === 'md' ? 100 : 88;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 112 104"
      fill="none"
      className="transition-transform duration-300 group-hover:scale-105 overflow-visible"
      aria-hidden="true"
    >
      {/* Subtle floor shadow */}
      <ellipse cx="56" cy="98" rx="44" ry="6" fill="#060D0B" fillOpacity="0.55" />

      {/* Gift Base */}
      <rect x="16" y="42" width="80" height="54" rx="4" fill={gift.boxColor} />
      <rect x="64" y="42" width="32" height="54" rx="2" fill={gift.boxShade} fillOpacity="0.45" />
      {/* Vertical ribbon */}
      <rect x="49" y="42" width="14" height="54" fill={gift.ribbonColor} />
      <rect x="55" y="42" width="3" height="54" fill={gift.ribbonAccent} fillOpacity="0.45" />

      {/* Tag */}
      <g transform="translate(74, 52) rotate(10)">
        <rect x="0" y="0" width="18" height="24" rx="2" fill="#FAF5EB" stroke={gift.ribbonColor} strokeWidth="0.9" />
        <circle cx="9" cy="4.5" r="1.4" fill={gift.boxColor} />
        <text
          x="9"
          y="16.5"
          textAnchor="middle"
          fill="#2A201A"
          fontSize="8.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          {gift.tagLabel}
        </text>
      </g>

      {/* Gift Lid (pops open with varied motion per gift) */}
      <g
        className={animateLid ? lidAnimClass : ''}
        style={
          !animateLid && isOpened
            ? { transform: 'translateY(-14px) rotate(-6deg)', transformOrigin: '56px 38px' }
            : { transformOrigin: '56px 38px' }
        }
      >
        <rect x="10" y="29" width="92" height="17" rx="3" fill={gift.boxColor} />
        <rect x="10" y="41" width="92" height="5" fill="#000000" fillOpacity="0.16" />
        <rect x="49" y="29" width="14" height="17" fill={gift.ribbonColor} />

        {/* Satin Bow */}
        <path
          d="M56 29 C42 10, 22 14, 30 27 C34 32, 48 30, 56 29 Z"
          fill={gift.ribbonColor}
          stroke={gift.ribbonAccent}
          strokeWidth="0.8"
        />
        <path
          d="M56 29 C70 10, 90 14, 82 27 C78 32, 64 30, 56 29 Z"
          fill={gift.ribbonColor}
          stroke={gift.ribbonAccent}
          strokeWidth="0.8"
        />
        <rect x="50" y="23" width="12" height="8" rx="3" fill={gift.ribbonAccent} />
      </g>
    </svg>
  );
}

/** Tiny animated keepsake illustrations revealed inside selected gifts */
function MiniGiftIllustration({ giftId }: { giftId: number }) {
  if (giftId === 1 || giftId === 7 || giftId === 12 || giftId === 13) {
    return (
      <svg width="40" height="36" viewBox="0 0 40 36" fill="none" className="animate-mini-heartbeat" aria-hidden="true">
        <path
          d="M20 32 C20 32 5 22.4 5 12.6 C5 7.7 8.8 4 13.6 4 C16.3 4 18.6 5.4 20 7.4 C21.4 5.4 23.7 4 26.4 4 C31.2 4 35 7.7 35 12.6 C35 22.4 20 32 20 32Z"
          fill={giftId === 13 ? '#F4D594' : '#E8B4BC'}
          fillOpacity="0.92"
        />
      </svg>
    );
  }
  if (giftId === 4 || giftId === 10) {
    return (
      <svg width="44" height="36" viewBox="0 0 44 36" fill="none" aria-hidden="true">
        <path d="M16 11 Q14 6 17 2" stroke="#FAF5EB" strokeWidth="1.5" strokeLinecap="round" className="animate-smoke-rise" />
        <path d="M24 11 Q22 6 25 2" stroke="#FAF5EB" strokeWidth="1.5" strokeLinecap="round" className="animate-smoke-rise" style={{ ['--delay' as string]: '1.2s' }} />
        <rect x="11" y="13" width="20" height="17" rx="4" fill="#873241" stroke="#E6C98B" strokeWidth="1.2" />
        <path d="M31 16 C37 16, 37 25, 31 25" stroke="#E6C98B" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (giftId === 8 || giftId === 11) {
    return (
      <svg width="40" height="36" viewBox="0 0 40 36" fill="none" className="animate-gentle-float" aria-hidden="true">
        <path
          d="M20 4 L23.5 14 L34 14.8 L26 21.4 L28.4 31.8 L20 26.4 L11.6 31.8 L14 21.4 L6 14.8 L16.5 14 Z"
          fill="#F4D594"
        />
      </svg>
    );
  }
  if (giftId === 2 || giftId === 6) {
    return (
      <svg width="42" height="34" viewBox="0 0 42 34" fill="none" className="animate-gentle-float" aria-hidden="true">
        <rect x="5" y="7" width="32" height="22" rx="3" fill="#FAF5EB" stroke="#D4AF6A" strokeWidth="1.2" />
        <path d="M5 9 L21 20 L37 9" stroke="#C5A059" strokeWidth="1.2" fill="none" />
        <circle cx="21" cy="19" r="3.6" fill="#873241" />
      </svg>
    );
  }
  return null;
}
