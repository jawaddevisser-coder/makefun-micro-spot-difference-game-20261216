// Boot and main loop: fit the 1280x720 stage into the window (letterboxed,
// device-pixel aware), forward mouse and keyboard in stage coordinates, and
// tick the rules with a clamped frame step. ?shot=<name> stages a frozen
// screenshot scene instead of starting at the atlas.

import { STAGE } from './config.js';
import { createGame, tick, remaining } from './state.js';
import { drawGame } from './render.js';
import { handleClick, handleKey } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = createGame();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(game, shot);

let view = { scale: 1, offsetX: 0, offsetY: 0 };

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const scale = Math.min(canvas.width / STAGE.width, canvas.height / STAGE.height);
  view = {
    scale,
    offsetX: (canvas.width - STAGE.width * scale) / 2,
    offsetY: (canvas.height - STAGE.height * scale) / 2,
  };
}

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  return {
    x: (px - view.offsetX) / view.scale,
    y: (py - view.offsetY) / view.scale,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  const point = toStage(event);
  handleClick(game, point.x, point.y);
});

window.addEventListener('keydown', (event) => {
  if (handleKey(game, event.key)) event.preventDefault();
});

window.addEventListener('resize', resize);
resize();

let last = performance.now();
let announced = '';

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) tick(game, dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0a2224';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(view.scale, 0, 0, view.scale, view.offsetX, view.offsetY);
  drawGame(ctx, game);
  const line = game.set
    ? `${remaining(game)} differences left, ${Math.ceil(game.secondsLeft)} seconds on the tide.`
    : 'The atlas of twelve plates.';
  if (line !== announced) {
    announced = line;
    status.textContent = line;
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
