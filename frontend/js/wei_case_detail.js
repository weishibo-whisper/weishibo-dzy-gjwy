/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const id = Wei.query().get('id');
  const root = document.querySelector('#detail-root');
  if (!id) {
    root.innerHTML = '<div class="empty-block">缺少患者 id，请从随访名单进入详情页。</div>';
    return;
  }
  try {
    const data = await Wei.api(`/patients/${encodeURIComponent(id)}`);
    const p = data.patient;
    document.title = `${p.name} · 患者详情`;
    document.querySelector('#crumb-name').textContent = p.name;
    root.innerHTML = `
      <section class="patient-hero">
        <div class="patient-card">
          <div class="patient-head"><span class="avatar avatar-lg">${Wei.escape(p.name.slice(0, 1))}</span><div style="flex:1">
            <div class="row-between"><div><div class="row"><h1 class="page-title">${Wei.escape(p.name)}</h1>${Wei.riskBadge(p.riskLevel, p.riskText)}</div><div class="small muted mt-4">${p.sex} · ${p.age} 岁 · ${Wei.escape(p.region)}</div></div><a class="btn btn-primary" href="consult.html?id=${encodeURIComponent(p.id)}">${Wei.icon('stethoscope')}进入智能诊台</a></div>
          </div></div>
          <div class="callout ${p.riskLevel === 'block' ? '' : 'amber'} mt-20"><div class="h4">主诉与近期问题</div><p class="small ink-soft mt-4">${Wei.escape(p.chiefComplaint)}</p></div>
        </div>
        <div class="patient-card"><div class="row-between"><div class="h3">关键指标</div><span class="tiny muted">最近更新 ${Wei.date(p.lastVisit)}</span></div><div class="labs">
          ${lab('eGFR', p.egfr, p.egfr < 60 ? '低于参考' : '正常')}
          ${lab('INR', p.inr, p.inr > 3 ? '高于参考' : '正常')}
          ${lab('血钾', p.potassium, p.potassium > 5.1 ? '偏高' : '正常')}
          ${lab('血红蛋白', p.hemoglobin, p.hemoglobin < 110 ? '偏低' : '正常')}
        </div><div class="row-between mt-16"><span class="tiny muted">服药依从性</span><strong class="mono">${p.adherence}%</strong></div><div class="bar mt-8"><span class="${p.adherence < 70 ? 'amber' : ''}" style="width:${p.adherence}%"></span></div><div class="small muted mt-8">${Wei.escape(p.familyName || '未登记')} · ${Wei.escape(p.familyRelation || '家属')} · ${Wei.escape(p.familyPhone || '')}</div></div>
      </section>
      <section class="detail-grid">
        <div class="panel"><div class="panel-head"><div><div class="h3">在用药清单</div><div class="tiny muted mt-4">${data.meds.length} 种药物</div></div></div><div class="panel-body">${data.meds.map(med => `<div class="med-row"><div><div class="h4">${Wei.escape(med.name)}</div><div class="tiny muted mt-4">${Wei.escape(med.dose)} · ${Wei.escape(med.frequency)}</div></div><span class="tag">${Wei.escape(med.source)}</span></div>`).join('')}</div></div>
        <div class="panel"><div class="panel-head"><div><div class="h3">相互作用核查</div><div class="tiny muted mt-4">规则引擎两两分析</div></div>${Wei.riskBadge('block', `${data.interactions.filter(item => item.severity === 'high').length} 项高危`)}</div><div class="panel-body">${data.interactions.length ? data.interactions.map(item => `<div class="interaction"><span class="risk-icon ${item.severity === 'high' ? '' : 'notice'}">${Wei.icon('warning', 'icon-sm')}</span><div><div class="h4">${Wei.escape(item.a)} + ${Wei.escape(item.b)}</div><div class="tiny muted mt-4">${Wei.escape(item.mechanism)}</div></div><span class="risk-badge ${item.severity === 'high' ? 'block' : 'notice'}">${item.severity === 'high' ? '高危' : '中危'}</span></div>`).join('') : '<p class="small muted">当前规则库未命中相互作用。</p>'}</div></div>
        <div class="stack-12"><div class="panel"><div class="panel-head"><div class="h3">风险摘要</div></div><div class="panel-body stack-8">${p.riskNotes.map((note, index) => `<div class="row small ink-soft"><span class="risk-icon ${index > 1 ? 'notice' : ''}">${Wei.icon(index > 1 ? 'clock' : 'warning', 'icon-sm')}</span>${Wei.escape(note)}</div>`).join('')}</div></div><div class="callout green"><div class="h4">下一步建议</div><p class="tiny ink-soft mt-4">进入智能诊台，结合主诉生成安全提示并保存审计轨迹。</p><a class="btn btn-primary btn-sm mt-12" href="consult.html?id=${encodeURIComponent(p.id)}">开始分析 ${Wei.icon('arrow', 'icon-sm')}</a></div><div class="panel card-pad"><div class="row-between"><div class="h4">关联证据</div><a class="text-btn" href="evidence.html">查看全部</a></div><div class="stack-8 mt-12"><a class="row-between" href="evidence-detail.html?id=ev-001"><span class="tiny ink-soft">抗凝、抗血小板与 NSAID 的三重出血风险</span>${Wei.icon('chevron', 'icon-sm')}</a><a class="row-between" href="evidence-detail.html?id=ev-002"><span class="tiny ink-soft">eGFR 下降患者的止痛药选择与监测</span>${Wei.icon('chevron', 'icon-sm')}</a></div></div></div>
      </section>`;
  } catch (error) {
    root.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }
});

function lab(name, value, status) {
  return `<div class="lab"><div class="lab-name">${name}</div><div class="lab-value">${value}</div><div class="lab-status ${status === '正常' ? 'green' : ''}">${status}</div></div>`;
}

