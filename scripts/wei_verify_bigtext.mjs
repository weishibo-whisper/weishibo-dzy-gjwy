/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';
import path from 'node:path';

const base = 'http://127.0.0.1:9412';
const root = path.resolve(import.meta.dirname, '..');
const checks = [];
const check = (name, passed, detail = '') => {
  checks.push(Boolean(passed));
  console.log(`${passed ? 'PASS' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
};

async function api(path, options = {}) {
  const response = await fetch(`${base}/api${path}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(options.body ? { 'Content-Type': 'application/json' } : {})
    }
  });
  return response.json();
}

const captchaPayload = await api('/auth/captcha');
const captchaSvg = Buffer.from(
  captchaPayload.data.image.split(',')[1],
  'base64'
).toString();
const captchaCode = [...captchaSvg.matchAll(/<text[^>]*>([^<])<\/text>/g)]
  .map(item => item[1])
  .join('');
const loginPayload = await api('/auth/login', {
  method: 'POST',
  body: JSON.stringify({
    account: 'wei_lin',
    password: 'Camp@2026',
    captchaId: captchaPayload.data.captchaId,
    captchaCode
  })
});

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 }
  });
  await context.addInitScript(({ token, user }) => {
    localStorage.setItem('wei_token', token);
    localStorage.setItem('wei_user', JSON.stringify(user));
  }, {
    token: loginPayload.data.token,
    user: loginPayload.data.user
  });
  const page = await context.newPage();
  await page.goto(`${base}/index.html`, { waitUntil: 'networkidle' });

  const measure = () => page.evaluate(() => {
    const button = document.querySelector('[data-wei-action="bigtext"]');
    const lead = document.querySelector('.wei-lead');
    const rect = lead.getBoundingClientRect();
    return {
      big: document.documentElement.classList.contains('wei-bigtext'),
      zoom: getComputedStyle(document.body).zoom,
      height: rect.height,
      pressed: button.getAttribute('aria-pressed'),
      label: button.querySelector('[data-bigtext-label]')?.textContent.trim(),
      stored: localStorage.getItem('wei_bigtext')
    };
  });

  const before = await measure();
  await page.locator('[data-wei-action="bigtext"]').first().click();
  await page.waitForTimeout(250);
  const after = await measure();

  check('初始为标准字号', !before.big && before.pressed === 'false', before.label);
  check('点击后整页 zoom 放大', Number(after.zoom) > 1.1, `${before.zoom} -> ${after.zoom}`);
  check('文字布局尺寸实际增大', after.height > before.height, `${before.height} -> ${after.height}`);
  check('按钮显示恢复入口', after.pressed === 'true' && after.label === '标准字号');
  check('大字状态写入本地存储', after.stored === '1', after.stored);

  await page.reload({ waitUntil: 'networkidle' });
  const reloaded = await measure();
  check('刷新后仍保持大字模式', reloaded.big && Number(reloaded.zoom) > 1.1 && reloaded.stored === '1');
  await page.screenshot({
    path: path.join(root, 'report', 'images', 'bigtext-current.png'),
    fullPage: false
  });

  await page.goto(`${base}/profile.html`, { waitUntil: 'networkidle' });
  const profileBefore = await page.evaluate(() => {
    const control = document.querySelector('.wei-switch[data-wei-action="bigtext"]');
    return {
      pressed: control.getAttribute('aria-pressed'),
      zoom: getComputedStyle(document.body).zoom,
      background: getComputedStyle(control).backgroundColor
    };
  });
  check(
    '个人中心开关与大字模式同步',
    profileBefore.pressed === 'true' && Number(profileBefore.zoom) > 1.1,
    `pressed=${profileBefore.pressed}, zoom=${profileBefore.zoom}`
  );

  await page.locator('.wei-switch[data-wei-action="bigtext"]').click();
  await page.waitForTimeout(250);
  const profileAfter = await page.evaluate(() => {
    const control = document.querySelector('.wei-switch[data-wei-action="bigtext"]');
    return {
      pressed: control.getAttribute('aria-pressed'),
      zoom: getComputedStyle(document.body).zoom,
      stored: localStorage.getItem('wei_bigtext'),
      background: getComputedStyle(control).backgroundColor
    };
  });
  check(
    '个人中心关闭大字模式生效',
    profileAfter.pressed === 'false' &&
      profileAfter.stored === '0' &&
      Number(profileAfter.zoom) === 1,
    `pressed=${profileAfter.pressed}, zoom=${profileAfter.zoom}`
  );
  check(
    '个人中心开关颜色可区分状态',
    profileBefore.background !== profileAfter.background,
    `${profileBefore.background} -> ${profileAfter.background}`
  );
} finally {
  await browser.close();
}

const failed = checks.filter(value => !value).length;
console.log(JSON.stringify({
  checks: checks.length,
  passed: checks.length - failed,
  failed
}, null, 2));
if (failed) process.exitCode = 1;
