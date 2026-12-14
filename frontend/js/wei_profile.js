/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  if (!Wei.getToken()) {
    location.href = 'login.html';
    return;
  }
  try {
    const [user, patients] = await Promise.all([
      Wei.api('/auth/me'),
      Wei.api('/patients?page=1&size=4')
    ]);
    const form = document.querySelector('#wei-profile-form');
    form.fullName.value = user.fullName || '';
    form.email.value = user.email || '';
    document.querySelector('#wei-profile-user').innerHTML = `<div class="wei-row"><span class="wei-avatar wei-avatar-lg">${Wei.escape((user.fullName || user.username).slice(0, 1))}</span><div><div class="wei-h3">${Wei.escape(user.fullName || user.username)}</div><div class="wei-small wei-muted wei-mt-4">${Wei.escape(user.username)} · ${user.role === 'admin' ? '管理员' : '普通用户'}</div></div></div><div class="wei-risk-badge wei-ok wei-mt-16">${Wei.icon('check', 'icon-sm')}账号状态正常</div>`;
    document.querySelector('#wei-overview').innerHTML = [['关注患者', patients.list.length], ['近 7 天登录', '1 次'], ['搜索记录', weiHistoryCount()], ['账号角色', user.role === 'admin' ? '管理员' : '用户']].map(([label, value]) => `<div class="wei-metric-card"><div class="wei-stat-label">${label}</div><div class="wei-metric-value" style="font-size:${String(value).length > 3 ? '18px' : '27px'}">${Wei.escape(value)}</div></div>`).join('');
    document.querySelector('#wei-profile-patients').innerHTML = patients.list.slice(0, 4).map(item => `<a class="wei-case-row" href="case-detail.html?id=${encodeURIComponent(item.id)}"><span class="wei-avatar">${Wei.escape(item.name.slice(0, 1))}</span><div><div class="wei-patient-name">${Wei.escape(item.name)}</div><div class="wei-patient-meta">${item.age} 岁 · ${item.sex}</div></div><div class="wei-conditions">${Wei.escape(item.conditions)}</div><span class="wei-mono">${item.medCount} 种药</span><span class="wei-tiny wei-muted">${Wei.date(item.lastVisit)}</span>${Wei.riskBadge(item.riskLevel, item.riskText)}</a>`).join('');
    weiRenderProfileHistory();
    form.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        const updated = await Wei.api('/auth/me', { method: 'PUT', body: { fullName: form.fullName.value.trim(), email: form.email.value.trim() } });
        Wei.setAuth(Wei.getToken(), updated, Wei.isRemembered());
        Wei.toast('资料已更新');
      } catch (error) {
        Wei.toast(error.message, 'error');
      }
    });
  } catch (error) {
    Wei.toast(error.message, 'error');
  }
});

function weiHistoryCount() {
  return JSON.parse(localStorage.getItem('wei_search_history') || '[]').length;
}

function weiRenderProfileHistory() {
  const holder = document.querySelector('#wei-profile-history');
  const history = JSON.parse(localStorage.getItem('wei_search_history') || '[]');
  holder.innerHTML = history.length ? history.map(item => `<a class="wei-tag" href="cases.html">${Wei.escape(item)}</a>`).join('') : '<span class="wei-small wei-muted">暂无搜索历史</span>';
}

