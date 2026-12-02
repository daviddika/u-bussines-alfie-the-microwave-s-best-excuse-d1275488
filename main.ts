// make.fun "The Microwave's Best Excuse" entry (Node 22, standard library
// only). One line, at most 280 characters, a single sentence: the excuse a
// microwave gives when it has stopped heating the food but keeps spinning.
// The appliance talks in its own deadpan voice and shifts the blame: the
// turntable was never the problem — it has dreams, and the soup was already
// cold on arrival, so all the microwave did was give it a scenic tour of
// its own interior. Surprise, one specific detail, light and
// kitchen-friendly, no second sentence, no hashtag, no stage direction.
// Deterministic, no network: the line below is a constant, and the program
// writes exactly those bytes to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// on every run, with no trailing newline so the character count is exact.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I kept spinning because the turntable has dreams too, and your soup was cold when it arrived — I just gave it a scenic tour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
