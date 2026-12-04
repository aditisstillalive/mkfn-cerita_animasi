// Entry for "Cerita Pendek Terbaik untuk Animasi AI" (make.fun):
// writes one original Indonesian short story, "Ondel-Ondel", to /output/entry.txt.
//
// The gate accepts UTF-8 text of 1 to 1000 characters that is not only white space.
// Its counter is sealed, so the story is held under the limit by every common
// measure at once (code points, UTF-16 units, UTF-8 bytes) with a safety margin,
// and written with no trailing newline: ties go to the smaller text.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const GATE_LIMIT = 1000;
const MARGIN = 50;

/** Reads the story shipped beside this file, refusing anything that is not valid UTF-8. */
function loadStory(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const bytes = readFileSync(join(here, 'cerita.txt'));
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  return text.replace(/^﻿/, '').replace(/\r\n?/g, '\n').normalize('NFC').trim();
}

/** The story's length by each measure a character counter might use. */
function measure(story: string) {
  return {
    codePoints: [...story].length,
    utf16Units: story.length,
    utf8Bytes: Buffer.byteLength(story, 'utf8'),
  };
}

function checkGate(story: string): string[] {
  const problems: string[] = [];
  if (!/\S/.test(story)) problems.push('story is empty or only white space');
  for (const [unit, n] of Object.entries(measure(story))) {
    if (n > GATE_LIMIT - MARGIN) problems.push(`${unit} = ${n}, over ${GATE_LIMIT - MARGIN} (gate ${GATE_LIMIT} minus margin)`);
  }
  return problems;
}

const story = loadStory();
const problems = checkGate(story);
if (problems.length > 0) {
  console.error(`entry refused:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

const outDir = process.argv[2] ?? '/output';
const outFile = join(outDir, 'entry.txt');
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, story, 'utf8');

const m = measure(story);
console.log(`wrote ${outFile}: ${m.codePoints} characters, ${m.utf8Bytes} bytes`);
