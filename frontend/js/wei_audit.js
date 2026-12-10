/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiAuditState = { page: 1, size: 8 };

document.addEventListener('DOMContentLoaded', () => loadAudit());

async function loadAudit() {
  try {
    const [data, stats] = await Promise.all([
      Wei.api(`/audit?page=${weiAuditState.page}&size=${weiAuditState.size}`),
      Wei.api('/stats/public')
    ]);
    const block = data.list.filter(item => item.safetyLevel === 'block').length;
    const notice = data.list.filter(item => item.safetyLevel === 'notice').length;
    const avg = data.list.length ? data.list.reduce((sum, item) => sum + item.confidence, 0) / data.list.length : 0;
    document.querySelector('#audit-metrics').innerHTML = [
      ['审计条目', stats.runs], ['触发转诊', block], ['需要提示', notice], ['平均置信度', avg.toFixed(2)]
    ].map(([label, value]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value">${value}</div><div class="tiny muted mt-4">来自审计接口</div></div>`).join('');
    document.querySelector('#audit-list').innerHTML = data.list.map(item => `
      <tr>
        <td class="mono">${Wei.escape(String(item.startedAt).replace('T', ' ').slice(5, 16))}</td>
        <td>${Wei.escape(item.patientName || item.patientId)}</td>
        <td>${Wei.escape(item.question)}</td>
        <td><span class="tag">${Wei.escape(item.mode)}</span></td>
        <td class="mono">${item.toolCount} 次</td>
        <td>${Wei.riskBadge(item.safetyLevel, item.safetyLevel)}</td>
        <td class="mono">${item.confidence.toFixed(2)}</td>
        <td><a class="text-btn" href="audit-detail.html?runId=${encodeURIComponent(item.runId)}">查看</a></td>
      </tr>`).join('');
    renderPagination(data);
  } catch (error) {
    document.querySelector('#audit-list').innerHTML = `<tr><td colspan="8">${Wei.escape(error.message)}</td></tr>`;
  }
}

function renderPagination(data) {
  const totalPages = Math.max(1, Math.ceil(data.total / data.size));
  document.querySelector('#audit-pagination').innerHTML = `<span class="tiny muted" style="margin-right:auto">第 ${data.page} 页，共 ${totalPages} 页</span>${Array.from({ length: totalPages }, (_, i) => `<button class="page-btn ${i + 1 === data.page ? 'active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
  document.querySelectorAll('#audit-pagination [data-page]').forEach(button => {
    button.addEventListener('click', () => {
      weiAuditState.page = Number(button.dataset.page);
      loadAudit();
    });
  });
}

