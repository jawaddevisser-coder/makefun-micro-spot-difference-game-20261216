// Rendering: parchment, ink and wax seals. Three screens share one stage —
// the atlas map of twelve plates, the twin dioramas under the tide ring, and
// the plate-cleared celebration. Everything is drawn from the game's own
// scene builders, so screenshots are the game itself, never a mock-up.

import {
  STAGE, PANEL, PLATE_COUNT, SEEDS_PER_PLATE, TOTAL_SETS,
  INK, PARCHMENT, PARCHMENT_DARK, SEAL_RED, SEAL_GOLD, ATLAS_TEAL,
  FONT_DISPLAY, FONT_UI,
} from './config.js';
import { PLATES, plateRoman } from './scenes.js';
import { drawProp } from './props.js';
import { rngFor } from './random.js';
import { SCREEN_ATLAS, SCREEN_PLAY, SCREEN_CLEAR, SCREEN_TIMEUP, remaining, setsClearedTotal } from './state.js';

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, value, x, y, size, colour = INK, align = 'left', font = FONT_UI, weight = 'bold') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(value, x, y);
}

function backdropOf(ctx, plate, seed) {
  PLATES[plate].backdrop(ctx, rngFor(plate, seed, 55));
}

/** One diorama panel (or thumbnail) at x, y with the given scale. */
export function drawScene(ctx, x, y, scale, plate, seed, props, cropY = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(0, -cropY);
  backdropOf(ctx, plate, seed);
  for (const prop of props) {
    if (!prop.removed) drawProp(ctx, prop);
  }
  ctx.restore();
}

function framePanel(ctx, x, y, w, h, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  rounded(ctx, x - 7, y - 7, w + 14, h + 14, 16);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.restore();
  rounded(ctx, x - 7, y - 7, w + 14, h + 14, 16);
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
}

function panelLabel(ctx, x, y, label) {
  rounded(ctx, x + 12, y + 10, 122, 32, 16);
  ctx.fillStyle = 'rgba(43,33,24,0.82)';
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, x + 73, y + 27, 17, PARCHMENT, 'center');
}

function sealMarker(ctx, x, y, r, order, pulse) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r + pulse, 0, Math.PI * 2);
  ctx.strokeStyle = SEAL_RED;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r - 6 + pulse, 0, Math.PI * 2);
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  const bx = x + r * 0.78;
  const by = y - r * 0.78;
  ctx.beginPath();
  ctx.arc(bx, by, 15, 0, Math.PI * 2);
  ctx.fillStyle = SEAL_RED;
  ctx.fill();
  ctx.strokeStyle = PARCHMENT;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  text(ctx, String(order), bx, by + 1, 17, '#ffffff', 'center');
  ctx.restore();
}

function drawStageBackground(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  grad.addColorStop(0, '#173f42');
  grad.addColorStop(1, '#0e2b2e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.strokeStyle = 'rgba(217,164,65,0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.arc(640, 360, 130 + i * 78, 0, Math.PI * 2);
    ctx.stroke();
  }
  rounded(ctx, 14, 14, STAGE.width - 28, STAGE.height - 28, 22);
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  rounded(ctx, 22, 22, STAGE.width - 44, STAGE.height - 44, 18);
  ctx.strokeStyle = 'rgba(243,229,195,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

/** Clickable rectangles for the current screen; input.js hit-tests these. */
export function buttonRects(game) {
  if (game.screen === SCREEN_ATLAS) {
    const rects = [];
    for (let i = 0; i < PLATE_COUNT; i += 1) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      rects.push({ id: `plate:${i}`, x: 44 + col * 304, y: 148 + row * 172, w: 288, h: 158 });
    }
    rects.push({ id: 'endless', x: 492, y: 664, w: 296, h: 40 });
    return rects;
  }
  if (game.screen === SCREEN_PLAY) {
    return [
      { id: 'hint', x: 592, y: 452, w: 96, h: 96 },
      { id: 'atlas', x: 36, y: 656, w: 150, h: 42 },
    ];
  }
  if (game.screen === SCREEN_CLEAR) {
    return [
      { id: 'next', x: 470, y: 560, w: 340, h: 54 },
      { id: 'atlas', x: 540, y: 626, w: 200, h: 42 },
    ];
  }
  if (game.screen === SCREEN_TIMEUP) {
    return [
      { id: 'retry', x: 470, y: 470, w: 340, h: 54 },
      { id: 'atlas', x: 540, y: 540, w: 200, h: 42 },
    ];
  }
  return [];
}

function drawButton(ctx, rect, label, fill = SEAL_RED, colour = '#ffffff', size = 21) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  rounded(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
  rounded(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2);
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, size, colour, 'center');
}

