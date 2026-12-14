/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-11 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const fontDir = path.join(root, 'frontend', 'fonts');
const metadata = JSON.parse(
  await fs.readFile(path.join(fontDir, 'iconfont.json'), 'utf8')
);
const fontData = (await fs.readFile(path.join(fontDir, 'iconfont.woff2'))).toString('base64');
const cards = metadata.glyphs.map((glyph) => `
  <article class="card">
    <div class="glyph">&#x${glyph.unicode};</div>
    <div class="name">${glyph.name}</div>
    <code>&amp;#x${glyph.unicode};</code>
  </article>
`).join('');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <style>
    @font-face {
      font-family: "wei-iconfont";
      src: url("data:font/woff2;base64,${fontData}") format("woff2");
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 42px 54px 36px;
      color: #17221e;
      background: #f7f8f5;
      font-family: "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
    }
    .sheet {
      min-height: 678px;
      padding: 34px 40px 28px;
      border: 1px solid #dce4df;
      background: #fff;
    }
    .topline { display: flex; align-items: center; justify-content: space-between; }
    .brand { display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 700; }
    .brand-mark {
      display: grid;
      width: 34px;
      height: 34px;
      place-items: center;
      border-radius: 8px;
      background: #176d57;
      color: #fff;
      font: 700 17px/1 Georgia, serif;
    }
    .status {
      padding: 8px 13px;
      border: 1px solid #b9d7cb;
      border-radius: 999px;
      background: #eef8f3;
      color: #176d57;
      font-size: 13px;
      font-weight: 600;
    }
    h1 { margin: 24px 0 6px; font-size: 30px; line-height: 1.25; }
    .project { margin: 0; color: #58635e; font-size: 14px; }
    .meta {
      display: grid;
      grid-template-columns: 1.15fr 1fr 1.25fr;
      gap: 12px;
      margin: 22px 0 24px;
    }
    .meta div {
      padding: 12px 15px;
      border-left: 3px solid #176d57;
      background: #f5f8f6;
      color: #35413c;
      font-size: 13px;
    }
    .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 10px; }
    .card {
      min-height: 132px;
      padding: 15px 8px 12px;
      border: 1px solid #e3e8e5;
      background: #fff;
      text-align: center;
    }
    .glyph {
      min-height: 48px;
      color: #176d57;
      font-family: "wei-iconfont";
      font-size: 40px;
      line-height: 48px;
    }
    .name {
      overflow: hidden;
      margin-top: 8px;
      color: #27332e;
      font-size: 12px;
      font-weight: 600;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    code { display: block; margin-top: 5px; color: #87908c; font-size: 10px; }
    .note { margin: 20px 0 0; color: #68736e; font-size: 12px; line-height: 1.6; }
  </style>
</head>
<body>
  <section class="sheet">
    <div class="topline">
      <div class="brand"><span class="brand-mark">i</span>iconfont.cn 官方项目</div>
      <div class="status">官方下载包已接入</div>
    </div>
    <h1>静态资源与图标</h1>
    <p class="project">${metadata.name}</p>
    <div class="meta">
      <div><strong>项目 ID</strong>&nbsp; ${metadata.id}</div>
      <div><strong>图标数量</strong>&nbsp; ${metadata.glyphs.length} 个</div>
      <div><strong>本地格式</strong>&nbsp; WOFF2 / WOFF / TTF / JSON</div>
    </div>
    <main class="grid">${cards}</main>
    <p class="note">站点通过 CSS @font-face 加载 frontend/fonts/iconfont.woff2，导航、按钮、搜索、风险与表格操作图标均来自该字体，无 CDN 在线图标依赖。</p>
  </section>
</body>
</html>`;

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});

try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 790 },
    deviceScaleFactor: 1
  });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'iconfont-project.png'),
    fullPage: false
  });
  console.log(path.join(root, 'report', 'images', 'iconfont-project.png'));
} finally {
  await browser.close();
}
