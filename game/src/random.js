// Deterministic seeded randomness. Every plate + seed pair always builds the
// same diorama and hides the same differences, so a set can be replayed,
// screenshotted and shared by number ("Plate VII, set 4").

/** Hash a plate/seed pair (plus a salt) into a 32-bit starting state. */
export function seedState(plateIndex, seedIndex, salt = 0) {
  let h = 2166136261 >>> 0;
  const mix = (n) => {
    h ^= (n + 0x9e3779b9) >>> 0;
    h = Math.imul(h, 16777619) >>> 0;
    h ^= h >>> 13;
  };
  mix(plateIndex + 1);
  mix(seedIndex + 101);
  mix(salt + 7919);
  return h >>> 0;
}

/** A small fast PRNG (mulberry32) with the helpers the scene builders use. */
export class Rng {
  constructor(state) {
    this.state = state >>> 0;
  }

  next() {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min, max) {
    return min + this.next() * (max - min);
  }

  int(min, max) {
    return min + Math.floor(this.next() * (max - min + 1));
  }

  pick(list) {
    return list[Math.floor(this.next() * list.length)];
  }

  chance(probability) {
    return this.next() < probability;
  }

  /** Weighted choice over [value, weight] pairs. */
  weighted(pairs) {
    let total = 0;
    for (const pair of pairs) total += pair[1];
    let roll = this.next() * total;
    for (const pair of pairs) {
      roll -= pair[1];
      if (roll <= 0) return pair[0];
    }
    return pairs[pairs.length - 1][0];
  }

  shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(this.next() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }
}

export function rngFor(plateIndex, seedIndex, salt = 0) {
  return new Rng(seedState(plateIndex, seedIndex, salt));
}
