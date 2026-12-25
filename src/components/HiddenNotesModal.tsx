import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { HiddenNote } from '../data/wonderlandContent';

interface HiddenNotesModalProps {
  note: HiddenNote | null;
  onClose: () => void;
}

export function HiddenNotesModal({ note, onClose }: HiddenNotesModalProps) {
  useEffect(() => {
    if (!note) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hidden-note-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D0B]/75 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#D4AF6A]/45 bg-[#FAF5EB] p-8 sm:p-9 text-center text-[#241D18] shadow-[0_28px_80px_rgba(0,0,0,0.55)] animate-reveal-up"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close hidden note"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5A4B3E] transition-colors hover:bg-[#241D18]/8 hover:text-[#241D18] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs tracking-[0.2em] text-[#873241]">
          A Little Discovery &middot; {note.label}
        </p>

        <h3 id="hidden-note-title" className="mt-3 font-serif text-3xl font-medium text-[#201914]">
          {note.title}
        </h3>

        <div className="mx-auto my-5 h-px w-12 bg-[#D4AF6A]/65" aria-hidden="true" />

        <p className="font-serif text-xl sm:text-[22px] italic leading-relaxed text-[#3B2F27]">
          &ldquo;{note.message}&rdquo;
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#142B24] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF5EB] transition-colors hover:bg-[#1E4337] cursor-pointer"
          >
            Tuck It Back Safely ♡
          </button>
        </div>
      </div>
    </div>
  );
}
