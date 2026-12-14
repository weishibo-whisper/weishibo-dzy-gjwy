/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const { weiPool } = require('../config/wei_db');
const { weiOk, weiFail } = require('../utils');

const weiRedFlags = [
  { keywords: ['黑便', '大便发黑', '牙龈出血', '呕血', '便血'], title: '疑似消化道出血', action: '请尽快线下就医，并携带全部药盒和化验单。' },
  { keywords: ['胸痛', '呼吸困难'], title: '高风险急症信号', action: '如持续胸痛或呼吸困难，请立即联系急诊。' },
  { keywords: ['意识模糊', '叫不醒', '抽搐'], title: '意识异常', action: '请立即寻求现场急救，不要仅进行线上观察。' }
];

function weiBuildRuleAnswer(patient, question, meds, interactions) {
  const redFlag = weiRedFlags.find(rule => rule.keywords.some(word => question.includes(word)));
  const highInteractions = interactions.filter(item => item.wei_severity === 'high');
  const summary = highInteractions.length
    ? `发现 ${highInteractions.length} 组高风险药物组合。`
    : '当前规则库未发现明确的高风险组合。';
  if (redFlag) {
    return `检测到「${redFlag.title}」。${redFlag.action}\n\n${summary}\n\n以上为课程演示结果，不替代医生诊断。`;
  }
  return `已核对 ${patient.wei_name} 的 ${meds.length} 种在用药。${summary}\n\n建议携带完整药盒和最近化验单，由医生结合症状复核。以上结果仅用于课程演示。`;
}

async function weiConsult(req, res) {
  const weiStartedAt = Date.now();
  const { patientId = 'p-001', question = '' } = req.body;
  if (!question.trim()) return weiFail(res, '请输入用药问题');
  const [patients] = await weiPool.query(
    'SELECT * FROM wei_patients WHERE wei_patient_id=?',
    [patientId]
  );
  if (!patients.length) return weiFail(res, '患者不存在', 404, 404);
  const [meds] = await weiPool.query(
    'SELECT wei_drug_id, wei_dose, wei_frequency FROM wei_patient_meds WHERE wei_patient_id=?',
    [patientId]
  );
  const ids = meds.map(item => item.wei_drug_id);
  let interactions = [];
  if (ids.length) {
    [interactions] = await weiPool.query(
      `SELECT * FROM wei_interactions
       WHERE wei_drug_a_id IN (?) AND wei_drug_b_id IN (?)`,
      [ids, ids]
    );
  }
  const redFlag = weiRedFlags.find(rule => rule.keywords.some(word => question.includes(word)));
  let answer = weiBuildRuleAnswer(patients[0], question, meds, interactions);
  let mode = 'mock';
  let model = '规则引擎';
  if (process.env.LLM_API_KEY && process.env.LLM_BASE_URL && process.env.LLM_MODEL) {
    try {
      const response = await fetch(`${process.env.LLM_BASE_URL.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        signal: AbortSignal.timeout(15000),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.LLM_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.LLM_MODEL,
          temperature: 0.2,
          messages: [
            {
              role: 'system',
              content: '你是基层用药安全演示助手。不得诊断疾病或给出具体处方剂量。出现红旗症状必须建议立即线下就医。回答控制在 300 字内。'
            },
            {
              role: 'user',
              content: `患者：${patients[0].wei_name}，${patients[0].wei_age}岁。诊断：${patients[0].wei_conditions}。用药：${JSON.stringify(meds)}。问题：${question}。规则提示：${answer}`
            }
          ]
        })
      });
      if (response.ok) {
        const data = await response.json();
        const content = String(data.choices?.[0]?.message?.content || '').trim();
        if (content) {
          answer = content;
          mode = 'llm';
          model = process.env.LLM_MODEL;
        }
      }
    } catch {
      mode = 'mock';
      model = '规则引擎';
    }
  }
  const runId = `wei_run_${Date.now()}`;
  const highInteractionCount = interactions.filter(
    item => item.wei_severity === 'high'
  ).length;
  const safetyLevel = redFlag
    ? 'block'
    : highInteractionCount
      ? 'notice'
      : 'ok';
  const durationMs = Math.max(1, Date.now() - weiStartedAt);
  const confidence = redFlag
    ? mode === 'llm' ? 0.98 : 0.95
    : mode === 'llm' ? 0.91 : 0.84;
  const trace = [
    { title: '载入患者档案', status: 'done', detail: patients[0].wei_name },
    {
      title: '核查药物相互作用',
      status: 'done',
      detail: `${interactions.length} 组，高风险 ${highInteractionCount} 组`
    },
    {
      title: mode === 'llm' ? '调用大模型' : '规则引擎降级',
      status: 'done',
      detail: model
    },
    { title: '安全守门', status: 'done', detail: safetyLevel }
  ];
  await weiPool.query(
    `INSERT INTO wei_audit_runs
     (wei_run_id, wei_patient_id, wei_question, wei_mode, wei_tool_count,
      wei_safety_level, wei_confidence, wei_duration_ms, wei_trace_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [runId, patientId, question, mode, trace.length, safetyLevel, confidence, durationMs, JSON.stringify(trace)]
  );
  await weiPool.query(
    `INSERT INTO wei_consultations
     (wei_patient_id, wei_question, wei_answer, wei_safety_level, wei_mode, wei_run_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [patientId, question, answer, safetyLevel, mode, runId]
  );
  return weiOk(res, {
    runId,
    mode,
    model,
    safetyLevel,
    durationMs,
    answer,
    interactions,
    trace
  });
}

module.exports = { weiConsult };

