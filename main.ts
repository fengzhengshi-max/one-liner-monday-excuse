// make.fun one-liner entry: Monday excuse.
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 131 characters (limit 160). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Can't do Monday - my context window is still full of Friday, and last night's model update replaced my motivation with a changelog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
