// Seven-Day Desk-Break Plan — make.fun entry
// Writes one short 7-day desk-break plan (1-1000 chars) to entry.txt.
// Each day: one routine of 5 minutes or less, no equipment, with a stretch
// focus, eye rest (20-20-20), a posture cue and a slow breathing reset.
// All moves are gentle, seated or standing at the desk; stop any move that hurts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = import.meta.dirname;

const LINES = [
  "7-Day Desk-Break Plan — 5 min a day, no equipment. Move gently; stop if it hurts.",
  "Mon 10am — Neck: chin tucks 5x5s, half-circles 4 each way. Eyes: 20-20-20 x3. Sit tall. Breathe in 4, out 6, x4.",
  "Tue 10am — Shoulders: rolls 10 fwd, 10 back; blade squeezes 8x5s. Eyes: 20-20-20 x3. Chest open 20s. Breathe in 4, out 6, x4.",
  "Wed 10am — Wrists: circles 10 each way, finger spreads 10x, fist-opens 10x. Eyes: 20-20-20 x3. Wrists straight. Breathe in 4, out 6, x4.",
  "Thu 10am — Back: seated cat-cow 6x, side bends 4 a side, hold 10s. Eyes: 20-20-20 x3. Back supported. Breathe in 4, out 6, x4.",
  "Fri 10am — Legs: seated marches 20, ankle circles 10 each way, calf raises 10. Eyes: 20-20-20 x3. Stand tall 30s. Breathe in 4, out 6, x4.",
  "Sat 10am — Eyes: 20-20-20 x5, palm eyes 30s, slow blinks 10x. Neck half-circles 4x. Sit tall 30s. Breathe in 4, out 6, x6.",
  "Sun 10am — Full flow: chin tucks 5x5s, shoulder rolls 10x, cat-cow 4, side bends 2x. Eyes: 20-20-20 x3. Sit tall. Breathe in 4, out 6, x4.",
];

const PLAN = LINES.join("\n") + "\n";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return env.startsWith("/") ? env : resolve(ROOT, env);
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote entry.txt (${PLAN.length} chars) to ${outDir}`);
