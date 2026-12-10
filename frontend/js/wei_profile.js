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
    const form = document.querySelector('#profile-form');
    form.fullName.value = user.fullName || '';
    form.email.value = user.email || '';
    document.querySelector('#profile-user').innerHTML = `<div class="row"><span class="avatar avatar-lg">${Wei.escape((user.fullName || user.username).slice(0, 1))}</span><div><div class="h3">${Wei.escape(user.fullName || user.username)}</div><div class="small muted mt-4">${Wei.escape(user.username)} · ${user.role === 'admin' ? '管理员' : '普通用户'}</div></div></div><div class="risk-badge ok mt-16">${Wei.icon('check', 'icon-sm')}账号状态正常</div>`;
    document.querySelector('#overview').innerHTML = [['关注患者', patients.list.length], ['近 7 天登录', '1 次'], ['搜索记录', historyCount()], ['账号角色', user.role === 'admin' ? '管理员' : '用户']].map(([label, value]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value" style="font-size:${String(value).length > 3 ? '18px' : '27px'}">${Wei.escape(value)}</div></div>`).join('');
    document.querySelector('#profile-patients').innerHTML = patients.list.slice(0, 4).map(item => `<a class="case-row" href="case-detail.html?id=${encodeURIComponent(item.id)}"><span class="avatar">${Wei.escape(item.name.slice(0, 1))}</span><div><div class="patient-name">${Wei.escape(item.name)}</div><div class="patient-meta">${item.age} 岁 · ${item.sex}</div></div><div class="conditions">${Wei.escape(item.conditions)}</div><span class="mono">${item.medCount} 种药</span><span class="tiny muted">${Wei.date(item.lastVisit)}</span>${Wei.riskBadge(item.riskLevel, item.riskText)}</a>`).join('');
    renderHistory();
    form.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        const updated = await Wei.api('/auth/me', { method: 'PUT', body: { fullName: form.fullName.value.trim(), email: form.email.value.trim() } });
        Wei.setAuth(Wei.getToken(), updated);
        Wei.toast('资料已更新');
      } catch (error) {
        Wei.toast(error.message, 'error');
      }
    });
  } catch (error) {
    Wei.toast(error.message, 'error');
  }
});

function historyCount() {
  return JSON.parse(localStorage.getItem('wei_search_history') || '[]').length;
}

function renderHistory() {
  const holder = document.querySelector('#profile-history');
  const history = JSON.parse(localStorage.getItem('wei_search_history') || '[]');
  holder.innerHTML = history.length ? history.map(item => `<a class="tag" href="cases.html">${Wei.escape(item)}</a>`).join('') : '<span class="small muted">暂无搜索历史</span>';
}

