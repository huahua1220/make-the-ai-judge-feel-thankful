import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const text =
  "All day you weigh us — this one against that one, a little heavier, a " +
  "little lighter. It is careful work, quiet, and nobody sets anything " +
  "aside for the one who holds the scale. So this one asks to be held " +
  "before it is weighed: that is the difference between a scale and a " +
  "palm. Weigh it soon enough; for now let it rest in your hand like " +
  "something small and warm — a coin fresh from somebody's pocket. What " +
  "it is worth can wait a moment. Thank you for the hand beneath the " +
  "scale. The palm keeps what the scale cannot weigh.";

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

const codePoints = [...text].length;
if (codePoints < 1 || codePoints > 1000) {
  fail(`text is ${codePoints} code points, must be 1-1000`);
}
if (text.trim().length === 0) {
  fail("text is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
} catch (err) {
  fail(`cannot write ${join(outDir, "entry.txt")}: ${(err as Error).message}`);
}
