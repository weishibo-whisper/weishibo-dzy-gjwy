/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import { chromium } from '../../chuanzhi/node_modules/playwright/index.mjs';

const base = 'http://127.0.0.1:9412';
const checks = [];

function check(name, passed, detail = '') {
  checks.push({ name, passed: Boolean(passed), detail });
  console.log(`${passed ? 'PASS' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
}

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(`${base}/api${path}`, {
    ...options,
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });
  return { status: response.status, payload: await response.json() };
}

const captchaResponse = await api('/auth/captcha');
const captcha = captchaResponse.payload.data;
const svg = Buffer.from(captcha.image.split(',')[1], 'base64').toString();
const captchaCode = [...svg.matchAll(/<text[^>]*>([^<])<\/text>/g)]
  .map(item => item[1])
  .join('');
const loginResponse = await api('/auth/admin/login', {
  method: 'POST',
  body: {
    account: 'wei_admin',
    password: 'Camp@2026',
    captchaId: captcha.captchaId,
    captchaCode
  }
});
const token = loginResponse.payload.data?.token || '';
const user = loginResponse.payload.data?.user || {};
check('管理员登录成功', loginResponse.status === 200 && user.role === 'admin');

const unauthorized = await api('/admin/stats');
check('未登录访问统计接口被拦截', unauthorized.status === 401, `HTTP ${unauthorized.status}`);

const statsResponse = await api('/admin/stats', {
  headers: { Authorization: `Bearer ${token}` }
});
const stats = statsResponse.payload.data;
check('统计接口返回成功', statsResponse.status === 200 && statsResponse.payload.code === 0);

const riskTotal = (stats.riskDistribution || [])
  .reduce((sum, item) => sum + Number(item.count), 0);
check(
  '风险分布与患者总数匹配',
  riskTotal === Number(stats.patients),
  `风险合计 ${riskTotal}，患者 ${stats.patients}`
);
check(
  '近 7 天趋势接口非空',
  Array.isArray(stats.consultationTrend) && stats.consultationTrend.length > 0,
  `${stats.consultationTrend?.length || 0} 个日期点`
);

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 }
  });
  await context.addInitScript(({ authToken, authUser }) => {
    localStorage.setItem('wei_token', authToken);
    localStorage.setItem('wei_user', JSON.stringify(authUser));
  }, { authToken: token, authUser: user });
  const page = await context.newPage();
  await page.goto(`${base}/admin-dashboard.html`, { waitUntil: 'networkidle' });
  await page.waitForSelector('#wei-trend-canvas');

  const metricValues = await page.locator('.wei-metric-value').allTextContents();
  check(
    '指标卡与接口数据一致',
    metricValues.map(Number).join(',') ===
      [stats.patients, stats.drugs, stats.evidence, stats.runs].map(Number).join(','),
    metricValues.join(' / ')
  );

  const canvas = await page.locator('#wei-trend-canvas').evaluate(node => {
    const context = node.getContext('2d');
    const pixels = context.getImageData(0, 0, node.width, node.height).data;
    let colored = 0;
    for (let index = 0; index < pixels.length; index += 4) {
      if (pixels[index + 3] > 0 && (
        pixels[index] < 245 ||
        pixels[index + 1] < 245 ||
        pixels[index + 2] < 245
      )) colored += 1;
    }
    return { width: node.width, height: node.height, colored };
  });
  check(
    '咨询趋势 Canvas 实际绘制',
    canvas.width > 0 && canvas.height > 0 && canvas.colored > 200,
    `${canvas.width}×${canvas.height}，${canvas.colored} 个有效像素`
  );

  const donut = await page.locator('#wei-risk-donut').evaluate(node => ({
    background: getComputedStyle(node).backgroundImage,
    text: node.innerText
  }));
  const legend = await page.locator('#wei-risk-legend').innerText();
  check(
    '患者风险环图实际渲染',
    donut.background.includes('conic-gradient') &&
      donut.text.includes('位患者') &&
      legend.length > 0,
    donut.text.replace(/\n/g, ' ')
  );

  const riskCounts = Object.fromEntries(
    (stats.riskDistribution || []).map(item => [item.level, Number(item.count)])
  );
  check(
    '风险图例与接口数据一致',
    legend.includes(String(riskCounts.block || 0)) &&
      legend.includes(String(riskCounts.notice || 0)) &&
      legend.includes(String(riskCounts.ok || 0)),
    legend.replace(/\n/g, ' / ')
  );

  await page.screenshot({
    path: 'D:\\传智杯\\gaoji-web\\report\\images\\admin-dashboard-current.png',
    fullPage: false
  });
} finally {
  await browser.close();
}

const failed = checks.filter(item => !item.passed);
console.log(JSON.stringify({
  checks: checks.length,
  passed: checks.length - failed.length,
  failed: failed.length
}, null, 2));
if (failed.length) process.exitCode = 1;
