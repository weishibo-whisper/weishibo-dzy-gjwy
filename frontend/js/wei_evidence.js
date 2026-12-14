/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiEvidenceState = { page: 1, size: 8, kw: '', category: '' };
const weiEvidenceSearch = document.querySelector('#wei-evidence-search');
let weiEvidenceTimer;

document.addEventListener('DOMContentLoaded', () => {
  loadEvidence();
  document.querySelectorAll('#wei-evidence-tabs .wei-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#wei-evidence-tabs .wei-tab').forEach(item => item.classList.remove('wei-active'));
      tab.classList.add('wei-active');
      weiEvidenceState.category = tab.dataset.category;
      weiEvidenceState.page = 1;
      loadEvidence();
    });
  });
  document.querySelector('#wei-evidence-search-btn').addEventListener('click', weiSearchEvidence);
  weiEvidenceSearch.addEventListener('input', () => {
    clearTimeout(weiEvidenceTimer);
    weiEvidenceTimer = setTimeout(() => {
      const keyword = weiEvidenceSearch.value.trim();
      if (keyword !== weiEvidenceState.kw) weiSearchEvidence();
    }, 350);
  });
  weiEvidenceSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter') weiSearchEvidence();
  });
});

function weiSearchEvidence() {
  weiEvidenceState.kw = weiEvidenceSearch.value.trim();
  weiEvidenceState.page = 1;
  loadEvidence();
}

async function loadEvidence() {
  const holder = document.querySelector('#wei-evidence-list');
  holder.innerHTML = '<div class="wei-loading-block">正在读取证据…</div>';
  try {
    const query = new URLSearchParams({
      page: weiEvidenceState.page,
      size: weiEvidenceState.size,
      kw: weiEvidenceState.kw,
      category: weiEvidenceState.category
    });
    const data = await Wei.api(`/evidence?${query}`);
    holder.className = 'wei-evidence-list';
    holder.innerHTML = data.list.length ? data.list.map((item, index) => `
      <a class="wei-evidence-row wei-list-item-enter" style="--wei-enter-delay:${index * 35}ms" href="evidence-detail.html?id=${encodeURIComponent(item.id)}">
        <span class="wei-evidence-category">${Wei.escape(item.category)}</span>
        <div><div class="wei-evidence-title">${Wei.escape(item.title)}</div><div class="wei-evidence-summary">${Wei.escape(item.summary)}</div></div>
        <span class="wei-tag">${Wei.escape(item.source)}</span>
        <span class="wei-risk-badge wei-ok">${Wei.escape(item.level)}</span>
      </a>`).join('') : '<div class="wei-empty-block">没有找到符合条件的证据。</div>';
    weiRenderEvidencePagination(data);
  } catch (error) {
    holder.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }
}

function weiRenderEvidencePagination(data) {
  const totalPages = Math.max(1, Math.ceil(data.total / data.size));
  const holder = document.querySelector('#wei-evidence-pagination');
  holder.hidden = totalPages <= 1;
  if (totalPages <= 1) {
    holder.innerHTML = '';
    return;
  }
  holder.innerHTML = `<span class="wei-tiny wei-muted" style="margin-right:auto">共 ${data.total} 条证据</span>${Array.from({ length: totalPages }, (_, i) => `<button class="wei-page-btn ${i + 1 === data.page ? 'wei-active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
  document.querySelectorAll('#wei-evidence-pagination [data-page]').forEach(button => {
    button.addEventListener('click', () => {
      weiEvidenceState.page = Number(button.dataset.page);
      loadEvidence();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

