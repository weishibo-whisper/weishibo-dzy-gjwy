/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#wei-admin-auth-form');
  if (!form) return;
  const mode = form.dataset.mode;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const error = document.querySelector('#wei-form-error');
    error.hidden = true;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const body = Object.fromEntries(new FormData(form));
    if (mode === 'register') {
      try {
        await Wei.api('/auth/admin/register', { method: 'POST', body });
        Wei.toast('管理员账号创建成功');
        location.href = 'admin-login.html';
      } catch (err) {
        Wei.error(error, err.message);
        Wei.refreshCaptcha(form);
      }
      return;
    }
    try {
      const data = await Wei.api('/auth/admin/login', {
        method: 'POST',
        body: {
          account: body.account,
          password: body.password,
          captchaId: body.captchaId,
          captchaCode: body.captchaCode
        }
      });
      Wei.setAuth(data.token, data.user, true);
      Wei.toast('管理员登录成功');
      location.href = 'admin-dashboard.html';
    } catch (err) {
      Wei.error(error, err.message);
      Wei.refreshCaptcha(form);
    }
  });
});

