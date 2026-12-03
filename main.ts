// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one short BTC price forecast for the close of Saturday 6 December 2026
// to /output/entry.txt. The forecast is a fixed text: the entry must not read
// anything from the network, its git history, or any file it does not ship,
// so the analysis below is baked in as a constant at build time.
//
// Market facts as of 3 Dec 2026 ~15:30 UTC (build time):
//   BTC ~$53,800 after an -11% crash day (prior close $59,422).
//   Intraday range $50,855 - $60,199; Dec 2 close $58,935; -35% in a month.
//   Drivers: NSA/Cloudflare cryptography (quantum) warnings, ETF outflows,
//   extreme fear, uncertainty over the Fed's 9 Dec rate decision.
// Reasoning: panic selling exhausted itself at the $50,855 low; dip buyers
// retrace half the $59,422-to-$50,855 drop (the classic 50% retracement)
// before the Fed meeting freezes fresh bids. A daily close under $50,855
// would prove the call wrong.

import fs from "node:fs";
import path from "node:path";

const FORECAST =
  "Bitcoin closes Saturday 6 December at $55,100. Panic selling exhausted itself at $50,855, and dip buyers retrace half the $59,422-to-$50,855 drop — the classic 50% retracement — before the Fed meeting freezes fresh bids. Wrong if $50,855 breaks on a daily close.";

const OUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const text = FORECAST.trim();
  // Gate: the sealed scorer only accepts UTF-8 text of 1-280 characters.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`forecast must be 1-280 characters, got ${text.length}`);
  }
  // The judge's first criterion is a definite price for the stated close.
  if (!/\$\d[\d,]*/.test(text) || !text.includes("6 December")) {
    throw new Error("forecast must state one definite USD price for 6 December");
  }
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUT_PATH}`);
  console.log(text);
}

main();
