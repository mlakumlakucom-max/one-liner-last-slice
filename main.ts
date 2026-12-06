// Last Slice, One Line — make.fun entry.
// Writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// REVISED line: the fridge light ignores the slice for the ketchup,
// and the punch lands on "I peaked at 7 p.m." — the slice's prime was
// dinner time, and it has been downhill ever since.
const line =
  "Every night the fridge light comes on and walks straight past me to the ketchup. I peaked at 7 p.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
