/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const { weiPool } = require('../config/wei_db');
const { weiOk, weiFail, weiPagination } = require('../utils');

const weiEntities = {
  patients: {
    table: 'wei_patients',
    id: 'wei_patient_id',
    search: ['wei_name', 'wei_conditions', 'wei_region'],
    fields: {
      id: 'wei_patient_id',
      name: 'wei_name',
      age: 'wei_age',
      sex: 'wei_sex',
      region: 'wei_region',
      conditions: 'wei_conditions',
      egfr: 'wei_egfr',
      inr: 'wei_inr',
      potassium: 'wei_potassium',
      hemoglobin: 'wei_hemoglobin',
      adherence: 'wei_adherence',
      chiefComplaint: 'wei_chief_complaint',
      familyName: 'wei_family_name',
      familyRelation: 'wei_family_relation',
      familyPhone: 'wei_family_phone',
      lastVisit: 'wei_last_visit',
      riskLevel: 'wei_risk_level',
      riskText: 'wei_risk_text',
      riskNotes: 'wei_risk_notes'
    },
    required: ['id', 'name', 'age', 'sex', 'region', 'conditions', 'egfr', 'inr', 'potassium', 'hemoglobin', 'adherence', 'chiefComplaint', 'lastVisit', 'riskLevel', 'riskText']
  },
  drugs: {
    table: 'wei_drugs',
    id: 'wei_drug_id',
    search: ['wei_name', 'wei_class', 'wei_aliases'],
    fields: {
      id: 'wei_drug_id',
      name: 'wei_name',
      aliases: 'wei_aliases',
      className: 'wei_class',
      indications: 'wei_indications',
      usualDose: 'wei_usual_dose',
      elderlyCaution: 'wei_elderly_caution',
      renalNote: 'wei_renal_note',
      monitoring: 'wei_monitoring',
      riskTags: 'wei_risk_tags'
    },
    required: ['id', 'name', 'className', 'usualDose']
  },
  evidence: {
    table: 'wei_evidence',
    id: 'wei_evidence_id',
    search: ['wei_title', 'wei_summary', 'wei_content'],
    fields: {
      id: 'wei_evidence_id',
      title: 'wei_title',
      category: 'wei_category',
      summary: 'wei_summary',
      source: 'wei_source',
      level: 'wei_evidence_level',
      refs: 'wei_reference_count',
      rule: 'wei_rule_summary',
      content: 'wei_content'
    },
    required: ['id', 'title', 'category', 'summary', 'source', 'level', 'content']
  }
};

function weiConfig(entity) {
  return weiEntities[entity];
}

function weiMapRow(config, row) {
  const result = {};
  for (const [key, column] of Object.entries(config.fields)) result[key] = row[column];
  return result;
}

async function weiList(req, res) {
  const config = weiConfig(req.params.entity);
  if (!config) return weiFail(res, '不支持的实体', 404, 404);
  const { page, size, offset } = weiPagination(req.query);
  const keyword = String(req.query.kw || '').trim();
  const where = keyword
    ? `WHERE ${config.search.map(column => `${column} LIKE ?`).join(' OR ')}`
    : '';
  const args = keyword ? config.search.map(() => `%${keyword}%`) : [];
  const [[count]] = await weiPool.query(
    `SELECT COUNT(*) AS total FROM ${config.table} ${where}`,
    args
  );
  const [rows] = await weiPool.query(
    `SELECT * FROM ${config.table} ${where}
     ORDER BY ${config.id} DESC LIMIT ? OFFSET ?`,
    [...args, size, offset]
  );
  return weiOk(res, {
    total: count.total,
    page,
    size,
    list: rows.map(row => weiMapRow(config, row))
  });
}

async function weiGet(req, res) {
  const config = weiConfig(req.params.entity);
  if (!config) return weiFail(res, '不支持的实体', 404, 404);
  const [rows] = await weiPool.query(
    `SELECT * FROM ${config.table} WHERE ${config.id}=?`,
    [req.params.id]
  );
  if (!rows.length) return weiFail(res, '记录不存在', 404, 404);
  return weiOk(res, weiMapRow(config, rows[0]));
}

async function weiCreate(req, res) {
  const config = weiConfig(req.params.entity);
  if (!config) return weiFail(res, '不支持的实体', 404, 404);
  const missing = config.required.filter(key => req.body[key] === undefined || req.body[key] === '');
  if (missing.length) return weiFail(res, `缺少字段：${missing.join(', ')}`);
  const entries = Object.entries(config.fields)
    .filter(([key]) => req.body[key] !== undefined)
    .map(([key, column]) => [column, Array.isArray(req.body[key]) ? req.body[key].join(',') : req.body[key]]);
  const sql = `INSERT INTO ${config.table}
    (${entries.map(item => item[0]).join(',')})
    VALUES (${entries.map(() => '?').join(',')})`;
  await weiPool.query(sql, entries.map(item => item[1]));
  return weiOk(res, { id: req.body.id }, '新增成功', 201);
}

async function weiUpdate(req, res) {
  const config = weiConfig(req.params.entity);
  if (!config) return weiFail(res, '不支持的实体', 404, 404);
  const entries = Object.entries(config.fields)
    .filter(([key]) => key !== 'id' && req.body[key] !== undefined)
    .map(([key, column]) => [column, Array.isArray(req.body[key]) ? req.body[key].join(',') : req.body[key]]);
  if (!entries.length) return weiFail(res, '没有可更新字段');
  await weiPool.query(
    `UPDATE ${config.table}
     SET ${entries.map(([column]) => `${column}=?`).join(',')}
     WHERE ${config.id}=?`,
    [...entries.map(item => item[1]), req.params.id]
  );
  return weiOk(res, { id: req.params.id }, '更新成功');
}

async function weiDelete(req, res) {
  const config = weiConfig(req.params.entity);
  if (!config) return weiFail(res, '不支持的实体', 404, 404);
  await weiPool.query(
    `DELETE FROM ${config.table} WHERE ${config.id}=?`,
    [req.params.id]
  );
  return weiOk(res, { id: req.params.id }, '删除成功');
}

async function weiStats(req, res) {
  const [[patients]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_patients');
  const [[drugs]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_drugs');
  const [[evidence]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_evidence');
  const [[runs]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_audit_runs');
  const [riskRows] = await weiPool.query(
    `SELECT wei_risk_level AS level, COUNT(*) AS count
     FROM wei_patients GROUP BY wei_risk_level`
  );
  const [trendRows] = await weiPool.query(
    `SELECT DATE(wei_started_at) AS day, COUNT(*) AS count
     FROM wei_audit_runs
     WHERE wei_started_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(wei_started_at)
     ORDER BY day`
  );
  return weiOk(res, {
    patients: patients.total,
    drugs: drugs.total,
    evidence: evidence.total,
    runs: runs.total,
    riskDistribution: riskRows,
    consultationTrend: trendRows
  });
}

module.exports = { weiList, weiGet, weiCreate, weiUpdate, weiDelete, weiStats };

