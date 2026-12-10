/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const fs = require('node:fs/promises');
const path = require('node:path');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true
  });
  const sql = await fs.readFile(path.join(__dirname, 'wei_schema_seed.sql'), 'utf8');
  await connection.query(sql);
  await connection.end();
  console.log('wei_mediguardian database initialized');
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

