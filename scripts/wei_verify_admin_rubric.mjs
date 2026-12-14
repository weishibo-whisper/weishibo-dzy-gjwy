/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

const base = 'http://127.0.0.1:9412/api';
const results = [];
const cleanup = [];

function check(name, condition, detail = '') {
  results.push({ name, passed: Boolean(condition), detail });
  if (!condition) console.error(`FAIL ${name}${detail ? `: ${detail}` : ''}`);
  else console.log(`PASS ${name}`);
}

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });
  const text = await response.text();
  let payload = null;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text };
  }
  return { status: response.status, payload };
}

async function login(account) {
  const captchaResponse = await request('/auth/captcha');
  const captcha = captchaResponse.payload.data;
  const svg = Buffer.from(captcha.image.split(',')[1], 'base64').toString();
  const captchaCode = [...svg.matchAll(/<text[^>]*>([^<])<\/text>/g)]
    .map(item => item[1])
    .join('');
  return request('/auth/login', {
    method: 'POST',
    body: {
      account,
      password: 'Camp@2026',
      captchaId: captcha.captchaId,
      captchaCode
    }
  });
}

const adminLogin = await login('wei_admin');
check('管理员登录', adminLogin.status === 200 && adminLogin.payload.data?.user.role === 'admin');
const adminToken = adminLogin.payload.data?.token || '';
const adminHeaders = { Authorization: `Bearer ${adminToken}` };

const userLogin = await login('wei_lin');
check('普通用户登录', userLogin.status === 200 && userLogin.payload.data?.user.role === 'user');
const userToken = userLogin.payload.data?.token || '';

const anonymousList = await request('/admin/patients?page=1&size=1');
check('未登录访问管理接口被拦截', anonymousList.status === 401, `HTTP ${anonymousList.status}`);

const userList = await request('/admin/patients?page=1&size=1', {
  headers: { Authorization: `Bearer ${userToken}` }
});
check('普通用户不能访问管理员接口', userList.status === 403, `HTTP ${userList.status}`);

const searchCases = [
  ['patients', '王', '患者搜索'],
  ['drugs', '华法林', '药物搜索'],
  ['evidence', '出血', '证据搜索']
];
for (const [entity, keyword, label] of searchCases) {
  const response = await request(
    `/admin/${entity}?page=1&size=1&kw=${encodeURIComponent(keyword)}`,
    { headers: adminHeaders }
  );
  check(
    label,
    response.status === 200 &&
      response.payload.code === 0 &&
      response.payload.data.list.length > 0,
    `HTTP ${response.status}, total=${response.payload.data?.total}`
  );
}

for (const entity of ['patients', 'drugs', 'evidence']) {
  const first = await request(`/admin/${entity}?page=1&size=1`, { headers: adminHeaders });
  const second = await request(`/admin/${entity}?page=2&size=1`, { headers: adminHeaders });
  check(
    `${entity} 分页`,
    first.status === 200 &&
      second.status === 200 &&
      first.payload.data.page === 1 &&
      second.payload.data.page === 2 &&
      first.payload.data.list[0]?.id !== second.payload.data.list[0]?.id,
    `first=${first.payload.data?.list[0]?.id}, second=${second.payload.data?.list[0]?.id}`
  );
}

const detailCases = [
  ['patients', 'p-001', ['name', 'age', 'conditions', 'riskText']],
  ['drugs', 'warfarin', ['name', 'className', 'usualDose', 'riskTags']],
  ['evidence', 'ev-001', ['title', 'category', 'summary', 'content']]
];
for (const [entity, id, fields] of detailCases) {
  const response = await request(`/admin/${entity}/${id}`, { headers: adminHeaders });
  check(
    `${entity} 详情`,
    response.status === 200 && fields.every(field => response.payload.data?.[field] !== undefined),
    `HTTP ${response.status}`
  );
}

const suffix = Date.now().toString().slice(-9);
const entities = [
  {
    name: 'patients',
    id: `rbp${suffix}`,
    create: {
      id: `rbp${suffix}`,
      name: '评分测试患者',
      age: 68,
      sex: '女',
      region: '测试地区',
      conditions: '高血压',
      egfr: 60,
      inr: 1.1,
      potassium: 4.1,
      hemoglobin: 120,
      adherence: 90,
      chiefComplaint: '用药复核',
      lastVisit: '2026-12-14',
      riskLevel: 'ok',
      riskText: '低风险'
    },
    update: { riskText: '复核后低风险' }
  },
  {
    name: 'drugs',
    id: `rbd${suffix}`,
    create: {
      id: `rbd${suffix}`,
      name: '评分测试药物',
      className: '测试类别',
      usualDose: '每日一次'
    },
    update: { usualDose: '每日两次' }
  },
  {
    name: 'evidence',
    id: `rbe${suffix}`,
    create: {
      id: `rbe${suffix}`,
      title: '评分测试证据',
      category: '用药安全',
      summary: '用于后台 CRUD 自动核验',
      source: '本地测试',
      level: 'B',
      content: '该记录仅用于自动化测试，运行结束后删除。'
    },
    update: { summary: '已完成后台更新核验' }
  }
];

try {
  for (const entity of entities) {
    const create = await request(`/admin/${entity.name}`, {
      method: 'POST',
      headers: adminHeaders,
      body: entity.create
    });
    check(`${entity.name} 新增`, create.status === 201 && create.payload.code === 0);
    cleanup.push(entity);

    const created = await request(`/admin/${entity.name}/${entity.id}`, {
      headers: adminHeaders
    });
    check(`${entity.name} 新增后查询`, created.status === 200 && created.payload.data?.id === entity.id);

    const update = await request(`/admin/${entity.name}/${entity.id}`, {
      method: 'PUT',
      headers: adminHeaders,
      body: entity.update
    });
    check(`${entity.name} 修改`, update.status === 200 && update.payload.code === 0);

    const updated = await request(`/admin/${entity.name}/${entity.id}`, {
      headers: adminHeaders
    });
    const updateKey = Object.keys(entity.update)[0];
    check(
      `${entity.name} 修改后查询`,
      String(updated.payload.data?.[updateKey]) === String(entity.update[updateKey])
    );

    const remove = await request(`/admin/${entity.name}/${entity.id}`, {
      method: 'DELETE',
      headers: adminHeaders
    });
    check(`${entity.name} 删除`, remove.status === 200 && remove.payload.code === 0);

    const removed = await request(`/admin/${entity.name}/${entity.id}`, {
      headers: adminHeaders
    });
    check(`${entity.name} 删除后不可再查询`, removed.status === 404);
    cleanup.pop();
  }
} finally {
  for (const entity of cleanup) {
    await request(`/admin/${entity.name}/${entity.id}`, {
      method: 'DELETE',
      headers: adminHeaders
    });
  }
}

const failed = results.filter(result => !result.passed);
console.log(JSON.stringify({
  checks: results.length,
  passed: results.length - failed.length,
  failed: failed.length
}, null, 2));
if (failed.length) process.exitCode = 1;
