// Entry for "Cerita Pendek Terbaik untuk Animasi AI" (make.fun):
// writes one original Indonesian short story to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LIMIT = 1000;

const here = dirname(fileURLToPath(import.meta.url));
const story = readFileSync(join(here, 'cerita.txt'), 'utf8').trim() + '\n';

const length = [...story].length;
if (length > LIMIT) throw new Error(`story is ${length} characters, over ${LIMIT}`);

const outDir = process.argv[2] ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), story, 'utf8');
console.log(`wrote ${length} characters to ${join(outDir, 'entry.txt')}`);
