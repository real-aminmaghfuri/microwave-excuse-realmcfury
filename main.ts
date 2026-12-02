import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My heating element retired last Tuesday and nobody told the plate, so it keeps showing up for work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
