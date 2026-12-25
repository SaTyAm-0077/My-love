import { useRef, useState } from 'react';
import { RotateCcw, Sparkles, Undo2, Check } from 'lucide-react';
import {
  HIDDEN_NOTES,
  ORNAMENT_OPTIONS,
  TREE_COPY,
  type HiddenNote,
  type OrnamentKind,
} from '../data/wonderlandContent';
import type { PlacedOrnament } from '../utils/storage';
import { OrnamentSvg } from './OrnamentSvg';

interface TreeDecoratorProps {
  placedOrnaments: PlacedOrnament[];
  starPlaced: boolean;
  discoveredNoteIds: string[];
  onAddOrnament: (ornament: PlacedOrnament) => void;
  onRemoveOrnament: (id: string) => void;
  onUndoOrnament: () => void;
  onResetTree: () => void;
  onPlaceStar: () => void;
  onOpenNote: (note: HiddenNote) => void;
}

// Precomputed fairy light garland coordinates on the tree with varied warm colors
const FAIRY_LIGHTS = [
  // Strand 1
  { x: 43, y: 26, c: '#FFF2C6' }, { x: 47.5, y: 28.5, c: '#FFE09B' }, { x: 52, y: 29.5, c: '#FFF6DE' }, { x: 56.5, y: 28, c: '#F5C97B' },
  // Strand 2
  { x: 38.5, y: 37.5, c: '#FFE6A8' }, { x: 43.5, y: 40.5, c: '#FFF4D6' }, { x: 49.5, y: 41.5, c: '#F7C97E' }, { x: 55.5, y: 40.5, c: '#FFE4A3' }, { x: 61, y: 37.5, c: '#FFF6E0' },
  // Strand 3
  { x: 33.5, y: 49.5, c: '#FFF2C6' }, { x: 39.5, y: 53, c: '#F6CC82' }, { x: 46, y: 55, c: '#FFF8E6' }, { x: 52.5, y: 55, c: '#F4D594' }, { x: 59, y: 53, c: '#FFE1A1' }, { x: 65, y: 49.5, c: '#FFF2C6' },
  // Strand 4
  { x: 29.5, y: 62, c: '#F7C97E' }, { x: 36, y: 66, c: '#FFF6DD' }, { x: 43, y: 68.5, c: '#FFE09B' }, { x: 50, y: 69, c: '#FFF4D6' }, { x: 57, y: 68, c: '#F5C778' }, { x: 63.5, y: 65.5, c: '#FFE9B5' }, { x: 69.5, y: 61.5, c: '#FFF6E0' },
  // Strand 5
  { x: 25.5, y: 74, c: '#FFF2C6' }, { x: 33, y: 77.5, c: '#F6CC82' }, { x: 41, y: 79.5, c: '#FFF6DD' }, { x: 49.5, y: 80.5, c: '#FFE09B' }, { x: 58, y: 79.5, c: '#F5C97B' }, { x: 66, y: 77.5, c: '#FFF4D6' }, { x: 73, y: 74, c: '#FFE4A3' },
];

const HANGING_KINDS: ReadonlySet<OrnamentKind> = new Set([
  'bauble-gold',
  'bauble-pink',
  'bauble-burgundy',
  'heart',
  'star',
  'bell',
  'ribbon',
]);

const SPARKLE_BURST = Array.from({ length: 14 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 14;
  const dist = 48 + (i % 3) * 26;
  return {
    id: i,
    tx: `${Math.cos(angle) * dist}px`,
    ty: `${Math.sin(angle) * dist}px`,
  };
});

/** Check whether a percentage point lies roughly inside the evergreen silhouette */
function isPointOnTree(xPct: number, yPct: number): boolean {
  if (yPct < 17 || yPct > 83) return false;
  const progress = (yPct - 17) / (83 - 17); // 0 at tip, 1 at base
  const halfWidth = 4 + progress * 25.5;
  return Math.abs(xPct - 50) <= halfWidth;
}

