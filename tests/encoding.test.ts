// Guards against text that was saved in the wrong encoding (for example "â€™" instead of "’",
// or "RÃœI" instead of "RÜI"). Checks the source, and the build output when it exists.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = join(import.meta.dirname, '..');
const MOJIBAKE = /â€|Ã[\u0080-¿]|Â[\u0080-¿]/;
const TEXT = new Set(['.ts', '.tsx', '.css', '.html', '.js', '.json', '.md', '.mjs']);

function* files(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (TEXT.has(extname(p))) yield p;
  }
}

for (const dir of ['src', 'scripts', 'dist']) {
  test(`no mis-encoded characters in ${dir}/`, { skip: !existsSync(join(root, dir)) }, () => {
    for (const f of files(join(root, dir))) {
      const text = readFileSync(f, 'utf8');
      assert.ok(text.charCodeAt(0) !== 0xfeff, `${f} starts with a byte-order mark`);
      assert.doesNotMatch(text, MOJIBAKE, `${f} contains mis-encoded text`);
    }
  });
}
