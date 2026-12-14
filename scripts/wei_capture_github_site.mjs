/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import path from 'node:path';
import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';

const root = path.resolve(import.meta.dirname, '..');
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1050 },
    deviceScaleFactor: 1
  });
  await page.goto(
    'https://github.com/weishibo-whisper/weishibo-dzy-gjwy/commits/master',
    { waitUntil: 'networkidle', timeout: 60000 }
  );
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'github-commits-final.png'),
    fullPage: false
  });
  await page.goto('https://github.com/weishibo-whisper/weishibo-dzy-gjwy', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'github-repository-final.png'),
    fullPage: false
  });
} finally {
  await browser.close();
}

console.log(path.join(root, 'report', 'images', 'github-repository-final.png'));
