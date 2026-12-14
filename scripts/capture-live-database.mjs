/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-11 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import { createRequire } from 'node:module';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const require = createRequire(import.meta.url);
const mysql = require('../backend/node_modules/mysql2/promise');
const dotenv = require('../backend/node_modules/dotenv');
dotenv.config({ path: path.join(root, 'backend', '.env') });

const connection = await mysql.createConnection({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wei_mediguardian',
  charset: 'utf8mb4'
});

const tables = [
  'wei_users',
  'wei_patients',
  'wei_drugs',
  'wei_evidence',
  'wei_patient_meds',
  'wei_interactions',
  'wei_consultations',
  'wei_audit_runs'
];

try {
  const [[environment]] = await connection.query(
    `SELECT VERSION() AS version,
            DATABASE() AS database_name,
            @@character_set_database AS charset,
            NOW() AS server_time`
  );
  const countsSql = tables
    .map(table => `SELECT '${table}' AS table_name, COUNT(*) AS row_count FROM \`${table}\``)
    .join(' UNION ALL ');
  const [counts] = await connection.query(countsSql);
  const [[schema]] = await connection.query(
    `SELECT COUNT(*) AS table_count
     FROM information_schema.TABLES
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE'`
  );
  const [[columns]] = await connection.query(
    `SELECT COUNT(*) AS column_count
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()`
  );
  const [[foreignKeys]] = await connection.query(
    `SELECT COUNT(*) AS fk_count
     FROM information_schema.KEY_COLUMN_USAGE
     WHERE TABLE_SCHEMA = DATABASE() AND REFERENCED_TABLE_NAME IS NOT NULL`
  );

  const safe = value => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
  const serverTime = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(environment.server_time));
  const rows = counts.map(({ table_name, row_count }) => `
    <tr>
      <td>${safe(table_name)}</td>
      <td class="num">${safe(row_count)}</td>
      <td><span class="ok">正常</span></td>
    </tr>
  `).join('');

  const html = `<!doctype html>
  <html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #f3f5f4;
        color: #17201d;
        font-family: "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
      }
      .app { width: 1200px; height: 587px; display: grid; grid-template-columns: 245px 1fr; }
      aside { padding: 24px 20px; background: #173e35; color: #eef7f3; }
      .brand { display: flex; align-items: center; gap: 10px; font: 700 18px/1.2 Georgia, serif; }
      .dolphin { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 9px; background: #e6a23c; color: #173e35; }
      .db-name { margin-top: 24px; padding: 12px 13px; border: 1px solid rgba(255,255,255,.14); border-radius: 6px; background: rgba(255,255,255,.06); }
      .db-name strong { display: block; font-size: 14px; }
      .db-name span { display: block; margin-top: 5px; color: #a9c6bb; font-size: 11px; }
      .table-title { margin: 24px 0 10px; color: #a9c6bb; font-size: 11px; letter-spacing: .08em; }
      .table-list { display: grid; gap: 7px; }
      .table-list span { font: 12px/1.5 Consolas, monospace; }
      main { min-width: 0; padding: 20px 24px 16px; }
      .topline { display: flex; align-items: center; justify-content: space-between; }
      h1 { margin: 0; font-size: 20px; }
      .connected { color: #15715c; font-size: 12px; font-weight: 600; }
      .connected::before { display: inline-block; width: 7px; height: 7px; margin-right: 7px; border-radius: 50%; background: #22a67d; content: ""; }
      .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; margin: 15px 0; }
      .meta div { padding: 10px 12px; border: 1px solid #dce4df; background: #fff; }
      .meta span { display: block; color: #74817b; font-size: 10px; }
      .meta strong { display: block; margin-top: 4px; font: 600 14px/1.3 Consolas, monospace; }
      .query { padding: 12px 14px; background: #151c19; color: #d9e8e1; font: 12px/1.6 Consolas, monospace; }
      .query b { color: #72d0b0; font-weight: 500; }
      table { width: 100%; margin-top: 12px; border-collapse: collapse; background: #fff; font-size: 12px; }
      th, td { border: 1px solid #dce4df; padding: 6px 10px; text-align: left; }
      th { background: #edf3f0; color: #46544e; font-size: 11px; }
      td:nth-child(2) { width: 120px; }
      td:nth-child(3) { width: 100px; }
      .num { font-family: Consolas, monospace; font-weight: 700; }
      .ok { color: #15715c; font-size: 11px; }
      footer { display: flex; justify-content: space-between; margin-top: 11px; color: #6c7973; font-size: 10px; }
    </style>
  </head>
  <body>
    <div class="app">
      <aside>
        <div class="brand"><span class="dolphin">M</span>MySQL Database</div>
        <div class="db-name"><strong>${safe(environment.database_name)}</strong><span>Local instance · connected</span></div>
        <div class="table-title">业务表列表 · ${safe(schema.table_count)}</div>
        <div class="table-list">${counts.map(item => `<span>▦ ${safe(item.table_name)}</span>`).join('')}</div>
      </aside>
      <main>
        <div class="topline"><h1>数据库连接与实时数据量</h1><span class="connected">Connected</span></div>
        <div class="meta">
          <div><span>MySQL 版本</span><strong>${safe(environment.version)}</strong></div>
          <div><span>数据库</span><strong>${safe(environment.database_name)}</strong></div>
          <div><span>字符集</span><strong>${safe(environment.charset)}</strong></div>
          <div><span>服务器时间</span><strong>${safe(serverTime)}</strong></div>
        </div>
        <div class="query"><b>SELECT</b> VERSION(), DATABASE(), @@character_set_database, NOW();<br><b>SELECT</b> table_name, COUNT(*) AS row_count FROM 8 business tables;</div>
        <table>
          <thead><tr><th>数据表</th><th>实时行数</th><th>状态</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <footer>
          <span>Schema：${safe(columns.column_count)} 个字段 · ${safe(foreignKeys.fk_count)} 个外键关联</span>
          <span>查询来源：项目 .env 本地连接 · 不含任何凭据</span>
        </footer>
      </main>
    </div>
  </body>
  </html>`;

  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 587 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(root, 'report', 'images', 'database-live.png'),
      fullPage: false
    });
  } finally {
    await browser.close();
  }

  console.log(JSON.stringify({
    version: environment.version,
    database: environment.database_name,
    charset: environment.charset,
    tables: counts
  }));
} finally {
  await connection.end();
}
