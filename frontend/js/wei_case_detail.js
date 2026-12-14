/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const id = Wei.query().get('id');
  const root = document.querySelector('#wei-detail-root');
  if (!id) {
    root.innerHTML = '<div class="wei-empty-block">缺少患者 id，请从随访名单进入详情页。</div>';
    return;
  }
  try {
    const data = await Wei.api(`/patients/${encodeURIComponent(id)}`);
    const p = data.patient;
    document.title = `${p.name} · 患者详情`;
    document.querySelector('#wei-crumb-name').textContent = p.name;
    root.innerHTML = `
      <section class="wei-patient-hero">
        <div class="wei-patient-card">
          <div class="wei-patient-head"><span class="wei-avatar wei-avatar-lg">${Wei.escape(p.name.slice(0, 1))}</span><div style="flex:1">
            <div class="wei-row-between"><div><div class="wei-row"><h1 class="wei-page-title">${Wei.escape(p.name)}</h1>${Wei.riskBadge(p.riskLevel, p.riskText, true)}</div><div class="wei-small wei-muted wei-mt-4">${p.sex} · ${p.age} 岁 · ${Wei.escape(p.region)}</div></div><a class="wei-btn wei-btn-primary" href="consult.html?id=${encodeURIComponent(p.id)}">${Wei.icon('stethoscope')}进入智能诊台</a></div>
          </div></div>
          <div class="wei-callout ${p.riskLevel === 'block' ? '' : 'wei-amber'} wei-mt-20"><div class="wei-h4">主诉与近期问题</div><p class="wei-small wei-ink-soft wei-mt-4">${Wei.escape(p.chiefComplaint)}</p></div>
        </div>
        <div class="wei-patient-card"><div class="wei-row-between"><div class="wei-h3">关键指标</div><span class="wei-tiny wei-muted">最近更新 ${Wei.date(p.lastVisit)}</span></div><div class="wei-labs">
          ${weiLab('eGFR', p.egfr, p.egfr < 60 ? '低于参考' : '正常')}
          ${weiLab('INR', p.inr, p.inr > 3 ? '高于参考' : '正常')}
          ${weiLab('血钾', p.potassium, p.potassium > 5.1 ? '偏高' : '正常')}
          ${weiLab('血红蛋白', p.hemoglobin, p.hemoglobin < 110 ? '偏低' : '正常')}
        </div><div class="wei-row-between wei-mt-16"><span class="wei-tiny wei-muted">服药依从性</span><strong class="wei-mono">${p.adherence}%</strong></div><div class="wei-bar wei-mt-8"><span class="${p.adherence < 70 ? 'wei-amber' : ''}" style="width:${p.adherence}%"></span></div><div class="wei-small wei-muted wei-mt-8">${Wei.escape(p.familyName || '未登记')} · ${Wei.escape(p.familyRelation || '家属')} · ${Wei.escape(p.familyPhone || '')}</div></div>
      </section>
      <section class="wei-detail-grid">
        <div class="wei-panel"><div class="wei-panel-head"><div><div class="wei-h3">在用药清单</div><div class="wei-tiny wei-muted wei-mt-4">${data.meds.length} 种药物</div></div></div><div class="wei-panel-body">${data.meds.map(med => `<div class="wei-med-row"><div><div class="wei-h4">${Wei.escape(med.name)}</div><div class="wei-tiny wei-muted wei-mt-4">${Wei.escape(med.dose)} · ${Wei.escape(med.frequency)}</div></div><span class="wei-tag">${Wei.escape(med.source)}</span></div>`).join('')}</div></div>
        <div class="wei-panel"><div class="wei-panel-head"><div><div class="wei-h3">相互作用核查</div><div class="wei-tiny wei-muted wei-mt-4">规则引擎两两分析</div></div>${Wei.riskBadge('block', `${data.interactions.filter(item => item.severity === 'high').length} 项高危`)}</div><div class="wei-panel-body">${data.interactions.length ? data.interactions.map(item => `<div class="wei-interaction"><span class="wei-risk-icon ${item.severity === 'high' ? '' : 'wei-notice'}">${Wei.icon('warning', 'icon-sm')}</span><div><div class="wei-h4">${Wei.escape(item.a)} + ${Wei.escape(item.b)}</div><div class="wei-tiny wei-muted wei-mt-4">${Wei.escape(item.mechanism)}</div></div><span class="wei-risk-badge ${item.severity === 'high' ? 'wei-block' : 'wei-notice'}">${item.severity === 'high' ? '高危' : '中危'}</span></div>`).join('') : '<p class="wei-small wei-muted">当前规则库未命中相互作用。</p>'}</div></div>
        <div class="wei-stack-12"><div class="wei-panel"><div class="wei-panel-head"><div class="wei-h3">风险摘要</div></div><div class="wei-panel-body wei-stack-8">${p.riskNotes.map((note, index) => `<div class="wei-row wei-small wei-ink-soft"><span class="wei-risk-icon ${index > 1 ? 'wei-notice' : ''}">${Wei.icon(index > 1 ? 'clock' : 'warning', 'icon-sm')}</span>${Wei.escape(note)}</div>`).join('')}</div></div><div class="wei-callout wei-green"><div class="wei-h4">下一步建议</div><p class="wei-tiny wei-ink-soft wei-mt-4">进入智能诊台，结合主诉生成安全提示并保存审计轨迹。</p><a class="wei-btn wei-btn-primary wei-btn-sm wei-mt-12" href="consult.html?id=${encodeURIComponent(p.id)}">开始分析 ${Wei.icon('arrow', 'icon-sm')}</a></div><div class="wei-panel wei-card-pad"><div class="wei-row-between"><div class="wei-h4">关联证据</div><a class="wei-text-btn" href="evidence.html">查看全部</a></div><div class="wei-stack-8 wei-mt-12"><a class="wei-row-between" href="evidence-detail.html?id=ev-001"><span class="wei-tiny wei-ink-soft">抗凝、抗血小板与 NSAID 的三重出血风险</span>${Wei.icon('chevron', 'icon-sm')}</a><a class="wei-row-between" href="evidence-detail.html?id=ev-002"><span class="wei-tiny wei-ink-soft">eGFR 下降患者的止痛药选择与监测</span>${Wei.icon('chevron', 'icon-sm')}</a></div></div></div>
      </section>`;
  } catch (error) {
    root.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }
});

function weiLab(name, value, status) {
  return `<div class="wei-lab"><div class="wei-lab-name">${name}</div><div class="wei-lab-value">${value}</div><div class="wei-lab-status ${status === '正常' ? 'wei-green' : ''}">${status}</div></div>`;
}

