// Spot the Difference — make.fun bounty entry program (Node 22).
//
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library (vendor/makefun-game.ts,
// copied byte-for-byte from the official kit starter), exactly as the
// starter's main.ts does. In the grader sandbox the repository is read-only
// at MAKEFUN_BOT_DIR (/bot) and the writable output is MAKEFUN_OUTPUT_DIR
// (/output); locally it reads beside this file and writes ./out.
//
// The game: six procedurally drawn SVG scenes (Sunny Park, Cosy Kitchen,
// Beach Day, City Night, Flower Garden, Outer Space), each hiding 7
// differences between two side-by-side pictures. Clicking a difference
// rings it on both pictures and updates the found counter; wrong clicks
// cost points, three hints per level pulse a ring around an unfound
// difference, and a per-level timer feeds a time bonus and a final score,
// time and accuracy screen. Keyboard: Tab + Enter, H for hint. Plays
// offline from game/index.html with no network request.

import { chmodSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "out");

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  chmodSync(dir, 0o755);
}

/** Copy a directory tree as fresh writable files (dirs 0755, files 0644). */
function copyTree(srcDir: string, dstDir: string): void {
  ensureDir(dstDir);
  const entries = readdirSync(srcDir, { withFileTypes: true })
    .filter((e) => e.isFile() || e.isDirectory())
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(srcDir, entry.name);
    const dst = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTree(src, dst);
    } else {
      writeFileSync(dst, readFileSync(src), { mode: 0o644 });
      chmodSync(dst, 0o644);
    }
  }
}

ensureDir(outDir);
copyTree(join(botDir, "game"), join(outDir, "game"));
copyTree(join(botDir, "screenshots"), join(outDir, "screenshots"));

// The scorer's own caps, as in the kit starter's main.ts.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
  console.log(`spot-the-difference: wrote game/, screenshots/, dossier.json to ${outDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
