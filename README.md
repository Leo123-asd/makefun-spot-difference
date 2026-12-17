# Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Leo123-asd/makefun-spot-difference/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Leo123-asd/makefun-spot-difference/reward.svg)

A complete, original spot-the-difference game built with Muse for the
make.fun bounty "Make the best spot the difference game". It plays offline in a
desktop browser from its own static files — no network requests, no external
assets, no build step.

## How to play

Open `game/index.html` in desktop Chrome (or any modern browser) and play.

- Two near-identical pictures sit side by side: **Original** and
  **Spot the changes**.
- Each level hides **7 differences**. Click or tap a difference on either
  picture to mark it (+100 points); markers ring the spot on both pictures
  and the counter shows how many you have found.
- Wrong clicks cost −25 points. You get **3 hints per level** (−50 each);
  a hint pulses a ring around one unfound difference.
- A per-level timer runs while you play; finishing a level banks a time
  bonus. Complete all 6 levels for a final score, total time and accuracy.
- Keyboard: Tab to a spot and press Enter, or press **H** for a hint.
- The level buttons at the top jump between levels; Restart replays the
  current level.

## Levels

6 levels, 7 differences each (42 differences in total), all drawn as
procedural SVG scenes in one shared 400×300 coordinate system:

1. 🌳 Sunny Park
2. 🍳 Cosy Kitchen
3. 🏖️ Beach Day
4. 🌃 City Night
5. 🌻 Flower Garden
6. 🚀 Outer Space

## Repository layout

- `game/index.html` — the playable game (single self-contained file).
- `index.html` — the same game at the repository root, for convenience.
- `screenshots/` — real screenshots of the game running in Chrome.
- `main.ts` — Node 22 program that copies `game/` and `screenshots/` into
  the output directory and writes `dossier.json`.
- `LICENSE` — MIT.

## Run the entry program

Requires Node.js 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes `out/` next to `main.ts` containing `game/`, `screenshots/` and
`dossier.json`. In the make.fun grader sandbox it instead reads the
repository from `MAKEFUN_BOT_DIR` and writes to `MAKEFUN_OUTPUT_DIR`.
Output is deterministic: two runs produce identical bytes.

## License

MIT — see `LICENSE`.
