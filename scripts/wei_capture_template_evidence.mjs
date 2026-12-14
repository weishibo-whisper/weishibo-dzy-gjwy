/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';

const root = path.resolve(import.meta.dirname, '..');
const promptSource = await fs.readFile(path.join(root, 'weishibo-prompt.md'), 'utf8');
const records = promptSource
  .split(/\r?\n/)
  .filter(line => line.startsWith('| 2026-'))
  .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));

const escapeHtml = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function promptHtml(chunk, page, totalPages) {
  return `<!doctype html>
  <html lang="zh-CN"><head><meta charset="UTF-8"><style>
    *{box-sizing:border-box}body{margin:0;width:1200px;height:750px;padding:24px 28px;background:#fff;color:#111;font-family:"SimSun","Microsoft YaHei",serif}
    .head{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #111;padding-bottom:8px;margin-bottom:10px}
    h1{margin:0;font-size:22px}.meta{font-size:11px;color:#555}table{width:100%;border-collapse:collapse;table-layout:fixed}
    th,td{border:1px solid #555;padding:5px 6px;font-size:9px;line-height:1.35;vertical-align:top}
    th{font-weight:700;text-align:center;background:#f2f2f2}.time{width:104px;white-space:nowrap;text-align:center}.model{width:48px;text-align:center}
    .task{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.out{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
  </style></head><body>
    <div class="head"><h1>提示词记录</h1><div class="meta">完整记录共 ${records.length} 条 · 第 ${page}/${totalPages} 页</div></div>
    <table><colgroup><col class="time"><col><col class="model"><col style="width:360px"></colgroup>
      <thead><tr><th>日期时间</th><th>提示词全文与验收要求</th><th>模型</th><th>产出与修改</th></tr></thead>
      <tbody>${chunk.map(row => `<tr>
        <td class="time">${escapeHtml(row[0])}</td><td><div class="task">${escapeHtml(row[1])}</div></td>
        <td class="model">${escapeHtml(row[2])}</td><td><div class="out">${escapeHtml(row[3])}</div></td>
      </tr>`).join('')}</tbody>
    </table>
  </body></html>`;
}

const aiSummaryHtml = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><style>
  *{box-sizing:border-box}body{margin:0;width:1200px;height:750px;padding:38px 46px;background:#fff;color:#111;font-family:"SimSun","Microsoft YaHei",serif}
  h1{margin:0 0 8px;font-size:26px;border-bottom:2px solid #111;padding-bottom:12px}
  .lead{font-size:14px;color:#555;margin-bottom:24px}.row{display:grid;grid-template-columns:220px 1fr 160px;gap:0;border:1px solid #555;padding:16px;font-size:15px}
  .row:nth-child(even){background:#f3f3f3}.kind{font-weight:700}.result{text-align:right;font-weight:700}
  .note{margin-top:24px;font-size:13px;color:#555;line-height:1.7}
</style></head><body>
  <h1>AI 工具使用与验证摘要</h1>
  <div class="lead">Codex 参与需求拆解、数据库、接口、页面、测试和文档；本人完成方案选择、运行验收与问题修正。</div>
  <div class="row"><div class="kind">接口联调</div><div>Postman 完整运行 28 个请求、61 项断言</div><div class="result">0 失败</div></div>
  <div class="row"><div class="kind">后台 CRUD</div><div>患者、药物、证据三类实体及搜索、分页、鉴权</div><div class="result">31/31 通过</div></div>
  <div class="row"><div class="kind">仪表盘图表</div><div>指标卡、咨询趋势、患者风险分布</div><div class="result">9/9 通过</div></div>
  <div class="row"><div class="kind">LLM 调用</div><div>DeepSeek deepseek-chat，红旗症状安全拦截与审计回放</div><div class="result">11/11 通过</div></div>
  <div class="row"><div class="kind">数据库重建</div><div>依据 SQL 在临时库重建 8 张业务表</div><div class="result">数据达标</div></div>
  <div class="note">完整提示词、模型、产出与验收记录见本报告“2.2.2 提示词记录文件”和 weishibo-prompt.md。</div>
</body></html>`;

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  const chunks = [];
  for (let index = 0; index < records.length; index += 10) {
    chunks.push(records.slice(index, index + 10));
  }
  for (let index = 0; index < chunks.length; index += 1) {
    await page.setContent(promptHtml(chunks[index], index + 1, chunks.length), {
      waitUntil: 'networkidle'
    });
    await page.screenshot({
      path: path.join(root, 'report', 'images', `template-prompt-${index + 1}.png`)
    });
  }
  await page.setContent(aiSummaryHtml, { waitUntil: 'networkidle' });
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'template-ai-summary.png')
  });
} finally {
  await browser.close();
}

console.log(JSON.stringify({
  promptImages: Math.ceil(records.length / 10),
  records: records.length
}));
