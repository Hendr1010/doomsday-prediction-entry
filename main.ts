import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line, 135 characters: the world ends on December 31, 2030, at the
// last midnight — when the final time zone rings in the New Year, Earth
// has no midnights left to spend.
const line =
  "December 31, 2030: the world ends at the last midnight, when the final time zone rings in the New Year and Earth runs out of midnights.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 200) {
  throw new Error("doomsday prediction line must be 1-200 characters");
}
// The gate counts the whole file, so the line itself must hold no newline:
// a multi-line prediction would read as two entries, not one joke.
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("doomsday prediction line must be a single line");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written.length < 1 || written.length > 200) {
  throw new Error("written entry.txt must be 1-200 characters");
}
