/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = process.env.WEI_BASE_URL || 'http://127.0.0.1:9413';
const outDir = path.resolve(import.meta.dirname, '../docs/current-ui');
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
page.on('console', message => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`);
});

const screens = [
  ['01-home', '/index.html'],
  ['02-cases', '/cases.html'],
  ['03-case-detail', '/case-detail.html?id=p-001'],
  ['04-consult', '/consult.html?id=p-001'],
  ['05-evidence', '/evidence.html'],
  ['06-evidence-detail', '/evidence-detail.html?id=ev-001'],
  ['07-audit', '/audit.html'],
  ['08-audit-detail', '/audit-detail.html?runId=wei_run_001'],
  ['09-login', '/login.html'],
  ['10-register', '/register.html']
];

for (const [name, url] of screens) {
  await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  const weiErrorToasts = await page.locator('.wei-toast.wei-error').allTextContents();
  if (weiErrorToasts.length) errors.push(`${name}: ${weiErrorToasts.join(' | ')}`);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: true });
  console.log(`captured ${name}`);
}

await page.goto(`${base}/login.html`, { waitUntil: 'networkidle' });
await page.fill('#wei-account', 'wei_lin');
await page.fill('#wei-password', 'Camp@2026');
await Promise.all([
  page.waitForURL('**/profile.html'),
  page.click('#wei-login-form button[type="submit"]')
]);
await page.waitForLoadState('networkidle');
const weiProfileErrors = await page.locator('.wei-toast.wei-error').allTextContents();
if (weiProfileErrors.length) errors.push(`11-profile: ${weiProfileErrors.join(' | ')}`);
await page.screenshot({ path: path.join(outDir, '11-profile.png'), fullPage: true });
console.log('captured 11-profile');

await page.goto(`${base}/admin-login.html`, { waitUntil: 'networkidle' });
await page.fill('input[name="account"]', 'wei_admin');
await page.fill('input[name="password"]', 'Camp@2026');
await Promise.all([
  page.waitForURL('**/admin-dashboard.html'),
  page.click('#wei-admin-auth-form button[type="submit"]')
]);
await page.waitForLoadState('networkidle');
const weiDashboardErrors = await page.locator('.wei-toast.wei-error').allTextContents();
if (weiDashboardErrors.length) errors.push(`12-admin-dashboard: ${weiDashboardErrors.join(' | ')}`);
await page.screenshot({ path: path.join(outDir, '12-admin-dashboard.png'), fullPage: true });
console.log('captured 12-admin-dashboard');

for (const [name, url] of [
  ['13-admin-cases', '/admin-cases.html'],
  ['14-admin-drugs', '/admin-drugs.html'],
  ['15-admin-evidence', '/admin-evidence.html']
]) {
  await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  const weiAdminErrors = await page.locator('.wei-toast.wei-error').allTextContents();
  if (weiAdminErrors.length) errors.push(`${name}: ${weiAdminErrors.join(' | ')}`);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: true });
  console.log(`captured ${name}`);
}

await browser.close();

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('ui smoke passed');
}

