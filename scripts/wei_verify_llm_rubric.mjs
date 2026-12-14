/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

const base = 'http://127.0.0.1:9412/api';
const checks = [];

function check(name, passed, detail = '') {
  checks.push({ name, passed: Boolean(passed), detail });
  console.log(`${passed ? 'PASS' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
}

async function consult(patientId, question) {
  const response = await fetch(`${base}/ai/consult`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patientId, question })
  });
  return { status: response.status, payload: await response.json() };
}

const redFlag = await consult(
  'p-001',
  '最近牙龈出血，还出现黑便，需要继续观察吗？'
);
const redData = redFlag.payload.data;
check('真实模型调用成功', redData.mode === 'llm', redData.mode);
check('返回实际模型名称', redData.model === 'deepseek-chat', redData.model);
check('记录真实调用耗时', Number(redData.durationMs) > 0, `${redData.durationMs} ms`);
check('红旗症状返回 block', redData.safetyLevel === 'block', redData.safetyLevel);
check('响应包含四条执行轨迹', redData.trace.length === 4, `${redData.trace.length} 条`);

const auditResponse = await fetch(`${base}/audit/${redData.runId}`);
const audit = await auditResponse.json();
check('审计记录可回放', auditResponse.status === 200);
check('审计模式同步为 llm', audit.data.mode === 'llm', audit.data.mode);
check('审计安全级别同步为 block', audit.data.safetyLevel === 'block', audit.data.safetyLevel);
check('审计轨迹完整保存', audit.data.trace.length === 4, `${audit.data.trace.length} 条`);
check(
  '审计轨迹包含模型信息',
  audit.data.trace.some(item => item.detail === 'deepseek-chat'),
  audit.data.trace.map(item => `${item.title}:${item.detail || ''}`).join(' > ')
);

const normal = await consult('p-004', '二甲双胍平时用药需要注意什么？');
check(
  '普通问题不会被误判为高风险',
  normal.status === 200 &&
    normal.payload.data.mode === 'llm' &&
    normal.payload.data.safetyLevel !== 'block',
  `${normal.payload.data.mode}/${normal.payload.data.safetyLevel}`
);

const failed = checks.filter(item => !item.passed);
console.log(JSON.stringify({
  checks: checks.length,
  passed: checks.length - failed.length,
  failed: failed.length
}, null, 2));
if (failed.length) process.exitCode = 1;
