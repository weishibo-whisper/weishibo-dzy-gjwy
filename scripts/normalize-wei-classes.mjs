/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../frontend');
const cssFiles = [
  path.join(root, 'css', 'wei_main.css'),
  path.join(root, 'css', 'wei_project.css')
];
const sourceFiles = [];

async function collect(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (/\.(html|js)$/.test(entry.name)) sourceFiles.push(full);
  }
}
await collect(root);

const classNames = new Set();
for (const file of cssFiles) {
  const source = await fs.readFile(file, 'utf8');
  for (const match of source.matchAll(/\.([A-Za-z_][A-Za-z0-9_-]*)/g)) {
    if (!/^wei(?:-|_)/.test(match[1])) classNames.add(match[1]);
  }
}

const classNameMap = new Map([...classNames].map(name => [name, `wei-${name}`]));
const weiClass = name => classNameMap.get(name) || name;
const weiClasses = text => text
  .split(/\s+/)
  .filter(Boolean)
  .map(token => /^[A-Za-z_][A-Za-z0-9_-]*$/.test(token) ? weiClass(token) : token)
  .join(' ');
const weiSelector = selector => selector.replace(
  /\.([A-Za-z_][A-Za-z0-9_-]*)/g,
  (_match, name) => `.${weiClass(name)}`
);

for (const file of cssFiles) {
  let source = await fs.readFile(file, 'utf8');
  source = source.replace(
    /\.([A-Za-z_][A-Za-z0-9_-]*)/g,
    (_match, name) => `.${weiClass(name)}`
  );
  await fs.writeFile(file, source, 'utf8');
}

for (const file of sourceFiles) {
  let source = await fs.readFile(file, 'utf8');
  source = source.replace(/class="([^"]*)"/g, (_match, value) => `class="${weiClasses(value)}"`);
  source = source.replace(
    /classList\.(add|remove|toggle|contains)\(\s*(['"])([^'"]+)\2/g,
    (_match, method, quote, value) => `classList.${method}(${quote}${weiClasses(value)}${quote}`
  );
  source = source.replace(
    /className\s*=\s*(['"])([^'"]+)\1/g,
    (_match, quote, value) => `className = ${quote}${weiClasses(value)}${quote}`
  );
  source = source.replace(
    /(querySelector(?:All)?|closest)\(\s*(['"`])([\s\S]*?)\2/g,
    (match, method, quote, selector) => {
      if (selector.includes('/') || selector.includes('[')) {
        return `${method}(${quote}${weiSelector(selector)}${quote}`;
      }
      return `${method}(${quote}${weiSelector(selector)}${quote}`;
    }
  );
  await fs.writeFile(file, source, 'utf8');
}

console.log(`renamed ${classNameMap.size} CSS classes`);
