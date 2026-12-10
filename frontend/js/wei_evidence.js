/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiEvidenceState = { page: 1, size: 8, kw: '', category: '' };

document.addEventListener('DOMContentLoaded', () => {
  loadEvidence();
  document.querySelectorAll('#evidence-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#evidence-tabs .tab').forEach(item => item.classList.remove('active'));
      tab.classList.add('active');
      weiEvidenceState.category = tab.dataset.category;
      weiEvidenceState.page = 1;
      loadEvidence();
    });
  });
  document.querySelector('#evidence-search-btn').addEventListener('click', search);
  document.querySelector('#evidence-search').addEventListener('keydown', event => {
    if (event.key === 'Enter') search();
  });
});

function search() {
  weiEvidenceState.kw = document.querySelector('#evidence-search').value.trim();
  weiEvidenceState.page = 1;
  loadEvidence();
}

async function loadEvidence() {
  const holder = document.querySelector('#evidence-list');
  holder.innerHTML = '<div class="loading-block">正在读取证据…</div>';
  try {
    const query = new URLSearchParams({
      page: weiEvidenceState.page,
      size: weiEvidenceState.size,
      kw: weiEvidenceState.kw,
      category: weiEvidenceState.category
    });
    const data = await Wei.api(`/evidence?${query}`);
    holder.className = 'evidence-list';
    holder.innerHTML = data.list.length ? data.list.map(item => `
      <a class="evidence-row" href="evidence-detail.html?id=${encodeURIComponent(item.id)}">
        <span class="evidence-category">${Wei.escape(item.category)}</span>
        <div><div class="evidence-title">${Wei.escape(item.title)}</div><div class="evidence-summary">${Wei.escape(item.summary)}</div></div>
        <span class="tag">${Wei.escape(item.source)}</span>
        <span class="risk-badge ok">${Wei.escape(item.level)}</span>
      </a>`).join('') : '<div class="empty-block">没有找到符合条件的证据。</div>';
    renderPagination(data);
  } catch (error) {
    holder.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }
}

function renderPagination(data) {
  const totalPages = Math.max(1, Math.ceil(data.total / data.size));
  document.querySelector('#evidence-pagination').innerHTML = `<span class="tiny muted" style="margin-right:auto">共 ${data.total} 条证据</span>${Array.from({ length: totalPages }, (_, i) => `<button class="page-btn ${i + 1 === data.page ? 'active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
  document.querySelectorAll('#evidence-pagination [data-page]').forEach(button => {
    button.addEventListener('click', () => {
      weiEvidenceState.page = Number(button.dataset.page);
      loadEvidence();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

