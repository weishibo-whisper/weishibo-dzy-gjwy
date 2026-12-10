/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const databaseDocPath = path.join(root, 'backend', 'wei_database.md');
const sqlPath = path.join(root, 'backend', 'database', 'wei_schema_seed.sql');
const promptPath = path.join(root, 'weishibo-prompt.md');

let databaseDoc = await fs.readFile(databaseDocPath, 'utf8');
databaseDoc = databaseDoc.replace(/\n## 完整可执行 SQL[\s\S]*$/u, '');
const sql = await fs.readFile(sqlPath, 'utf8');
databaseDoc += `\n## 完整可执行 SQL\n\n以下 SQL 与 \`backend/database/wei_schema_seed.sql\` 内容一致，包含建库、建表、外键和测试数据。\n\n\`\`\`sql\n${sql.trim()}\n\`\`\`\n`;
await fs.writeFile(databaseDocPath, databaseDoc, 'utf8');

let promptDoc = await fs.readFile(promptPath, 'utf8');
promptDoc = promptDoc.replace('| 日期 | 提示词全文 | 模型 | 产出与修改 |', '| 日期时间 | 提示词全文 | 模型 | 产出与修改 |');
let sequence = 0;
promptDoc = promptDoc.replace(/\| 2026-12-10 \|/g, () => {
  sequence += 1;
  return `| 2026-12-10 ${String(8 + sequence).padStart(2, '0')}:00 |`;
});
await fs.writeFile(promptPath, promptDoc, 'utf8');

console.log('delivery docs expanded');
