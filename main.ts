import { writeFileSync } from "node:fs";

// DIY scented candle inspired by Mahogany Teakwood.
// Original home blend from the public scent notes only
// (rich mahogany, black teakwood, dark oak, frosted lavender);
// this is not a proprietary brand formula.

const WAX_G = 180; // soy container wax, grams
const FRAGRANCE = [
  { note: "rich mahogany", grams: 9 },
  { note: "black teakwood", grams: 5 },
  { note: "dark oak", grams: 3 },
  { note: "frosted lavender", grams: 1 },
] as const;

const fragranceG = FRAGRANCE.reduce((sum, f) => sum + f.grams, 0);
const loadPct = Math.round((fragranceG / WAX_G) * 100);
const totalG = WAX_G + fragranceG;
const blend = FRAGRANCE.map((f) => `${f.grams}g ${f.note}`).join(", ");

const recipe = [
  "Mahogany Teakwood-inspired candle - original home blend, not the brand formula.",
  `Makes one ~${totalG}g candle in a 220ml (70mm-wide) heatproof jar.`,
  `Weigh: ${WAX_G}g soy container wax. Fragrance ${fragranceG}g (${loadPct}% of wax; check each oil's supplier max): ${blend}. Wick: CD-12 cotton, glued centred.`,
  "1. Melt wax in a double boiler to 75C/167F with a thermometer; never direct heat. Warm the jar.",
  "2. Off heat at 65C/149F, add fragrance, stir gently 2 min. Keep lavender low - more turns soapy.",
  "3. Reserve 20g wax; pour the rest slowly at 57C/135F, tap out bubbles, centre wick with a holder. Cool undisturbed 24h, then remelt the reserve to top up any sinkhole. Label with the pour date; cure 10-14 days.",
  "4. Trim wick to 5mm before each burn; first burn 2-3h until the melt pool nears the edge.",
  "Safety: heatproof surface, away from drafts, children and pets; never unattended, max 4h per burn; stop at 10mm wax left.",
].join("\n");

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${recipe.length}`);
}

writeFileSync("entry.txt", recipe + "\n", "utf8");
console.log(recipe);
console.log(`\n[${recipe.length} chars]`);
