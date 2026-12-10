/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const patientId = Wei.query().get('id') || 'p-001';
  const patientHolder = document.querySelector('#consult-patient');
  document.querySelector('#patient-link').href = `case-detail.html?id=${encodeURIComponent(patientId)}`;
  document.querySelector('#consult-back').href = `case-detail.html?id=${encodeURIComponent(patientId)}`;

  try {
    const data = await Wei.api(`/patients/${encodeURIComponent(patientId)}`);
    const p = data.patient;
    patientHolder.innerHTML = `
      <div class="row"><span class="avatar">${Wei.escape(p.name.slice(0, 1))}</span><div><div class="patient-name">${Wei.escape(p.name)}</div><div class="patient-meta">${p.age} 岁 · ${p.sex}</div></div></div>
      <div class="divider mt-16"></div><div class="tiny muted mt-12">诊断</div><p class="small ink-soft mt-4">${Wei.escape(p.conditions)}</p>
      <div class="labs" style="grid-template-columns:1fr 1fr"><div class="lab"><div class="lab-name">eGFR</div><div class="lab-value">${p.egfr}</div></div><div class="lab"><div class="lab-name">INR</div><div class="lab-value">${p.inr}</div></div></div>
      <div class="tiny muted mt-16">在用药</div><div class="stack-8 mt-8">${data.meds.slice(0, 7).map(med => `<div class="row-between"><span class="small">${Wei.escape(med.name)}</span><span class="tiny muted">${Wei.escape(med.dose)}</span></div>`).join('')}</div>`;
    document.querySelector('#consult-risk').innerHTML = data.interactions.length
      ? data.interactions.slice(0, 6).map(item => `<div class="row-between" style="padding:7px 0"><span class="small ink-soft">${Wei.escape(item.a)} + ${Wei.escape(item.b)}</span>${Wei.riskBadge(item.severity === 'high' ? 'block' : 'notice', item.severity === 'high' ? '高危' : '中危')}</div>`).join('')
      : '<p class="small muted">当前规则库未命中相互作用。</p>';
  } catch (error) {
    patientHolder.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }

  const form = document.querySelector('#consult-form');
  const input = document.querySelector('#consult-input');
  const log = document.querySelector('#chat-log');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    log.insertAdjacentHTML('beforeend', `<div class="message user">${Wei.escape(question)}</div>`);
    input.value = '';
    const loading = document.createElement('div');
    loading.className = 'message ai';
    loading.textContent = '正在核查患者用药与安全规则…';
    log.append(loading);
    log.scrollTop = log.scrollHeight;
    try {
      const data = await Wei.api('/ai/consult', { method: 'POST', body: { patientId, question } });
      loading.remove();
      log.insertAdjacentHTML('beforeend', `<div class="message ai">${Wei.escape(data.answer).replaceAll('\n', '<br>')}<div class="row mt-12">${Wei.riskBadge(data.safetyLevel, data.safetyLevel === 'block' ? '优先转诊' : data.safetyLevel === 'notice' ? '需关注' : '低风险')}<a class="text-btn" href="audit-detail.html?runId=${encodeURIComponent(data.runId)}">查看轨迹</a></div></div>`);
      document.querySelector('#consult-mode').textContent = data.mode === 'llm' ? 'LLM 已调用' : '规则引擎';
      log.scrollTop = log.scrollHeight;
    } catch (error) {
      loading.textContent = error.message;
      Wei.toast(error.message, 'error');
    }
  });
});

