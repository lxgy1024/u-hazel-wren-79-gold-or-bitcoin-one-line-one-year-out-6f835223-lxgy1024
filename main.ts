// Gold or Bitcoin: One Line, One Year Out — entry program.
// Writes exactly one line (a committed pick with its reasoning,
// at most 140 characters) to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

// The call: Bitcoin, because its supply halves on a schedule no
// miner can lobby against, while gold's above-ground stock grows
// every year — and the line owns Bitcoin's real risk, its drawdowns.
const LINE =
  "Bitcoin: its supply halves on a schedule gold miners can't match, so it absorbs the debasement trade — if you can stomach 50% drawdowns.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
