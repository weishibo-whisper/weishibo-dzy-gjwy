/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiAdmin = (() => {
  function shell(active, title, description, actions = '') {
    document.body.classList.add('wei-admin-body');
    const root = document.querySelector('#wei-admin-root');
    root.innerHTML = `
      <div class="wei-admin-layout">
        <aside class="wei-admin-sidebar">
          <div class="wei-admin-brand">${Wei.icon('shield', 'icon-lg')}<div><strong>守药人</strong><div class="wei-tiny wei-muted">管理后台</div></div></div>
          <div class="wei-admin-label">工作台</div>
          <nav class="wei-admin-nav">
            <a class="${active === 'dashboard' ? 'wei-active' : ''}" href="admin-dashboard.html">${Wei.icon('chart', 'icon-sm')}仪表盘</a>
          </nav>
          <div class="wei-admin-label">内容管理</div>
          <nav class="wei-admin-nav">
            <a class="${active === 'patients' ? 'wei-active' : ''}" href="admin-cases.html">${Wei.icon('users', 'icon-sm')}患者管理</a>
            <a class="${active === 'drugs' ? 'wei-active' : ''}" href="admin-drugs.html">${Wei.icon('pill', 'icon-sm')}药物管理</a>
            <a class="${active === 'evidence' ? 'wei-active' : ''}" href="admin-evidence.html">${Wei.icon('book', 'icon-sm')}证据管理</a>
          </nav>
          <div class="wei-admin-label">系统</div>
          <nav class="wei-admin-nav">
            <a href="audit.html">${Wei.icon('activity', 'icon-sm')}安全审计</a>
            <a href="index.html">${Wei.icon('arrow', 'icon-sm')}返回前台</a>
          </nav>
          <div class="wei-admin-user"><div class="wei-row"><span class="wei-avatar">管</span><div><div class="wei-small" style="font-weight:700">${Wei.escape(Wei.getUser()?.username || 'wei_admin')}</div><div class="wei-tiny wei-muted">管理员</div></div></div></div>
        </aside>
        <section class="wei-admin-main">
          <header class="wei-admin-topbar"><div class="wei-row wei-small wei-muted">${Wei.icon('shield', 'icon-sm')}后台数据与接口均已鉴权</div><button class="wei-text-btn" type="button" data-admin-logout>${Wei.icon('logout', 'icon-sm')}退出</button></header>
          <div class="wei-admin-content">
            <div class="wei-admin-page-head"><div><h1 class="wei-page-title" style="font-size:28px">${Wei.escape(title)}</h1><p class="wei-page-desc">${Wei.escape(description)}</p></div><div class="wei-btn-row">${actions}</div></div>
            <div id="wei-admin-page-content"></div>
          </div>
        </section>
      </div>`;
    root.querySelector('[data-admin-logout]').addEventListener('click', Wei.logout);
    return root.querySelector('#wei-admin-page-content');
  }

  function guard() {
    if (!Wei.getToken() || !Wei.isAdmin()) {
      location.href = 'admin-login.html';
      return false;
    }
    return true;
  }

  function pagination(data, onPage) {
    const totalPages = Math.max(1, Math.ceil(data.total / data.size));
    const holder = document.createElement('div');
    holder.className = 'wei-pagination';
    holder.hidden = totalPages <= 1;
    if (totalPages <= 1) return holder;
    holder.innerHTML = `<span class="wei-tiny wei-muted" style="margin-right:auto">共 ${data.total} 条，第 ${data.page}/${totalPages} 页</span>${Array.from({ length: totalPages }, (_, i) => `<button class="wei-page-btn ${i + 1 === data.page ? 'wei-active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
    holder.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => onPage(Number(button.dataset.page)));
    });
    return holder;
  }

  return { shell, guard, pagination };
})();

