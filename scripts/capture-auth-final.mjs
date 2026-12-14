/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = 'http://127.0.0.1:9412';
const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'report', 'images');
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 }
  });
  const page = await context.newPage();
  for (const [name, url] of [
    ['auth-login-new', '/login.html'],
    ['auth-register-new', '/register.html'],
    ['auth-admin-login-new', '/admin-login.html'],
    ['auth-admin-register-new', '/admin-register.html']
  ]) {
    await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: path.join(outDir, `${name}.png`),
      fullPage: false
    });
  }
} finally {
  await browser.close();
}

console.log('authentication screenshots captured');
