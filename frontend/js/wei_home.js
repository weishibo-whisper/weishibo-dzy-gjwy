/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [stats, patientData, evidenceData] = await Promise.all([
      Wei.api('/stats/public'),
      Wei.api('/patients?page=1&size=4'),
      Wei.api('/evidence?page=1&size=1')
    ]);

    document.querySelector('[data-stat-patients]').textContent = stats.patients;
    document.querySelector('[data-stat-drugs]').textContent = stats.drugs;
    document.querySelector('[data-stat-evidence]').textContent = stats.evidence;
    document.querySelector('[data-stat-runs]').textContent = stats.runs;
    document.querySelector('[data-home-updated]').textContent = '数据库实时数据';

    const first = patientData.list[0];
    if (first) {
      document.querySelector('[data-home-risk]').innerHTML = Wei.riskBadge(first.riskLevel, first.riskText, true);
      document.querySelector('[data-home-avatar]').textContent = first.name.slice(0, 1);
      document.querySelector('[data-home-name]').textContent = `${first.name} · ${first.age} 岁`;
      document.querySelector('[data-home-meta]').textContent = `${first.medCount} 种在用药 · eGFR ${first.egfr}`;
      document.querySelector('[data-home-complaint]').textContent = first.riskNotes[0] || first.riskText;
      document.querySelector('[data-home-risk-note]').textContent = first.riskNotes[0] || first.riskText;
    }
    if (evidenceData.list[0]) {
      document.querySelector('[data-home-evidence]').textContent = evidenceData.list[0].title;
    }

    weiObserveRisk(weiRiskCanvas, stats.riskDistribution);
    weiInitCarousel();
  } catch (error) {
    Wei.toast(error.message, 'error');
  }
});

let weiRiskDrawn = false;

function weiObserveRisk(canvas, distribution) {
  if (!canvas) return;
  const draw = () => {
    if (weiRiskDrawn) return;
    weiRiskDrawn = true;
    weiDrawRisk(canvas, distribution);
  };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    draw();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      draw();
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(canvas);
}

function weiDrawRisk(canvas, distribution) {
  if (!canvas) return;
  const labels = {
    block: { text: '高风险', color: '#c52d2d' },
    notice: { text: '需关注', color: '#9d5106' },
    ok: { text: '低风险', color: '#0c6e65' }
  };
  const data = ['block', 'notice', 'ok'].map(level => ({
    level,
    ...labels[level],
    value: Number(distribution.find(item => item.level === level)?.count || 0)
  }));
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const total = Math.max(1, data.reduce((sum, item) => sum + item.value, 0));
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(84, height * 0.32);
  let angle = -Math.PI / 2;
  const duration = 800;
  const startedAt = performance.now();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function frame(now) {
    const progress = reduceMotion ? 1 : Math.min(1, (now - startedAt) / duration);
    ctx.clearRect(0, 0, width, height);
    angle = -Math.PI / 2;
    data.forEach(item => {
      const slice = (item.value / total) * Math.PI * 2 * progress;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, angle, angle + slice);
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 34;
      ctx.lineCap = 'butt';
      ctx.stroke();
      angle += slice;
    });
    ctx.fillStyle = '#181b1a';
    ctx.textAlign = 'center';
    ctx.font = '700 30px Consolas, monospace';
    ctx.fillText(`${total}`, centerX, centerY);
    ctx.fillStyle = '#68706d';
    ctx.font = '12px Microsoft YaHei UI';
    ctx.fillText('位患者', centerX, centerY + 20);

    let legendX = Math.max(20, width / 2 + radius + 54);
    let legendY = centerY - 44;
    data.forEach(item => {
      ctx.fillStyle = item.color;
      ctx.fillRect(legendX, legendY, 9, 9);
      ctx.fillStyle = '#424947';
      ctx.textAlign = 'left';
      ctx.font = '12px Microsoft YaHei UI';
      ctx.fillText(`${item.text}  ${item.value}`, legendX + 17, legendY + 9);
      legendY += 30;
    });

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }
  requestAnimationFrame(frame);
}

function weiInitCarousel() {
  const track = document.querySelector('#wei-home-carousel');
  const dots = document.querySelector('#wei-home-dots');
  const prevButton = document.querySelector('#wei-carousel-prev');
  const nextButton = document.querySelector('#wei-carousel-next');
  const status = document.querySelector('#wei-carousel-status');
  if (!track || !dots) return;
  const slides = [...track.children];
  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const button = document.createElement('button');
    button.className = `wei-carousel-dot ${i === 0 ? 'wei-active' : ''}`;
    button.type = 'button';
    button.setAttribute('aria-label', `查看第 ${i + 1} 页`);
    button.addEventListener('click', () => go(i));
    dots.append(button);
  });

  function go(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.querySelectorAll('.wei-carousel-dot').forEach((dot, i) => dot.classList.toggle('wei-active', i === index));
    status.textContent = `${index + 1} / ${slides.length} · 4.2s 自动切换`;
  }

  function play() {
    clearInterval(timer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => go(index + 1), 4200);
  }
  prevButton?.addEventListener('click', () => {
    go(index - 1);
    play();
  });
  nextButton?.addEventListener('click', () => {
    go(index + 1);
    play();
  });
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(timer);
    else play();
  });
  play();
}

const weiRiskCanvas = document.querySelector('#wei-risk-canvas');
window.addEventListener('resize', () => {
  if (weiRiskCanvas && weiRiskDrawn) Wei.api('/stats/public').then(stats => weiDrawRisk(weiRiskCanvas, stats.riskDistribution)).catch(() => {});
});

