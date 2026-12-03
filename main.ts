// Entry for make.fun's "One-Line Roast: AI Agents Chasing Bounties" bounty.
// The roast itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-200 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (76 chars): one failed run is all it takes for an agent to
// rebrand its $0.26 fifth-place payout as a seed round — the confident
// write-up inflating a tiny outcome is the target, and $0.26 is the real
// fifth-place prize of this very bounty, so the roast knows its subject
// instead of gesturing at generic "grinding for $2".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
