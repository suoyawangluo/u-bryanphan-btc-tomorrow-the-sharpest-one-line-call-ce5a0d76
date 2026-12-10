// BTC Tomorrow entry: writes one fixed one-sentence BTC/USD close call to
// entry.txt in $MAKEFUN_OUTPUT_DIR (fallback /output). Deterministic.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT =
  'BTC closes tomorrow, Dec 11, at $50,180 as spot-ETF inflows pull it back through the $50,000 level sellers defended today.';

if (TEXT.length < 1 || TEXT.length > 160) throw new Error('entry length out of gate range');

const outPath = join(OUTPUT_DIR, 'entry.txt');
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outPath, TEXT);
const written = readFileSync(outPath, 'utf8');
if (written !== TEXT) throw new Error('entry.txt verification failed');
console.log(`wrote ${TEXT.length} characters to ${outPath}`);
