/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

const crypto = require('node:crypto');

const weiCaptchaStore = new Map();
const weiCaptchaTtl = 5 * 60 * 1000;
const weiCaptchaMaxEntries = 1000;
const weiCaptchaAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function weiCleanupCaptcha(now = Date.now()) {
  for (const [id, item] of weiCaptchaStore) {
    if (item.expiresAt <= now) weiCaptchaStore.delete(id);
  }
  while (weiCaptchaStore.size >= weiCaptchaMaxEntries) {
    weiCaptchaStore.delete(weiCaptchaStore.keys().next().value);
  }
}

function weiRandomInt(max) {
  return crypto.randomInt(0, max);
}

function weiCreateSvg(code) {
  const colors = ['#176d57', '#315a8a', '#9d5106', '#6d3d87'];
  const chars = [...code].map((char, index) => {
    const x = 17 + index * 26;
    const y = 29 + weiRandomInt(5) - 2;
    const rotate = weiRandomInt(19) - 9;
    const color = colors[weiRandomInt(colors.length)];
    return `<text x="${x}" y="${y}" transform="rotate(${rotate} ${x} ${y})" fill="${color}">${char}</text>`;
  }).join('');
  const lines = Array.from({ length: 5 }, () => {
    const y1 = 5 + weiRandomInt(32);
    const y2 = 5 + weiRandomInt(32);
    return `<line x1="2" y1="${y1}" x2="130" y2="${y2}" stroke="#8da39a" stroke-width="1" opacity=".55"/>`;
  }).join('');
  const dots = Array.from({ length: 28 }, () => {
    const x = 3 + weiRandomInt(126);
    const y = 3 + weiRandomInt(36);
    const r = 0.6 + weiRandomInt(2) * 0.35;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#6e8179" opacity=".45"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="42" viewBox="0 0 132 42">
    <rect width="132" height="42" rx="6" fill="#f3f7f5"/>
    ${lines}${dots}
    <g font-family="Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="1">${chars}</g>
  </svg>`;
}

function weiIssueCaptcha() {
  weiCleanupCaptcha();
  const code = Array.from(
    { length: 4 },
    () => weiCaptchaAlphabet[weiRandomInt(weiCaptchaAlphabet.length)]
  ).join('');
  const captchaId = crypto.randomBytes(18).toString('hex');
  weiCaptchaStore.set(captchaId, {
    answer: code.toLowerCase(),
    expiresAt: Date.now() + weiCaptchaTtl
  });
  const svg = weiCreateSvg(code);
  return {
    captchaId,
    image: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    expiresIn: Math.floor(weiCaptchaTtl / 1000)
  };
}

function weiVerifyCaptcha(captchaId, captchaCode) {
  const id = String(captchaId || '');
  const answer = String(captchaCode || '').trim().toLowerCase();
  const item = weiCaptchaStore.get(id);
  if (!item) return false;
  weiCaptchaStore.delete(id);
  if (item.expiresAt <= Date.now()) return false;
  const answerBuffer = Buffer.from(answer);
  const expectedBuffer = Buffer.from(item.answer);
  if (answerBuffer.length !== expectedBuffer.length) return false;
  return crypto.timingSafeEqual(answerBuffer, expectedBuffer);
}

module.exports = { weiIssueCaptcha, weiVerifyCaptcha };
