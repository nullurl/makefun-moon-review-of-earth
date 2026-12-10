// One Line: The Moon's Review of Earth — make.fun entry.
//
// The program writes ONE line (at most 140 characters) in the voice of the
// Moon, reviewing Earth after watching it for four billion years, to
// /output/entry.txt. The harness runs this file with Node 22 and grades the
// text the judge compares pairwise.
//
// The line leans on what only the Moon would notice: the tides it has pulled
// since the oceans formed, the flag and footprints left on its own surface,
// and the one species that started staring back through telescopes — then
// undercuts four billion years of service with the smallest possible thank-you.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "Four billion years pulling your tides, and all I get is a flag, twelve footprints, and a species staring back, calling it love.";

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  console.error(`wrote ${LINE.length} characters to ${outPath}`);
}

main();
