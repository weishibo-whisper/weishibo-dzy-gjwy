/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

document.addEventListener('DOMContentLoaded', async () => {
  if (!WeiAdmin.guard()) return;
  const content = WeiAdmin.shell(
    'dashboard',
    '仪表盘',
    '统计患者风险、内容数量与近期咨询趋势，图表由后端统计接口真实数据驱动。',
    `<button class="btn btn-ghost" id="refresh-stats" type="button">${Wei.icon('activity')}刷新数据</button>`
  );
  content.innerHTML = '<div class="loading-block">正在加载统计数据…</div>';
  await loadDashboard(content);
  document.querySelector('#refresh-stats').addEventListener('click', () => loadDashboard(content));
});

async function loadDashboard(content) {
  try {
    const stats = await Wei.api('/admin/stats');
    content.innerHTML = `
      <div class="metrics-grid">
        ${[['患者总数', stats.patients, '数据库记录'], ['药物资料', stats.drugs, '基础药物库'], ['循证证据', stats.evidence, '可维护资料'], ['咨询运行', stats.runs, '审计记录']].map(([label, value, note]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value">${value}</div><div class="tiny muted mt-4">${note}</div></div>`).join('')}
      </div>
      <div class="chart-grid">
        <div class="panel"><div class="panel-head"><div><div class="h3">近 7 天咨询次数</div><div class="tiny muted mt-4">来自 wei_audit_runs</div></div><span class="tag">GET /api/admin/stats</span></div><div class="chart" style="padding:16px"><canvas id="trend-canvas" class="risk-canvas"></canvas></div></div>
        <div class="panel"><div class="panel-head"><div class="h3">患者风险分布</div><span class="tag">实时</span></div><div class="donut-wrap"><div id="risk-donut" class="donut"></div><div id="risk-legend" class="legend"></div></div></div>
      </div>
      <div class="panel"><div class="panel-head"><div class="h3">快捷管理</div></div><div class="panel-body"><div class="card-grid">${[['患者档案','admin-cases.html','users'],['药物资料','admin-drugs.html','pill'],['循证证据','admin-evidence.html','book']].map(([title, href, icon]) => `<a class="card card-pad card-hover" href="${href}"><span class="icon-box">${Wei.icon(icon)}</span><h3 class="h3 mt-16">${title}</h3><p class="small muted mt-8">进入${title}列表，支持搜索、分页和 CRUD。</p></a>`).join('')}</div></div></div>`;
    drawTrend(document.querySelector('#trend-canvas'), stats.consultationTrend || []);
    drawDonut(stats.riskDistribution || []);
  } catch (error) {
    content.innerHTML = `<div class="empty-block">${Wei.escape(error.message)}</div>`;
  }
}

function drawTrend(canvas, rows) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  const pad = 34;
  ctx.strokeStyle = '#e2ded6';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const y = pad + (height - pad * 2) * i / 4;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
  }
  const values = rows.length ? rows.map(item => Number(item.count)) : [0];
  const max = Math.max(1, ...values);
  const points = values.map((value, index) => ({
    x: pad + (width - pad - 24) * index / Math.max(1, values.length - 1),
    y: height - pad - (height - pad * 2) * value / max
  }));
  ctx.strokeStyle = '#0c6e65';
  ctx.lineWidth = 2;
  ctx.beginPath();
  points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
  ctx.stroke();
  points.forEach((point, index) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#68706d';
    ctx.font = '9px Consolas';
    ctx.textAlign = 'center';
    ctx.fillText(String(rows[index]?.day || '').slice(5), point.x, height - 10);
  });
}

function drawDonut(rows) {
  const count = { block: 0, notice: 0, ok: 0 };
  rows.forEach(item => { count[item.level] = Number(item.count); });
  const total = count.block + count.notice + count.ok || 1;
  const block = count.block / total * 100;
  const notice = (count.block + count.notice) / total * 100;
  const donut = document.querySelector('#risk-donut');
  donut.style.background = `conic-gradient(var(--danger) 0 ${block}%, var(--warn) ${block}% ${notice}%, var(--green) ${notice}% 100%)`;
  donut.innerHTML = `<span class="donut-center"><strong>${total}</strong><small>次运行</small></span>`;
  document.querySelector('#risk-legend').innerHTML = [['高风险', count.block, 'var(--danger)'], ['需关注', count.notice, 'var(--warn)'], ['低风险', count.ok, 'var(--green)']].map(([label, value, color]) => `<div class="legend-item"><span class="legend-name"><span class="legend-dot" style="background:${color}"></span>${label}</span><strong class="mono">${value}</strong></div>`).join('');
}

