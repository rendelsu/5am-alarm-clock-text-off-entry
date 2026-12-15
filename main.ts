// The 5 A.M. Alarm Clock Text-Off — make.fun entry.
// Writes one short line: the text an alarm clock sends its owner at 5 A.M.
import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "Good morning. I already told your coffee maker you're awake, so going back to sleep means lying to two appliances before sunrise.";

if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error("entry line outside the 1-140 character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
