/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const databaseName = `wei_rebuild_check_${Date.now()}`;
const expectedTables = {
  wei_users: 8,
  wei_patients: 8,
  wei_drugs: 15,
  wei_evidence: 10,
  wei_patient_meds: 32,
  wei_interactions: 12,
  wei_consultations: 8,
  wei_audit_runs: 8
};

async function main() {
  const sqlPath = path.join(__dirname, '..', 'database', 'wei_schema_seed.sql');
  let sql = fs.readFileSync(sqlPath, 'utf8');
  sql = sql.replace(
    'CREATE DATABASE IF NOT EXISTS wei_mediguardian',
    `CREATE DATABASE IF NOT EXISTS \`${databaseName}\``
  );
  sql = sql.replace('USE wei_mediguardian;', `USE \`${databaseName}\`;`);

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true
  });

  try {
    await connection.query(sql);
    const [rows] = await connection.query(
      `SELECT TABLE_NAME AS tableName, TABLE_ROWS AS approximateRows
       FROM information_schema.TABLES
       WHERE TABLE_SCHEMA = ?
       ORDER BY TABLE_NAME`,
      [databaseName]
    );
    const actualTables = rows.map(row => row.tableName);
    const counts = {};
    for (const table of actualTables) {
      const [[count]] = await connection.query(
        `SELECT COUNT(*) AS total FROM \`${databaseName}\`.\`${table}\``
      );
      counts[table] = Number(count.total);
    }

    const missing = Object.keys(expectedTables).filter(
      table => !(table in counts)
    );
    const insufficient = Object.entries(expectedTables)
      .filter(([table, minimum]) => Number(counts[table] || 0) < minimum)
      .map(([table, minimum]) => ({
        table,
        expected: minimum,
        actual: Number(counts[table] || 0)
      }));

    console.log(JSON.stringify({
      databaseName,
      tableCount: actualTables.length,
      missing,
      insufficient,
      counts
    }, null, 2));

    if (missing.length || insufficient.length || actualTables.length !== 8) {
      process.exitCode = 1;
    }
  } finally {
    await connection.query(`DROP DATABASE IF EXISTS \`${databaseName}\``);
    await connection.end();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
