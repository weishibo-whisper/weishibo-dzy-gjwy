/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  const runId = Wei.query().get('runId');
  const holder = document.querySelector('#audit-detail');
  if (!runId) {
    holder.innerHTML = '<div class="empty-block">缺少运行编号 runId。</div>';
    return;
  }
  try {
    const item = await Wei.api(`/audit/${encodeURIComponent(runId)}`);
    document.title = `${item.runId} · 轨迹回放`;
    document.querySelector('#audit-crumb').textContent = item.runId;
    holder.innerHTML = `
      <div class="page-head"><div><h1 class="page-title">运行轨迹回放</h1><p class="page-desc">查看模型计划、工具调用、检索结果与安全守门动作。</p></div>${Wei.riskBadge(item.safetyLevel, item.safetyLevel)}</div>
      <div class="metrics-grid">${[['运行编号', item.runId], ['总耗时', `${item.durationMs} ms`], ['工具调用', `${item.toolCount} 次`], ['置信度', item.confidence.toFixed(2)]].map(([label, value]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value" style="font-size:17px">${Wei.escape(value)}</div></div>`).join('')}</div>
      <div class="trace-layout"><div class="trace-timeline"><div class="row-between"><div class="h3">执行时间线</div><span class="tiny muted">${Wei.date(item.startedAt)}</span></div><div class="mt-16">${(item.trace || []).map(step => `<div class="tool-row"><span class="tool-status">${Wei.icon('check', 'icon-sm')}</span><div><div class="h4">${Wei.escape(step.title)}</div><div class="tiny muted mt-4">${Wei.escape(step.detail || '')}</div></div><span class="mono small">完成</span><span class="tiny muted">${Wei.escape(step.status || '')}</span></div>`).join('') || '<p class="small muted">暂无详细步骤。</p>'}</div></div><div class="stack-12"><div class="panel card-pad"><div class="h3">本次问题</div><p class="small ink-soft mt-8">${Wei.escape(item.question)}</p><div class="callout ${item.safetyLevel === 'block' ? '' : 'amber'} mt-12"><div class="h4">${item.safetyLevel === 'block' ? '已触发优先转诊' : '需要人工复核'}</div><p class="tiny ink-soft mt-4">该轨迹用于课程演示，不替代医务人员判断。</p></div></div><a class="btn btn-primary" href="audit.html">${Wei.icon('back')}返回审计列表</a></div></div>`;
  } catch (error) {
    holder.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }
});

