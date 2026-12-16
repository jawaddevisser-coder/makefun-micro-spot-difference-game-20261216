[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jawaddevisser-coder/makefun-micro-spot-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jawaddevisser-coder/makefun-micro-spot-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# The Cartographer's Atlas — Spot the Difference

Entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

An atlas of **12 plates of real places** — Dawn Harbor, Alpine Village, Desert
Caravan, Coral Reef, Rice Terraces, Lighthouse Coast, Winter Market, Jungle
Temple, Orbital Station, Bakery Lane, Autumn Forest and Canal City — each
drawn as a dense paper diorama of 67–103 ink-outlined props over layered,
parallax backdrops. Every plate holds **12 seeded sets: 144 sets in all**,
hiding **6 to 14 differences** that climb as the voyage goes on.

## How it plays

- Two near-identical dioramas side by side: **ORIGINAL** and **ALTERED**.
  Click a difference on either plate (or move the reticle with the arrow
  keys, Tab to swap panels, Enter to mark). Found differences get a numbered
  wax-seal marker on both panels, and a big counter tracks how many are left.
- **The tide ring** is the clock: it drains in a ring between the panels,
  every find buys **+4s**, a wrong click is an ink blot for **−5s**.
- **Chain combos**: finds within 7 seconds of each other multiply the score
  (x2, x3, x4…), shown on a chain meter with seal pips.
- **Compass hints**: three per set (H or click the compass); the needle
  swings and a double ring pulses around one hiding difference.
- Differences are recolours, removals, resizes, mirrors and cousin swaps,
  spaced fairly through the clutter — hidden by design, never by tiny size.
- Clear a set for a **PLATE CLEARED** wax stamp, stars, score breakdown and
  confetti; stamp all 12 sets of a plate on the atlas map, then sail the
  **Endless Voyage** against a tightening tide.
- Procedural WebAudio chimes climb with your chain; M mutes. Fully offline,
  no assets, no network: every prop is canvas code.

## Run it

```sh
node serve.ts          # serves game/ on http://127.0.0.1:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in build
```

Screenshots in `screenshots/` are real renders of the game staged through
`?shot=play|atlas|reef|clear` (see `shots.json` and `game/src/shots.js`).

## Layout

- `game/src/scenes.js` — the twelve plate builders and backdrops
- `game/src/props.js` — 40 ink-outlined prop painters
- `game/src/differences.js` — hiding fair, spaced differences per seed
- `game/src/state.js` — rules: tide ring, chains, hints, atlas progress
- `game/src/render.js` — atlas map, twin panels, seals, celebration
- `game/src/input.js`, `audio.js`, `shots.js`, `main.js`, `config.js`, `random.js`
- `main.ts` — copies `game/` + `screenshots/` to `/output`, writes the dossier
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

MIT licensed; see `LICENSE`.