export function TreeDecorator({
  placedOrnaments,
  starPlaced,
  discoveredNoteIds,
  onAddOrnament,
  onRemoveOrnament,
  onUndoOrnament,
  onResetTree,
  onPlaceStar,
  onOpenNote,
}: TreeDecoratorProps) {
  const [selectedKind, setSelectedKind] = useState<OrnamentKind>('bauble-gold');
  const [dragKind, setDragKind] = useState<OrnamentKind | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [starBurstKey, setStarBurstKey] = useState(0);
  const [showClues, setShowClues] = useState(false);
  const [heartMessageVisible, setHeartMessageVisible] = useState(false);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const placeAtClientCoords = (kind: OrnamentKind, clientX: number, clientY: number) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPercent = ((clientX - rect.left) / rect.width) * 100;
    const yPercent = ((clientY - rect.top) / rect.height) * 100;

    // Snap slightly inward if user taps just beside the branch
    let finalX = xPercent;
    let finalY = Math.min(82, Math.max(19, yPercent));
    if (!isPointOnTree(finalX, finalY)) {
      const progress = (finalY - 17) / (83 - 17);
      const maxHalf = 3 + progress * 24;
      finalX = Math.max(50 - maxHalf, Math.min(50 + maxHalf, finalX));
    }

    onAddOrnament({
      id: `orn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind,
      xPercent: finalX,
      yPercent: finalY,
      scale: kind === 'lights' || kind === 'tiny-star' ? 0.92 : 0.94 + Math.random() * 0.22,
    });

    if (kind === 'heart') {
      setHeartMessageVisible(true);
    }
  };

  const handleSceneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Ignore clicks on buttons (hidden notes, placed ornaments, star trigger)
    if ((e.target as HTMLElement).closest('button')) return;
    placeAtClientCoords(selectedKind, e.clientX, e.clientY);
  };

  const handlePalettePointerDown = (kind: OrnamentKind, e: React.PointerEvent<HTMLButtonElement>) => {
    setSelectedKind(kind);
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const startX = e.clientX;
    const startY = e.clientY;
    let dragging = false;

    const handleMove = (mv: PointerEvent) => {
      if (!dragging && Math.hypot(mv.clientX - startX, mv.clientY - startY) > 10) {
        dragging = true;
        setDragKind(kind);
      }
      if (dragging) {
        setDragPos({ x: mv.clientX, y: mv.clientY });
      }
    };

    const handleUp = (up: PointerEvent) => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);

      if (dragging && sceneRef.current) {
        const rect = sceneRef.current.getBoundingClientRect();
        if (
          up.clientX >= rect.left &&
          up.clientX <= rect.right &&
          up.clientY >= rect.top &&
          up.clientY <= rect.bottom
        ) {
          placeAtClientCoords(kind, up.clientX, up.clientY);
        }
      }
      setDragKind(null);
      setDragPos(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const handleStarClick = () => {
    setStarBurstKey((k) => k + 1);
    onPlaceStar();
  };

  return (
    <section
      id="tree"
      className="relative scroll-mt-20 py-20 sm:py-24 px-5 sm:px-8 border-b border-[#D4AF6A]/12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.2em] text-[#E6C98B]/85">
            01 &middot; The Winter Parlor
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]">
            {TREE_COPY.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F2E9D8]/82">
            {TREE_COPY.description}
          </p>
          <p className="mt-3 text-xs text-[#E8B4BC]/90">
            Psst&hellip; there are also {HIDDEN_NOTES.length} tiny hidden notes tucked around this room ({discoveredNoteIds.length} of {HIDDEN_NOTES.length} found).
          </p>
        </div>

        {/* Main Parlor Scene + Ornament Tray */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Cozy Room Scene */}
          <div className="lg:col-span-8">
            <div
              ref={sceneRef}
              onClick={handleSceneClick}
              role="application"
              aria-label="Evergreen tree decorating canvas. Select an ornament and tap or drag onto the tree."
              className="relative aspect-[4/3] sm:aspect-[16/12] w-full overflow-hidden rounded-2xl border border-[#D4AF6A]/22 bg-[#0D1E19] shadow-[0_24px_70px_rgba(0,0,0,0.45)] select-none cursor-crosshair touch-manipulation"
            >
              {/* Warm cabin interior backdrop SVG */}
              <svg
                viewBox="0 0 800 600"
                className="h-full w-full block"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E1F1B" />
                    <stop offset="68%" stopColor="#142B24" />
                    <stop offset="100%" stopColor="#0D1915" />
                  </linearGradient>
                  <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0C172B" />
                    <stop offset="60%" stopColor="#182B47" />
                    <stop offset="100%" stopColor="#263B59" />
                  </linearGradient>
                  <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2B1F19" />
                    <stop offset="100%" stopColor="#160F0C" />
                  </linearGradient>
                  <radialGradient id="treeAura" cx="50%" cy="48%" r="44%">
                    <stop offset="0%" stopColor="#F2B866" stopOpacity={starPlaced ? '0.42' : '0.14'} />
                    <stop offset="55%" stopColor="#D4AF6A" stopOpacity={starPlaced ? '0.14' : '0.04'} />
                    <stop offset="100%" stopColor="#0E1F1B" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="hearthGlow" cx="0%" cy="55%" r="35%">
                    <stop offset="0%" stopColor="#E3974A" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E3974A" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="pineTier1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#215141" />
                    <stop offset="100%" stopColor="#113026" />
                  </linearGradient>
                  <linearGradient id="pineTier2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1D483A" />
                    <stop offset="100%" stopColor="#0F2A22" />
                  </linearGradient>
                  <linearGradient id="pineTier3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#183E32" />
                    <stop offset="100%" stopColor="#0C221C" />
                  </linearGradient>
                </defs>

                {/* Timber wall */}
                <rect width="800" height="510" fill="url(#wallGrad)" />
                {/* Subtle vertical paneling lines */}
                {Array.from({ length: 16 }).map((_, i) => (
                  <line
                    key={i}
                    x1={i * 50}
                    y1="0"
                    x2={i * 50}
                    y2="510"
                    stroke="#FAF5EB"
                    strokeOpacity="0.025"
                    strokeWidth="1"
                  />
                ))}

                {/* Arched snowy winter window on right background */}
                <g transform="translate(565, 58)">
                  <path
                    d="M0 190 L0 85 C0 25, 165 25, 165 85 L165 190 Z"
                    fill="url(#windowSky)"
                    stroke="#463327"
                    strokeWidth="10"
                  />
                  {/* Distant snowy pine silhouettes */}
                  <polygon points="15,190 38,125 60,190" fill="#122136" />
                  <polygon points="48,190 78,108 108,190" fill="#0F1C2F" />
                  <polygon points="95,190 128,118 160,190" fill="#132338" />
                  {/* Tiny moon & window snow specks */}
                  <circle cx="122" cy="70" r="10" fill="#F5E9CE" fillOpacity="0.85" />
                  <circle cx="42" cy="82" r="2" fill="#FAF5EB" fillOpacity="0.7" />
                  <circle cx="75" cy="96" r="1.5" fill="#FAF5EB" fillOpacity="0.6" />
                  <circle cx="110" cy="128" r="2" fill="#FAF5EB" fillOpacity="0.65" />
                  <circle cx="52" cy="145" r="1.7" fill="#FAF5EB" fillOpacity="0.75" />
                  <circle cx="135" cy="150" r="1.8" fill="#FAF5EB" fillOpacity="0.55" />
                  <circle cx="88" cy="68" r="1.3" fill="#FAF5EB" fillOpacity="0.55" />
                  {/* Window panes */}
                  <line x1="82.5" y1="38" x2="82.5" y2="190" stroke="#463327" strokeWidth="6" />
                  <line x1="0" y1="115" x2="165" y2="115" stroke="#463327" strokeWidth="6" />
                  {/* Snowy sill */}
                  <rect x="-12" y="186" width="189" height="16" rx="3" fill="#463327" />
                  <path d="M-4 186 Q40 179 90 185 Q135 178 168 186 Z" fill="#DDE6ED" fillOpacity="0.8" />
                </g>

                {/* Subtle left fireplace mantel silhouette */}
                <g>
                  <rect x="0" y="160" width="118" height="22" rx="3" fill="#3B2A20" />
                  <rect x="0" y="182" width="102" height="328" fill="#2A1E17" />
                  <rect x="0" y="340" width="66" height="170" fill="#18100C" />
                  <ellipse cx="26" cy="485" rx="36" ry="22" fill="#E3974A" fillOpacity="0.22" />
                  {/* Tiny mantel candles */}
                  <rect x="34" y="132" width="9" height="28" rx="1" fill="#F2E6CF" />
                  <ellipse cx="38.5" cy="126" rx="4" ry="7" fill="#F4C881" opacity="0.9" />
                  <rect x="64" y="140" width="8" height="20" rx="1" fill="#E8D8BE" />
                  <ellipse cx="68" cy="134" rx="3.5" ry="6" fill="#F4C881" opacity="0.85" />
                </g>

                <rect width="800" height="600" fill="url(#hearthGlow)" />

                {/* Floor & rug */}
                <rect x="0" y="492" width="800" height="108" fill="url(#floorGrad)" />
                <line x1="0" y1="492" x2="800" y2="492" stroke="#4D3729" strokeWidth="2" />
                <ellipse cx="400" cy="528" rx="235" ry="38" fill="#5A232D" fillOpacity="0.58" />
                <ellipse cx="400" cy="528" rx="215" ry="31" fill="none" stroke="#D4AF6A" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />

                {/* Small wooden side table on right */}
                <g transform="translate(652, 428)">
                  <rect x="0" y="0" width="110" height="12" rx="3" fill="#4B3426" />
                  <rect x="14" y="12" width="10" height="82" fill="#352319" />
                  <rect x="86" y="12" width="10" height="82" fill="#352319" />
                  {/* Warm coaster & cup */}
                  <rect x="20" y="-14" width="22" height="14" rx="3" fill="#E6D8C3" />
                  <path d="M42 -11 C49 -11, 49 -3, 42 -3" stroke="#E6D8C3" strokeWidth="2.5" fill="none" />
                </g>

                {/* Warm glow aura behind tree (brightens dramatically when star placed) */}
                <ellipse cx="400" cy="300" rx="290" ry="260" fill="url(#treeAura)" />

                {/* Evergreen Tree Trunk & Base Skirt */}
                <rect x="378" y="468" width="44" height="52" rx="4" fill="#4A2E20" />
                <ellipse cx="400" cy="520" rx="88" ry="18" fill="#F2E6CF" fillOpacity="0.92" />
                <ellipse cx="400" cy="520" rx="76" ry="12" fill="none" stroke="#D4AF6A" strokeOpacity="0.45" strokeWidth="1.5" />

                {/* Lush 5-Tier Detailed Evergreen Tree Silhouette with depth shadows */}
                <g>
                  {/* Soft ambient shadow behind tree */}
                  <ellipse cx="400" cy="488" rx="220" ry="26" fill="#07120E" fillOpacity="0.6" />

                  {/* Tier 5 (bottom widest boughs) */}
                  <path
                    d="M400 330 L162 496 Q205 478 242 498 Q282 476 322 500 Q362 480 400 504 Q438 480 478 500 Q518 476 558 498 Q595 478 638 496 Z"
                    fill="#0D261E"
                  />
                  <path
                    d="M400 326 L184 480 Q232 465 274 482 Q318 463 360 484 Q400 468 440 484 Q482 463 526 482 Q568 465 616 480 Z"
                    fill="url(#pineTier3)"
                  />

                  {/* Tier 4 */}
                  <path
                    d="M400 262 L198 424 Q242 408 282 426 Q326 406 365 428 Q400 410 435 428 Q474 406 518 426 Q558 408 602 424 Z"
                    fill="#0F2D23"
                  />
                  <path
                    d="M400 258 L216 408 Q264 394 310 412 Q355 392 400 414 Q445 392 490 412 Q536 394 584 408 Z"
                    fill="url(#pineTier2)"
                  />

                  {/* Tier 3 */}
                  <path
                    d="M400 198 L244 348 Q286 334 328 352 Q368 334 400 356 Q432 334 472 352 Q514 334 556 348 Z"
                    fill="#123529"
                  />
                  <path
                    d="M400 194 L258 334 Q304 320 348 338 Q376 322 400 340 Q424 322 452 338 Q496 320 542 334 Z"
                    fill="url(#pineTier1)"
                  />

                  {/* Tier 2 */}
                  <path
                    d="M400 138 L288 272 Q324 260 358 276 Q382 260 400 278 Q418 260 442 276 Q476 260 512 272 Z"
                    fill="#153E30"
                  />
                  <path
                    d="M400 134 L300 258 Q338 246 372 262 Q400 248 428 262 Q462 246 500 258 Z"
                    fill="#215442"
                  />

                  {/* Tier 1 (crown) */}
                  <path
                    d="M400 96 L332 204 Q360 194 382 206 Q400 196 418 206 Q440 194 468 204 Z"
                    fill="#26614C"
                  />

                  {/* Delicate layered pine needle highlights */}
                  <g stroke="#9CC4B5" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" fill="none">
                    <path d="M400 98 L336 198" />
                    <path d="M400 98 L464 198" strokeOpacity="0.12" />
                    <path d="M358 186 L304 252" />
                    <path d="M332 252 L262 328" />
                    <path d="M298 328 L220 402" />
                    <path d="M262 402 L188 474" />
                    <path d="M442 186 L496 252" strokeOpacity="0.12" />
                    <path d="M468 252 L538 328" strokeOpacity="0.12" />
                    <path d="M502 328 L580 402" strokeOpacity="0.12" />
                    <path d="M538 402 L612 474" strokeOpacity="0.12" />
                  </g>

                  {/* Soft interior depth tufts */}
                  <g fill="#2C6B55" fillOpacity="0.24">
                    <ellipse cx="378" cy="222" rx="18" ry="6" transform="rotate(-12 378 222)" />
                    <ellipse cx="424" cy="236" rx="18" ry="6" transform="rotate(14 424 236)" />
                    <ellipse cx="352" cy="306" rx="22" ry="7" transform="rotate(-10 352 306)" />
                    <ellipse cx="448" cy="316" rx="22" ry="7" transform="rotate(12 448 316)" />
                    <ellipse cx="318" cy="382" rx="26" ry="7" transform="rotate(-9 318 382)" />
                    <ellipse cx="478" cy="388" rx="26" ry="7" transform="rotate(10 478 388)" />
                    <ellipse cx="290" cy="456" rx="28" ry="8" transform="rotate(-8 290 456)" />
                    <ellipse cx="508" cy="462" rx="28" ry="8" transform="rotate(9 508 462)" />
                  </g>

                  {/* Subtle snow-dusted tips when star isn't lit or gently gleaming */}
                  <g fill="#E6EEF3" fillOpacity="0.18">
                    <ellipse cx="332" cy="204" rx="10" ry="3" transform="rotate(-18 332 204)" />
                    <ellipse cx="468" cy="204" rx="10" ry="3" transform="rotate(18 468 204)" />
                    <ellipse cx="258" cy="334" rx="12" ry="3.2" transform="rotate(-14 258 334)" />
                    <ellipse cx="542" cy="334" rx="12" ry="3.2" transform="rotate(14 542 334)" />
                    <ellipse cx="184" cy="480" rx="14" ry="3.5" transform="rotate(-12 184 480)" />
                    <ellipse cx="616" cy="480" rx="14" ry="3.5" transform="rotate(12 616 480)" />
                  </g>
                </g>

                {/* Fairy light wire strands (visible once star is placed) */}
                {starPlaced && (
                  <g fill="none" stroke="#D4AF6A" strokeOpacity="0.48" strokeWidth="1.4">
                    <path d="M342 156 Q400 184 456 168" />
                    <path d="M304 224 Q400 262 492 224" />
                    <path d="M268 296 Q400 340 524 296" />
                    <path d="M236 372 Q400 424 562 368" />
                    <path d="M204 444 Q400 492 588 444" />
                  </g>
                )}
              </svg>

              {/* Independent twinkling fairy lights overlay (activates when star is placed!) */}
              {starPlaced && (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {FAIRY_LIGHTS.map((pt, i) => (
                    <span
                      key={i}
                      className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full animate-twinkle"
                      style={{
                        left: `${pt.x}%`,
                        top: `${pt.y}%`,
                        backgroundColor: pt.c,
                        boxShadow: `0 0 12px 4px ${pt.c}B3`,
                        ['--dur' as string]: `${1.8 + ((i * 37) % 10) * 0.28}s`,
                        ['--delay' as string]: `${((i * 19) % 13) * 0.21}s`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* User-placed ornaments with hanging cords, depth shadows & gentle swing */}
              {placedOrnaments.map((orn, idx) => {
                const isHanging = HANGING_KINDS.has(orn.kind);
                return (
                  <button
                    key={orn.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveOrnament(orn.id);
                    }}
                    title={orn.kind === 'heart' ? 'Special heart ornament (tap to remove)' : 'Tap to remove ornament'}
                    aria-label={`Remove ${orn.kind.replace('-', ' ')} ornament`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-[#E6C98B] rounded-full cursor-pointer ${
                      orn.kind === 'lights' ? '' : 'drop-shadow-[0_4px_7px_rgba(0,0,0,0.48)]'
                    }`}
                    style={{
                      left: `${orn.xPercent}%`,
                      top: `${orn.yPercent}%`,
                      transform: `translate(-50%, -50%) scale(${orn.scale})`,
                    }}
                  >
                    <span
                      className={`inline-flex flex-col items-center ${isHanging ? 'animate-ornament-swing' : ''}`}
                      style={{
                        ['--swing-dur' as string]: `${3.1 + (idx % 5) * 0.45}s`,
                        ['--swing-delay' as string]: `${(idx % 6) * -0.45}s`,
                      }}
                    >
                      {isHanging && (
                        <span
                          aria-hidden="true"
                          className="block h-2 w-px bg-[#E6C98B]/65 mb-[-2px]"
                        />
                      )}
                      <OrnamentSvg kind={orn.kind} size={orn.kind === 'lights' ? 24 : 30} glow={starPlaced || orn.kind === 'heart'} />
                    </span>
                  </button>
                );
              })}

              {/* Top Star Slot / Glowing Crown Star */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStarClick();
                }}
                aria-label={starPlaced ? 'Star glowing on top of tree' : 'Place glowing star on top of tree'}
                className={`absolute left-1/2 top-[15%] -translate-x-1/2 -translate-y-1/2 rounded-full p-2 transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2CC82] ${
                  starPlaced
                    ? 'scale-115 drop-shadow-[0_0_26px_rgba(244,200,129,0.95)]'
                    : 'opacity-75 hover:opacity-100 hover:scale-110'
                }`}
              >
                {starPlaced ? (
                  <svg width="56" height="56" viewBox="0 0 60 60" fill="none" aria-hidden="true">
                    <circle cx="30" cy="30" r="26" fill="#F4C881" fillOpacity="0.22" className="animate-soft-glow" />
                    <path
                      d="M30 4 L37.2 21.6 L56 23.4 L41.8 35.8 L46 54.4 L30 44.6 L14 54.4 L18.2 35.8 L4 23.4 L22.8 21.6 Z"
                      fill="#FFE49D"
                      stroke="#FFF9E6"
                      strokeWidth="1.5"
                    />
                  </svg>
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#E6C98B]/70 bg-[#0B1714]/55 text-[#E6C98B]">
                    <svg width="26" height="26" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path
                        d="M18 4 L21.8 12.6 L31.2 13.5 L24 19.7 L26.2 29 L18 24.1 L9.8 29 L12 19.7 L4.8 13.5 L14.2 12.6 Z"
                        stroke="#E6C98B"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                        fill="none"
                      />
                    </svg>
                  </div>
                )}
              </button>

              {/* Star Placement Sparkle Burst */}
              {starBurstKey > 0 && (
                <div
                  key={starBurstKey}
                  className="pointer-events-none absolute left-1/2 top-[15%]"
                  aria-hidden="true"
                >
                  {SPARKLE_BURST.map((sp) => (
                    <span
                      key={sp.id}
                      className="absolute h-2 w-2 rounded-full bg-[#FFF3C8] shadow-[0_0_8px_#F4C881] animate-star-burst"
                      style={{
                        ['--tx' as string]: sp.tx,
                        ['--ty' as string]: sp.ty,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* 5 HIDDEN INTERACTIVE NOTES embedded naturally inside the room */}
              {HIDDEN_NOTES.map((note) => {
                const found = discoveredNoteIds.includes(note.id);
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenNote(note);
                    }}
                    aria-label={found ? `Re-read hidden note: ${note.label}` : `Discover hidden note: ${note.label}`}
                    title={found ? `${note.label} (found)` : 'Something little is tucked here...'}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-120 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E6C98B] ${
                      found ? 'opacity-80' : 'animate-note-hint'
                    }`}
                    style={{
                      left: `${note.xPercent}%`,
                      top: `${note.yPercent}%`,
                    }}
                  >
                    <HiddenObjectIcon kind={note.kind} found={found} />
                  </button>
                );
              })}
            </div>

            {/* Romantic reveal when placing the special heart-shaped ornament */}
            {heartMessageVisible && (
              <div className="mt-5 rounded-xl border border-[#E8B4BC]/35 bg-[#3A1E28]/55 px-6 py-4 text-center animate-reveal-up">
                <p className="text-[11px] tracking-[0.2em] text-[#E8B4BC] mb-1">
                  You placed the special heart ornament
                </p>
                <p className="font-serif text-xl italic text-[#FAF5EB] leading-snug">
                  &ldquo;{TREE_COPY.heartPlacedMessage}&rdquo;
                </p>
              </div>
            )}

            {/* Celebration message once star is placed */}
            {starPlaced && (
              <div className="mt-5 rounded-xl border border-[#E6C98B]/30 bg-[#142B24]/70 px-6 py-5 text-center animate-reveal-up">
                <p className="font-serif text-2xl sm:text-[26px] italic text-[#FAF5EB] leading-snug">
                  &ldquo;{TREE_COPY.starUnlockedMessage}&rdquo;
                </p>
              </div>
            )}
          </div>

          {/* Ornament Palette & Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#D4AF6A]/18 bg-[#11241E]/85 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#FAF5EB]/10">
                <h3 className="font-serif text-2xl font-normal text-[#FAF5EB]">
                  Ornament Box
                </h3>
                <span className="text-xs text-[#E6C98B]/85 tabular-nums">
                  {placedOrnaments.length} placed
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#F2E9D8]/70">
                Tap an ornament to select it, then tap or drag directly onto the tree. Tap a placed ornament to remove it.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {ORNAMENT_OPTIONS.map((opt) => {
                  const active = selectedKind === opt.kind;
                  return (
                    <button
                      key={opt.kind}
                      type="button"
                      onPointerDown={(e) => handlePalettePointerDown(opt.kind, e)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-150 cursor-grab active:cursor-grabbing touch-none focus-visible:outline-2 focus-visible:outline-[#E6C98B] ${
                        active
                          ? 'border-[#E6C98B]/70 bg-[#D4AF6A]/18 text-[#FAF5EB]'
                          : 'border-[#FAF5EB]/10 bg-[#0B1714]/50 text-[#F2E9D8]/80 hover:border-[#D4AF6A]/35 hover:text-[#FAF5EB]'
                      }`}
                    >
                      <span className="shrink-0">
                        <OrnamentSvg kind={opt.kind} size={24} />
                      </span>
                      <span className="text-xs font-medium truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Place Top Star CTA */}
              <div className="mt-6 pt-5 border-t border-[#FAF5EB]/10 space-y-3">
                <button
                  type="button"
                  onClick={handleStarClick}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98B] ${
                    starPlaced
                      ? 'border border-[#E6C98B]/45 bg-[#D4AF6A]/15 text-[#F2E6CF] hover:bg-[#D4AF6A]/25'
                      : 'bg-[#D4AF6A] text-[#0B1714] hover:bg-[#E6C98B] shadow-[0_6px_24px_rgba(212,175,106,0.28)]'
                  }`}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{starPlaced ? 'Sparkle the Star Again' : 'Place the Glowing Star'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onUndoOrnament}
                    disabled={placedOrnaments.length === 0}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FAF5EB]/15 px-3 py-2 text-xs font-medium text-[#F2E9D8]/80 transition-colors hover:border-[#D4AF6A]/45 hover:text-[#FAF5EB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Undo</span>
                  </button>
                  <button
                    type="button"
                    onClick={onResetTree}
                    disabled={placedOrnaments.length === 0 && !starPlaced}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FAF5EB]/15 px-3 py-2 text-xs font-medium text-[#F2E9D8]/80 transition-colors hover:border-[#E8B4BC]/45 hover:text-[#FAF5EB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Tree</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quiet Hidden Notes Discovery List */}
            <div className="rounded-2xl border border-[#D4AF6A]/15 bg-[#0F201B]/75 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl text-[#FAF5EB]">Hidden Notes</h3>
                <button
                  type="button"
                  onClick={() => setShowClues((s) => !s)}
                  className="text-xs text-[#E6C98B]/85 hover:underline underline-offset-4 cursor-pointer"
                >
                  {showClues ? 'Hide clues' : 'Need a clue?'}
                </button>
              </div>
              <ul className="mt-3.5 space-y-2.5 text-xs">
                {HIDDEN_NOTES.map((note) => {
                  const found = discoveredNoteIds.includes(note.id);
                  return (
                    <li key={note.id} className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenNote(note)}
                        className="text-left group cursor-pointer"
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                            found
                              ? 'text-[#E6C98B]'
                              : 'text-[#F2E9D8]/78 group-hover:text-[#FAF5EB]'
                          }`}
                        >
                          {found && <Check className="h-3 w-3" aria-hidden="true" />}
                          <span>{note.label}</span>
                        </span>
                        {showClues && !found && (
                          <span className="block mt-0.5 text-[11px] text-[#F2E9D8]/55">
                            {note.locationClue}
                          </span>
                        )}
                      </button>
                      <span className="text-[11px] text-[#F2E9D8]/50 whitespace-nowrap shrink-0">
                        {found ? 'Found' : 'Hidden'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Floating ornament preview while dragging */}
      {dragKind && dragPos && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
          style={{ left: dragPos.x, top: dragPos.y }}
        >
          <OrnamentSvg kind={dragKind} size={36} glow />
        </div>
      )}
    </section>
  );
}

