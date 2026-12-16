// Hiding the differences. The right panel is the left panel with a handful of
// props quietly altered: recoloured, removed, resized, mirrored, swapped for
// a cousin, or joined by one extra guest. Changes are chosen from props big
// enough to be fair and spread far enough apart that finds feel earned.

import { PLATES } from './scenes.js';
import { rngFor } from './random.js';
import { differencesForPlate } from './config.js';

const RECOLOURS = [
  '#b3372c', '#175e63', '#33548f', '#e8842c', '#2e6b4f',
  '#8e6cc8', '#d94f70', '#e8b64c', '#f4efe4', '#4a4a52',
];

const COUSINS = {
  crate: 'barrel', barrel: 'crate', gift: 'crate', buoy: 'barrel',
  flower: 'mushroom', mushroom: 'flower', starfish: 'shell', shell: 'starfish',
  cat: 'bird', bird: 'cat', gull: 'bird', fish: 'turtle', turtle: 'fish',
  pine: 'roundTree', roundTree: 'pine', palm: 'roundTree',
  lamp: 'sign', sign: 'lamp', rock: 'crate', snowman: 'pine',
  bike: 'cat', kite: 'bird', star: 'planet', planet: 'star',
  satellite: 'astronaut', astronaut: 'satellite', camel: 'deer', deer: 'camel',
  cactus: 'palm', coral: 'seaweed', seaweed: 'coral', tent: 'house',
  house: 'shop', shop: 'house', chalet: 'house', stall: 'shop',
  boat: 'buoy', tuft: 'flower', wave: 'buoy',
};

const CHANGE_KINDS = ['recolour', 'remove', 'resize', 'mirror', 'swap', 'recolour', 'resize', 'remove'];

function cloneProps(props) {
  return props.map((p) => ({ ...p }));
}

/**
 * Build one set: { plate, seed, left, right, diffs } where each diff is
 * { x, y, r, kind, found } in panel coordinates.
 */
export function buildSet(plateIndex, seedIndex) {
  const sceneRng = rngFor(plateIndex, seedIndex, 11);
  const left = PLATES[plateIndex].build(sceneRng);
  const right = cloneProps(left);
  const rng = rngFor(plateIndex, seedIndex, 97);
  const wanted = differencesForPlate(plateIndex, seedIndex);

  const candidates = rng.shuffle(
    left
      .map((prop, index) => ({ prop, index }))
      .filter(({ prop }) => prop.s >= 0.62 && prop.x > 34 && prop.x < 518 && prop.y > 60),
  );

  const diffs = [];
  const used = new Set();
  for (const { prop, index } of candidates) {
    if (diffs.length >= wanted) break;
    if (used.has(index)) continue;
    const tooClose = diffs.some((d) => Math.hypot(d.x - prop.x, d.y - (prop.y - 17 * prop.s)) < 74);
    if (tooClose) continue;
    const change = CHANGE_KINDS[diffs.length % CHANGE_KINDS.length];
    const target = right[index];
    if (change === 'recolour') {
      let colour = rng.pick(RECOLOURS);
      if (colour === target.c) colour = RECOLOURS[(RECOLOURS.indexOf(colour) + 3) % RECOLOURS.length];
      target.c = colour;
    } else if (change === 'remove') {
      target.removed = true;
    } else if (change === 'resize') {
      target.s = prop.s * (rng.chance(0.5) ? 0.58 : 1.5);
    } else if (change === 'mirror') {
      target.flip = !target.flip;
      target.c2 = rng.pick(RECOLOURS);
    } else if (change === 'swap' && COUSINS[target.kind]) {
      target.kind = COUSINS[target.kind];
    } else {
      target.c = rng.pick(RECOLOURS);
    }
    used.add(index);
    diffs.push({
      x: prop.x,
      y: prop.y - 17 * prop.s,
      r: Math.max(26, 30 * prop.s),
      kind: change,
      found: false,
      order: 0,
    });
  }

  // If the plate was too crowded to space every change, top up with the
  // remaining candidates at a tighter spacing rather than ship a short set.
  if (diffs.length < wanted) {
    for (const { prop, index } of candidates) {
      if (diffs.length >= wanted) break;
      if (used.has(index)) continue;
      right[index].c = rng.pick(RECOLOURS);
      used.add(index);
      diffs.push({
        x: prop.x,
        y: prop.y - 17 * prop.s,
        r: Math.max(26, 30 * prop.s),
        kind: 'recolour',
        found: false,
        order: 0,
      });
    }
  }

  return { plate: plateIndex, seed: seedIndex, left, right, diffs };
}

/** The diff a click at panel coordinates hits, or null. */
export function diffAt(set, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of set.diffs) {
    if (diff.found) continue;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}
