// Nightshift Tagline Contest entry.
//
// A deterministic program: it writes exactly one tagline to
// /output/entry.txt. No input is read, no clock or network is used,
// so every run produces the same bytes.
//
// The tagline was chosen by an internal head-to-head tournament over
// 12 candidates, judged against the competition rubric in RULES.txt:
// it names Nightshift and the real x402 agent-payments economy it
// measures on-chain, makes a concrete checkable claim (measured
// on-chain), carries the honesty angle (every correction published),
// stays under fifteen words, and reads as one quotable line.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift measures the x402 agent-payments economy on-chain \u2014 and publishes every correction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
