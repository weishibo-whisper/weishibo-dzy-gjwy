/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

(function () {
  const weiApiBase = '/api';
  const weiState = {
    token: localStorage.getItem('wei_token') || '',
    user: weiReadJson('wei_user', null)
  };

  function weiReadJson(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  }

  function weiEscape(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function weiIcon(name, extra = '') {
    return `<svg class="icon ${extra}" aria-hidden="true"><use href="./images/wei-icons.svg#${name}"></use></svg>`;
  }

  function weiBrand(link = 'index.html') {
    return `<a class="brand" href="${link}" aria-label="守药人首页">
      <span class="brand-mark">${weiIcon('shield', 'icon-lg')}</span>
      <span><span class="brand-title">守药人</span><span class="brand-subtitle">MediGuardian</span></span>
    </a>`;
  }

  function weiHeader(active) {
    const nav = [
      ['home', 'index.html', '首页'],
      ['cases', 'cases.html', '随访名单'],
      ['evidence', 'evidence.html', '循证依据'],
      ['audit', 'audit.html', '安全审计']
    ];
    const accountLink = weiState.token
      ? `<a class="btn btn-ghost btn-sm" href="profile.html">${weiIcon('user', 'icon-sm')}${weiEscape(weiState.user?.fullName || '我的')}</a>`
      : `<a class="btn btn-ghost btn-sm" href="login.html">${weiIcon('user', 'icon-sm')}登录</a>`;
    return `<header class="site-header">
      <div class="nav-shell">
        ${weiBrand()}
        <nav class="site-nav" aria-label="主导航">
          ${nav.map(([key, href, label]) => `<a class="${active === key ? 'active' : ''}" href="${href}">${label}</a>`).join('')}
        </nav>
        <div class="nav-actions">
          <span class="status-chip"><span class="status-dot"></span>规则引擎在线</span>
          <button class="btn btn-ghost btn-sm" type="button" data-wei-action="bigtext">${weiIcon('type', 'icon-sm')}大字</button>
          ${accountLink}
        </div>
      </div>
    </header>`;
  }

  function weiFooter() {
    return `<footer class="site-footer">
      <div class="footer-inner">
        ${weiBrand()}
        <p class="footer-note">本网站为《高级网页设计I》三级项目课程作品。数据均为虚构样例，不构成诊断、处方或临床用药依据；出现急症请立即联系医疗机构。</p>
        <div class="footer-links"><a href="evidence.html">证据说明</a><a href="audit.html">安全审计</a><a href="admin-login.html">管理后台</a></div>
      </div>
    </footer>`;
  }

  async function weiApi(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }
    if (weiState.token && !headers.Authorization) {
      headers.Authorization = `Bearer ${weiState.token}`;
    }
    const response = await fetch(`${weiApiBase}${path}`, {
      ...options,
      headers,
      body: options.body && !(options.body instanceof FormData)
        ? JSON.stringify(options.body)
        : options.body
    });
    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error(`接口返回格式错误（${response.status}）`);
    }
    console.log('[wei_api]', path, payload);
    if (!response.ok || payload.code !== 0) {
      if (response.status === 401 && location.pathname.includes('admin-')) {
        localStorage.removeItem('wei_token');
        localStorage.removeItem('wei_user');
        location.href = 'admin-login.html';
      }
      throw new Error(payload.msg || `请求失败（${response.status}）`);
    }
    return payload.data;
  }

  function weiToast(message, tone = 'ok') {
    let holder = document.querySelector('.wei-toast-holder');
    if (!holder) {
      holder = document.createElement('div');
      holder.className = 'wei-toast-holder';
      document.body.append(holder);
    }
    const node = document.createElement('div');
    node.className = `wei-toast ${tone}`;
    node.textContent = message;
    holder.append(node);
    requestAnimationFrame(() => node.classList.add('show'));
    setTimeout(() => {
      node.classList.remove('show');
      setTimeout(() => node.remove(), 250);
    }, 2600);
  }

  function weiRiskBadge(level, text) {
    const safeLevel = ['block', 'notice', 'ok'].includes(level) ? level : 'ok';
    const iconName = safeLevel === 'block' ? 'warning' : safeLevel === 'notice' ? 'clock' : 'check';
    return `<span class="risk-badge ${safeLevel}">${weiIcon(iconName, 'icon-sm')}${weiEscape(text || safeLevel)}</span>`;
  }

  function weiSetAuth(token, user) {
    weiState.token = token || '';
    weiState.user = user || null;
    if (token) localStorage.setItem('wei_token', token);
    else localStorage.removeItem('wei_token');
    if (user) localStorage.setItem('wei_user', JSON.stringify(user));
    else localStorage.removeItem('wei_user');
  }

  function weiLogout() {
    weiSetAuth('', null);
    location.href = 'index.html';
  }

  function weiQuery() {
    return new URLSearchParams(location.search);
  }

  function weiDate(value) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  }

  function weiError(target, message) {
    if (!target) return;
    target.hidden = false;
    target.textContent = message;
  }

  function weiInit() {
    const page = document.body.dataset.page || '';
    const header = document.querySelector('[data-wei-header]');
    const footer = document.querySelector('[data-wei-footer]');
    if (header) header.outerHTML = weiHeader(page);
    if (footer) footer.outerHTML = weiFooter();

    const savedBig = localStorage.getItem('wei_bigtext') === '1';
    document.documentElement.classList.toggle('bigtext', savedBig);
    document.addEventListener('click', event => {
      const big = event.target.closest('[data-wei-action="bigtext"]');
      if (big) {
        const next = !document.documentElement.classList.contains('bigtext');
        document.documentElement.classList.toggle('bigtext', next);
        localStorage.setItem('wei_bigtext', next ? '1' : '0');
      }
      const logout = event.target.closest('[data-wei-action="logout"]');
      if (logout) weiLogout();
    });

    const back = document.createElement('button');
    back.className = 'wei-backtop';
    back.type = 'button';
    back.innerHTML = '↑<span>顶部</span>';
    back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.append(back);
    window.addEventListener('scroll', () => {
      back.classList.toggle('show', window.scrollY > 420);
      document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section, .card-grid > *, .panel').forEach(node => observer.observe(node));
  }

  window.Wei = {
    api: weiApi,
    icon: weiIcon,
    escape: weiEscape,
    toast: weiToast,
    riskBadge: weiRiskBadge,
    setAuth: weiSetAuth,
    logout: weiLogout,
    query: weiQuery,
    date: weiDate,
    error: weiError,
    getToken: () => weiState.token,
    getUser: () => weiState.user,
    isAdmin: () => weiState.user?.role === 'admin'
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', weiInit);
  } else {
    weiInit();
  }
})();

