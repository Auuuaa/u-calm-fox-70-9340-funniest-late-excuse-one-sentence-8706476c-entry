import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one excuse: a household robot's great escape, told flat
// as if it were the most normal delay in the world.
const excuse =
  "Sorry I'm late \u2014 my Roomba escaped, joined a street protest, and I had to bail it out before the police charged it with loitering.";

mkdirSync("/output", { recursive: true });

// The gate wants 1 to 199 characters of UTF-8 text, so write the line
// exactly as written above, with no trailing newline to keep it one line.
writeFileSync("/output/entry.txt", excuse, "utf8");
