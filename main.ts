// The Midnight Toast Recipe Contest - writes one toast recipe to entry.txt.
// One slice of bread + four pantry staples (butter, sugar, soy sauce, chili flakes).
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MIDNIGHT SOY-CARAMEL CRUNCH TOAST",
  "One thick slice of white bread + 4 pantry staples: 1 tbsp butter, 1 tbsp sugar, 1 tsp soy sauce, a pinch of chili flakes.",
  "1. Melt half the butter in a frying pan on medium. Fry the bread 2 min until golden underneath.",
  "2. Butter the pale top, sprinkle on the sugar, flip.",
  "3. Sizzle 1-2 min until the sugar melts into amber, glassy caramel.",
  "4. Lift onto a plate, caramel side up. Drip the soy over the hot crust: it hisses into salted caramel.",
  "5. Scatter the chili. Eat hot: a crust that shatters, a buttery soft middle, sweet, salty, then a slow glow of heat.",
].join("\n");

// Gate: UTF-8 text of 1 to 600 characters, not only white space.
// Count every way a gate might (UTF-16 units, code points, bytes) and stay under on all.
const MAX = 600;
const units = ENTRY.length;
const points = Array.from(ENTRY).length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (ENTRY.trim().length === 0) throw new Error("entry is empty or only white space");
if (units > MAX || points > MAX || bytes > MAX) {
  throw new Error(`entry too long: ${units} units, ${points} code points, ${bytes} bytes (cap ${MAX})`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
