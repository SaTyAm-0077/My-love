import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  SNOWMAN_NOSE_BOOP_MESSAGES,
  SNOWMAN_OPTIONS,
  SNOWMAN_QUOTE,
} from '../data/wonderlandContent';
import type { SnowmanState } from '../utils/storage';
import { SnowCanvas } from './SnowCanvas';

interface SnowmanBuilderProps {
  snowman: SnowmanState;
  onChangeSnowman: (next: SnowmanState) => void;
}

type CategoryKey = 'hat' | 'scarf' | 'eyes' | 'nose' | 'buttons' | 'accessory';

const CATEGORIES: { key: CategoryKey; title: string; listKey: keyof typeof SNOWMAN_OPTIONS }[] = [
  { key: 'hat', title: 'Hat', listKey: 'hats' },
  { key: 'scarf', title: 'Scarf', listKey: 'scarves' },
  { key: 'eyes', title: 'Eyes', listKey: 'eyes' },
  { key: 'nose', title: 'Nose', listKey: 'noses' },
  { key: 'buttons', title: 'Buttons', listKey: 'buttons' },
  { key: 'accessory', title: 'Accessory', listKey: 'accessories' },
];

export function SnowmanBuilder({ snowman, onChangeSnowman }: SnowmanBuilderProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('hat');
  const [boopCount, setBoopCount] = useState(0);
  const [boopMessage, setBoopMessage] = useState<string | null>(null);
  const [booping, setBooping] = useState(false);

  const chosenCount = [
    snowman.hat,
    snowman.scarf,
    snowman.eyes,
    snowman.nose,
    snowman.buttons,
    snowman.accessory,
  ].filter(Boolean).length;

  const handleSelect = (key: CategoryKey, id: string) => {
    const updated: SnowmanState = {
      ...snowman,
      [key]: snowman[key] === id ? '' : id,
    };
    const allChosen =
      Boolean(updated.hat) &&
      Boolean(updated.scarf) &&
      Boolean(updated.eyes) &&
      Boolean(updated.nose) &&
      Boolean(updated.buttons) &&
      Boolean(updated.accessory);
    onChangeSnowman({
      ...updated,
      completed: allChosen ? true : updated.completed,
    });
  };

  const handleComplete = () => {
    setBoopMessage(null);
    onChangeSnowman({
      hat: snowman.hat || 'beanie',
      scarf: snowman.scarf || 'burgundy',
      eyes: snowman.eyes || 'happy',
      nose: snowman.nose || 'carrot',
      buttons: snowman.buttons || 'hearts',
      accessory: snowman.accessory || 'cocoa',
      completed: true,
    });
  };

  const handleReset = () => {
    setBoopMessage(null);
    setBoopCount(0);
    onChangeSnowman({
      hat: '',
      scarf: '',
      eyes: 'coal',
      nose: 'carrot',
      buttons: '',
      accessory: '',
      completed: false,
    });
  };

  const handleNoseBoop = () => {
    if (!snowman.completed) return;
    setBooping(false);
    window.requestAnimationFrame(() => setBooping(true));
    const msg = SNOWMAN_NOSE_BOOP_MESSAGES[boopCount % SNOWMAN_NOSE_BOOP_MESSAGES.length];
    setBoopMessage(msg);
    setBoopCount((c) => c + 1);
  };

  const activeDef = CATEGORIES.find((c) => c.key === activeCategory)!;
  const activeChoices = SNOWMAN_OPTIONS[activeDef.listKey];

  return (
    <section
      id="snowman"
      className="relative scroll-mt-20 py-18 sm:py-22 px-5 sm:px-8 bg-[#0B1714] border-b border-[#D4AF6A]/12"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.2em] text-[#E6C98B]/85">
            03 &middot; Out on the Snowy Terrace
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]">
            Build a Snowman Together
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F2E9D8]/80">
            Dress up a little winter friend outside the cabin window. Once he comes to life, try tapping his nose.
          </p>
        </div>

        {/* Compact Centered Snowy Outdoor Scene */}
        <div className="mt-9 overflow-hidden rounded-2xl border border-[#C8D3DC]/20 bg-gradient-to-b from-[#0F1B30] via-[#1B2F4B] to-[#263C55] shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
          <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden">
            <SnowCanvas
              density={snowman.completed ? 60 : 34}
              speedMultiplier={snowman.completed ? 1.0 : 0.65}
              opacity={0.72}
              className="absolute inset-0 h-full w-full"
            />

            {/* Speech bubble once completed (or nose boop reply) */}
            {snowman.completed && (
              <div className="absolute right-4 sm:right-6 top-4 sm:top-5 z-20 max-w-[260px] sm:max-w-[300px] rounded-2xl border border-[#E6C98B]/45 bg-[#FAF5EB] px-4 py-3 text-center text-[#241D18] shadow-[0_14px_32px_rgba(0,0,0,0.32)] animate-reveal-up">
                <p className="font-serif text-base sm:text-lg italic leading-snug">
                  &ldquo;{boopMessage || SNOWMAN_QUOTE}&rdquo;
                </p>
                <p className="mt-1 text-[10px] tracking-[0.14em] text-[#873241]">
                  {boopMessage ? 'Tap his nose again' : 'Psst: tap his nose'}
                </p>
              </div>
            )}

            {/* Illustrated Snowy Landscape with Pine Trees, Cabin & Centered Snowman */}
            <svg
              viewBox="0 0 720 320"
              className="relative z-10 h-full w-full block"
              preserveAspectRatio="xMidYMax slice"
              aria-label="Interactive snowman in a snowy winter clearing"
            >
              <defs>
                <radialGradient id="snowBallGrad" cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="68%" stopColor="#E9EFF5" />
                  <stop offset="100%" stopColor="#C4D1DE" />
                </radialGradient>
                <radialGradient id="cabinWinGlow" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFD98E" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E39B47" stopOpacity="0.7" />
                </radialGradient>
                <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5E9CE" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F5E9CE" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft winter moon & faint stars */}
              <circle cx="115" cy="64" r="42" fill="url(#moonHalo)" />
              <circle cx="115" cy="64" r="15" fill="#F5E9CE" fillOpacity="0.92" />
              <circle cx="52" cy="48" r="1.4" fill="#FAF5EB" fillOpacity="0.75" />
              <circle cx="195" cy="42" r="1.6" fill="#FAF5EB" fillOpacity="0.7" />
              <circle cx="282" cy="70" r="1.2" fill="#FAF5EB" fillOpacity="0.6" />
              <circle cx="445" cy="38" r="1.4" fill="#FAF5EB" fillOpacity="0.7" />
              <circle cx="628" cy="54" r="1.6" fill="#FAF5EB" fillOpacity="0.65" />

              {/* Rolling distant snow hills */}
              <path d="M0 245 Q175 202 360 232 Q540 198 720 238 L720 320 L0 320 Z" fill="#2A4058" opacity="0.55" />

              {/* Background pine trees (left & right clusters) */}
              <g>
                <polygon points="32,258 64,164 96,258" fill="#17303C" />
                <polygon points="44,258 64,186 84,258" fill="#1F3E4A" />
                <polygon points="78,256 106,182 134,256" fill="#132934" />
                <polygon points="154,256 178,196 202,256" fill="#19333F" />

                <polygon points="518,256 544,186 570,256" fill="#17303C" />
                <polygon points="586,258 618,168 650,258" fill="#132934" />
                <polygon points="632,260 668,176 704,260" fill="#1B3642" />
                {/* Subtle snow caps on pines */}
                <path d="M64 164 L52 198 Q64 192 76 198 Z" fill="#E6EEF5" fillOpacity="0.6" />
                <path d="M618 168 L606 200 Q618 194 630 200 Z" fill="#E6EEF5" fillOpacity="0.55" />
              </g>

              {/* Cozy small wooden cabin on the left background */}
              <g transform="translate(108, 198)">
                {/* Chimney & rising smoke */}
                <rect x="64" y="-8" width="11" height="22" fill="#4A352A" />
                <circle cx="70" cy="-14" r="4.5" fill="#E8EEF4" className="animate-smoke-rise" />
                <circle
                  cx="73"
                  cy="-14"
                  r="4"
                  fill="#E8EEF4"
                  className="animate-smoke-rise"
                  style={{ ['--delay' as string]: '1.8s' }}
                />
                {/* Cabin body */}
                <rect x="8" y="20" width="80" height="44" rx="2" fill="#4A3327" />
                {/* Snow-covered roof */}
                <path d="M0 24 L48 -4 L96 24 L90 28 L48 3 L6 28 Z" fill="#F2F6FA" />
                {/* Glowing warm windows */}
                <rect x="20" y="32" width="16" height="14" rx="1.5" fill="url(#cabinWinGlow)" stroke="#2F1F17" strokeWidth="1.5" />
                <line x1="28" y1="32" x2="28" y2="46" stroke="#2F1F17" strokeWidth="1.2" />
                <rect x="60" y="32" width="16" height="14" rx="1.5" fill="url(#cabinWinGlow)" stroke="#2F1F17" strokeWidth="1.5" />
                <line x1="68" y1="32" x2="68" y2="46" stroke="#2F1F17" strokeWidth="1.2" />
                {/* Tiny wooden door */}
                <rect x="42" y="38" width="12" height="26" rx="1.5" fill="#2F1F17" />
                <circle cx="51" cy="52" r="1.2" fill="#D4AF6A" />
              </g>

              {/* Foreground rolling snow ground */}
              <path d="M0 256 Q190 240 360 256 Q530 240 720 256 L720 320 L0 320 Z" fill="#DCE5EE" />
              <path d="M0 274 Q240 258 460 274 Q600 264 720 274 L720 320 L0 320 Z" fill="#F4F7FA" />

              {/* Ground shadow beneath snowman */}
              <ellipse cx="360" cy="280" rx="64" ry="11" fill="#8FA3B8" fillOpacity="0.48" />

              {/* Properly Centered Snowman */}
              <g transform="translate(160, 0)">
                <g
                  className={snowman.completed ? 'animate-snowman-cheer' : ''}
                  style={{ transformOrigin: '200px 272px' }}
                >
                  {/* Twig Arms */}
                  <g stroke="#5D4031" strokeWidth="4.5" strokeLinecap="round">
                    <path d="M156 184 L112 162" />
                    <path d="M126 168 L120 152" strokeWidth="3" />
                    <path d="M124 167 L110 174" strokeWidth="3" />
                  </g>

                  {/* Right arm (waves when finished!) */}
                  <g
                    className={snowman.completed ? 'animate-wave-arm' : ''}
                    style={{ transformOrigin: '244px 184px' }}
                  >
                    <g stroke="#5D4031" strokeWidth="4.5" strokeLinecap="round">
                      <path d="M244 184 L288 158" />
                      <path d="M274 166 L280 150" strokeWidth="3" />
                      <path d="M276 165 L292 170" strokeWidth="3" />
                    </g>

                    {/* Held accessories with pop animation */}
                    {snowman.accessory === 'cocoa' && (
                      <g key="cocoa" transform="translate(278, 146)" className="animate-accessory-pop" style={{ transformOrigin: '11px 16px' }}>
                        <rect x="0" y="6" width="22" height="20" rx="3" fill="#873241" stroke="#E6C98B" strokeWidth="1.2" />
                        <path d="M22 10 C29 10, 29 21, 22 21" stroke="#873241" strokeWidth="2.5" fill="none" />
                        <path d="M6 2 Q4 -4 8 -8" stroke="#FAF5EB" strokeWidth="1.6" strokeOpacity="0.7" fill="none" strokeLinecap="round" className="animate-smoke-rise" />
                        <path d="M14 2 Q12 -4 16 -8" stroke="#FAF5EB" strokeWidth="1.6" strokeOpacity="0.7" fill="none" strokeLinecap="round" className="animate-smoke-rise" style={{ ['--delay' as string]: '1.2s' }} />
                      </g>
                    )}
                    {snowman.accessory === 'lantern' && (
                      <g key="lantern" transform="translate(278, 162)" className="animate-accessory-pop" style={{ transformOrigin: '12px 16px' }}>
                        <line x1="12" y1="-4" x2="12" y2="6" stroke="#D4AF6A" strokeWidth="2" />
                        <rect x="4" y="6" width="16" height="22" rx="3" fill="#F4C881" stroke="#4D3729" strokeWidth="2" />
                        <circle cx="12" cy="17" r="5" fill="#FFF8E2" />
                      </g>
                    )}
                    {snowman.accessory === 'mittens' && (
                      <g key="mitten-r" fill="#873241" stroke="#F2E6CF" strokeWidth="1.2" className="animate-accessory-pop" style={{ transformOrigin: '288px 158px' }}>
                        <ellipse cx="288" cy="158" rx="9" ry="7" />
                        <ellipse cx="281" cy="154" rx="4" ry="3" />
                      </g>
                    )}
                  </g>

                  {snowman.accessory === 'mittens' && (
                    <g key="mitten-l" fill="#873241" stroke="#F2E6CF" strokeWidth="1.2" className="animate-accessory-pop" style={{ transformOrigin: '112px 162px' }}>
                      <ellipse cx="112" cy="162" rx="9" ry="7" />
                      <ellipse cx="119" cy="158" rx="4" ry="3" />
                    </g>
                  )}

                  {/* Bottom snowball */}
                  <circle cx="200" cy="238" r="44" fill="url(#snowBallGrad)" />
                  {/* Middle snowball */}
                  <circle cx="200" cy="180" r="35" fill="url(#snowBallGrad)" />
                  {/* Head snowball */}
                  <circle cx="200" cy="128" r="26" fill="url(#snowBallGrad)" />

                  {/* Soft blush cheeks */}
                  <ellipse cx="185" cy="133" rx="4.5" ry="2.6" fill="#E8B4BC" fillOpacity="0.6" />
                  <ellipse cx="215" cy="133" rx="4.5" ry="2.6" fill="#E8B4BC" fillOpacity="0.6" />

                  {/* Eyes */}
                  <g key={`eyes-${snowman.eyes}`} className="animate-accessory-pop" style={{ transformOrigin: '200px 123px' }}>
                    {snowman.eyes === 'coal' && (
                      <g fill="#1F1B1A">
                        <circle cx="191" cy="123" r="3.2" />
                        <circle cx="209" cy="123" r="3.2" />
                      </g>
                    )}
                    {snowman.eyes === 'happy' && (
                      <g fill="none" stroke="#1F1B1A" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M187 125 Q191 119 195 125" />
                        <path d="M205 125 Q209 119 213 125" />
                      </g>
                    )}
                    {snowman.eyes === 'sparkle' && (
                      <g>
                        <circle cx="191" cy="123" r="3.8" fill="#1F1B1A" />
                        <circle cx="192.2" cy="121.8" r="1.3" fill="#FFF8E2" />
                        <circle cx="209" cy="123" r="3.8" fill="#1F1B1A" />
                        <circle cx="210.2" cy="121.8" r="1.3" fill="#FFF8E2" />
                      </g>
                    )}
                  </g>

                  {/* Sweet coal smile */}
                  <g fill="#2B2524">
                    <circle cx="192" cy="138" r="1.4" />
                    <circle cx="196.5" cy="140.5" r="1.4" />
                    <circle cx="203.5" cy="140.5" r="1.4" />
                    <circle cx="208" cy="138" r="1.4" />
                  </g>

                  {/* Interactive Nose (boopable once completed!) */}
                  <g
                    onClick={handleNoseBoop}
                    onAnimationEnd={() => setBooping(false)}
                    role={snowman.completed ? 'button' : undefined}
                    aria-label={snowman.completed ? "Tap the snowman's nose" : undefined}
                    className={`${snowman.completed ? 'cursor-pointer' : ''} ${booping ? 'animate-nose-boop' : ''}`}
                    style={{ transformOrigin: '204px 131px' }}
                  >
                    {/* Generous invisible hit area for touch booping */}
                    {snowman.completed && (
                      <circle cx="206" cy="131" r="16" fill="transparent" />
                    )}
                    {snowman.nose === 'carrot' && (
                      <path d="M200 128 L221 131 L200 135 Z" fill="#DF7F41" stroke="#B95F28" strokeWidth="0.6" />
                    )}
                    {snowman.nose === 'button' && (
                      <circle cx="200" cy="130" r="4" fill="#D4AF6A" stroke="#8C6B2C" strokeWidth="1" />
                    )}
                    {snowman.nose === 'acorn' && (
                      <g>
                        <ellipse cx="200" cy="131" rx="4.2" ry="3.4" fill="#8B5E3C" />
                        <path d="M195 130 Q200 126 205 130" fill="#5B3B24" />
                      </g>
                    )}
                  </g>

                  {/* Buttons */}
                  <g key={`buttons-${snowman.buttons}`} className="animate-accessory-pop" style={{ transformOrigin: '200px 182px' }}>
                    {snowman.buttons === 'coal' && (
                      <g fill="#221E1D">
                        <circle cx="200" cy="168" r="3.8" />
                        <circle cx="200" cy="182" r="3.8" />
                        <circle cx="200" cy="196" r="3.8" />
                      </g>
                    )}
                    {snowman.buttons === 'gold' && (
                      <g fill="#D4AF6A" stroke="#8F6E2E" strokeWidth="0.8">
                        <circle cx="200" cy="168" r="4.2" />
                        <circle cx="200" cy="182" r="4.2" />
                        <circle cx="200" cy="196" r="4.2" />
                      </g>
                    )}
                    {snowman.buttons === 'hearts' && (
                      <g fill="#D47F8E">
                        {[169, 183, 197].map((cy) => (
                          <path
                            key={cy}
                            d={`M200 ${cy + 3.5} C200 ${cy + 3.5}, 195 ${cy}, 195 ${cy - 2} C195 ${cy - 4}, 198.2 ${cy - 4}, 200 ${cy - 1.5} C201.8 ${cy - 4}, 205 ${cy - 4}, 205 ${cy - 2} C205 ${cy}, 200 ${cy + 3.5}, 200 ${cy + 3.5}Z`}
                          />
                        ))}
                      </g>
                    )}
                  </g>

                  {/* Scarf */}
                  {snowman.scarf && (() => {
                    const color =
                      snowman.scarf === 'burgundy'
                        ? '#873241'
                        : snowman.scarf === 'champagne'
                        ? '#D4AF6A'
                        : snowman.scarf === 'blush'
                        ? '#E8B4BC'
                        : '#1F4B3C';
                    const stripe = snowman.scarf === 'champagne' ? '#6B2531' : '#F2E6CF';
                    return (
                      <g key={`scarf-${snowman.scarf}`} className="animate-accessory-pop" style={{ transformOrigin: '200px 158px' }}>
                        <path d="M175 151 Q200 162 225 151 L224 160 Q200 171 176 160 Z" fill={color} />
                        <path d="M208 156 L218 156 L225 190 L212 192 Z" fill={color} />
                        <line x1="212" y1="184" x2="224" y2="182" stroke={stripe} strokeWidth="2.2" />
                        <line x1="213" y1="188" x2="224" y2="186" stroke={stripe} strokeWidth="1.6" />
                      </g>
                    );
                  })()}

                  {/* Satin Bow accessory */}
                  {snowman.accessory === 'bow' && (
                    <g key="bow" transform="translate(200, 157)" className="animate-accessory-pop">
                      <path d="M0 0 C-10 -9, -18 -5, -15 3 C-12 7, -4 4, 0 0Z" fill="#E8B4BC" stroke="#FAF5EB" strokeWidth="0.7" />
                      <path d="M0 0 C10 -9, 18 -5, 15 3 C12 7, 4 4, 0 0Z" fill="#E8B4BC" stroke="#FAF5EB" strokeWidth="0.7" />
                      <circle cx="0" cy="0" r="3" fill="#873241" />
                    </g>
                  )}

                  {/* Hats */}
                  <g key={`hat-${snowman.hat}`} className="animate-accessory-pop" style={{ transformOrigin: '200px 102px' }}>
                    {snowman.hat === 'top-hat' && (
                      <g>
                        <rect x="171" y="102" width="58" height="7" rx="3" fill="#1F1B1D" />
                        <rect x="180" y="72" width="40" height="32" rx="3" fill="#242024" />
                        <rect x="180" y="95" width="40" height="6" fill="#873241" />
                      </g>
                    )}
                    {snowman.hat === 'beanie' && (
                      <g>
                        <path d="M175 110 C175 82, 225 82, 225 110 Z" fill="#873241" />
                        <rect x="172" y="103" width="56" height="10" rx="5" fill="#F2E6CF" />
                        <circle cx="200" cy="81" r="7" fill="#F2E6CF" />
                      </g>
                    )}
                    {snowman.hat === 'beret' && (
                      <g transform="rotate(-8 200 104)">
                        <ellipse cx="200" cy="103" rx="28" ry="11" fill="#D89AA4" />
                        <rect x="198" y="88" width="4" height="6" rx="2" fill="#873241" />
                      </g>
                    )}
                    {snowman.hat === 'earmuffs' && (
                      <g>
                        <path d="M174 124 C174 92, 226 92, 226 124" stroke="#E6C98B" strokeWidth="5" fill="none" />
                        <ellipse cx="174" cy="126" rx="7" ry="11" fill="#D4AF6A" />
                        <ellipse cx="226" cy="126" rx="7" ry="11" fill="#D4AF6A" />
                      </g>
                    )}
                  </g>
                </g>
              </g>
            </svg>
          </div>

          {/* Neat Customisation Panel Directly Underneath the Scene */}
          <div className="border-t border-[#D4AF6A]/18 bg-[#10211C] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#FAF5EB]/10">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.key;
                  const hasPick = Boolean(snowman[cat.key]);
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E6C98B] ${
                        active
                          ? 'bg-[#D4AF6A] text-[#0B1714]'
                          : 'bg-[#0B1714]/55 text-[#F2E9D8]/80 hover:text-[#FAF5EB] hover:bg-[#19332B]'
                      }`}
                    >
                      {cat.title}
                      {hasPick && !active ? ' ·' : ''}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#F2E9D8]/60 tabular-nums">
                {chosenCount} / 6 styled
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {activeChoices.map((choice) => {
                const selected = snowman[activeCategory] === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelect(activeCategory, choice.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E6C98B] ${
                      selected
                        ? 'border-[#E6C98B]/75 bg-[#D4AF6A]/18 text-[#FAF5EB]'
                        : 'border-[#FAF5EB]/10 bg-[#0B1714]/45 text-[#F2E9D8]/80 hover:border-[#D4AF6A]/40 hover:text-[#FAF5EB]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border border-[#FAF5EB]/25 shrink-0"
                      style={{ backgroundColor: choice.color }}
                    />
                    <span className="text-xs sm:text-sm font-medium truncate">{choice.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#FAF5EB]/10 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF5EB]/15 px-4 py-2 text-xs font-medium text-[#F2E9D8]/80 hover:border-[#D4AF6A]/45 hover:text-[#FAF5EB] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleComplete}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF6A] px-5 py-2 text-xs font-medium text-[#0B1714] hover:bg-[#E6C98B] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{snowman.completed ? 'Make Him Wave!' : 'Bring Him to Life'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
