/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../frontend');
const files = [];

async function collect(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (/\.(html|js)$/.test(entry.name)) files.push(full);
  }
}
await collect(root);

const ids = new Set();
for (const file of files) {
  const source = await fs.readFile(file, 'utf8');
  for (const match of source.matchAll(/\bid="([A-Za-z_][A-Za-z0-9_-]*)"/g)) {
    if (!/^wei(?:-|_)/.test(match[1])) ids.add(match[1]);
  }
}

for (const file of files) {
  let source = await fs.readFile(file, 'utf8');
  for (const id of ids) {
    const replacement = `wei-${id}`;
    source = source.replaceAll(`id="${id}"`, `id="${replacement}"`);
    source = source.replaceAll(`for="${id}"`, `for="${replacement}"`);
    source = source.replaceAll(`aria-labelledby="${id}"`, `aria-labelledby="${replacement}"`);
    source = source.replaceAll(`#${id}`, `#${replacement}`);
  }
  await fs.writeFile(file, source, 'utf8');
}

console.log(`renamed ${ids.size} HTML ids`);
