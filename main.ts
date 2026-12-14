import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "Sorry the report's late — I spent two hours fixing the totals and twenty minutes in the version history looking for someone else to blame.";
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const length = [...excuse].length;
  if (length < 1 || length > 280 || !excuse.trim() || /[\r\n\u0085\u2028\u2029]/u.test(excuse)) {
    throw new Error('Expected one nonblank line of 1–280 characters.');
  }
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'entry.txt'), excuse, 'utf8');
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Could not write ${join(directory, 'entry.txt')}: ${reason}`);
  process.exitCode = 1;
}
