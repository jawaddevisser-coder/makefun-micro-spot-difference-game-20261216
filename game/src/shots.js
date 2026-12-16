// Screenshot staging behind ?shot=play|atlas|reef|clear. Each scene drives
// the real game state — a set opened, differences genuinely marked through
// markAt, progress genuinely stamped — then freezes the clock, so the frame
// is exactly what a player mid-hunt would see. Same query, same frame.

import { SCREEN_ATLAS, startSet, markAt } from './state.js';

function findSome(game, count) {
  const open = game.set.diffs.filter((d) => !d.found);
  for (let i = 0; i < Math.min(count, open.length); i += 1) {
    markAt(game, i % 2, open[i].x, open[i].y);
  }
}

export function stageShot(game, name) {
  game.time = 40;
  if (name === 'atlas') {
    // A voyage well under way: early plates stamped, later ones in progress.
    const cleared = [12, 12, 9, 12, 7, 5, 12, 3, 2, 6, 1, 0];
    const stars = [3, 3, 2, 3, 2, 2, 3, 1, 1, 2, 1, 0];
    game.progress = cleared.map((c, i) => ({ cleared: c, stars: stars[i] }));
    game.totalScore = 184250;
    game.atlasCursor = 5;
    game.screen = SCREEN_ATLAS;
    return;
  }
  if (name === 'reef') {
    startSet(game, 3, 4);
    findSome(game, 4);
    game.secondsLeft = 41;
    game.chainTimer = 4.6;
    game.message = 'Chain x4! 4 to go.';
    game.messageUntil = game.time + 99;
    game.lastFindAt = game.time - 2;
    return;
  }
  if (name === 'clear') {
    startSet(game, 6, 2);
    findSome(game, game.set.diffs.length);
    game.time = 41.2;
    return;
  }
  // Default 'play': Dawn Harbor mid-hunt, seals on both panels, tide falling.
  startSet(game, 0, 2);
  findSome(game, 4);
  game.secondsLeft = 58;
  game.chainTimer = 5.2;
  game.message = 'Chain x4! 3 to go.';
  game.messageUntil = game.time + 99;
  game.lastFindAt = game.time - 2;
}
