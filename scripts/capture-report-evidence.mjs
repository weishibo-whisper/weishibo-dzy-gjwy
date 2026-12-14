/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'report', 'images');
await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  args: ['--ignore-certificate-errors']
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, ignoreHTTPSErrors: true });

await page.goto(pathToFileURL(path.join(root, 'report', 'evidence.html')).href);
for (const [name, selector] of [
  ['directory.png', '#wei-directory-evidence'],
  ['prompt.png', '#wei-prompt-evidence'],
  ['database.png', '#wei-database-evidence'],
  ['api.png', '#wei-api-evidence'],
  ['git-log.png', '#wei-git-evidence']
]) {
  await page.locator(selector).screenshot({ path: path.join(outDir, name) });
}

await page.goto('https://github.com/weishibo-whisper/weishibo-dzy-gjwy', { waitUntil: 'networkidle', timeout: 45000 });
await page.screenshot({ path: path.join(outDir, 'github-repository.png'), fullPage: false });

await browser.close();
console.log('report evidence captured');
