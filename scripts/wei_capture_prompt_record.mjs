/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';

const root = path.resolve(import.meta.dirname, '..');
const source = await fs.readFile(path.join(root, 'weishibo-prompt.md'), 'utf8');
const rows = source
  .split(/\r?\n/)
  .filter(line => line.startsWith('| 2026-'))
  .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()))
  .slice(-10);

const escapeHtml = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      width: 1200px;
      height: 824px;
      padding: 34px 38px;
      background: #f2f4f3;
      color: #17221f;
      font-family: "Microsoft YaHei", sans-serif;
    }
    .sheet {
      height: 100%;
      padding: 28px 30px;
      background: white;
      border: 1px solid #d9dfdc;
      border-radius: 14px;
    }
    h1 { margin: 0 0 8px; font-size: 26px; }
    p { margin: 0 0 18px; color: #66716d; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    th {
      padding: 9px 8px;
      color: white;
      background: #1c4135;
      font-size: 11px;
      text-align: left;
    }
    td {
      height: 61px;
      padding: 7px 8px;
      border-bottom: 1px solid #dfe5e1;
      font-size: 10.5px;
      line-height: 1.45;
      vertical-align: middle;
      overflow: hidden;
    }
    tbody tr:nth-child(even) { background: #f5f8f6; }
    .time { color: #56635e; white-space: nowrap; }
    .task {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .model { color: #176d57; font-weight: 700; }
  </style>
</head>
<body>
  <div class="sheet">
    <h1>提示词记录</h1>
    <p>完整记录共 ${source.split(/\r?\n/).filter(line => line.startsWith('| 2026-')).length} 条，以下为最近 10 条</p>
    <table>
      <colgroup>
        <col style="width:112px"><col style="width:610px"><col style="width:62px"><col>
      </colgroup>
      <thead><tr><th>日期时间</th><th>任务与验收要求</th><th>模型</th><th>产出与验证</th></tr></thead>
      <tbody>
        ${rows.map(row => `<tr>
          <td class="time">${escapeHtml(row[0])}</td>
          <td><div class="task">${escapeHtml(row[1])}</div></td>
          <td class="model">${escapeHtml(row[2])}</td>
          <td><div class="task">${escapeHtml(row[3])}</div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</body>
</html>`;

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 824 } });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'prompt-current.png'),
    fullPage: false
  });
} finally {
  await browser.close();
}

console.log(path.join(root, 'report', 'images', 'prompt-current.png'));
