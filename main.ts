import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "All my photos are blurry since I covered the lens with a yellow sticky note for privacy";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
