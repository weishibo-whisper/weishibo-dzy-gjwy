/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const patientId = Wei.query().get('id') || 'p-001';
  const patientHolder = document.querySelector('#wei-consult-patient');
  document.querySelector('#wei-patient-link').href = `case-detail.html?id=${encodeURIComponent(patientId)}`;
  document.querySelector('#wei-consult-back').href = `case-detail.html?id=${encodeURIComponent(patientId)}`;

  try {
    const data = await Wei.api(`/patients/${encodeURIComponent(patientId)}`);
    const p = data.patient;
    patientHolder.innerHTML = `
      <div class="wei-row"><span class="wei-avatar">${Wei.escape(p.name.slice(0, 1))}</span><div><div class="wei-patient-name">${Wei.escape(p.name)}</div><div class="wei-patient-meta">${p.age} 岁 · ${p.sex}</div></div></div>
      <div class="wei-divider wei-mt-16"></div><div class="wei-tiny wei-muted wei-mt-12">诊断</div><p class="wei-small wei-ink-soft wei-mt-4">${Wei.escape(p.conditions)}</p>
      <div class="wei-labs" style="grid-template-columns:1fr 1fr"><div class="wei-lab"><div class="wei-lab-name">eGFR</div><div class="wei-lab-value">${p.egfr}</div></div><div class="wei-lab"><div class="wei-lab-name">INR</div><div class="wei-lab-value">${p.inr}</div></div></div>
      <div class="wei-tiny wei-muted wei-mt-16">在用药</div><div class="wei-stack-8 wei-mt-8">${data.meds.slice(0, 7).map(med => `<div class="wei-row-between"><span class="wei-small">${Wei.escape(med.name)}</span><span class="wei-tiny wei-muted">${Wei.escape(med.dose)}</span></div>`).join('')}</div>`;
    document.querySelector('#wei-consult-risk').innerHTML = data.interactions.length
      ? data.interactions.slice(0, 6).map(item => `<div class="wei-row-between" style="padding:7px 0"><span class="wei-small wei-ink-soft">${Wei.escape(item.a)} + ${Wei.escape(item.b)}</span>${Wei.riskBadge(item.severity === 'high' ? 'block' : 'notice', item.severity === 'high' ? '高危' : '中危')}</div>`).join('')
      : '<p class="wei-small wei-muted">当前规则库未命中相互作用。</p>';
  } catch (error) {
    patientHolder.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }

  const form = document.querySelector('#wei-consult-form');
  const input = document.querySelector('#wei-consult-input');
  const log = document.querySelector('#wei-chat-log');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    log.insertAdjacentHTML('beforeend', `<div class="wei-message wei-user">${Wei.escape(question)}</div>`);
    input.value = '';
    const loading = document.createElement('div');
    loading.className = 'wei-message wei-ai';
    loading.textContent = '正在核查患者用药与安全规则…';
    log.append(loading);
    log.scrollTop = log.scrollHeight;
    try {
      const data = await Wei.api('/ai/consult', { method: 'POST', body: { patientId, question } });
      loading.remove();
      log.insertAdjacentHTML('beforeend', `<div class="wei-message wei-ai">${Wei.escape(data.answer).replaceAll('\n', '<br>')}<div class="wei-row wei-mt-12">${Wei.riskBadge(data.safetyLevel, data.safetyLevel === 'block' ? '优先转诊' : data.safetyLevel === 'notice' ? '需关注' : '低风险', true)}<a class="wei-text-btn" href="audit-detail.html?runId=${encodeURIComponent(data.runId)}">查看轨迹</a></div></div>`);
      document.querySelector('#wei-consult-mode').textContent = data.mode === 'llm' ? 'LLM 已调用' : '规则引擎';
      log.scrollTop = log.scrollHeight;
    } catch (error) {
      loading.textContent = error.message;
      Wei.toast(error.message, 'error');
    }
  });
});

