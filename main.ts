// Bitcoin Closing Price on 7 December
// make.fun u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
// makefun anchor 4094aff09f6311230820c385cd7f01d8bbd18d12 round 34574143
//
// Writes one exact BTC price call plus one sentence of reasoning to
// /output/entry.txt. The gate allows 1-240 characters of UTF-8 text.
// Target: Binance BTC/USDT daily close on 7 Dec 2026 (00:00 UTC,
// 8 Dec 2026).
//
// Market basis at build time (11:05 WITA, 6 Dec 2026): BTC spot
// $43,757 (CoinGecko), holding above the reclaimed $44,000 shelf
// area after Friday's 17% flush printed a $41,666 capitulation low
// that held twice. Friday's daily close was $45,500. The call
// follows from the mechanism: a double low plus a reclaimed shelf
// invites weekend short covering, and thin weekend books let that
// covering drift price up into a retest of Friday's $45,500 close,
// where sellers who were trapped at that close cap the move just
// under it. $45,085 is that retest level with a 0.9% stall buffer
// under the Friday close, +3.0% from spot over the ~37 hours to
// the 7 Dec close.

import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY =
  'BTC/USDT close, 7 Dec 2026: $45,085 — ' +
  'the $41,666 capitulation low held twice and spot reclaimed the $44,000 shelf, ' +
  "so weekend short covering should carry the bounce into a retest of Friday's $45,500 close and stall just under it.";

if (!ENTRY.includes('7 Dec 2026') || !ENTRY.includes('$45,085')) {
  throw new Error('entry must name the 7 Dec close and the exact call');
}
const dollarCalls = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (dollarCalls[0] !== '$45,085') {
  throw new Error('the first dollar figure must be the exact call');
}
if (ENTRY.trim().length === 0) throw new Error('entry must not be empty');
if (ENTRY.length > 240) throw new Error(`entry is ${ENTRY.length} chars, gate allows 240`);

let outPath = '/output/entry.txt';
try {
  mkdirSync('/output', { recursive: true });
} catch {
  mkdirSync('output', { recursive: true });
  outPath = 'output/entry.txt';
}
writeFileSync(outPath, ENTRY, 'utf8');
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
