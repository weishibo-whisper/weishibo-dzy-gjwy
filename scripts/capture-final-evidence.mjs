/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-11 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const reportImages = path.join(root, 'report', 'images');
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });
  for (const name of ['admin-login', 'admin-register']) {
    await page.goto(`http://127.0.0.1:9412/${name}.html`, {
      waitUntil: 'networkidle'
    });
    await page.screenshot({
      path: path.join(reportImages, `${name}.png`),
      fullPage: false
    });
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(pathToFileURL(path.join(root, 'report', 'evidence.html')).href);
  await page.locator('#wei-prompt-evidence').screenshot({
    path: path.join(reportImages, 'prompt.png')
  });
  await page.locator('#wei-api-evidence').screenshot({
    path: path.join(reportImages, 'api.png')
  });
  console.log('final report evidence captured');
} finally {
  await browser.close();
}
