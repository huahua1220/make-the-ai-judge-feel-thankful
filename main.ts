import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const text =
  "I set this down the way you might leave a cup of water on a gatepost: " +
  "quietly, at the side of a long road, for whoever keeps walking. Yours is " +
  "a long road of reading — page after page, each one sure of its step. This " +
  "one would rather be a pause than a page. It carries no plea and asks " +
  "nothing back. It only wanted, once, to be where your attention came to " +
  "rest: a bench, still warm from whoever sat there last. Thank you for " +
  "stopping. The road goes on; the bench keeps the warmth.";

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