function starRow(ctx, x, y, earned, size = 17) {
  for (let i = 0; i < 3; i += 1) {
    ctx.save();
    ctx.translate(x + i * (size * 2 + 5), y);
    ctx.beginPath();
    for (let k = 0; k < 10; k += 1) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 === 0 ? size : size * 0.45;
      if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = i < earned ? SEAL_GOLD : 'rgba(43,33,24,0.22)';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
}

function drawAtlas(ctx, game) {
  text(ctx, "THE CARTOGRAPHER'S ATLAS", 640, 58, 47, PARCHMENT, 'center', FONT_DISPLAY);
  const cleared = setsClearedTotal(game);
  text(
    ctx,
    `12 plates of real places · ${TOTAL_SETS} sets · 6–14 differences each · ${cleared}/${TOTAL_SETS} sets stamped`,
    640, 100, 21, SEAL_GOLD, 'center',
  );
  text(ctx, `Score ${game.totalScore.toLocaleString('en-US')}`, 1216, 58, 22, PARCHMENT, 'right');
  text(ctx, 'Click a plate to hunt', 64, 58, 20, 'rgba(243,229,195,0.85)', 'left');

  const rects = buttonRects(game);
  for (let i = 0; i < PLATE_COUNT; i += 1) {
    const rect = rects[i];
    const entry = game.progress[i];
    const selected = game.atlasCursor === i;
    ctx.save();
    rounded(ctx, rect.x, rect.y, rect.w, rect.h, 14);
    ctx.clip();
    const seed = Math.min(entry.cleared, SEEDS_PER_PLATE - 1);
    const props = PLATES[i].build(rngFor(i, seed, 11));
    const crops = [235, 235, 250, 150, 205, 225, 225, 240, 115, 255, 240, 230];
    drawScene(ctx, rect.x, rect.y, rect.w / PANEL.width, i, seed, props, crops[i]);
    ctx.fillStyle = 'rgba(243,229,195,0.94)';
    ctx.fillRect(rect.x, rect.y + rect.h - 46, rect.w, 46);
    ctx.restore();
    rounded(ctx, rect.x, rect.y, rect.w, rect.h, 14);
    ctx.strokeStyle = selected ? '#ffffff' : SEAL_GOLD;
    ctx.lineWidth = selected ? 4.5 : 2.5;
    ctx.stroke();
    text(ctx, `${plateRoman(i)}. ${PLATES[i].name}`, rect.x + 14, rect.y + rect.h - 30, 20, INK, 'left', FONT_DISPLAY);
    text(ctx, `${entry.cleared}/${SEEDS_PER_PLATE} sets`, rect.x + rect.w - 14, rect.y + rect.h - 30, 17, ATLAS_TEAL, 'right');
    starRow(ctx, rect.x + 22, rect.y + rect.h - 11, entry.stars, 8);
    if (entry.cleared >= SEEDS_PER_PLATE) {
      ctx.save();
      ctx.translate(rect.x + rect.w - 52, rect.y + 42);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.strokeStyle = SEAL_RED;
      ctx.lineWidth = 4;
      ctx.stroke();
      text(ctx, 'STAMPED', 0, 0, 13, SEAL_RED, 'center');
      ctx.restore();
    }
  }
  const endless = rects[rects.length - 1];
  drawButton(ctx, endless, 'ENDLESS VOYAGE  →', ATLAS_TEAL, '#ffffff', 20);
  text(ctx, 'Arrows + Enter choose a plate', 64, 684, 17, 'rgba(243,229,195,0.8)', 'left');
  text(ctx, 'M mute · H hint in a set', 1216, 684, 17, 'rgba(243,229,195,0.8)', 'right');
}

function drawTideRing(ctx, game) {
  const cx = 640;
  const cy = 292;
  const r = 46;
  const share = Math.max(0, Math.min(1, game.secondsLeft / game.secondsTotal));
  const urgent = game.secondsLeft <= 15;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 9, 0, Math.PI * 2);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(23,94,99,0.25)';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + share * Math.PI * 2);
  ctx.strokeStyle = urgent ? SEAL_RED : ATLAS_TEAL;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 11), cy + Math.sin(a) * (r - 11));
    ctx.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  text(ctx, String(Math.ceil(game.secondsLeft)), cx, cy - 8, 36, urgent ? SEAL_RED : INK, 'center', FONT_DISPLAY);
  text(ctx, 'TIDE', cx, cy + 20, 14, ATLAS_TEAL, 'center');
}

