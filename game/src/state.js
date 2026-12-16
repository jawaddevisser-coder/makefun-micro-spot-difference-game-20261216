// Game state and rules: the atlas of twelve plates, one set at a time under
// the tide ring, chain combos for quick finds, a compass with three hints,
// and an endless voyage once the atlas is stamped. Rendering reads this
// state; input mutates it through the functions below.

import { PLATE_COUNT, SEEDS_PER_PLATE, RULES, secondsForPlate } from './config.js';
import { buildSet, diffAt } from './differences.js';
import * as sound from './audio.js';

export const SCREEN_ATLAS = 'atlas';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_TIMEUP = 'timeup';

export function createGame() {
  return {
    screen: SCREEN_ATLAS,
    time: 0,
    // Atlas progress: per plate, how many of its 12 sets are cleared and the
    // best star rating earned there.
    progress: Array.from({ length: PLATE_COUNT }, () => ({ cleared: 0, stars: 0 })),
    atlasCursor: 0,
    totalScore: 0,
    endless: false,
    endlessLevel: 0,
    set: null,
    secondsLeft: 0,
    secondsTotal: 1,
    chain: 0,
    chainTimer: 0,
    bestChain: 0,
    hintsLeft: RULES.hintsPerSet,
    hintPulse: null,
    mistakes: 0,
    setScore: 0,
    foundCount: 0,
    lastFindAt: -10,
    flashes: [],
    blots: [],
    reticle: { panel: 0, x: 276, y: 254, visible: false },
    clearInfo: null,
    message: '',
    messageUntil: 0,
  };
}

export function setsClearedTotal(game) {
  return game.progress.reduce((sum, p) => sum + p.cleared, 0);
}

export function startSet(game, plateIndex, seedIndex) {
  game.set = buildSet(plateIndex, seedIndex);
  game.screen = SCREEN_PLAY;
  game.secondsTotal = secondsForPlate(plateIndex);
  game.secondsLeft = game.secondsTotal;
  game.chain = 0;
  game.chainTimer = 0;
  game.bestChain = 0;
  game.hintsLeft = RULES.hintsPerSet;
  game.hintPulse = null;
  game.mistakes = 0;
  game.setScore = 0;
  game.foundCount = 0;
  game.flashes = [];
  game.blots = [];
  game.message = '';
  sound.playPage();
}

/** Open the next uncleared set of a plate (or replay set one when stamped). */
export function openPlate(game, plateIndex) {
  game.endless = false;
  const done = game.progress[plateIndex].cleared;
  startSet(game, plateIndex, done >= SEEDS_PER_PLATE ? 0 : done);
}

export function startEndless(game) {
  game.endless = true;
  game.endlessLevel += 1;
  const plate = (game.endlessLevel * 5 + 3) % PLATE_COUNT;
  const seed = (game.endlessLevel * 7 + 1) % SEEDS_PER_PLATE;
  startSet(game, plate, seed);
  game.secondsTotal = Math.max(45, game.secondsTotal - game.endlessLevel * 2);
  game.secondsLeft = game.secondsTotal;
}

export function remaining(game) {
  return game.set ? game.set.diffs.length - game.foundCount : 0;
}

function say(game, text) {
  game.message = text;
  game.messageUntil = game.time + 2.4;
}

