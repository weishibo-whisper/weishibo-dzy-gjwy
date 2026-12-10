/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiPath = require('node:path');
const weiDotenv = require('dotenv');
const weiMysql = require('mysql2/promise');

weiDotenv.config({ path: weiPath.join(__dirname, '..', '.env') });

const weiLocalHosts = new Set(['127.0.0.1', 'localhost', '::1']);

const weiPool = weiMysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wei_mediguardian',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  allowPublicKeyRetrieval:
    process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false' &&
    weiLocalHosts.has(process.env.DB_HOST || '127.0.0.1')
});

async function weiCheckDatabase() {
  const [rows] = await weiPool.query(
    'SELECT VERSION() AS wei_version, DATABASE() AS wei_database, NOW() AS wei_server_time'
  );
  return rows[0];
}

module.exports = { weiPool, weiCheckDatabase };

