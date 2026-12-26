import { Volume2, VolumeX } from 'lucide-react';

interface HeaderNavProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  onReplayIntro: () => void;
  onOpenSleigh: () => void;
}

const NAV_LINKS = [
  { href: '#tree', label: 'Tree' },
  { href: '#gifts', label: 'Gifts' },
  { href: '#snowman', label: 'Snowman' },
  { href: '#letter', label: 'Letter' },
  { href: '#new-year', label: 'New Year' },
];

export function HeaderNav({ musicOn, onToggleMusic, onReplayIntro, onOpenSleigh }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D4AF6A]/15 bg-[#0B1714]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onReplayIntro}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#FAF5EB] transition-colors hover:text-[#E6C98B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B]"
          title="Return to opening scene"
        >
          For Arushi
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Wonderland sections" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F2E9D8]/80 transition-colors hover:text-[#E6C98B] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenSleigh}
            className="text-sm font-medium text-[#E6C98B] transition-colors hover:text-[#FAF5EB] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C98B]"
          >
            Sleigh Game
          </button>
        </nav>

        {/* Zone 3: Single optional music control (never autoplays) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98B] ${
              musicOn
                ? 'border-[#E6C98B]/60 bg-[#D4AF6A]/20 text-[#FAF5EB]'
                : 'border-[#FAF5EB]/20 bg-transparent text-[#F2E9D8]/85 hover:border-[#D4AF6A]/50 hover:text-[#FAF5EB]'
            }`}
          >
            {musicOn ? <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{musicOn ? 'Sound On' : 'Play Music'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
