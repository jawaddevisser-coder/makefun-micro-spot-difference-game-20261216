# Check — The Cartographer's Atlas

Verified locally before hand-in (16 Dec 2026):

- [x] `game/index.html` opens offline; every script is a file under `game/`,
      no network references, no external assets, fonts or libraries.
- [x] All `game/src/*.js` parse (`node --check` on each module).
- [x] All 144 sets build: 12 plates × 12 seeds, 67–105 props per scene,
      difference count matches the plate curve (6→14) for every seed.
- [x] Playable with mouse and keyboard: click either panel, arrow-key
      reticle + Tab + Enter, H compass hint, Esc atlas, M mute.
- [x] Mechanics in frame: tide-ring clock (+4s find / −5s ink blot), chain
      meter with multiplier, compass hints x3, numbered wax-seal markers on
      both panels, big "N LEFT" counter, footer seal row, atlas progress
      stamps and stars, endless voyage.
- [x] Screenshots are real renders of the game's own code staged via
      `?shot=play|atlas|reef|clear` (`shots.json`), 1280×720 JPEG, each
      under 256 KiB: cover twin panels mid-hunt, atlas map, reef plate,
      plate-cleared celebration.
- [x] `main.ts` copies `game/` + `screenshots/` to the output directory
      (emptying it item by item, never removing it), stamps folders 0755
      and files 0644, writes `dossier.json` via the kit's `buildDossier`.
- [x] Grader-style test: entry copied read-only to /tmp, `node main.ts`
      run twice as `nobody` from cwd=/ with an empty `MAKEFUN_OUTPUT_DIR`;
      both runs exit 0 and produce byte-identical output with correct modes.
- [x] `vendor/makefun-game.ts` is the kit copy, unchanged.
- [x] README carries the three linked make.fun badges (competition, rank,
      reward) plus the bounty link; LICENSE is MIT with SPDX first line.
- [x] `.makefun/freshness.json` is the canonical 287-byte drand beacon root;
      the root commit holds only that file.
