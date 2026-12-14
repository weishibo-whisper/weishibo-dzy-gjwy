/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiCaseState = { page: 1, size: 8, kw: '', risk: '' };
const weiCaseSearch = document.querySelector('#wei-case-search');
const weiRiskFilter = document.querySelector('#wei-risk-filter');
const weiHistory = document.querySelector('#wei-search-history');
let weiCaseTimer;

document.addEventListener('DOMContentLoaded', () => {
  loadCases();
  weiRenderSearchHistory();
  weiCaseSearch.addEventListener('input', () => {
    clearTimeout(weiCaseTimer);
    weiCaseTimer = setTimeout(() => {
      weiCaseState.kw = weiCaseSearch.value.trim();
      weiCaseState.page = 1;
      if (weiCaseState.kw) weiSaveSearchHistory(weiCaseState.kw);
      loadCases();
    }, 420);
  });
  weiCaseSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      weiSaveSearchHistory(weiCaseSearch.value.trim());
      weiCaseState.kw = weiCaseSearch.value.trim();
      weiCaseState.page = 1;
      loadCases();
    }
  });
  weiRiskFilter.addEventListener('change', () => {
    weiCaseState.risk = weiRiskFilter.value;
    weiCaseState.page = 1;
    loadCases();
  });
  document.querySelector('#wei-case-refresh').addEventListener('click', loadCases);
});

async function loadCases() {
  const holder = document.querySelector('#wei-case-list');
  holder.innerHTML = '<div class="wei-loading-block">正在读取患者数据…</div>';
  try {
    const query = new URLSearchParams({
      page: weiCaseState.page,
      size: weiCaseState.size,
      kw: weiCaseState.kw,
      risk: weiCaseState.risk
    });
    const data = await Wei.api(`/patients?${query}`);
    if (!data.list.length) {
      holder.innerHTML = '<div class="wei-empty-block">没有找到符合条件的患者。</div>';
    } else {
      holder.innerHTML = data.list.map((item, index) => `
        <a class="wei-case-row wei-list-item-enter" style="--wei-enter-delay:${index * 35}ms" href="case-detail.html?id=${encodeURIComponent(item.id)}">
          <span class="wei-avatar">${Wei.escape(item.name.slice(0, 1))}</span>
          <div><div class="wei-patient-name">${Wei.escape(item.name)}</div><div class="wei-patient-meta">${item.sex} · ${item.age} 岁</div></div>
          <div class="wei-conditions">${Wei.escape(item.conditions)}</div>
          <div><div class="wei-mono">${item.medCount} 种药</div><div class="wei-tiny wei-muted">最近随访 ${Wei.date(item.lastVisit)}</div></div>
          <div><div class="wei-mono">${item.egfr}</div><div class="wei-tiny wei-muted">eGFR</div></div>
          <div>${Wei.riskBadge(item.riskLevel, item.riskText)}</div>
        </a>
      `).join('');
    }
    weiRenderCasePagination(data);
    weiRenderCaseSummary(data);
  } catch (error) {
    holder.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }
}

function weiRenderCaseSummary(data) {
  const list = data.list;
  const high = list.filter(item => item.riskLevel === 'block').length;
  const notice = list.filter(item => item.riskLevel === 'notice').length;
  const low = list.filter(item => item.riskLevel === 'ok').length;
  document.querySelector('#wei-case-summary').innerHTML = `
    <div class="wei-summary-metric"><span class="wei-small">匹配患者</span><strong class="wei-mono">${data.total}</strong></div>
    <div class="wei-summary-metric"><span class="wei-small">高风险</span><strong class="wei-mono wei-danger">${high}</strong></div>
    <div class="wei-summary-metric"><span class="wei-small">需关注</span><strong class="wei-mono wei-warn">${notice}</strong></div>
    <div class="wei-summary-metric"><span class="wei-small">低风险</span><strong class="wei-mono wei-green">${low}</strong></div>`;
  const denominator = Math.max(1, list.length);
  document.querySelector('#wei-risk-bars').innerHTML = `
    <div><div class="wei-risk-bar-label"><span>高风险</span><span>${Math.round(high / denominator * 100)}%</span></div><div class="wei-bar"><span class="wei-red" style="width:${high / denominator * 100}%"></span></div></div>
    <div><div class="wei-risk-bar-label"><span>需关注</span><span>${Math.round(notice / denominator * 100)}%</span></div><div class="wei-bar"><span class="wei-amber" style="width:${notice / denominator * 100}%"></span></div></div>
    <div><div class="wei-risk-bar-label"><span>低风险</span><span>${Math.round(low / denominator * 100)}%</span></div><div class="wei-bar"><span style="width:${low / denominator * 100}%"></span></div></div>`;
}

function weiRenderCasePagination(data) {
  const totalPages = Math.max(1, Math.ceil(data.total / data.size));
  const holder = document.querySelector('#wei-case-pagination');
  holder.hidden = totalPages <= 1;
  if (totalPages <= 1) {
    holder.innerHTML = '';
    return;
  }
  holder.innerHTML = `
    <span class="wei-tiny wei-muted" style="margin-right:auto">第 ${data.page} 页，共 ${totalPages} 页</span>
    ${Array.from({ length: totalPages }, (_, i) => `<button class="wei-page-btn ${i + 1 === data.page ? 'wei-active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
  document.querySelectorAll('#wei-case-pagination [data-page]').forEach(button => {
    button.addEventListener('click', () => {
      weiCaseState.page = Number(button.dataset.page);
      loadCases();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function weiSaveSearchHistory(keyword) {
  if (!keyword) return;
  const history = JSON.parse(localStorage.getItem('wei_search_history') || '[]')
    .filter(item => item !== keyword);
  history.unshift(keyword);
  localStorage.setItem('wei_search_history', JSON.stringify(history.slice(0, 6)));
  weiRenderSearchHistory();
}

function weiRenderSearchHistory() {
  const history = JSON.parse(localStorage.getItem('wei_search_history') || '[]');
  if (!history.length) {
    weiHistory.hidden = true;
    return;
  }
  weiHistory.hidden = false;
  weiHistory.innerHTML = `<span class="wei-tiny wei-muted">最近搜索</span>${history.map(item => `<button type="button" data-history="${Wei.escape(item)}">${Wei.escape(item)}</button>`).join('')}<button type="button" data-clear-history>清空</button>`;
  weiHistory.querySelector('[data-clear-history]').addEventListener('click', () => {
    localStorage.removeItem('wei_search_history');
    weiRenderSearchHistory();
  });
  weiHistory.querySelectorAll('[data-history]').forEach(button => {
    button.addEventListener('click', () => {
      weiCaseSearch.value = button.dataset.history;
      weiCaseState.kw = button.dataset.history;
      weiCaseState.page = 1;
      loadCases();
    });
  });
}

