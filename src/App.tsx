import { useEffect, useState } from 'react';
import type { HiddenNote } from './data/wonderlandContent';
import { HIDDEN_NOTES, TWELVE_GIFTS } from './data/wonderlandContent';
import { winterAudio } from './utils/audio';
import {
  clearProgress,
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
  type PlacedOrnament,
  type SnowmanState,
  type WonderlandProgress,
} from './utils/storage';
import { OpeningScreen } from './components/OpeningScreen';
import { HeaderNav } from './components/HeaderNav';
import { TreeDecorator } from './components/TreeDecorator';
import { GiftsSection } from './components/GiftsSection';
import { HiddenNotesModal } from './components/HiddenNotesModal';
import { SnowmanBuilder } from './components/SnowmanBuilder';
import { SnowGlobe } from './components/SnowGlobe';
import { HiddenStarsSection } from './components/HiddenStarsSection';
import { ReflectionAndLetter } from './components/ReflectionAndLetter';
import { NewYearCountdown } from './components/NewYearCountdown';
import { FinalSurprise } from './components/FinalSurprise';
import { SleighMinigame } from './components/SleighMinigame';

export default function App() {
  const [view, setView] = useState<'opening' | 'sleigh' | 'wonderland'>('opening');
  const [musicOn, setMusicOn] = useState(false);
  const [progress, setProgress] = useState<WonderlandProgress>(() => loadProgress());
  const [activeNote, setActiveNote] = useState<HiddenNote | null>(null);
  const [finaleOpen, setFinaleOpen] = useState(false);

  // Persist every progress update locally
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      winterAudio.stopMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = winterAudio.toggleMusic();
    setMusicOn(playing);
  };

  const handleEnterWonderland = () => {
    setView('wonderland');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddOrnament = (ornament: PlacedOrnament) => {
    winterAudio.playOrnamentChime();
    setProgress((prev) => ({
      ...prev,
      placedOrnaments: [...prev.placedOrnaments, ornament],
    }));
  };

  const handleRemoveOrnament = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      placedOrnaments: prev.placedOrnaments.filter((o) => o.id !== id),
    }));
  };

  const handleUndoOrnament = () => {
    setProgress((prev) => ({
      ...prev,
      placedOrnaments: prev.placedOrnaments.slice(0, -1),
    }));
  };

  const handleResetTree = () => {
    setProgress((prev) => ({
      ...prev,
      placedOrnaments: [],
      starPlaced: false,
    }));
  };

  const handlePlaceStar = () => {
    winterAudio.playStarSparkle();
    setProgress((prev) => ({
      ...prev,
      starPlaced: true,
    }));
  };

  const handleOpenGift = (id: number) => {
    winterAudio.playGiftOpen();
    setProgress((prev) => ({
      ...prev,
      openedGiftIds: prev.openedGiftIds.includes(id)
        ? prev.openedGiftIds
        : [...prev.openedGiftIds, id],
    }));
  };

  const handleOpenNote = (note: HiddenNote) => {
    winterAudio.playOrnamentChime();
    setActiveNote(note);
    setProgress((prev) => ({
      ...prev,
      discoveredNoteIds: prev.discoveredNoteIds.includes(note.id)
        ? prev.discoveredNoteIds
        : [...prev.discoveredNoteIds, note.id],
    }));
  };

  const handleDiscoverStar = (starId: string) => {
    winterAudio.playOrnamentChime();
    setProgress((prev) => ({
      ...prev,
      discoveredStarIds: prev.discoveredStarIds.includes(starId)
        ? prev.discoveredStarIds
        : [...prev.discoveredStarIds, starId],
    }));
  };

  const handleChangeSnowman = (snowman: SnowmanState) => {
    if (snowman.completed && !progress.snowman.completed) {
      winterAudio.playStarSparkle();
    } else {
      winterAudio.playOrnamentChime();
    }
    setProgress((prev) => ({
      ...prev,
      snowman,
    }));
  };

  const handleOpenLetter = () => {
    winterAudio.playGiftOpen();
    setProgress((prev) => ({
      ...prev,
      letterOpened: true,
    }));
  };

  const handleResetAll = () => {
    clearProgress();
    setProgress(DEFAULT_PROGRESS);
    setFinaleOpen(false);
    setActiveNote(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'opening') {
    return (
      <OpeningScreen
        onEnter={handleEnterWonderland}
        onPlaySleigh={() => setView('sleigh')}
      />
    );
  }

  if (view === 'sleigh') {
    return (
      <SleighMinigame
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        onBackToOpening={() => setView('opening')}
        onEnterWonderland={handleEnterWonderland}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1714] text-[#FAF5EB]">
      <HeaderNav
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        onReplayIntro={() => setView('opening')}
        onOpenSleigh={() => setView('sleigh')}
      />

      {/* Quiet unboxed progress ribbon */}
      <div className="border-b border-[#D4AF6A]/10 bg-[#0D1C18] px-5 py-2.5 text-center text-xs text-[#F2E9D8]/70">
        <span>Tree: {progress.starPlaced ? 'Star glowing' : 'Ready to decorate'}</span>
        <span aria-hidden="true" className="mx-2 text-[#D4AF6A]/55">&middot;</span>
        <span className="tabular-nums">
          Gifts: {progress.openedGiftIds.length} / {TWELVE_GIFTS.length}
        </span>
        <span aria-hidden="true" className="mx-2 text-[#D4AF6A]/55">&middot;</span>
        <span className="tabular-nums">
          Hidden notes: {progress.discoveredNoteIds.length} / {HIDDEN_NOTES.length}
        </span>
      </div>

      <main>
        <TreeDecorator
          placedOrnaments={progress.placedOrnaments}
          starPlaced={progress.starPlaced}
          discoveredNoteIds={progress.discoveredNoteIds}
          onAddOrnament={handleAddOrnament}
          onRemoveOrnament={handleRemoveOrnament}
          onUndoOrnament={handleUndoOrnament}
          onResetTree={handleResetTree}
          onPlaceStar={handlePlaceStar}
          onOpenNote={handleOpenNote}
        />

        <GiftsSection
          openedGiftIds={progress.openedGiftIds}
          onOpenGift={handleOpenGift}
        />

        <SnowmanBuilder
          snowman={progress.snowman}
          onChangeSnowman={handleChangeSnowman}
        />

        <SnowGlobe onSwirl={() => winterAudio.playGlobeChime()} />

        <HiddenStarsSection
          discoveredStarIds={progress.discoveredStarIds}
          onDiscoverStar={handleDiscoverStar}
        />

        <ReflectionAndLetter
          letterOpened={progress.letterOpened}
          onOpenLetter={handleOpenLetter}
        />

        <NewYearCountdown />

        <FinalSurprise
          starPlaced={progress.starPlaced}
          openedGiftCount={progress.openedGiftIds.length}
          discoveredNoteCount={progress.discoveredNoteIds.length}
          finaleOpen={finaleOpen}
          onOpenFinale={() => {
            winterAudio.playStarSparkle();
            setFinaleOpen(true);
          }}
          onCloseFinale={() => setFinaleOpen(false)}
          onResetAll={handleResetAll}
        />
      </main>

      <HiddenNotesModal note={activeNote} onClose={() => setActiveNote(null)} />
    </div>
  );
}
