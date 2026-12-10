/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../frontend');
const header = '姓名：魏士博 | 学号：24002060412 |\n时间：2026-12-10 | 大模型：Codex';

async function collect(directory, extensions) {
  const result = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await collect(full, extensions));
    else if (extensions.some(extension => entry.name.endsWith(extension))) result.push(full);
  }
  return result;
}

for (const file of await collect(root, ['.html'])) {
  let source = await fs.readFile(file, 'utf8');
  if (source.includes('姓名：魏士博')) continue;
  source = source.replace(/^<!doctype html>\s*/i, `<!doctype html>\n<!--\n${header}\n-->\n`);
  await fs.writeFile(file, source, 'utf8');
}

for (const file of await collect(root, ['.css', '.svg'])) {
  let source = await fs.readFile(file, 'utf8');
  if (source.includes('姓名：魏士博')) continue;
  if (file.endsWith('.css')) source = `/*\n${header}\n*/\n\n${source}`;
  else source = source.replace(/^<svg([^>]*)>\s*/i, `<svg$1>\n  <!-- ${header.replaceAll('\n', ' | ')} -->\n`);
  await fs.writeFile(file, source, 'utf8');
}

console.log('file headers added');
