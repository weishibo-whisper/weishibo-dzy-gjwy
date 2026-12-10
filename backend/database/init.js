/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiFs = require('node:fs/promises');
const weiPath = require('node:path');
const weiMysql = require('mysql2/promise');
const weiDotenv = require('dotenv');

weiDotenv.config({ path: weiPath.join(__dirname, '..', '.env') });

async function weiMain() {
  const weiConnection = await weiMysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true
  });
  const weiSql = await weiFs.readFile(weiPath.join(__dirname, 'wei_schema_seed.sql'), 'utf8');
  await weiConnection.query(weiSql);
  await weiConnection.end();
  console.log('wei_mediguardian database initialized');
}

weiMain().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

