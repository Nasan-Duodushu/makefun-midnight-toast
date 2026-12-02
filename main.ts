// The Midnight Toast Recipe Contest — u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// One slice of sourdough, four ordinary pantry ingredients, and a twist the
// field will not reach for first: white miso beaten into butter, honey,
// chilli flakes. Salty, sweet, warm, with a slow heat at the end — a toast
// worth making at midnight, in under five minutes, with no equipment
// beyond a grill.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 600;

const ENTRY =
  "Midnight Miso-Honey Toast. Take one thick slice of sourdough. Mash 1 tbsp soft butter with 1 tsp white miso until smooth and spread it thick, edge to edge. Drizzle 1 tsp honey over the top and scatter a pinch of chilli flakes. Grill 2-3 minutes until the edges char and the honey bubbles. Eat standing up, over the sink, while it is still too hot: salty, sweet, warm, with a slow chilli hum that builds as you chew.";

const CHECKS = [
  { name: "withinChars", ok: (t: string) => t.length >= 1 && t.length <= MAX_CHARS },
  { name: "oneSlice", ok: (t: string) => /one thick slice/i.test(t) },
  { name: "fourIngredients", ok: (t: string) => ["butter", "miso", "honey", "chilli"].every((w) => t.toLowerCase().includes(w)) },
  { name: "hasSteps", ok: (t: string) => /Grill 2-3 minutes/.test(t) },
  { name: "hasQuantities", ok: (t: string) => /1 tbsp|1 tsp/.test(t) },
];

function main(): void {
  const failed = CHECKS.filter((c) => !c.ok(ENTRY)).map((c) => c.name);
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  for (const c of CHECKS) console.log(`  ${c.name}: ${c.ok(ENTRY) ? "ok" : "FAIL"}`);
  console.log(`wrote ${OUT_PATH}`);
}

main();
