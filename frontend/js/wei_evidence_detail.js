/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const id = Wei.query().get('id');
  const holder = document.querySelector('#wei-evidence-detail');
  if (!id) {
    holder.innerHTML = '<div class="wei-empty-block">缺少证据 id，请从循证依据页面进入。</div>';
    return;
  }
  try {
    const item = await Wei.api(`/evidence/${encodeURIComponent(id)}`);
    document.title = `${item.title} · 证据详情`;
    document.querySelector('#wei-evidence-crumb').textContent = item.title;
    holder.innerHTML = `
      <div class="wei-article-layout"><article class="wei-article"><span class="wei-risk-badge wei-ok">${Wei.icon('book', 'icon-sm')}${Wei.escape(item.category)}</span><h1>${Wei.escape(item.title)}</h1><p>${Wei.escape(item.summary)}</p><div class="wei-meta-grid"><div class="wei-meta-cell"><div class="wei-tiny wei-muted">来源</div><div class="wei-small wei-mt-4">${Wei.escape(item.source)}</div></div><div class="wei-meta-cell"><div class="wei-tiny wei-muted">证据等级</div><div class="wei-small wei-mt-4">${Wei.escape(item.level)}</div></div><div class="wei-meta-cell"><div class="wei-tiny wei-muted">最近更新</div><div class="wei-small wei-mt-4">${Wei.date(item.updatedAt)}</div></div></div>${item.content.split('\n').filter(Boolean).map(paragraph => `<p>${Wei.escape(paragraph)}</p>`).join('')}<h2>关联规则</h2><div class="wei-callout wei-amber"><div class="wei-h4">${Wei.escape(item.rule || '无')}</div><p class="wei-tiny wei-ink-soft wei-mt-4">该规则用于智能诊台的风险提示，最终结论需结合患者档案与医生复核。</p></div></article><aside class="wei-stack-12"><div class="wei-panel wei-card-pad"><div class="wei-h4">证据信息</div><div class="wei-summary-metric"><span class="wei-small wei-muted">引用数量</span><strong class="wei-mono">${item.refs}</strong></div><div class="wei-summary-metric"><span class="wei-small wei-muted">证据等级</span><strong>${Wei.escape(item.level)}</strong></div><div class="wei-summary-metric"><span class="wei-small wei-muted">更新时间</span><strong class="wei-small">${Wei.date(item.updatedAt)}</strong></div></div><a class="wei-btn wei-btn-primary" href="consult.html?id=p-001">${Wei.icon('stethoscope')}在智能诊台查看</a></aside></div>`;
  } catch (error) {
    holder.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }
});

