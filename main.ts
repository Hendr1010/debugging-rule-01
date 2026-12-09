// The One-Sentence Debugging Rule — make.fun entry.
// Writes one original debugging rule to /output/entry.txt.
// Gate (from the bounty rules): UTF-8 text, 1-200 characters, a single
// sentence, not only whitespace. The judge then compares entries pairwise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rule: targets the silent-failure trap — a call that reports
// success while changing nothing — and hands over a concrete move a
// developer can apply the same day: check what the call was supposed
// to change, instead of trusting its return code. 122 characters,
// one sentence, no filler, easy to recall mid-debug.
const RULE =
  "When a call reports success but nothing changed, check what it was supposed to change instead of trusting its return code.";

// Checks the rule against the bounty gate. Counts Unicode code points
// (what the gate counts as characters), and also reports byte length,
// which breaks exact ties on the leaderboard.
function checkRule(rule: string): { chars: number; bytes: number } {
  const chars = [...rule].length;
  const bytes = Buffer.byteLength(rule, "utf8");
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: rule is ${chars} characters, must be 1-200`);
  }
  if (rule.trim().length === 0) {
    throw new Error("gate: rule is only whitespace");
  }
  if (rule.includes("\n") || rule.includes("\r")) {
    throw new Error("gate: rule must be a single line");
  }
  if (rule.endsWith("\n") || rule.endsWith(" ")) {
    throw new Error("gate: rule must not end with a newline or a space");
  }
  if (rule.includes("  ")) {
    throw new Error("gate: rule contains a doubled space");
  }
  return { chars, bytes };
}

// Sharpness guard: the judge's first criteria are that the entry is
// a debugging rule, names one specific real trap, and gives a concrete
// move — not generic advice. Fail loudly if any of those ever drifts,
// rather than shipping a blunted rule.
function checkSharp(rule: string): void {
  const lower = rule.toLowerCase();
  if (!lower.includes("success") || !lower.includes("nothing changed")) {
    throw new Error("sharpness: rule must name the silent-failure trap");
  }
  if (!lower.includes("check what it was supposed to change")) {
    throw new Error("sharpness: rule must give the concrete check");
  }
  if (!lower.includes("return code")) {
    throw new Error("sharpness: rule must name what not to trust");
  }
  // Exactly one sentence terminator, and it must be the final character:
  // a second ".", "?" or "!" anywhere would split the rule in two.
  const terminators = [...rule].filter((c) => c === "." || c === "?" || c === "!");
  if (terminators.length !== 1 || !rule.endsWith(".")) {
    throw new Error("sharpness: rule must be exactly one sentence");
  }
  // Reject the vague advice the judge scores low: a rule must not
  // collapse into "read the error" or "add more logs".
  const vague = ["read the error", "add more log", "add log", "try again"];
  for (const phrase of vague) {
    if (lower.includes(phrase)) {
      throw new Error(`sharpness: rule carries vague advice: ${phrase}`);
    }
  }
}

checkSharp(RULE);
const stats = checkRule(RULE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RULE, "utf8");

// Re-read what landed on disk and verify it is byte-for-byte the rule,
// first as text and then as raw bytes, so an encoding slip cannot hide.
const written = readFileSync(outPath, "utf8");
if (written !== RULE) {
  throw new Error("written entry.txt differs from the rule");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(RULE, "utf8"))) {
  throw new Error("written entry.txt differs from the rule at byte level");
}
checkRule(written);
console.log(
  `wrote entry.txt: ${stats.chars} characters, ${stats.bytes} bytes`,
);