function drawChainMeter(ctx, game) {
  const cx = 640;
  text(ctx, game.chain > 1 ? `CHAIN x${game.chain}` : 'CHAIN', cx, 382, 18, game.chain > 1 ? SEAL_GOLD : 'rgba(243,229,195,0.75)', 'center');
  const w = 84;
  rounded(ctx, cx - w / 2, 398, w, 13, 6);
  ctx.fillStyle = 'rgba(243,229,195,0.22)';
  ctx.fill();
  if (game.chainTimer > 0) {
    rounded(ctx, cx - w / 2, 398, (w * game.chainTimer) / 7, 13, 6);
    ctx.fillStyle = SEAL_GOLD;
    ctx.fill();
  }
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(cx - 32 + i * 16, 428, 6, 0, Math.PI * 2);
    ctx.fillStyle = i < Math.min(game.chain, 5) ? SEAL_RED : 'rgba(243,229,195,0.25)';
    ctx.fill();
    ctx.strokeStyle = SEAL_GOLD;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}

function drawCompass(ctx, game, rect) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2 - 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fillStyle = game.hintsLeft > 0 ? PARCHMENT : 'rgba(243,229,195,0.4)';
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  const angle = game.hintPulse ? Math.atan2(game.hintPulse.y - 254, game.hintPulse.x - 276) : -0.7 + Math.sin(game.time * 1.4) * 0.25;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-6, -7);
  ctx.lineTo(-6, 7);
  ctx.closePath();
  ctx.fillStyle = SEAL_RED;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(4, -6);
  ctx.lineTo(4, 6);
  ctx.closePath();
  ctx.fillStyle = ATLAS_TEAL;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = INK;
  ctx.fill();
  text(ctx, `HINT x${game.hintsLeft}`, cx, rect.y + rect.h - 8, 17, PARCHMENT, 'center');
}

