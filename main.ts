// Entry program for the Quote-Tweet HanifF's Post bounty.
//
// It copies POST.json from the repository root into the output
// directory, byte for byte. The house reads the post itself from X;
// nothing this program writes about the post counts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The grader sets these; fall back to the repo root and ./output.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

const source = join(resolve(botDir), "POST.json");
const bytes = readFileSync(source);

// Fail loudly, with a clear message, instead of copying a file the
// gate cannot read: POST.json must be JSON naming the post's url.
let parsed: unknown;
try {
  parsed = JSON.parse(bytes.toString("utf8"));
} catch {
  throw new Error(`POST.json is not valid JSON: ${source}`);
}
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error(`POST.json must be an object with a string "url": ${source}`);
}

mkdirSync(resolve(outDir), { recursive: true });
writeFileSync(join(resolve(outDir), "POST.json"), bytes);
