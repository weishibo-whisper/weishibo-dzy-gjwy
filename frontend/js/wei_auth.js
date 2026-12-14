/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', () => {
  const login = document.querySelector('#wei-login-form');
  const register = document.querySelector('#wei-register-form');
  if (login) {
    login.remember.checked = Wei.isRemembered() || !Wei.getToken();
    login.addEventListener('submit', async event => {
      event.preventDefault();
      if (!login.checkValidity()) {
        login.reportValidity();
        return;
      }
      const error = document.querySelector('#wei-form-error');
      error.hidden = true;
      try {
        const data = await Wei.api('/auth/login', {
          method: 'POST',
          body: {
            account: login.account.value.trim(),
            password: login.password.value,
            captchaId: login.captchaId.value,
            captchaCode: login.captchaCode.value
          }
        });
        Wei.setAuth(data.token, data.user, login.remember.checked);
        Wei.toast('登录成功');
        location.href = 'profile.html';
      } catch (err) {
        Wei.error(error, err.message);
        Wei.refreshCaptcha(login);
      }
    });
  }
  if (register) {
    register.addEventListener('submit', async event => {
      event.preventDefault();
      if (!register.checkValidity()) {
        register.reportValidity();
        return;
      }
      const error = document.querySelector('#wei-form-error');
      error.hidden = true;
      const formData = new FormData(register);
      const body = Object.fromEntries(formData);
      if (body.password !== body.confirmPassword) {
        Wei.error(error, '两次输入的密码不一致');
        return;
      }
      delete body.confirmPassword;
      try {
        await Wei.api('/auth/register', { method: 'POST', body });
        Wei.toast('注册成功，请登录');
        location.href = 'login.html';
      } catch (err) {
        Wei.error(error, err.message);
        Wei.refreshCaptcha(register);
      }
    });
  }
});

