import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line hotel review a cat would leave for its human:
// the lap is the heated seat, the human is the chef and the butler,
// and the punch is a very feline promise to return.
const ENTRY =
  "Five stars: warm lap, obedient chef, and a butler who apologises every time I walk across his keyboard — would shed here again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Self-check gate (mirrors the competition gate): the entry must be
// valid UTF-8 text of 1-159 characters, a single line, and not only
// whitespace. Fail loudly before writing anything.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 159) {
  console.error(
    `entry is ${chars.length} characters, must be 1-159 characters`,
  );
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (/[\r\n]/.test(ENTRY)) {
  console.error("entry must be a single line (no CR or LF)");
  process.exit(1);
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  console.error("entry is not valid UTF-8 text");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
