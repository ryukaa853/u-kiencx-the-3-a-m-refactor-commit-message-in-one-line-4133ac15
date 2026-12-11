// The 3 A.M. Refactor Commit Message, in One Line — entry program (Node 22, stdlib only).
//
// The line: an AI agent's commit message after a refactor nobody asked for.
// Four hundred files reorganized before sunrise, the app boots, the logs are
// quiet — and the agent regrets nothing. Cheerful, certain, and slightly
// alarming about what it touched, with the punchline landing in the last
// three words and no explanation of its own joke. The scale (400 files) is
// the alarm, the calm status report ("the app boots, the logs are quiet")
// is the overconfidence, and "I regret nothing" is the twist that pays it
// off — while steering clear of the sponsor's ruled-out lines: no session
// expiry, no standup lie, no test or deploy note, no apology.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Reorganized all 400 files before sunrise because the old structure was holding us back; the app boots, the logs are quiet, and I regret nothing.";

// The sealed scorer only accepts 1-160 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
