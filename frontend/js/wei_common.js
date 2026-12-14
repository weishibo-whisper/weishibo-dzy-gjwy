/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

(function () {
  const weiApiBase = '/api';
  const weiState = {
    token: weiReadAuth('wei_token', ''),
    user: weiReadAuth('wei_user', null)
  };

  function weiReadAuth(key, fallback) {
    try {
      const raw = sessionStorage.getItem(key) ?? localStorage.getItem(key);
      if (raw === null) return fallback;
      return key === 'wei_token' ? raw : JSON.parse(raw) || fallback;
    } catch {
      return fallback;
    }
  }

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
    const weiExtra = extra
      .split(/\s+/)
      .filter(Boolean)
      .map(item => item.startsWith('wei-') ? item : `wei-${item}`)
      .join(' ');
    return `<i class="wei-icon wei-iconfont wei-iconfont-${weiEscape(name)} ${weiExtra}" aria-hidden="true"></i>`;
  }

  function weiBrand(link = 'index.html') {
    return `<a class="wei-brand" href="${link}" aria-label="守药人首页">
      <span class="wei-brand-mark">${weiIcon('shield', 'icon-lg')}</span>
      <span><span class="wei-brand-title">守药人</span><span class="wei-brand-subtitle">MediGuardian</span></span>
    </a>`;
  }

  function weiHeader(active) {
    const bigTextEnabled = localStorage.getItem('wei_bigtext') === '1';
    const nav = [
      ['home', 'index.html', '首页'],
      ['cases', 'cases.html', '随访名单'],
      ['evidence', 'evidence.html', '循证依据'],
      ['audit', 'audit.html', '安全审计']
    ];
    const accountLink = weiState.token
      ? `<a class="wei-btn wei-btn-ghost wei-btn-sm" href="profile.html">${weiIcon('user', 'icon-sm')}${weiEscape(weiState.user?.fullName || '我的')}</a>`
      : `<a class="wei-btn wei-btn-ghost wei-btn-sm" href="login.html">${weiIcon('user', 'icon-sm')}登录</a>`;
    return `<header class="wei-site-header">
      <div class="wei-nav-shell">
        ${weiBrand()}
        <nav class="wei-site-nav" aria-label="主导航">
          ${nav.map(([key, href, label]) => `<a class="${active === key ? 'wei-active' : ''}" href="${href}">${label}</a>`).join('')}
        </nav>
        <div class="wei-nav-actions">
          <span class="wei-status-chip"><span class="wei-status-dot"></span>规则引擎在线</span>
          <button class="wei-btn wei-btn-ghost wei-btn-sm" type="button" data-wei-action="bigtext" aria-pressed="${bigTextEnabled}" title="${bigTextEnabled ? '恢复标准字号' : '切换为大字模式'}">${weiIcon('type', 'icon-sm')}<span data-bigtext-label>${bigTextEnabled ? '标准字号' : '大字'}</span></button>
          ${accountLink}
        </div>
      </div>
    </header>`;
  }

  function weiFooter() {
    return `<footer class="wei-site-footer">
      <div class="wei-footer-inner">
        ${weiBrand()}
        <p class="wei-footer-note">本网站为《高级网页设计I》三级项目课程作品。数据均为虚构样例，不构成诊断、处方或临床用药依据；出现急症请立即联系医疗机构。</p>
        <div class="wei-footer-links"><a href="evidence.html">证据说明</a><a href="audit.html">安全审计</a><a href="admin-login.html">管理后台</a></div>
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
        sessionStorage.removeItem('wei_token');
        sessionStorage.removeItem('wei_user');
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
    node.className = `wei-toast wei-${tone}`;
    node.textContent = message;
    holder.append(node);
    requestAnimationFrame(() => node.classList.add('wei-show'));
    setTimeout(() => {
      node.classList.remove('wei-show');
      setTimeout(() => node.remove(), 250);
    }, 2600);
  }

  function weiRiskBadge(level, text, emphasis = false) {
    const safeLevel = ['block', 'notice', 'ok'].includes(level) ? level : 'ok';
    const iconName = safeLevel === 'block' ? 'warning' : safeLevel === 'notice' ? 'clock' : 'check';
    const pulse = emphasis && safeLevel === 'block' ? ' wei-pulse' : '';
    return `<span class="wei-risk-badge wei-${safeLevel}${pulse}">${weiIcon(iconName, 'icon-sm')}${weiEscape(text || safeLevel)}</span>`;
  }

  function weiSetAuth(token, user, remember = true) {
    weiState.token = token || '';
    weiState.user = user || null;
    localStorage.removeItem('wei_token');
    localStorage.removeItem('wei_user');
    sessionStorage.removeItem('wei_token');
    sessionStorage.removeItem('wei_user');
    if (!token) return;
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem('wei_token', token);
    if (user) storage.setItem('wei_user', JSON.stringify(user));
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

  async function weiRefreshCaptcha(form = document.querySelector('[data-captcha-form]')) {
    if (!form) return;
    const image = form.querySelector('[data-captcha-image]');
    const id = form.querySelector('[data-captcha-id]');
    const code = form.querySelector('[data-captcha-code]');
    if (!image || !id) return;
    try {
      const data = await weiApi('/auth/captcha');
      image.src = data.image;
      id.value = data.captchaId;
      if (code) code.value = '';
    } catch (error) {
      weiToast(error.message, 'error');
    }
  }

  function weiApplyBigText(enabled) {
    document.documentElement.classList.toggle('wei-bigtext', enabled);
    document.querySelectorAll('[data-wei-action="bigtext"]').forEach(control => {
      control.setAttribute('aria-pressed', String(enabled));
      control.title = enabled ? '恢复标准字号' : '切换为大字模式';
      const label = control.querySelector('[data-bigtext-label]');
      if (label) label.textContent = enabled ? '标准字号' : '大字';
    });
  }

  function weiInit() {
    const page = document.body.dataset.page || '';
    const header = document.querySelector('[data-wei-header]');
    const footer = document.querySelector('[data-wei-footer]');
    if (header) header.outerHTML = weiHeader(page);
    if (footer) footer.outerHTML = weiFooter();
    weiRefreshCaptcha();

    const savedBig = localStorage.getItem('wei_bigtext') === '1';
    weiApplyBigText(savedBig);
    document.addEventListener('click', event => {
      const big = event.target.closest('[data-wei-action="bigtext"]');
      if (big) {
        const next = !document.documentElement.classList.contains('wei-bigtext');
        weiApplyBigText(next);
        localStorage.setItem('wei_bigtext', next ? '1' : '0');
        weiToast(next ? '已开启大字模式' : '已恢复标准字号');
      }
      const logout = event.target.closest('[data-wei-action="logout"]');
      if (logout) weiLogout();
      const passwordToggle = event.target.closest('[data-password-toggle]');
      if (passwordToggle) {
        const input = passwordToggle.parentElement.querySelector('input');
        const visible = input.type === 'password';
        input.type = visible ? 'text' : 'password';
        passwordToggle.textContent = visible ? '隐藏' : '显示';
        passwordToggle.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码');
        passwordToggle.setAttribute('aria-pressed', String(visible));
      }
      const captchaRefresh = event.target.closest('[data-captcha-refresh]');
      if (captchaRefresh) weiRefreshCaptcha(captchaRefresh.closest('[data-captcha-form]'));
    });

    const back = document.createElement('button');
    back.className = 'wei-backtop';
    back.type = 'button';
    back.title = '返回页面顶部';
    back.setAttribute('aria-label', '返回页面顶部');
    back.innerHTML = '↑<span>顶部</span>';
    back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.append(back);
    window.addEventListener('scroll', () => {
      back.classList.toggle('wei-show', window.scrollY > 420);
      document.querySelector('.wei-site-header')?.classList.toggle('wei-scrolled', window.scrollY > 18);
    }, { passive: true });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('wei-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.wei-section, .wei-card-grid > *, .wei-panel').forEach(node => observer.observe(node));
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
    refreshCaptcha: weiRefreshCaptcha,
    getToken: () => weiState.token,
    getUser: () => weiState.user,
    isAdmin: () => weiState.user?.role === 'admin',
    isRemembered: () => Boolean(localStorage.getItem('wei_token'))
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', weiInit);
  } else {
    weiInit();
  }
})();

