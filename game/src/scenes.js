// The twelve plates of the atlas. Each plate is a real place drawn as a paper
// diorama: a layered backdrop (sky gradient, far hills, mid ground, texture)
// plus 70-120 props scattered by the set's seed. The same builder feeds the
// two play panels and the atlas thumbnails, so what the map promises is
// exactly what the hunt delivers.

import { PANEL } from './config.js';

const W = PANEL.width;
const H = PANEL.height;

function sky(ctx, top, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

function sunDisc(ctx, x, y, r, colour, halo) {
  if (halo) {
    ctx.beginPath();
    ctx.arc(x, y, r * 1.9, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

function ridge(ctx, baseY, amp, colour, rng, step = 46) {
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, baseY + rng.range(-amp, amp));
  for (let x = step; x <= W; x += step) ctx.lineTo(x, baseY + rng.range(-amp, amp));
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

function band(ctx, y, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(0, y, W, H - y);
}

function speckle(ctx, rng, n, y0, y1, colour, rMax = 2.4) {
  ctx.fillStyle = colour;
  for (let i = 0; i < n; i += 1) {
    ctx.beginPath();
    ctx.arc(rng.range(4, W - 4), rng.range(y0, y1), rng.range(0.8, rMax), 0, Math.PI * 2);
    ctx.fill();
  }
}

function plankLines(ctx, y0, gap, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2;
  for (let y = y0; y < H; y += gap) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
}

/** Scatter n props of the given kinds into a box; colours are [main, trim] pairs. */
function scatter(props, rng, spec) {
  for (let i = 0; i < spec.n; i += 1) {
    const pair = rng.pick(spec.colours);
    props.push({
      kind: Array.isArray(spec.kind) ? rng.weighted(spec.kind) : spec.kind,
      x: rng.range(spec.x[0], spec.x[1]),
      y: rng.range(spec.y[0], spec.y[1]),
      s: rng.range(spec.s[0], spec.s[1]),
      c: pair[0],
      c2: pair[1],
      flip: rng.chance(0.5),
      v: rng.int(0, 5),
    });
  }
}

function finish(props) {
  props.sort((a, b) => a.y - b.y);
  return props;
}

const HOUSE_PAINT = [
  ['#e8dcc0', '#b3372c'], ['#d9e4e6', '#175e63'], ['#f2cf9e', '#8a5a34'],
  ['#e6b8a2', '#7a3b4f'], ['#cfdcc0', '#4a6b3a'], ['#f0e2c8', '#33548f'],
];
const GREENS = [['#3e7d46', '#2e5d34'], ['#57a05a', '#3e7d46'], ['#2e6b4f', '#1f4d38']];
const BLOOMS = [
  ['#e4572e', '#ffd97a'], ['#d94f70', '#ffe9a8'], ['#8e6cc8', '#f6ead2'],
  ['#e8b64c', '#b3372c'], ['#f2f0e6', '#e8a33c'],
];

export const PLATES = [
  {
    name: 'Dawn Harbor',
    place: 'Plate I · the fishing quay at first light',
    backdrop(ctx, rng) {
      sky(ctx, '#f7c98b', '#fdeeda');
      sunDisc(ctx, 438, 118, 40, '#ffb347', 'rgba(255,179,71,0.28)');
      ridge(ctx, 252, 16, '#c98d6b', rng);
      band(ctx, 292, '#2e7d8c');
      band(ctx, 428, '#8a5a34');
      plankLines(ctx, 442, 17, 'rgba(43,33,24,0.35)');
      speckle(ctx, rng, 90, 300, 424, 'rgba(255,240,200,0.5)', 2);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 8, x: [56, 496], y: [64, 176], s: [0.8, 1.35], colours: [['rgba(255,244,224,0.92)', '#f7c98b']] });
      scatter(p, rng, { kind: 'house', n: 9, x: [44, 508], y: [292, 306], s: [1.05, 1.4], colours: HOUSE_PAINT });
      scatter(p, rng, { kind: 'boat', n: 10, x: [52, 500], y: [330, 414], s: [0.8, 1.3], colours: [['#b3372c', '#f6ead2'], ['#175e63', '#ffd97a'], ['#33548f', '#e8dcc0'], ['#e8842c', '#f6ead2']] });
      scatter(p, rng, { kind: 'buoy', n: 7, x: [36, 516], y: [330, 420], s: [0.55, 0.85], colours: [['#c93b2e', '#ffd97a'], ['#e8842c', '#f6ead2']] });
      scatter(p, rng, { kind: [['crate', 3], ['barrel', 2]], n: 16, x: [34, 518], y: [452, 496], s: [0.7, 1.15], colours: [['#c9a15c', '#8a5a34'], ['#a9743f', '#6b4632'], ['#7d9b76', '#4a6b3a']] });
      scatter(p, rng, { kind: 'gull', n: 12, x: [40, 512], y: [52, 190], s: [0.6, 1.05], colours: [['#ffffff', '#e8a33c'], ['#eef2f4', '#e8842c']] });
      scatter(p, rng, { kind: 'wave', n: 26, x: [30, 522], y: [312, 422], s: [0.55, 1], colours: [['rgba(255,255,255,0.75)', 'rgba(191,230,242,0.8)']] });
      scatter(p, rng, { kind: 'lamp', n: 4, x: [60, 492], y: [448, 452], s: [0.9, 1.05], colours: [['#ffd97a', '#3c4a57']] });
      scatter(p, rng, { kind: 'cat', n: 3, x: [60, 492], y: [462, 492], s: [0.7, 0.95], colours: [['#4a4a52', '#4a4a52'], ['#e8842c', '#e8842c']] });
      return finish(p);
    },
  },
  {
    name: 'Alpine Village',
    place: 'Plate II · chalets under the first snow',
    backdrop(ctx, rng) {
      sky(ctx, '#a8c8e8', '#eaf3fb');
      sunDisc(ctx, 92, 84, 30, '#fff3c4', 'rgba(255,243,196,0.4)');
      ridge(ctx, 210, 42, '#7d97b5', rng, 64);
      ridge(ctx, 300, 26, '#5d7d99', rng, 52);
      band(ctx, 356, '#f4f8fb');
      speckle(ctx, rng, 130, 20, 340, 'rgba(255,255,255,0.85)', 2.2);
      speckle(ctx, rng, 40, 370, 500, 'rgba(168,200,232,0.5)', 3);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'chalet', n: 8, x: [48, 504], y: [392, 452], s: [1, 1.45], colours: [['#a9743f', '#6b4632'], ['#c9a15c', '#7a3b2e'], ['#8a5a34', '#54371f']] });
      scatter(p, rng, { kind: 'pine', n: 26, x: [26, 526], y: [330, 492], s: [0.75, 1.5], colours: [['#2e6b4f', '#ffffff'], ['#3e7d5a', '#ffffff'], ['#1f4d38', '#eaf3fb']] });
      scatter(p, rng, { kind: 'snowman', n: 5, x: [50, 502], y: [440, 494], s: [0.8, 1.1], colours: [['#b3372c', '#175e63'], ['#33548f', '#c93b2e']] });
      scatter(p, rng, { kind: 'lamp', n: 6, x: [44, 508], y: [428, 478], s: [0.8, 1], colours: [['#ffe9a8', '#3c4a57']] });
      scatter(p, rng, { kind: 'bird', n: 7, x: [44, 508], y: [60, 170], s: [0.55, 0.85], colours: [['#c93b2e', '#7a3b2e'], ['#33548f', '#bfe6f2']] });
      scatter(p, rng, { kind: 'rock', n: 10, x: [30, 522], y: [420, 496], s: [0.5, 0.95], colours: [['#9aabba', '#7d97b5']] });
      scatter(p, rng, { kind: 'tuft', n: 22, x: [24, 528], y: [440, 500], s: [0.5, 0.85], colours: [['#b8cfe0', '#ffffff']] });
      return finish(p);
    },
  },
  {
    name: 'Desert Caravan',
    place: 'Plate III · crossing the amber erg',
    backdrop(ctx, rng) {
      sky(ctx, '#f9d976', '#fdf0d0');
      sunDisc(ctx, 452, 96, 44, '#f59e2c', 'rgba(245,158,44,0.3)');
      ridge(ctx, 300, 30, '#eab676', rng, 70);
      ridge(ctx, 378, 24, '#dd9c52', rng, 58);
      band(ctx, 440, '#d98e3f');
      speckle(ctx, rng, 110, 330, 502, 'rgba(122,82,48,0.35)', 2);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'camel', n: 9, x: [56, 496], y: [404, 478], s: [0.95, 1.4], colours: [['#c98d4e', '#b3372c'], ['#d9a55c', '#175e63'], ['#b87f42', '#8e6cc8']] });
      scatter(p, rng, { kind: 'tent', n: 6, x: [52, 500], y: [392, 452], s: [1, 1.4], colours: [['#e8dcc0', '#c93b2e'], ['#d9c39a', '#175e63'], ['#b3372c', '#ffd97a']] });
      scatter(p, rng, { kind: 'palm', n: 9, x: [40, 512], y: [386, 466], s: [0.95, 1.4], colours: [['#3e7d46', '#6b4632'], ['#57a05a', '#6b4632']] });
      scatter(p, rng, { kind: 'cactus', n: 12, x: [30, 522], y: [400, 494], s: [0.6, 1.1], colours: [['#3e7d5a', '#d94f70'], ['#2e6b4f', '#e8b64c']] });
      scatter(p, rng, { kind: [['crate', 2], ['barrel', 2], ['gift', 1]], n: 14, x: [36, 516], y: [448, 496], s: [0.6, 1], colours: [['#c9a15c', '#8a5a34'], ['#8e6cc8', '#ffd97a'], ['#b3372c', '#f6ead2']] });
      scatter(p, rng, { kind: 'bird', n: 6, x: [50, 502], y: [56, 160], s: [0.55, 0.85], colours: [['#7a5230', '#54371f']] });
      scatter(p, rng, { kind: 'tuft', n: 26, x: [24, 528], y: [430, 502], s: [0.45, 0.8], colours: [['#c9a15c', '#e8b64c']] });
      scatter(p, rng, { kind: 'rock', n: 9, x: [30, 522], y: [452, 498], s: [0.45, 0.85], colours: [['#b87f42', '#8a5a34']] });
      return finish(p);
    },
  },
  {
    name: 'Coral Reef',
    place: 'Plate IV · the garden under the waves',
    backdrop(ctx, rng) {
      sky(ctx, '#1d7a8c', '#0d4a63');
      for (let i = 0; i < 5; i += 1) {
        ctx.beginPath();
        ctx.moveTo(60 + i * 105, 0);
        ctx.lineTo(130 + i * 105, 0);
        ctx.lineTo(70 + i * 105, 330);
        ctx.lineTo(10 + i * 105, 330);
        ctx.closePath();
        ctx.fillStyle = 'rgba(191,230,242,0.13)';
        ctx.fill();
      }
      ridge(ctx, 436, 18, '#e6d3a3', rng, 52);
      speckle(ctx, rng, 120, 30, 430, 'rgba(220,245,255,0.55)', 2.6);
      speckle(ctx, rng, 50, 452, 502, 'rgba(160,130,80,0.5)', 2.4);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'fish', n: 22, x: [44, 508], y: [90, 360], s: [0.65, 1.25], colours: [['#f59e2c', '#c93b2e'], ['#d94f70', '#8e6cc8'], ['#ffd97a', '#175e63'], ['#57b8c9', '#33548f'], ['#e4572e', '#ffd97a']] });
      scatter(p, rng, { kind: 'coral', n: 16, x: [34, 518], y: [452, 498], s: [0.8, 1.4], colours: [['#e4572e', '#ffd97a'], ['#d94f70', '#f2b8c6'], ['#8e6cc8', '#c9b8ec']] });
      scatter(p, rng, { kind: 'seaweed', n: 18, x: [28, 524], y: [458, 500], s: [0.8, 1.35], colours: [['#2e8c5a', '#2e8c5a'], ['#3ea06b', '#3ea06b']] });
      scatter(p, rng, { kind: 'turtle', n: 4, x: [70, 482], y: [150, 330], s: [0.95, 1.3], colours: [['#4a7d4f', '#7db87f'], ['#5d8c5a', '#a8c686']] });
      scatter(p, rng, { kind: 'starfish', n: 10, x: [36, 516], y: [462, 500], s: [0.6, 1], colours: [['#e8842c', '#ffd97a'], ['#d94f70', '#f6ead2']] });
      scatter(p, rng, { kind: 'shell', n: 12, x: [34, 518], y: [470, 502], s: [0.55, 0.95], colours: [['#f2d5c4', '#d94f70'], ['#e6c8e8', '#8e6cc8']] });
      scatter(p, rng, { kind: 'rock', n: 9, x: [32, 520], y: [456, 498], s: [0.6, 1.1], colours: [['#6b7d8c', '#4a5d6b'], ['#7d8c7a', '#5d6b57']] });
      return finish(p);
    },
  },
  {
    name: 'Rice Terraces',
    place: 'Plate V · green stairs to the sky',
    backdrop(ctx, rng) {
      sky(ctx, '#bfe3d8', '#f2f7e0');
      sunDisc(ctx, 96, 88, 32, '#ffd97a', 'rgba(255,217,122,0.4)');
      ridge(ctx, 196, 26, '#7db87f', rng, 60);
      const steps = ['#8fce6e', '#74c25e', '#8fce6e', '#65b34f', '#7cc963', '#57a05a'];
      steps.forEach((colour, i) => {
        const y = 248 + i * 44;
        ctx.beginPath();
        ctx.moveTo(0, y + 18);
        ctx.quadraticCurveTo(W * 0.3, y - 14, W * 0.55, y + 8);
        ctx.quadraticCurveTo(W * 0.8, y + 26, W, y + 2);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fillStyle = colour;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, y + 18);
        ctx.quadraticCurveTo(W * 0.3, y - 14, W * 0.55, y + 8);
        ctx.quadraticCurveTo(W * 0.8, y + 26, W, y + 2);
        ctx.strokeStyle = 'rgba(191,230,242,0.85)';
        ctx.lineWidth = 5;
        ctx.stroke();
      });
      speckle(ctx, rng, 70, 270, 500, 'rgba(255,255,255,0.4)', 2);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'house', n: 6, x: [52, 500], y: [286, 330], s: [0.75, 1.05], colours: [['#e8dcc0', '#7a5230'], ['#f2cf9e', '#b3372c']] });
      scatter(p, rng, { kind: 'palm', n: 12, x: [36, 516], y: [300, 470], s: [0.8, 1.3], colours: [['#2e7d46', '#6b4632'], ['#3e9d5a', '#6b4632']] });
      scatter(p, rng, { kind: 'bird', n: 12, x: [44, 508], y: [52, 180], s: [0.5, 0.85], colours: [['#f4f8fb', '#e8a33c'], ['#4a4a52', '#c93b2e']] });
      scatter(p, rng, { kind: 'flower', n: 22, x: [28, 524], y: [380, 500], s: [0.55, 0.95], colours: BLOOMS });
      scatter(p, rng, { kind: 'tuft', n: 34, x: [22, 530], y: [330, 502], s: [0.5, 0.95], colours: [['#3e7d46', '#ffd97a'], ['#57a05a', '#ffffff']] });
      scatter(p, rng, { kind: 'roundTree', n: 7, x: [44, 508], y: [330, 460], s: [0.8, 1.2], colours: GREENS });
      scatter(p, rng, { kind: 'kite', n: 5, x: [70, 482], y: [110, 210], s: [0.7, 1], colours: [['#c93b2e', '#ffd97a'], ['#33548f', '#f6ead2'], ['#e8842c', '#175e63']] });
      return finish(p);
    },
  },
  {
    name: 'Lighthouse Coast',
    place: 'Plate VI · where the land gives up',
    backdrop(ctx, rng) {
      sky(ctx, '#f2a65a', '#fde3c8');
      sunDisc(ctx, 120, 150, 38, '#ff8c42', 'rgba(255,140,66,0.3)');
      ridge(ctx, 286, 20, '#8c6b7d', rng, 58);
      band(ctx, 330, '#256d85');
      ridge(ctx, 452, 14, '#5d6b57', rng, 48);
      speckle(ctx, rng, 80, 344, 448, 'rgba(255,227,200,0.55)', 2.2);
    },
    build(rng) {
      const p = [];
      p.push({ kind: 'lighthouse', x: rng.range(430, 470), y: 468, s: 2.05, c: '#b3372c', c2: '#3c4a57', flip: false, v: 0 });
      scatter(p, rng, { kind: 'house', n: 6, x: [48, 360], y: [452, 478], s: [0.85, 1.15], colours: HOUSE_PAINT });
      scatter(p, rng, { kind: 'boat', n: 7, x: [52, 500], y: [366, 432], s: [0.75, 1.2], colours: [['#f4efe4', '#b3372c'], ['#175e63', '#f6ead2'], ['#e8842c', '#33548f']] });
      scatter(p, rng, { kind: 'rock', n: 14, x: [28, 524], y: [446, 500], s: [0.6, 1.25], colours: [['#6b7d8c', '#4a5d6b'], ['#7d8c99', '#5d6b7d']] });
      scatter(p, rng, { kind: 'gull', n: 13, x: [40, 512], y: [46, 200], s: [0.6, 1.05], colours: [['#ffffff', '#e8842c']] });
      scatter(p, rng, { kind: 'wave', n: 24, x: [30, 522], y: [344, 444], s: [0.55, 1], colours: [['rgba(255,255,255,0.8)', 'rgba(191,230,242,0.85)']] });
      scatter(p, rng, { kind: 'pine', n: 8, x: [34, 518], y: [448, 486], s: [0.7, 1.1], colours: [['#2e5d4f', '#2e5d4f']] });
      scatter(p, rng, { kind: 'buoy', n: 5, x: [44, 508], y: [380, 436], s: [0.55, 0.8], colours: [['#c93b2e', '#ffd97a']] });
      return finish(p);
    },
  },
  {
    name: 'Winter Market',
    place: 'Plate VII · mulled spice and string lights',
    backdrop(ctx, rng) {
      sky(ctx, '#2e3a5c', '#5c5a7d');
      sunDisc(ctx, 468, 78, 26, '#f4efe4', 'rgba(244,239,228,0.25)');
      ridge(ctx, 300, 18, '#3c4a6b', rng, 54);
      band(ctx, 388, '#eef2f7');
      speckle(ctx, rng, 150, 16, 380, 'rgba(255,255,255,0.9)', 2.1);
      for (let row = 0; row < 3; row += 1) {
        ctx.beginPath();
        ctx.moveTo(0, 120 + row * 62);
        ctx.quadraticCurveTo(W / 2, 168 + row * 62, W, 112 + row * 62);
        ctx.strokeStyle = 'rgba(43,33,24,0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();
        for (let i = 0; i < 15; i += 1) {
          const t = (i + 0.5) / 15;
          const x = t * W;
          const y = (1 - t) * (1 - t) * (120 + row * 62) + 2 * (1 - t) * t * (168 + row * 62) + t * t * (112 + row * 62);
          ctx.beginPath();
          ctx.arc(x, y + 7, 5, 0, Math.PI * 2);
          ctx.fillStyle = ['#ffd97a', '#e4572e', '#7db8d9', '#a8d98c'][(i + row) % 4];
          ctx.fill();
        }
      }
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'stall', n: 8, x: [54, 498], y: [424, 468], s: [1.05, 1.4], colours: [['#b3372c', '#ffd97a'], ['#2e6b4f', '#e4572e'], ['#33548f', '#f6ead2']] });
      scatter(p, rng, { kind: 'pine', n: 14, x: [30, 522], y: [396, 488], s: [0.85, 1.45], colours: [['#2e6b4f', '#ffd97a'], ['#1f4d38', '#e4572e']] });
      scatter(p, rng, { kind: 'gift', n: 16, x: [36, 516], y: [456, 500], s: [0.6, 1.05], colours: [['#b3372c', '#ffd97a'], ['#2e6b4f', '#f6ead2'], ['#8e6cc8', '#ffd97a'], ['#33548f', '#e8842c']] });
      scatter(p, rng, { kind: 'snowman', n: 4, x: [56, 496], y: [446, 492], s: [0.85, 1.1], colours: [['#2e3a5c', '#b3372c']] });
      scatter(p, rng, { kind: 'lamp', n: 7, x: [42, 510], y: [424, 472], s: [0.85, 1.05], colours: [['#ffd97a', '#3c4a57']] });
      scatter(p, rng, { kind: 'star', n: 18, x: [30, 522], y: [36, 200], s: [0.35, 0.7], colours: [['#ffe9a8', '#ffe9a8'], ['#ffffff', '#ffffff']] });
      scatter(p, rng, { kind: 'cat', n: 3, x: [60, 492], y: [466, 496], s: [0.65, 0.9], colours: [['#2e2e36', '#2e2e36']] });
      return finish(p);
    },
  },
  {
    name: 'Jungle Temple',
    place: 'Plate VIII · stone asleep in green',
    backdrop(ctx, rng) {
      sky(ctx, '#cfe8b8', '#f2f7d8');
      sunDisc(ctx, 452, 84, 30, '#ffd97a', 'rgba(255,217,122,0.45)');
      ridge(ctx, 240, 30, '#5d9c63', rng, 56);
      ridge(ctx, 330, 22, '#3e7d4a', rng, 48);
      band(ctx, 420, '#2e6b3e');
      speckle(ctx, rng, 90, 350, 502, 'rgba(20,60,30,0.4)', 2.6);
      speckle(ctx, rng, 60, 40, 300, 'rgba(255,255,220,0.5)', 2);
    },
    build(rng) {
      const p = [];
      p.push({ kind: 'temple', x: rng.range(250, 302), y: 452, s: 2.3, c: '#b8a888', c2: '#8c7d5f', flip: false, v: 0 });
      scatter(p, rng, { kind: 'palm', n: 13, x: [34, 518], y: [380, 486], s: [0.95, 1.5], colours: [['#2e7d46', '#6b4632'], ['#1f6b3a', '#6b4632']] });
      scatter(p, rng, { kind: 'roundTree', n: 10, x: [38, 514], y: [386, 478], s: [0.9, 1.35], colours: [['#2e7d46', '#57a05a'], ['#3e9d5a', '#2e7d46']] });
      scatter(p, rng, { kind: 'bird', n: 11, x: [44, 508], y: [54, 220], s: [0.6, 1], colours: [['#e4572e', '#33548f'], ['#ffd97a', '#2e6b4f'], ['#d94f70', '#8e6cc8']] });
      scatter(p, rng, { kind: 'flower', n: 24, x: [28, 524], y: [440, 502], s: [0.55, 1], colours: BLOOMS });
      scatter(p, rng, { kind: 'rock', n: 11, x: [30, 522], y: [452, 500], s: [0.55, 1.05], colours: [['#9a968a', '#7d7a6e'], ['#8c9c7d', '#6b7d5f']] });
      scatter(p, rng, { kind: 'tuft', n: 26, x: [24, 528], y: [436, 502], s: [0.55, 1], colours: [['#2e7d46', '#e4572e'], ['#57a05a', '#ffd97a']] });
      scatter(p, rng, { kind: 'mushroom', n: 7, x: [40, 512], y: [462, 500], s: [0.6, 0.95], colours: [['#c93b2e', '#f6ead2'], ['#e8842c', '#f6ead2']] });
      return finish(p);
    },
  },
  {
    name: 'Orbital Station',
    place: 'Plate IX · the harbour above the world',
    backdrop(ctx, rng) {
      sky(ctx, '#141b38', '#2e3a63');
      speckle(ctx, rng, 220, 12, 496, 'rgba(255,255,255,0.9)', 1.9);
      ctx.beginPath();
      ctx.arc(276, 660, 300, 0, Math.PI * 2);
      ctx.fillStyle = '#33548f';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(276, 660, 300, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = 'rgba(168,216,240,0.9)';
      ctx.lineWidth = 7;
      ctx.stroke();
      speckle(ctx, rng, 46, 428, 500, 'rgba(125,184,127,0.8)', 7);
      speckle(ctx, rng, 30, 420, 496, 'rgba(255,255,255,0.75)', 5);
    },
    build(rng) {
      const p = [];
      p.push({ kind: 'module', x: rng.range(240, 312), y: 238, s: 1.9, c: '#d9e2ea', c2: '#e4572e', flip: false, v: 0 });
      scatter(p, rng, { kind: 'module', n: 3, x: [90, 462], y: [140, 330], s: [0.85, 1.15], colours: [['#c9d6e2', '#33548f'], ['#e8dcc0', '#b3372c']] });
      scatter(p, rng, { kind: 'satellite', n: 7, x: [56, 496], y: [80, 330], s: [0.75, 1.15], colours: [['#d9e2ea', '#ffd97a']] });
      scatter(p, rng, { kind: 'astronaut', n: 8, x: [52, 500], y: [130, 380], s: [0.8, 1.2], colours: [['#e4572e', '#ffd97a'], ['#33548f', '#7db8d9'], ['#2e8c5a', '#ffd97a']] });
      scatter(p, rng, { kind: 'planet', n: 5, x: [60, 492], y: [70, 240], s: [0.7, 1.25], colours: [['#d94f70', '#f2b8c6'], ['#57b8c9', '#bfe6f2'], ['#e8a33c', '#c96b2e']] });
      scatter(p, rng, { kind: 'star', n: 34, x: [26, 526], y: [36, 400], s: [0.35, 0.8], colours: [['#ffe9a8', '#ffe9a8'], ['#ffffff', '#ffffff'], ['#bfe6f2', '#bfe6f2']] });
      scatter(p, rng, { kind: 'rock', n: 9, x: [40, 512], y: [90, 360], s: [0.5, 0.95], colours: [['#8c8fa3', '#5d5f73']] });
      return finish(p);
    },
  },
  {
    name: 'Bakery Lane',
    place: 'Plate X · warm windows, morning bread',
    backdrop(ctx, rng) {
      sky(ctx, '#f7d9b0', '#fdf3e0');
      sunDisc(ctx, 84, 82, 30, '#ffb347', 'rgba(255,179,71,0.35)');
      ridge(ctx, 268, 14, '#d9a58c', rng, 60);
      band(ctx, 402, '#b89a7d');
      plankLines(ctx, 420, 21, 'rgba(90,64,40,0.4)');
      speckle(ctx, rng, 60, 410, 500, 'rgba(90,64,40,0.35)', 2.2);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'shop', n: 9, x: [46, 506], y: [404, 420], s: [1.15, 1.5], colours: [['#f2cf9e', '#b3372c'], ['#e6b8a2', '#175e63'], ['#d9e4e6', '#e8842c'], ['#f0e2c8', '#7a3b4f']] });
      scatter(p, rng, { kind: 'bike', n: 8, x: [48, 504], y: [452, 492], s: [0.8, 1.1], colours: [['#b3372c', '#c9a15c'], ['#175e63', '#c9a15c'], ['#33548f', '#c9a15c']] });
      scatter(p, rng, { kind: 'lamp', n: 6, x: [44, 508], y: [438, 470], s: [0.85, 1.05], colours: [['#ffe9a8', '#3c4a57']] });
      scatter(p, rng, { kind: 'cat', n: 6, x: [48, 504], y: [456, 496], s: [0.65, 0.95], colours: [['#e8842c', '#e8842c'], ['#4a4a52', '#4a4a52'], ['#f0e2c8', '#f0e2c8']] });
      scatter(p, rng, { kind: 'flower', n: 18, x: [30, 522], y: [448, 500], s: [0.5, 0.85], colours: BLOOMS });
      scatter(p, rng, { kind: 'crate', n: 10, x: [38, 514], y: [456, 498], s: [0.6, 0.95], colours: [['#c9a15c', '#8a5a34']] });
      scatter(p, rng, { kind: 'bird', n: 9, x: [44, 508], y: [52, 170], s: [0.5, 0.8], colours: [['#8c6b4f', '#f2cf9e'], ['#4a4a52', '#c93b2e']] });
      scatter(p, rng, { kind: 'sign', n: 5, x: [56, 496], y: [442, 478], s: [0.8, 1.05], colours: [['#7a5230', '#ffd97a'], ['#175e63', '#f6ead2']] });
      return finish(p);
    },
  },
  {
    name: 'Autumn Forest',
    place: 'Plate XI · the year turning gold',
    backdrop(ctx, rng) {
      sky(ctx, '#f2c48d', '#fdeed3');
      sunDisc(ctx, 452, 92, 34, '#f59e2c', 'rgba(245,158,44,0.3)');
      ridge(ctx, 262, 24, '#c97d4e', rng, 56);
      ridge(ctx, 346, 18, '#a85f36', rng, 50);
      band(ctx, 414, '#8a5a34');
      speckle(ctx, rng, 130, 300, 502, 'rgba(217,79,43,0.45)', 3);
      speckle(ctx, rng, 80, 420, 502, 'rgba(232,182,76,0.6)', 2.6);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'roundTree', n: 16, x: [38, 514], y: [386, 478], s: [0.95, 1.5], colours: [['#e8842c', '#c95f2e'], ['#d94f2e', '#e8a33c'], ['#e8b64c', '#c97d2e'], ['#b8542e', '#e8842c']] });
      scatter(p, rng, { kind: 'pine', n: 10, x: [30, 522], y: [376, 470], s: [0.85, 1.3], colours: [['#2e5d4f', '#2e5d4f'], ['#3e6b4a', '#3e6b4a']] });
      scatter(p, rng, { kind: 'deer', n: 5, x: [64, 488], y: [440, 488], s: [0.9, 1.2], colours: [['#a9743f', '#f6ead2'], ['#8a5a34', '#f6ead2']] });
      scatter(p, rng, { kind: 'mushroom', n: 16, x: [32, 520], y: [452, 500], s: [0.6, 1.1], colours: [['#c93b2e', '#f6ead2'], ['#e8842c', '#f6ead2'], ['#8e6cc8', '#f6ead2']] });
      scatter(p, rng, { kind: 'house', n: 3, x: [70, 482], y: [420, 444], s: [0.95, 1.2], colours: [['#c9a15c', '#7a3b2e']] });
      scatter(p, rng, { kind: 'bird', n: 9, x: [44, 508], y: [54, 180], s: [0.55, 0.9], colours: [['#7a3b2e', '#e8a33c'], ['#4a4a52', '#e8842c']] });
      scatter(p, rng, { kind: 'tuft', n: 28, x: [24, 528], y: [440, 502], s: [0.5, 0.9], colours: [['#c97d2e', '#e4572e'], ['#a85f36', '#ffd97a']] });
      scatter(p, rng, { kind: 'rock', n: 8, x: [32, 520], y: [460, 498], s: [0.5, 0.95], colours: [['#8c7d6e', '#6b5d4f']] });
      return finish(p);
    },
  },
  {
    name: 'Canal City',
    place: 'Plate XII · tall houses, slow water',
    backdrop(ctx, rng) {
      sky(ctx, '#a8d0e6', '#eef6ea');
      sunDisc(ctx, 96, 80, 28, '#fff3c4', 'rgba(255,243,196,0.4)');
      ridge(ctx, 250, 12, '#8cae9c', rng, 62);
      band(ctx, 356, '#3d8c96');
      band(ctx, 452, '#9a8a76');
      plankLines(ctx, 466, 18, 'rgba(70,58,44,0.4)');
      speckle(ctx, rng, 70, 366, 448, 'rgba(255,255,255,0.55)', 2.2);
    },
    build(rng) {
      const p = [];
      scatter(p, rng, { kind: 'cloud', n: 7, x: [56, 496], y: [58, 168], s: [0.75, 1.25], colours: [['rgba(255,255,255,0.92)', '#d9e4e6']] });
      scatter(p, rng, { kind: 'shop', n: 9, x: [44, 508], y: [356, 366], s: [1.25, 1.6], colours: [['#b8542e', '#f6ead2'], ['#7a3b2e', '#ffd97a'], ['#33548f', '#f6ead2'], ['#2e6b4f', '#e8dcc0'], ['#8c5a7d', '#f6ead2']] });
      scatter(p, rng, { kind: 'boat', n: 7, x: [54, 498], y: [396, 442], s: [0.8, 1.2], colours: [['#4a3b2e', '#b3372c'], ['#175e63', '#ffd97a'], ['#7a3b2e', '#f6ead2']] });
      scatter(p, rng, { kind: 'bike', n: 9, x: [46, 506], y: [466, 496], s: [0.75, 1.05], colours: [['#2e2e36', '#c9a15c'], ['#b3372c', '#c9a15c'], ['#175e63', '#c9a15c']] });
      scatter(p, rng, { kind: 'flower', n: 24, x: [28, 524], y: [458, 500], s: [0.55, 0.95], colours: [['#d94f70', '#ffd97a'], ['#e4572e', '#f6ead2'], ['#ffd97a', '#b3372c'], ['#f2f0e6', '#e8a33c']] });
      scatter(p, rng, { kind: 'lamp', n: 6, x: [42, 510], y: [452, 478], s: [0.85, 1.05], colours: [['#ffe9a8', '#2e3a4a']] });
      scatter(p, rng, { kind: 'roundTree', n: 7, x: [40, 512], y: [446, 482], s: [0.8, 1.15], colours: GREENS });
      scatter(p, rng, { kind: 'gull', n: 8, x: [44, 508], y: [48, 160], s: [0.55, 0.9], colours: [['#ffffff', '#e8842c']] });
      scatter(p, rng, { kind: 'wave', n: 18, x: [32, 520], y: [368, 446], s: [0.5, 0.9], colours: [['rgba(255,255,255,0.75)', 'rgba(191,230,242,0.8)']] });
      return finish(p);
    },
  },
];

export function plateName(index) {
  return PLATES[index].name;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export function plateRoman(index) {
  return ROMAN[index];
}
