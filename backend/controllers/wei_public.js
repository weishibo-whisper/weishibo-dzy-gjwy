/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const { weiPool } = require('../config/wei_db');
const { weiOk, weiFail, weiPagination } = require('../utils');

async function weiListPatients(req, res) {
  const { page, size, offset } = weiPagination(req.query);
  const keyword = String(req.query.kw || '').trim();
  const risk = String(req.query.risk || '').trim();
  const where = [];
  const args = [];
  if (keyword) {
    where.push('(wei_name LIKE ? OR wei_conditions LIKE ? OR wei_region LIKE ?)');
    args.push(`%${keyword}%`, `%${keyword}%`, `%${keyword}%`);
  }
  if (risk) {
    where.push('wei_risk_level = ?');
    args.push(risk);
  }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const [[count]] = await weiPool.query(
    `SELECT COUNT(*) AS total FROM wei_patients ${clause}`,
    args
  );
  const [rows] = await weiPool.query(
    `SELECT SQL_CALC_FOUND_ROWS * FROM wei_patients ${clause}
     ORDER BY wei_risk_level = 'block' DESC, wei_last_visit DESC
     LIMIT ? OFFSET ?`,
    [...args, size, offset]
  );
  const [medCounts] = await weiPool.query(
    `SELECT wei_patient_id, COUNT(*) AS wei_med_count
     FROM wei_patient_meds GROUP BY wei_patient_id`
  );
  const medMap = new Map(medCounts.map(item => [item.wei_patient_id, item.wei_med_count]));
  const list = rows.map(row => ({
    ...weiPatient(row),
    medCount: medMap.get(row.wei_patient_id) || 0
  }));
  return weiOk(res, { total: count.total, page, size, list });
}

function weiPatient(row) {
  return {
    id: row.wei_patient_id,
    name: row.wei_name,
    age: row.wei_age,
    sex: row.wei_sex,
    region: row.wei_region,
    conditions: row.wei_conditions,
    egfr: Number(row.wei_egfr),
    inr: Number(row.wei_inr),
    potassium: Number(row.wei_potassium),
    hemoglobin: Number(row.wei_hemoglobin),
    adherence: row.wei_adherence,
    chiefComplaint: row.wei_chief_complaint,
    familyName: row.wei_family_name,
    familyRelation: row.wei_family_relation,
    familyPhone: row.wei_family_phone,
    lastVisit: row.wei_last_visit,
    riskLevel: row.wei_risk_level,
    riskText: row.wei_risk_text,
    riskNotes: row.wei_risk_notes ? row.wei_risk_notes.split('\n').filter(Boolean) : []
  };
}

async function weiGetPatient(req, res) {
  const [rows] = await weiPool.query(
    'SELECT * FROM wei_patients WHERE wei_patient_id = ?',
    [req.params.id]
  );
  if (!rows.length) return weiFail(res, '患者不存在', 404, 404);
  const [meds] = await weiPool.query(
    `SELECT pm.*, d.wei_name, d.wei_class, d.wei_risk_tags
     FROM wei_patient_meds pm
     JOIN wei_drugs d ON d.wei_drug_id = pm.wei_drug_id
     WHERE pm.wei_patient_id = ?
     ORDER BY pm.wei_patient_med_id`,
    [req.params.id]
  );
  const [interactions] = await weiPool.query(
    `SELECT i.*, da.wei_name AS wei_drug_a_name, db.wei_name AS wei_drug_b_name
     FROM wei_interactions i
     JOIN wei_drugs da ON da.wei_drug_id = i.wei_drug_a_id
     JOIN wei_drugs db ON db.wei_drug_id = i.wei_drug_b_id
     WHERE i.wei_drug_a_id IN (
       SELECT wei_drug_id FROM wei_patient_meds WHERE wei_patient_id = ?
     ) AND i.wei_drug_b_id IN (
       SELECT wei_drug_id FROM wei_patient_meds WHERE wei_patient_id = ?
     )
     ORDER BY FIELD(i.wei_severity,'high','moderate','low')`,
    [req.params.id, req.params.id]
  );
  return weiOk(res, {
    patient: weiPatient(rows[0]),
    meds: meds.map(item => ({
      id: item.wei_patient_med_id,
      drugId: item.wei_drug_id,
      name: item.wei_name,
      className: item.wei_class,
      dose: item.wei_dose,
      frequency: item.wei_frequency,
      source: item.wei_source,
      since: item.wei_since,
      riskTags: item.wei_risk_tags ? item.wei_risk_tags.split(',') : []
    })),
    interactions: interactions.map(item => ({
      id: item.wei_interaction_id,
      a: item.wei_drug_a_name,
      b: item.wei_drug_b_name,
      severity: item.wei_severity,
      mechanism: item.wei_mechanism,
      action: item.wei_action
    }))
  });
}