/** A click (or reticle mark) at panel coordinates on panel 0 (left) or 1. */
export function markAt(game, panel, x, y) {
  if (game.screen !== SCREEN_PLAY || !game.set) return;
  const diff = diffAt(game.set, x, y);
  if (diff) {
    diff.found = true;
    game.foundCount += 1;
    diff.order = game.foundCount;
    game.chain = game.chainTimer > 0 ? game.chain + 1 : 1;
    game.chainTimer = RULES.comboWindowSeconds;
    game.bestChain = Math.max(game.bestChain, game.chain);
    const gained = RULES.baseScore * game.chain;
    game.setScore += gained;
    game.secondsLeft = Math.min(game.secondsTotal + 30, game.secondsLeft + RULES.findBonusSeconds);
    game.flashes.push({ x: diff.x, y: diff.y, panel, born: game.time, text: `+${gained}` });
    game.lastFindAt = game.time;
    sound.playFind(game.chain);
    if (remaining(game) === 0) finishSet(game);
    else say(game, game.chain > 1 ? `Chain x${game.chain}! ${remaining(game)} to go.` : `Sealed! ${remaining(game)} to go.`);
  } else {
    game.mistakes += 1;
    game.chain = 0;
    game.chainTimer = 0;
    game.secondsLeft = Math.max(0, game.secondsLeft - RULES.wrongPenaltySeconds);
    game.setScore = Math.max(0, game.setScore - RULES.wrongScorePenalty);
    game.blots.push({ x, y, panel, born: game.time });
    sound.playWrong();
    say(game, `Ink blot! -${RULES.wrongPenaltySeconds}s. Study the pair again.`);
    if (game.secondsLeft <= 0) timeUp(game);
  }
}

/** Spend a compass hint: a pulsing ring around one unfound difference. */
export function useHint(game) {
  if (game.screen !== SCREEN_PLAY || !game.set) return;
  if (game.hintsLeft <= 0) {
    say(game, 'The compass is spent for this set.');
    return;
  }
  const open = game.set.diffs.filter((d) => !d.found);
  if (open.length === 0) return;
  const target = open[Math.floor(Math.random() * open.length)];
  game.hintsLeft -= 1;
  game.hintPulse = { x: target.x, y: target.y, born: game.time };
  game.chain = 0;
  game.chainTimer = 0;
  sound.playHint();
  say(game, `The compass needle trembles… ${game.hintsLeft} hints left.`);
}

function starsFor(game) {
  const timeShare = game.secondsLeft / game.secondsTotal;
  if (game.mistakes === 0 && timeShare > 0.35) return 3;
  if (game.mistakes <= 2 && timeShare > 0.15) return 2;
  return 1;
}

function finishSet(game) {
  const bonus = Math.round(game.secondsLeft) * RULES.clearBonusPerSecond;
  game.setScore += bonus;
  game.totalScore += game.setScore;
  const stars = starsFor(game);
  if (!game.endless) {
    const entry = game.progress[game.set.plate];
    entry.cleared = Math.min(SEEDS_PER_PLATE, Math.max(entry.cleared, game.set.seed + 1));
    entry.stars = Math.max(entry.stars, stars);
  }
  game.clearInfo = {
    stars,
    bonus,
    score: game.setScore,
    secondsLeft: Math.ceil(game.secondsLeft),
    bestChain: game.bestChain,
    mistakes: game.mistakes,
    plate: game.set.plate,
    seed: game.set.seed,
  };
  game.screen = SCREEN_CLEAR;
  sound.playClear();
}

function timeUp(game) {
  game.screen = SCREEN_TIMEUP;
  sound.playWrong();
}

/** Advance timers, chains, pulses and floating flashes by dt seconds. */
export function tick(game, dt) {
  game.time += dt;
  game.flashes = game.flashes.filter((f) => game.time - f.born < 1.15);
  game.blots = game.blots.filter((b) => game.time - b.born < 0.9);
  if (game.hintPulse && game.time - game.hintPulse.born > 2.6) game.hintPulse = null;
  if (game.screen !== SCREEN_PLAY) return;
  if (game.chainTimer > 0) {
    game.chainTimer -= dt;
    if (game.chainTimer <= 0) game.chain = 0;
  }
  const before = Math.ceil(game.secondsLeft);
  game.secondsLeft -= dt;
  const after = Math.ceil(game.secondsLeft);
  if (after !== before && after <= 10 && after > 0) sound.playTick();
  if (game.secondsLeft <= 0) {
    game.secondsLeft = 0;
    timeUp(game);
  }
}
