// A status update from an agent on day three of a five-minute task.
// The spinner has been here longer than anyone, the bug has a name,
// and the chain of command has quietly rearranged itself.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Day three of the five-minute task: the loading spinner has seniority, the bug has a name, and I work for both of them now.';

if (line.includes('\n')) throw new Error('the agent sent more than one line');
if (line.length > 160) throw new Error(`the agent rambled: ${line.length} characters, gate is 160`);
if (line.length < 40) throw new Error('the agent was suspiciously brief');
if (!/day three|five-minute|spinner/i.test(line)) throw new Error('the update forgot the task');
if (line !== line.trim()) throw new Error('the agent left stray spaces at the edges');
if (!line.endsWith('.')) throw new Error('the agent never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`status update handed in (${line.length}/160 characters):`);
console.log(line);
