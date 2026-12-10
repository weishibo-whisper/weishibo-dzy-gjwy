/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const WeiAdmin = (() => {
  function shell(active, title, description, actions = '') {
    document.body.classList.add('admin-body');
    const root = document.querySelector('#admin-root');
    root.innerHTML = `
      <div class="admin-layout">
        <aside class="admin-sidebar">
          <div class="admin-brand">${Wei.icon('shield', 'icon-lg')}<div><strong>守药人</strong><div class="tiny muted">管理后台</div></div></div>
          <div class="admin-label">工作台</div>
          <nav class="admin-nav">
            <a class="${active === 'dashboard' ? 'active' : ''}" href="admin-dashboard.html">${Wei.icon('chart', 'icon-sm')}仪表盘</a>
          </nav>
          <div class="admin-label">内容管理</div>
          <nav class="admin-nav">
            <a class="${active === 'patients' ? 'active' : ''}" href="admin-cases.html">${Wei.icon('users', 'icon-sm')}患者管理</a>
            <a class="${active === 'drugs' ? 'active' : ''}" href="admin-drugs.html">${Wei.icon('pill', 'icon-sm')}药物管理</a>
            <a class="${active === 'evidence' ? 'active' : ''}" href="admin-evidence.html">${Wei.icon('book', 'icon-sm')}证据管理</a>
          </nav>
          <div class="admin-label">系统</div>
          <nav class="admin-nav">
            <a href="audit.html">${Wei.icon('activity', 'icon-sm')}安全审计</a>
            <a href="index.html">${Wei.icon('arrow', 'icon-sm')}返回前台</a>
          </nav>
          <div class="admin-user"><div class="row"><span class="avatar">管</span><div><div class="small" style="font-weight:700">${Wei.escape(Wei.getUser()?.username || 'wei_admin')}</div><div class="tiny muted">管理员</div></div></div></div>
        </aside>
        <section class="admin-main">
          <header class="admin-topbar"><div class="row small muted">${Wei.icon('shield', 'icon-sm')}后台数据与接口均已鉴权</div><button class="text-btn" type="button" data-admin-logout>${Wei.icon('logout', 'icon-sm')}退出</button></header>
          <div class="admin-content">
            <div class="admin-page-head"><div><h1 class="page-title" style="font-size:28px">${Wei.escape(title)}</h1><p class="page-desc">${Wei.escape(description)}</p></div><div class="btn-row">${actions}</div></div>
            <div id="admin-page-content"></div>
          </div>
        </section>
      </div>`;
    root.querySelector('[data-admin-logout]').addEventListener('click', Wei.logout);
    return root.querySelector('#admin-page-content');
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
    holder.className = 'pagination';
    holder.innerHTML = `<span class="tiny muted" style="margin-right:auto">共 ${data.total} 条，第 ${data.page}/${totalPages} 页</span>${Array.from({ length: totalPages }, (_, i) => `<button class="page-btn ${i + 1 === data.page ? 'active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}`;
    holder.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => onPage(Number(button.dataset.page)));
    });
    return holder;
  }

  return { shell, guard, pagination };
})();

