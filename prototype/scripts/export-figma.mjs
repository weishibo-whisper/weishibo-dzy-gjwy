import { chromium } from '../../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'exports', 'figma');
const indexUrl = pathToFileURL(path.join(root, 'index.html')).href;

const screens = [
  ['00-cover', 'cover'],
  ['01-flow', 'flow'],
  ['02-design-system', 'design-system'],
  ['03-home', 'home'],
  ['04-cases', 'cases'],
  ['05-case-detail', 'case-detail&id=p-001'],
  ['06-consult', 'consult&id=p-001'],
  ['07-evidence', 'evidence'],
  ['08-evidence-detail', 'evidence-detail&id=ev-001'],
  ['09-audit', 'audit'],
  ['10-audit-detail', 'audit-detail&runId=wei_run_001'],
  ['11-login', 'login'],
  ['12-register', 'register'],
  ['13-profile', 'profile'],
  ['14-admin-login', 'admin-login'],
  ['15-admin-register', 'admin-register'],
  ['16-admin-dashboard', 'admin-dashboard'],
  ['17-admin-cases', 'admin-cases'],
  ['18-admin-drugs', 'admin-drugs'],
  ['19-admin-evidence', 'admin-evidence'],
];

await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});

const manifest = [];
const runtimeErrors = [];
page.on('pageerror', error => runtimeErrors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error') runtimeErrors.push(message.text());
});

for (const [fileName, query] of screens) {
  await page.goto(`${indexUrl}?screen=${query}`, { waitUntil: 'load' });
  await page.waitForTimeout(160);
  const dimensions = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
  }));
  await page.screenshot({
    path: path.join(outDir, `${fileName}.png`),
    fullPage: true,
    animations: 'disabled',
  });
  manifest.push({
    file: `${fileName}.png`,
    screen: query.split('&')[0],
    query,
    width: dimensions.width,
    height: dimensions.height,
  });
  console.log(`exported ${fileName}.png`);
}

await fs.writeFile(
  path.join(outDir, 'manifest.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), screens: manifest }, null, 2),
  'utf8',
);

await browser.close();

if (runtimeErrors.length) {
  throw new Error(`Prototype runtime errors:\n${runtimeErrors.join('\n')}`);
}

