/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const id = Wei.query().get('id');
  const holder = document.querySelector('#evidence-detail');
  if (!id) {
    holder.innerHTML = '<div class="empty-block">缺少证据 id，请从循证依据页面进入。</div>';
    return;
  }
  try {
    const item = await Wei.api(`/evidence/${encodeURIComponent(id)}`);
    document.title = `${item.title} · 证据详情`;
    document.querySelector('#evidence-crumb').textContent = item.title;
    holder.innerHTML = `
      <div class="article-layout"><article class="article"><span class="risk-badge ok">${Wei.icon('book', 'icon-sm')}${Wei.escape(item.category)}</span><h1>${Wei.escape(item.title)}</h1><p>${Wei.escape(item.summary)}</p><div class="meta-grid"><div class="meta-cell"><div class="tiny muted">来源</div><div class="small mt-4">${Wei.escape(item.source)}</div></div><div class="meta-cell"><div class="tiny muted">证据等级</div><div class="small mt-4">${Wei.escape(item.level)}</div></div><div class="meta-cell"><div class="tiny muted">最近更新</div><div class="small mt-4">${Wei.date(item.updatedAt)}</div></div></div>${item.content.split('\n').filter(Boolean).map(paragraph => `<p>${Wei.escape(paragraph)}</p>`).join('')}<h2>关联规则</h2><div class="callout amber"><div class="h4">${Wei.escape(item.rule || '无')}</div><p class="tiny ink-soft mt-4">该规则用于智能诊台的风险提示，最终结论需结合患者档案与医生复核。</p></div></article><aside class="stack-12"><div class="panel card-pad"><div class="h4">证据信息</div><div class="summary-metric"><span class="small muted">引用数量</span><strong class="mono">${item.refs}</strong></div><div class="summary-metric"><span class="small muted">证据等级</span><strong>${Wei.escape(item.level)}</strong></div><div class="summary-metric"><span class="small muted">更新时间</span><strong class="small">${Wei.date(item.updatedAt)}</strong></div></div><a class="btn btn-primary" href="consult.html?id=p-001">${Wei.icon('stethoscope')}在智能诊台查看</a></aside></div>`;
  } catch (error) {
    holder.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }
});

