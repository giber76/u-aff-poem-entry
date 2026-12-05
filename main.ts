// "Drafts" — a u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0 entry
// (Node 22, standard library only).
//
// The program writes ONE original poem to /output/entry.txt: the 2 a.m. text
// typed and deleted, the sentence that stays unsent and therefore stays
// perfect. The poem is the entry; the judge reads exactly the bytes written,
// line ends included, so no trailing line end is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POEM = [
  'Drafts',
  '',
  'At 2 a.m. I typed it out —',
  'are you awake — and watched',
  'the cursor blink, and blink,',
  'like something breathing',
  'I was afraid to let live.',
  '',
  'I took it back one word at a time,',
  'slow, the way you fold a letter',
  'you will never send, crease by crease,',
  'until the screen was glass again',
  'and the room was dark again.',
  '',
  'It is still here. Not in the phone.',
  'In me. The sentence I rewrite',
  'in every quiet room since you:',
  'are you awake, are you awake,',
  'are you awake.',
  '',
  'Some nights I almost believe',
  'the unsent thing is the truest thing —',
  'the words I never let you ruin',
  'by reading them.',
].join('\n');

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), POEM);