function drawPlay(ctx, game) {
  const set = game.set;
  const plate = PLATES[set.plate];
  text(ctx, `${plateRoman(set.plate)}. ${plate.name}`, 40, 48, 36, PARCHMENT, 'left', FONT_DISPLAY);
  text(ctx, plate.place, 42, 84, 18, 'rgba(243,229,195,0.85)', 'left');
  const setNumber = game.endless ? `ENDLESS ${game.endlessLevel}` : `SET ${set.plate * SEEDS_PER_PLATE + set.seed + 1} / ${TOTAL_SETS}`;
  text(ctx, setNumber, 1240, 48, 24, SEAL_GOLD, 'right');
  text(ctx, `Score ${game.setScore.toLocaleString('en-US')}`, 1240, 84, 21, PARCHMENT, 'right');

  const left = remaining(game);
  rounded(ctx, 508, 30, 264, 72, 36);
  ctx.fillStyle = SEAL_RED;
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  text(ctx, `${left} LEFT`, 640, 58, 44, '#ffffff', 'center', FONT_DISPLAY);
  text(ctx, `of ${set.diffs.length} differences`, 640, 88, 16, 'rgba(255,255,255,0.9)', 'center');

  const panels = [
    { x: PANEL.leftX, props: set.left, label: 'ORIGINAL' },
    { x: PANEL.rightX, props: set.right, label: 'ALTERED' },
  ];
  panels.forEach((panel, panelIndex) => {
    framePanel(ctx, panel.x, PANEL.top, PANEL.width, PANEL.height, panel.label);
    ctx.save();
    rounded(ctx, panel.x, PANEL.top, PANEL.width, PANEL.height, 10);
    ctx.clip();
    drawScene(ctx, panel.x, PANEL.top, 1, set.plate, set.seed, panel.props);
    if (game.hintPulse) {
      const age = game.time - game.hintPulse.born;
      const r = 34 + Math.sin(age * 7) * 9;
      ctx.beginPath();
      ctx.arc(panel.x + game.hintPulse.x, PANEL.top + game.hintPulse.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(panel.x + game.hintPulse.x, PANEL.top + game.hintPulse.y, r + 9, 0, Math.PI * 2);
      ctx.strokeStyle = SEAL_GOLD;
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
    for (const diff of set.diffs) {
      if (diff.found) {
        const fresh = Math.max(0, 1 - (game.time - game.lastFindAt) * 2.2);
        sealMarker(ctx, panel.x + diff.x, PANEL.top + diff.y, diff.r * 0.82, diff.order, fresh * 7);
      }
    }
    for (const blot of game.blots) {
      if (blot.panel !== panelIndex) continue;
      const age = game.time - blot.born;
      ctx.beginPath();
      ctx.arc(panel.x + blot.x, PANEL.top + blot.y, 13 + age * 22, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(43,33,24,${0.75 - age * 0.7})`;
      ctx.lineWidth = 5;
      ctx.stroke();
      text(ctx, '✕', panel.x + blot.x, PANEL.top + blot.y, 30, `rgba(179,55,44,${1 - age})`, 'center');
    }
    if (game.reticle.visible && game.reticle.panel === panelIndex) {
      const rx = panel.x + game.reticle.x;
      const ry = PANEL.top + game.reticle.y;
      ctx.beginPath();
      ctx.arc(rx, ry, 30, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, ry, 36, 0, Math.PI * 2);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();
      line2(ctx, rx - 44, ry, rx - 36, ry);
      line2(ctx, rx + 36, ry, rx + 44, ry);
      line2(ctx, rx, ry - 44, rx, ry - 36);
      line2(ctx, rx, ry + 36, rx, ry + 44);
    }
    ctx.restore();
    panelLabel(ctx, panel.x, PANEL.top, panel.label);
  });

  drawTideRing(ctx, game);
  drawChainMeter(ctx, game);
  const rects = buttonRects(game);
  drawCompass(ctx, game, rects[0]);
  drawButton(ctx, rects[1], '← ATLAS', ATLAS_TEAL, '#ffffff', 19);

  // Footer: numbered seals for every difference, found ones stamped red.
  const total = set.diffs.length;
  const startX = 640 - ((total - 1) * 40) / 2;
  for (let i = 0; i < total; i += 1) {
    const found = i < game.foundCount;
    ctx.beginPath();
    ctx.arc(startX + i * 40, 676, 16, 0, Math.PI * 2);
    ctx.fillStyle = found ? SEAL_RED : 'rgba(243,229,195,0.18)';
    ctx.fill();
    ctx.strokeStyle = SEAL_GOLD;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    text(ctx, found ? String(i + 1) : '?', startX + i * 40, 677, 16, found ? '#ffffff' : 'rgba(243,229,195,0.7)', 'center');
  }
  const message = game.time < game.messageUntil ? game.message : 'Click a difference on either plate · H hint · arrows + Enter mark · Esc atlas';
  text(ctx, message, 1240, 676, 18, 'rgba(243,229,195,0.92)', 'right');
}

function line2(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.5;
  ctx.stroke();
}

function confetti(ctx, game) {
  const rng = rngFor(7, 3, 21);
  const colours = [SEAL_RED, SEAL_GOLD, ATLAS_TEAL, '#d94f70', '#57a05a'];
  for (let i = 0; i < 90; i += 1) {
    const x = rng.range(50, 1230);
    const fall = ((rng.range(0, 720) + game.time * rng.range(36, 84)) % 740) - 10;
    ctx.save();
    ctx.translate(x, fall);
    ctx.rotate(rng.range(0, 6.28) + game.time * 2);
    ctx.fillStyle = colours[i % colours.length];
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();
  }
}

function drawClear(ctx, game) {
  drawPlay(ctx, game);
  ctx.fillStyle = 'rgba(14,43,46,0.62)';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  confetti(ctx, game);
  const info = game.clearInfo;
  rounded(ctx, 360, 96, 560, 540, 26);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  rounded(ctx, 376, 112, 528, 508, 20);
  ctx.strokeStyle = 'rgba(138,90,52,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  ctx.translate(640, 196);
  ctx.rotate(-0.1);
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.strokeStyle = SEAL_RED;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.strokeStyle = SEAL_RED;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  text(ctx, 'PLATE', 0, -16, 24, SEAL_RED, 'center', FONT_DISPLAY);
  text(ctx, 'CLEARED', 0, 14, 24, SEAL_RED, 'center', FONT_DISPLAY);
  ctx.restore();

  text(ctx, `${PLATES[info.plate].name} · set ${info.seed + 1} of ${SEEDS_PER_PLATE}`, 640, 292, 26, INK, 'center', FONT_DISPLAY);
  starRow(ctx, 640 - 62, 332, info.stars, 24);
  const rows = [
    ['Differences sealed', `${game.set.diffs.length} / ${game.set.diffs.length}`],
    ['Best chain', `x${Math.max(1, info.bestChain)}`],
    ['Tide remaining', `${info.secondsLeft}s  (+${info.bonus})`],
    ['Ink blots', String(info.mistakes)],
    ['Set score', info.score.toLocaleString('en-US')],
  ];
  rows.forEach(([label, value], i) => {
    const y = 380 + i * 34;
    text(ctx, label, 448, y, 20, 'rgba(43,33,24,0.75)', 'left');
    text(ctx, value, 832, y, 21, INK, 'right');
  });
  const rects = buttonRects(game);
  drawButton(ctx, rects[0], game.endless ? 'NEXT VOYAGE  →' : 'NEXT SET  →', SEAL_RED, '#ffffff', 23);
  drawButton(ctx, rects[1], 'ATLAS MAP', ATLAS_TEAL, '#ffffff', 19);
}

function drawTimeUp(ctx, game) {
  drawPlay(ctx, game);
  ctx.fillStyle = 'rgba(14,43,46,0.66)';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  rounded(ctx, 390, 170, 500, 430, 26);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.strokeStyle = SEAL_GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  text(ctx, 'THE TIDE CAME IN', 640, 248, 40, SEAL_RED, 'center', FONT_DISPLAY);
  text(ctx, `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hide in ${PLATES[game.set.plate].name}.`, 640, 306, 21, INK, 'center');
  text(ctx, 'Every find buys +4s. Quick finds chain for double, triple…', 640, 344, 19, 'rgba(43,33,24,0.75)', 'center');
  text(ctx, `Sealed ${game.foundCount} of ${game.set.diffs.length} · best chain x${Math.max(1, game.bestChain)}`, 640, 398, 21, ATLAS_TEAL, 'center');
  const rects = buttonRects(game);
  drawButton(ctx, rects[0], 'TRY THIS SET AGAIN', SEAL_RED, '#ffffff', 22);
  drawButton(ctx, rects[1], 'ATLAS MAP', ATLAS_TEAL, '#ffffff', 19);
}

export function drawGame(ctx, game) {
  drawStageBackground(ctx);
  if (game.screen === SCREEN_ATLAS) drawAtlas(ctx, game);
  else if (game.screen === SCREEN_PLAY) drawPlay(ctx, game);
  else if (game.screen === SCREEN_CLEAR) drawClear(ctx, game);
  else if (game.screen === SCREEN_TIMEUP) drawTimeUp(ctx, game);
}
