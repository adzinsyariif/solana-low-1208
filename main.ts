// Prediction: Solana's Lowest Price in the Next 24 Hours.
// Writes one line — a single predicted lowest SOL price in USD for the
// next 24 hours, plus a few words on why — to /output/entry.txt.
// Node 22, standard library only, no network calls, deterministic output.
//
// The call, based on live prices read 8 Dec 2026 ~21:37 WIB:
//   SOL ~$59.85 (CoinGecko $59.92, Kraken $59.85, Coinbase $59.86)
//   24h range $58.63-$62.20, 7d range $53.95-$73.65, down 18.5% in 7 days.
// SOL is mid-slide with no floor found yet, so the low of the next 24
// hours prints below today's $58.63 low.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "SOL bottoms at $57.50 in the next 24 hours — the seven-day slide from $73.65 to $59.85 has found no floor yet.";

// Anchor the output on this script's own location, never on
// process.cwd(): climb from the script folder to the filesystem root,
// then into /output. That lands on /output/entry.txt both here and in
// the grader sandbox, wherever the repo is checked out.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = join(parse(scriptDir).root, "output");
const outPath = join(outDir, "entry.txt");

// Gate guard: the sealed scorer needs 1-180 characters of non-blank
// UTF-8 text. The predicted low, $57.50, must appear exactly once — the
// other two dollar figures are past prices inside the reason, not calls.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-180`);
}
if (LINE.trim() !== LINE) {
  throw new Error("entry line has leading or trailing whitespace");
}
if (LINE.split("$57.50").length - 1 !== 1) {
  throw new Error("predicted low $57.50 must appear exactly once");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