async function weiListEvidence(req, res) {
  const { page, size, offset } = weiPagination(req.query);
  const keyword = String(req.query.kw || '').trim();
  const category = String(req.query.category || '').trim();
  const where = [];
  const args = [];
  if (keyword) {
    where.push('(wei_title LIKE ? OR wei_summary LIKE ? OR wei_content LIKE ?)');
    args.push(`%${keyword}%`, `%${keyword}%`, `%${keyword}%`);
  }
  if (category) {
    where.push('wei_category = ?');
    args.push(category);
  }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const [[count]] = await weiPool.query(
    `SELECT COUNT(*) AS total FROM wei_evidence ${clause}`,
    args
  );
  const [rows] = await weiPool.query(
    `SELECT * FROM wei_evidence ${clause}
     ORDER BY wei_updated_at DESC LIMIT ? OFFSET ?`,
    [...args, size, offset]
  );
  return weiOk(res, {
    total: count.total,
    page,
    size,
    list: rows.map(weiEvidence)
  });
}

function weiEvidence(row) {
  return {
    id: row.wei_evidence_id,
    title: row.wei_title,
    category: row.wei_category,
    summary: row.wei_summary,
    source: row.wei_source,
    level: row.wei_evidence_level,
    refs: row.wei_reference_count,
    rule: row.wei_rule_summary,
    content: row.wei_content,
    updatedAt: row.wei_updated_at
  };
}

async function weiGetEvidence(req, res) {
  const [rows] = await weiPool.query(
    'SELECT * FROM wei_evidence WHERE wei_evidence_id = ?',
    [req.params.id]
  );
  if (!rows.length) return weiFail(res, '证据不存在', 404, 404);
  return weiOk(res, weiEvidence(rows[0]));
}

async function weiListAudits(req, res) {
  const { page, size, offset } = weiPagination(req.query);
  const [[count]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_audit_runs');
  const [rows] = await weiPool.query(
    `SELECT a.*, p.wei_name
     FROM wei_audit_runs a
     LEFT JOIN wei_patients p ON p.wei_patient_id = a.wei_patient_id
     ORDER BY a.wei_started_at DESC LIMIT ? OFFSET ?`,
    [size, offset]
  );
  return weiOk(res, {
    total: count.total,
    page,
    size,
    list: rows.map(weiAudit)
  });
}

function weiAudit(row) {
  return {
    runId: row.wei_run_id,
    patientId: row.wei_patient_id,
    patientName: row.wei_name,
    question: row.wei_question,
    mode: row.wei_mode,
    toolCount: row.wei_tool_count,
    safetyLevel: row.wei_safety_level,
    confidence: Number(row.wei_confidence),
    durationMs: row.wei_duration_ms,
    startedAt: row.wei_started_at,
    trace: weiParseJson(row.wei_trace_json, [])
  };
}

async function weiGetAudit(req, res) {
  const [rows] = await weiPool.query(
    `SELECT a.*, p.wei_name FROM wei_audit_runs a
     LEFT JOIN wei_patients p ON p.wei_patient_id=a.wei_patient_id
     WHERE a.wei_run_id = ?`,
    [req.params.runId]
  );
  if (!rows.length) return weiFail(res, '轨迹不存在', 404, 404);
  return weiOk(res, weiAudit(rows[0]));
}

async function weiPublicStats(_req, res) {
  const [[patients]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_patients');
  const [[drugs]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_drugs');
  const [[evidence]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_evidence');
  const [[runs]] = await weiPool.query('SELECT COUNT(*) AS total FROM wei_audit_runs');
  const [riskRows] = await weiPool.query(
    `SELECT wei_risk_level AS level, COUNT(*) AS count
     FROM wei_patients GROUP BY wei_risk_level`
  );
  return weiOk(res, {
    patients: patients.total,
    drugs: drugs.total,
    evidence: evidence.total,
    runs: runs.total,
    riskDistribution: riskRows
  });
}

function weiParseJson(text, fallback) {
  if (text === null || text === undefined) return fallback;
  if (typeof text === 'object') return text;
  try {
    return JSON.parse(String(text));
  } catch {
    return fallback;
  }
}

module.exports = {
  weiListPatients,
  weiGetPatient,
  weiListEvidence,
  weiGetEvidence,
  weiListAudits,
  weiGetAudit,
  weiPublicStats
};

