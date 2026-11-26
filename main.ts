import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The self-checkout's verdict on a basket of twelve yoghurts and nothing else.
// One sentence, 99 characters, in the machine's own smug, petty voice:
// the till pities the basket, then twists the knife with a barcode joke.
const ENTRY =
  "Twelve yoghurts, no spoon, no shame, no plan \u2014 I've seen healthier decisions from a broken barcode.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

// The gate allows 1–200 characters; refuse to write an invalid entry.
if (ENTRY.length === 0 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