function HiddenObjectIcon({ kind, found }: { kind: HiddenNote['kind']; found: boolean }) {
  const glowClass = found
    ? 'opacity-90'
    : 'drop-shadow-[0_0_10px_rgba(244,200,129,0.75)]';

  switch (kind) {
    case 'stocking':
      return (
        <svg width="32" height="36" viewBox="0 0 32 36" fill="none" className={glowClass} aria-hidden="true">
          <rect x="8" y="3" width="16" height="6" rx="2" fill="#F2E6CF" />
          <path d="M10 9 L22 9 L22 22 C22 26, 26 27, 26 30.5 C26 33, 23 34, 18 34 C12 34, 9 30.5, 9 26 Z" fill="#963B4A" stroke="#E6C98B" strokeWidth="1" />
          <circle cx="15" cy="18" r="2" fill="#E8B4BC" fillOpacity="0.8" />
        </svg>
      );
    case 'envelope':
      return (
        <svg width="34" height="26" viewBox="0 0 34 26" fill="none" className={glowClass} aria-hidden="true">
          <rect x="2" y="3" width="30" height="20" rx="2.5" fill="#F5EADB" stroke="#D4AF6A" strokeWidth="1.2" />
          <path d="M2 5 L17 15 L32 5" stroke="#C5A059" strokeWidth="1.2" fill="none" />
          <circle cx="17" cy="14" r="3.2" fill="#873241" />
        </svg>
      );
    case 'ornament':
      return (
        <svg width="28" height="32" viewBox="0 0 28 32" fill="none" className={glowClass} aria-hidden="true">
          <rect x="11" y="2" width="6" height="4" rx="1" fill="#E6C98B" />
          <circle cx="14" cy="18" r="10.5" fill="#F4C881" fillOpacity="0.85" stroke="#FFF4D0" strokeWidth="1.2" />
          <circle cx="14" cy="18" r="5" fill="#FFF8E2" />
        </svg>
      );
    case 'box':
      return (
        <svg width="30" height="28" viewBox="0 0 30 28" fill="none" className={glowClass} aria-hidden="true">
          <rect x="4" y="10" width="22" height="15" rx="2" fill="#7B2D3A" stroke="#E6C98B" strokeWidth="1" />
          <rect x="3" y="7" width="24" height="5" rx="1.5" fill="#963B4A" stroke="#E6C98B" strokeWidth="1" />
          <line x1="15" y1="7" x2="15" y2="25" stroke="#E6C98B" strokeWidth="2.4" />
        </svg>
      );
    case 'folded-note':
      return (
        <svg width="30" height="24" viewBox="0 0 30 24" fill="none" className={glowClass} aria-hidden="true">
          <rect x="3" y="4" width="24" height="16" rx="2" transform="rotate(-6 15 12)" fill="#FAF5EB" stroke="#D4AF6A" strokeWidth="1.2" />
          <path d="M9 12 L21 10.5" stroke="#873241" strokeWidth="1" strokeLinecap="round" />
          <path d="M9.5 15.5 L17 14.5" stroke="#B88E47" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
  }
}
