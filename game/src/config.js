// The Cartographer's Atlas — shared constants for the whole game.
// One logical stage, twelve hand-built plates, twelve seeds per plate:
// 144 spot-the-difference sets, each hiding between 6 and 14 changes.

export const STAGE = { width: 1280, height: 720 };

export const PLATE_COUNT = 12;
export const SEEDS_PER_PLATE = 12;
export const TOTAL_SETS = PLATE_COUNT * SEEDS_PER_PLATE;

export const PANEL = {
  width: 552,
  height: 508,
  top: 128,
  leftX: 36,
  rightX: 692,
};

export const RULES = {
  startSeconds: 95,
  findBonusSeconds: 4,
  wrongPenaltySeconds: 5,
  comboWindowSeconds: 7,
  hintsPerSet: 3,
  baseScore: 100,
  wrongScorePenalty: 40,
  clearBonusPerSecond: 5,
};

/** Differences hidden on a plate: gentle on plate one, fourteen by the last. */
export function differencesForPlate(plateIndex, seedIndex) {
  const climb = Math.round((plateIndex * 8) / (PLATE_COUNT - 1));
  const wobble = seedIndex % 3 === 2 ? 1 : 0;
  return Math.min(14, 6 + climb + wobble);
}

/** Seconds on the tide ring when a set opens; later plates start tighter. */
export function secondsForPlate(plateIndex) {
  return RULES.startSeconds - plateIndex * 2;
}

export const INK = '#2b2118';
export const PARCHMENT = '#f3e5c3';
export const PARCHMENT_DARK = '#e2c98f';
export const SEAL_RED = '#b3372c';
export const SEAL_GOLD = '#d9a441';
export const ATLAS_TEAL = '#175e63';

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_UI = '"Trebuchet MS", Verdana, sans-serif';
