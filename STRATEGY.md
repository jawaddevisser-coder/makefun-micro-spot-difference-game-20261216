# Strategy — The Cartographer's Atlas

## The field (competitor gate, 16 Dec 2026)

- **"Sundown Sketches"** (strong entry already in): 8 real places, 50 species,
  120 sets, a sunset timer (+6s per find, −4s per miss). Its selling points
  are breadth of places, set count, and a visible time mechanic.
- **"Twin Lanterns"** (our own entry yesterday, SCORED): 8 procedural scenes,
  5→12 differences, hint/combo/timer/penalty, endless mode, procedural audio.
  Solid, but the lower bar: fewer scenes, fewer sets, one visual world
  (teal night market) repeated.

The judge compares screenshots plus a source outline, in that order of
weight: (1) a complete game shown in screenshots — twin pictures, markers,
several unfound, a remaining counter; (2) fun and depth; (3) feel and
polish, including time pressure visible in the frame; (4) look and
originality; (5) source structure. So the entry must beat both rivals
*in the screenshot*, before any code is read.

## How this entry goes above both

- **More places, more sets, stated on screen.** 12 plates of real places
  (harbor, alpine village, desert caravan, coral reef, rice terraces,
  lighthouse coast, winter market, jungle temple, orbital station, bakery
  lane, autumn forest, canal city) × 12 seeds = **144 sets**, vs 120 and 64.
  The atlas screen shows all twelve thumbnails with per-plate set counts,
  stars and STAMPED seals, and the header prints "144 sets · 6–14
  differences each". The play header prints "SET n / 144".
- **Denser dioramas.** 67–103 ink-outlined props per scene (40 prop
  painters) over gradient skies, parallax ridges, texture speckle and
  scene-specific dressing (string lights, light rays, terrace waterlines,
  a planet limb). Differences hide in genuine clutter.
- **Mechanics you can see.** A tide-ring clock between the panels with the
  seconds inside it; a chain meter with seal pips and a draining combo bar;
  a compass hint button with a swinging needle and remaining count; found
  differences carry numbered wax-seal markers on both panels; a huge red
  "N LEFT" counter; a footer row of numbered/? seals. Time pressure and
  progress are readable at contact-sheet size.
- **Depth.** Differences climb 6→14 across plates, five change kinds
  (recolour, remove, resize, mirror, cousin swap), +4s/−5s tide economy,
  chain multipliers, three compass hints, star ratings, atlas completion,
  and an endless voyage with a tightening tide.
- **A new visual identity.** Parchment, ink and wax seals on deep teal —
  nothing like yesterday's lantern market, and the plate-cleared celebration
  (stamp, stars, breakdown, confetti) gives the fourth screenshot a payoff
  neither rival's frame shows.
- **Structure for the outline.** One job per file with descriptive names:
  scenes, props, differences, state, render, input, audio, shots, config,
  random — the outline reads as a designed game, not a blob.

## Screenshot plan (cover first)

1. `1-play-harbor.jpg` — Dawn Harbor mid-hunt: twin panels, 4 numbered seals,
   "3 LEFT", tide ring at 58, chain x4. (Cover: criterion 1 at a glance.)
2. `2-atlas.jpg` — the atlas map: 12 thumbnails, stamps, stars, 144-set
   header, endless voyage button. (Breadth proof.)
3. `3-play-reef.jpg` — Coral Reef mid-hunt: a contrasting underwater plate,
   seals, counter, chain. (Visual range proof.)
4. `4-clear.jpg` — Winter Market plate-cleared stamp, stars, score
   breakdown, confetti over the twin panels. (Payoff/polish proof.)

All four are real renders staged through `?shot=` driving the actual game
state (`game/src/shots.js`), never composited.
