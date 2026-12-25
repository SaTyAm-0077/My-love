import type { OrnamentKind } from '../data/wonderlandContent';

export interface PlacedOrnament {
  id: string;
  kind: OrnamentKind;
  xPercent: number;
  yPercent: number;
  scale: number;
}

export interface SnowmanState {
  hat: string;
  scarf: string;
  eyes: string;
  nose: string;
  buttons: string;
  accessory: string;
  completed: boolean;
}

export interface WonderlandProgress {
  placedOrnaments: PlacedOrnament[];
  starPlaced: boolean;
  openedGiftIds: number[];
  discoveredNoteIds: string[];
  discoveredStarIds: string[];
  snowman: SnowmanState;
  letterOpened: boolean;
}

const STORAGE_KEY = 'arushi_winter_wonderland_v1';

export const DEFAULT_SNOWMAN: SnowmanState = {
  hat: '',
  scarf: '',
  eyes: 'coal',
  nose: 'carrot',
  buttons: '',
  accessory: '',
  completed: false,
};

export const DEFAULT_PROGRESS: WonderlandProgress = {
  placedOrnaments: [],
  starPlaced: false,
  openedGiftIds: [],
  discoveredNoteIds: [],
  discoveredStarIds: [],
  snowman: DEFAULT_SNOWMAN,
  letterOpened: false,
};

export function loadProgress(): WonderlandProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<WonderlandProgress>;
    return {
      placedOrnaments: Array.isArray(parsed.placedOrnaments) ? parsed.placedOrnaments : [],
      starPlaced: Boolean(parsed.starPlaced),
      openedGiftIds: Array.isArray(parsed.openedGiftIds) ? parsed.openedGiftIds : [],
      discoveredNoteIds: Array.isArray(parsed.discoveredNoteIds) ? parsed.discoveredNoteIds : [],
      discoveredStarIds: Array.isArray(parsed.discoveredStarIds) ? parsed.discoveredStarIds : [],
      snowman: {
        ...DEFAULT_SNOWMAN,
        ...(parsed.snowman || {}),
      },
      letterOpened: Boolean(parsed.letterOpened),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: WonderlandProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
