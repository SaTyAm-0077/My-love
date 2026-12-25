import { useState } from 'react';
import { ASSETS, LETTER_CONTENT, REFLECTION_COPY } from '../data/wonderlandContent';
import { SnowCanvas } from './SnowCanvas';

interface ReflectionAndLetterProps {
  letterOpened: boolean;
  onOpenLetter: () => void;
}

export function ReflectionAndLetter({ letterOpened, onOpenLetter }: ReflectionAndLetterProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative overflow-hidden bg-[#0B1220] border-b border-[#C8D3DC]/12">
      {/* Smooth transition gradient from Hidden Stars night sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B1220] to-transparent z-10"
      />

      {/* Serene generated night sky winter landscape backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {!imgError ? (
          <img
            src={ASSETS.reflectionNightSky}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top opacity-45"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_20%,#1A2B4C_0%,#0B1220_65%,#070D18_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/75 via-[#0B1220]/72 to-[#070D18]/94" />
      </div>

      <SnowCanvas density={36} speedMultiplier={0.55} opacity={0.5} tint="216, 227, 236" className="absolute inset-0 h-full w-full z-10" />

      {/* Section 8: Before We Step Into Another Year... */}
      <section
        aria-labelledby="reflection-heading"
        className="relative z-20 mx-auto max-w-3xl px-5 sm:px-8 pt-28 pb-20 text-center"
      >
        <p className="text-xs tracking-[0.22em] text-[#C8D3DC]/80">
          06 &middot; A Quiet Moment
        </p>
        <h2
          id="reflection-heading"
          className="mt-4 font-serif text-4xl sm:text-5xl md:text-[54px] font-normal text-[#FAF5EB] leading-[1.15]"
        >
          {REFLECTION_COPY.heading}
        </h2>

        <div className="mx-auto my-8 h-px w-20 bg-[#E6C98B]/40" aria-hidden="true" />

        <div className="mx-auto max-w-2xl space-y-6 font-serif text-xl sm:text-2xl leading-[1.68] text-[#F2E9D8]/92">
          {REFLECTION_COPY.paragraphs.map((p, i) => (
            <p key={i} className={i === REFLECTION_COPY.paragraphs.length - 1 ? 'italic text-[#F4D594]' : ''}>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Section 9: A Letter for the Year Ahead */}
      <section
        id="letter"
        aria-labelledby="letter-heading"
        className="relative z-20 scroll-mt-20 mx-auto max-w-4xl px-5 sm:px-8 pt-6 pb-24"
      >
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.22em] text-[#E6C98B]/85">
            07 &middot; Sealed Just for You
          </p>
          <h2
            id="letter-heading"
            className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]"
          >
            {LETTER_CONTENT.title}
          </h2>
          {!letterOpened && (
            <p className="mt-3 text-sm text-[#C8D3DC]/82">
              Tap the wax heart seal to break open the envelope.
            </p>
          )}
        </div>

        {/* Realistic Envelope Stage */}
        <div className="mx-auto max-w-2xl envelope-stage">
          {!letterOpened ? (
            <button
              type="button"
              onClick={onOpenLetter}
              aria-label="Open wax-sealed letter for the year ahead"
              className="group relative mx-auto block w-full max-w-md aspect-[1.48/1] rounded-xl border border-[#D4AF6A]/45 bg-[#F2E6CF] shadow-[0_32px_80px_rgba(0,0,0,0.58)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B] cursor-pointer overflow-visible"
            >
              {/* Soft subtle parchment texture lines */}
              <svg viewBox="0 0 400 270" className="h-full w-full block rounded-xl" aria-hidden="true">
                <defs>
                  <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F5EBDA" />
                    <stop offset="100%" stopColor="#E3D2B5" />
                  </linearGradient>
                  <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FAF2E4" />
                    <stop offset="100%" stopColor="#DECAA8" />
                  </linearGradient>
                </defs>

                {/* Base */}
                <rect width="400" height="270" rx="10" fill="url(#envBody)" />
                {/* Side folds */}
                <polygon points="0,0 200,145 0,270" fill="#EADBC0" fillOpacity="0.65" />
                <polygon points="400,0 200,145 400,270" fill="#DFCEB0" fillOpacity="0.65" />
                {/* Bottom fold */}
                <polygon points="0,270 200,132 400,270" fill="#E8D8BC" stroke="#CBB692" strokeWidth="1" />
                {/* Top flap */}
                <polygon points="0,0 200,152 400,0" fill="url(#envFlap)" stroke="#CBB692" strokeWidth="1" />

                {/* Subtle recipient script */}
                <text
                  x="200"
                  y="222"
                  textAnchor="middle"
                  fill="#5E4638"
                  fontSize="20"
                  fontFamily="Cormorant Garamond, serif"
                  fontStyle="italic"
                >
                  For Arushi, always
                </text>
              </svg>

              {/* Burgundy Wax-Sealed Heart */}
              <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#A84353_0%,#7B2D3A_60%,#4E1721_100%)] shadow-[0_6px_20px_rgba(78,23,33,0.6),inset_0_2px_4px_rgba(255,215,220,0.28)] transition-transform duration-300 group-hover:scale-110">
                  <span className="text-2xl text-[#F2D9DC] leading-none" aria-hidden="true">
                    &#9829;
                  </span>
                </div>
              </div>
            </button>
          ) : (
            <div className="relative animate-reveal-up">
              {/* Opened envelope flap accent above the letter */}
              <div
                aria-hidden="true"
                className="mx-auto mb-[-18px] h-14 max-w-xl rounded-t-xl border-x border-t border-[#D4AF6A]/35 bg-gradient-to-b from-[#DFCEB0] to-[#C8B28E]/80 opacity-85"
              />

              {/* Full Parchment Letter */}
              <article className="relative z-10 rounded-2xl border border-[#D4AF6A]/45 bg-[#FAF5EB] px-7 py-10 sm:px-12 sm:py-14 text-[#261E19] shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
                <div className="flex items-center justify-between gap-4 border-b border-[#C9B390]/55 pb-5 mb-8">
                  <span className="font-serif text-lg italic text-[#7B2D3A]">
                    To my favourite girl
                  </span>
                  <span className="text-xs tracking-[0.16em] text-[#7A6656]">
                    For the year ahead
                  </span>
                </div>

                <p className="font-serif text-2xl sm:text-[26px] font-medium text-[#201914] mb-6">
                  {LETTER_CONTENT.salutation}
                </p>

                <div className="space-y-5 font-serif text-xl sm:text-[22px] leading-[1.72] text-[#352A22]">
                  {LETTER_CONTENT.paragraphs.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-[#C9B390]/45">
                  <p className="font-serif text-2xl sm:text-3xl italic font-medium text-[#7B2D3A]">
                    {LETTER_CONTENT.closing}
                  </p>
                </div>
              </article>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
