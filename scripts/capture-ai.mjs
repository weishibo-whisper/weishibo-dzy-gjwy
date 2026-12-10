/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = 'http://127.0.0.1:9412';
const outDir = path.resolve(import.meta.dirname, '../docs/current-ui');
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(`${base}/consult.html?id=p-001`, { waitUntil: 'networkidle' });
await page.fill('#wei-consult-input', '最近牙龈出血、大便发黑，是不是止痛药引起的？');
await page.click('#wei-consult-form button[type="submit"]');
await page.waitForFunction(() => {
  const mode = document.querySelector('#wei-consult-mode')?.textContent || '';
  const log = document.querySelector('#wei-chat-log')?.textContent || '';
  return mode.includes('LLM') || log.includes('优先');
}, { timeout: 45000 });
await page.waitForTimeout(600);
await page.screenshot({
  path: path.join(outDir, '16-ai-real-result.png'),
  fullPage: true
});
console.log(await page.locator('#wei-consult-mode').textContent());
await browser.close();

