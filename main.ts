// Rename the Planet — one-liner entry.
// The program writes a single line to /output/entry.txt and nothing else.
// It takes no arguments and reads no input: the line is fixed, so two runs
// always produce byte-identical output, whatever the caller passes.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a funny new name for Venus, with the why in the same breath.
// Venus is the hottest planet, it spins backwards, and a single day there
// outlasts its whole year — every trait in the line belongs to Venus alone.
const LINE =
  "Rename Venus 'The Ex' — the hottest planet in the solar system, spinning backwards, where a single day outlasts its whole year, just like the relationship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
