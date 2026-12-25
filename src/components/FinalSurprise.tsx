import { useState } from 'react';
import { Check, Lock, Sparkles, X } from 'lucide-react';
import {
  ASSETS,
  FINAL_SURPRISE_COPY,
  HIDDEN_NOTES,
  TWELVE_GIFTS,
} from '../data/wonderlandContent';
import { SnowCanvas } from './SnowCanvas';
import { FireworksCanvas } from './FireworksCanvas';

interface FinalSurpriseProps {
  starPlaced: boolean;
  openedGiftCount: number;
  discoveredNoteCount: number;
  finaleOpen: boolean;
  onOpenFinale: () => void;
  onCloseFinale: () => void;
  onResetAll: () => void;
}

const GOLDEN_PARTICLES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 7.6) % 92)}%`,
  top: `${18 + ((i * 19) % 78)}%`,
  size: i % 3 === 0 ? 5 : i % 3 === 1 ? 3.5 : 2.5,
  drift: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 7)}px`,
  dur: `${4.8 + (i % 5) * 0.9}s`,
  delay: `${(i % 8) * 0.55}s`,
}));

export function FinalSurprise({
  starPlaced,
  openedGiftCount,
  discoveredNoteCount,
  finaleOpen,
  onOpenFinale,
  onCloseFinale,
  onResetAll,
}: FinalSurpriseProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [imgError, setImgError] = useState(false);

  const allGiftsDone = openedGiftCount >= TWELVE_GIFTS.length;
  const allNotesDone = discoveredNoteCount >= HIDDEN_NOTES.length;
  const unlocked = starPlaced && allGiftsDone && allNotesDone;

  const requirements = [
    {
      label: 'Decorate the tree and place the star',
      done: starPlaced,
      href: '#tree',
      status: starPlaced ? 'Done' : 'Waiting',
    },
    {
      label: 'Unwrap all twelve little gifts',
      done: allGiftsDone,
      href: '#gifts',
      status: `${openedGiftCount} / ${TWELVE_GIFTS.length}`,
    },
    {
      label: 'Discover every hidden note around the room',
      done: allNotesDone,
      href: '#tree',
      status: `${discoveredNoteCount} / ${HIDDEN_NOTES.length}`,
    },
  ];

  return (
    <>
      <section
        id="finale"
        aria-labelledby="finale-gate-heading"
        className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#0B1714]"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.22em] text-[#E6C98B]/85">
            09 &middot; The Final Keepsake
          </p>
          <h2
            id="finale-gate-heading"
            className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB]"
          >
            {unlocked ? 'Everything Is Ready for You' : 'One Last Surprise Waiting'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F2E9D8]/80">
            {unlocked
              ? 'You lit up our tree, unwrapped every gift, and found every little note I tucked away for you.'
              : 'Finish these three tiny stops around the wonderland to unlock the final surprise.'}
          </p>

          {/* Clean unboxed checklist */}
          <ul className="mx-auto mt-10 max-w-md divide-y divide-[#FAF5EB]/10 border-y border-[#FAF5EB]/10 text-left">
            {requirements.map((req) => (
              <li key={req.label} className="flex items-center justify-between gap-4 py-4">
                <a
                  href={req.href}
                  className="inline-flex items-center gap-3 text-sm text-[#F2E9D8]/88 hover:text-[#E6C98B] transition-colors"
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border shrink-0 ${
                      req.done
                        ? 'border-[#E6C98B] bg-[#D4AF6A] text-[#0B1714]'
                        : 'border-[#FAF5EB]/25 text-[#F2E9D8]/50'
                    }`}
                  >
                    {req.done ? <Check className="h-3 w-3" aria-hidden="true" /> : <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
                  </span>
                  <span className={req.done ? 'text-[#FAF5EB]' : ''}>{req.label}</span>
                </a>
                <span className="text-xs text-[#E6C98B]/85 tabular-nums whitespace-nowrap shrink-0">
                  {req.status}
                </span>
              </li>
            ))}
          </ul>

          {/* Glowing Unlock Button */}
          <div className="mt-11">
            {unlocked ? (
              <button
                type="button"
                onClick={onOpenFinale}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#F2CC82]/80 bg-[#D4AF6A] px-9 py-4 text-base font-medium text-[#0B1714] shadow-[0_0_42px_rgba(212,175,106,0.45)] transition-all duration-300 hover:bg-[#E6C98B] hover:shadow-[0_0_56px_rgba(244,200,129,0.65)] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{FINAL_SURPRISE_COPY.unlockButton}</span>
              </button>
            ) : (
              <p className="text-sm font-serif italic text-[#E8B4BC]/90">
                Keep exploring—the glowing button will appear right here as soon as you finish.
              </p>
            )}
          </div>

          {/* Quiet footer with safe inline progress reset */}
          <footer className="mt-20 pt-8 border-t border-[#FAF5EB]/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2E9D8]/50">
            <span>Made with all my love for Arushi &middot; Progress saved on this device</span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="hover:text-[#E6C98B] underline-offset-4 hover:underline cursor-pointer"
              >
                Reset progress
              </button>
            ) : (
              <div className="inline-flex items-center gap-3">
                <span className="text-[#F2E9D8]/80">Start fresh?</span>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetAll();
                  }}
                  className="text-[#E8B4BC] hover:underline font-medium cursor-pointer"
                >
                  Yes, reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[#F2E9D8]/65 hover:text-[#FAF5EB] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </footer>
        </div>
      </section>

      {/* Full-Screen Final Surprise Screen */}
      {finaleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Final winter wonderland surprise"
          className="fixed inset-0 z-50 overflow-y-auto bg-[#050A09] transition-colors duration-1000"
        >
          {/* Fixed atmospheric background with decorated tree & floating golden particles */}
          <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
            {!imgError ? (
              <img
                src={ASSETS.finalWonderlandTree}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center opacity-52 animate-reveal-up"
                style={{ animationDuration: '1.4s' }}
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_center,#1E3E33_0%,#0B1714_65%,#050A09_100%)]" />
            )}
            {/* Slowly deepened cinematic vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#040807]/82 via-[#060D0B]/68 to-[#040807]/90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.12)_0%,rgba(4,8,7,0.58)_65%,rgba(3,6,5,0.88)_100%)]" />

            <FireworksCanvas intensity="soft" className="absolute inset-0 h-full w-full opacity-55" />
            <SnowCanvas density={48} speedMultiplier={0.6} opacity={0.55} className="absolute inset-0 h-full w-full" />

            {/* Floating golden particles */}
            {GOLDEN_PARTICLES.map((p) => (
              <span
                key={p.id}
                className="absolute rounded-full bg-[#F6DCA0] shadow-[0_0_10px_2px_rgba(244,200,129,0.72)] animate-golden-drift"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  ['--drift' as string]: p.drift,
                  ['--dur' as string]: p.dur,
                  ['--delay' as string]: p.delay,
                }}
              />
            ))}
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={onCloseFinale}
            aria-label="Return to the wonderland"
            className="fixed right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#FAF5EB]/25 bg-[#0B1714]/65 px-4 py-2 text-xs font-medium text-[#FAF5EB] backdrop-blur-sm transition-colors hover:border-[#E6C98B]/60 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Wonderland</span>
          </button>

          {/* Centered emotional closing sequence */}
          <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p
                className="text-xs tracking-[0.24em] text-[#E6C98B]/92 animate-seq-reveal"
                style={{ ['--delay' as string]: '0.25s' }}
              >
                Always &middot; Our Little Winter Wonderland
              </p>

              <h2
                className="mt-5 font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#FAF5EB] leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] animate-seq-reveal"
                style={{ ['--delay' as string]: '0.65s' }}
              >
                {FINAL_SURPRISE_COPY.heading}
              </h2>

              <div
                className="mx-auto my-9 h-px w-20 bg-[#E6C98B]/55 animate-seq-reveal"
                style={{ ['--delay' as string]: '1.05s' }}
                aria-hidden="true"
              />

              <div className="space-y-6 font-serif text-xl sm:text-2xl md:text-[26px] leading-[1.68] text-[#FAF5EB]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {FINAL_SURPRISE_COPY.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="animate-seq-reveal"
                    style={{ ['--delay' as string]: `${1.3 + i * 0.55}s` }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div
                className="mt-12 pt-8 border-t border-[#E6C98B]/30 space-y-3 animate-seq-reveal"
                style={{ ['--delay' as string]: '2.55s' }}
              >
                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#F4D594]">
                  {FINAL_SURPRISE_COPY.wish}
                </p>
                <p className="font-serif text-xl italic text-[#F5D8DC]">
                  {FINAL_SURPRISE_COPY.signoff}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
