// Input: mouse clicks on either diorama, atlas plates and buttons; keyboard
// reticle (arrows, Tab to swap panels, Enter to mark), H for the compass,
// Esc back to the atlas, M to mute. Coordinates arrive in stage space.

import { PANEL, PLATE_COUNT } from './config.js';
import { buttonRects } from './render.js';
import {
  SCREEN_ATLAS, SCREEN_PLAY, SCREEN_CLEAR, SCREEN_TIMEUP,
  openPlate, startEndless, startSet, markAt, useHint,
} from './state.js';
import { isMuted, setMuted } from './audio.js';

function hit(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function nextSet(game) {
  if (game.endless) {
    startEndless(game);
    return;
  }
  const { plate, seed } = game.clearInfo;
  if (seed + 1 < 12) startSet(game, plate, seed + 1);
  else if (plate + 1 < PLATE_COUNT) openPlate(game, plate + 1);
  else game.screen = SCREEN_ATLAS;
}

export function handleClick(game, x, y) {
  for (const rect of buttonRects(game)) {
    if (!hit(rect, x, y)) continue;
    if (rect.id.startsWith('plate:')) {
      const plate = Number(rect.id.slice(6));
      game.atlasCursor = plate;
      openPlate(game, plate);
    } else if (rect.id === 'endless') startEndless(game);
    else if (rect.id === 'hint') useHint(game);
    else if (rect.id === 'atlas') game.screen = SCREEN_ATLAS;
    else if (rect.id === 'next') nextSet(game);
    else if (rect.id === 'retry') startSet(game, game.set.plate, game.set.seed);
    return;
  }
  if (game.screen !== SCREEN_PLAY) return;
  const panels = [PANEL.leftX, PANEL.rightX];
  for (let i = 0; i < 2; i += 1) {
    const px = x - panels[i];
    const py = y - PANEL.top;
    if (px >= 0 && px <= PANEL.width && py >= 0 && py <= PANEL.height) {
      game.reticle.visible = false;
      markAt(game, i, px, py);
      return;
    }
  }
}

export function handleKey(game, key) {
  if (key === 'm' || key === 'M') {
    setMuted(!isMuted());
    return true;
  }
  if (game.screen === SCREEN_ATLAS) {
    if (key === 'ArrowRight') game.atlasCursor = (game.atlasCursor + 1) % PLATE_COUNT;
    else if (key === 'ArrowLeft') game.atlasCursor = (game.atlasCursor + PLATE_COUNT - 1) % PLATE_COUNT;
    else if (key === 'ArrowDown') game.atlasCursor = (game.atlasCursor + 4) % PLATE_COUNT;
    else if (key === 'ArrowUp') game.atlasCursor = (game.atlasCursor + PLATE_COUNT - 4) % PLATE_COUNT;
    else if (key === 'Enter' || key === ' ') openPlate(game, game.atlasCursor);
    else if (key === 'e' || key === 'E') startEndless(game);
    else return false;
    return true;
  }
  if (game.screen === SCREEN_PLAY) {
    const step = 26;
    const r = game.reticle;
    if (key.startsWith('Arrow')) {
      r.visible = true;
      if (key === 'ArrowRight') r.x = Math.min(PANEL.width - 8, r.x + step);
      if (key === 'ArrowLeft') r.x = Math.max(8, r.x - step);
      if (key === 'ArrowDown') r.y = Math.min(PANEL.height - 8, r.y + step);
      if (key === 'ArrowUp') r.y = Math.max(8, r.y - step);
    } else if (key === 'Tab') {
      r.visible = true;
      r.panel = 1 - r.panel;
    } else if (key === 'Enter' || key === ' ') {
      r.visible = true;
      markAt(game, r.panel, r.x, r.y);
    } else if (key === 'h' || key === 'H') useHint(game);
    else if (key === 'Escape') game.screen = SCREEN_ATLAS;
    else return false;
    return true;
  }
  if (game.screen === SCREEN_CLEAR) {
    if (key === 'Enter' || key === ' ') nextSet(game);
    else if (key === 'Escape') game.screen = SCREEN_ATLAS;
    else return false;
    return true;
  }
  if (game.screen === SCREEN_TIMEUP) {
    if (key === 'Enter' || key === ' ') startSet(game, game.set.plate, game.set.seed);
    else if (key === 'Escape') game.screen = SCREEN_ATLAS;
    else return false;
    return true;
  }
  return false;
}
