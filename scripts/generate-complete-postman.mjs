/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-11 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'docs', 'postman', 'weishibo-api.postman_collection.json');
const target = path.join(root, 'docs', 'postman', 'weishibo-api-complete.postman_collection.json');
const collection = JSON.parse(await fs.readFile(source, 'utf8'));

collection.info._postman_id = 'f02d95a1-36df-4d5b-9649-complete-mediguardian';
collection.info.name = '守药人 API 完整测试';
collection.info.description = '覆盖全部公开接口、登录鉴权、个人资料、AI 咨询、后台统计、三类实体列表/详情及临时药物 CRUD。';

const testEvent = lines => [{
  listen: 'test',
  script: { type: 'text/javascript', exec: lines }
}];
const preEvent = lines => [{
  listen: 'prerequest',
  script: { type: 'text/javascript', exec: lines }
}];
const bearer = token => [{ key: 'Authorization', value: `Bearer {{${token}}}` }];
const jsonHeader = () => [{ key: 'Content-Type', value: 'application/json' }];
const rawBody = value => ({ mode: 'raw', raw: JSON.stringify(value, null, 2) });
const request = (name, method, url, { headers = [], body, tests = [], prerequest = [] } = {}) => ({
  name,
  request: {
    method,
    header: headers,
    ...(body ? { body: rawBody(body) } : {}),
    url
  },
  event: [
    ...(prerequest.length ? preEvent(prerequest) : []),
    ...(tests.length ? testEvent(tests) : [])
  ]
});

const userLogin = collection.item.find(item => item.name === '10 用户登录');
const userLoginTest = userLogin.event.find(event => event.listen === 'test');
userLoginTest.script.exec = [
  "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
  "pm.test('用户登录成功', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.token).to.be.a('string'); pm.expect(b.data.user.role).to.eql('user'); pm.environment.set('userToken', b.data.token); });"
];

const adminLogin = collection.item.find(item => item.name === '11 管理员登录并保存 Token');
adminLogin.request.body.raw = JSON.stringify({
  account: 'wei_admin',
  password: 'Camp@2026',
  captchaId: '{{captchaId}}',
  captchaCode: '{{captchaCode}}'
}, null, 2);
userLogin.request.body.raw = JSON.stringify({
  account: 'wei_lin',
  password: 'Camp@2026',
  captchaId: '{{captchaId}}',
  captchaCode: '{{captchaCode}}'
}, null, 2);

const additions = [
  request('15 公开统计', 'GET', '{{baseUrl}}/stats/public', {
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('公开统计返回真实数据', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.patients).to.eql(8); pm.expect(b.data.drugs).to.eql(15); pm.expect(b.data.evidence).to.be.at.least(8); });"
    ]
  }),
  request('16 后台患者列表', 'GET', '{{baseUrl}}/admin/patients?page=1&size=8', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('患者管理列表可读取', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.total).to.eql(8); });"
    ]
  }),
  request('17 后台患者详情', 'GET', '{{baseUrl}}/admin/patients/p-001', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('患者管理详情完整', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.id).to.eql('p-001'); pm.expect(b.data.name).to.eql('王秀兰'); });"
    ]
  }),
  request('18 后台药物列表', 'GET', '{{baseUrl}}/admin/drugs?page=1&size=8', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('药物管理列表可读取', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.total).to.eql(15); });"
    ]
  }),
  request('19 后台药物详情', 'GET', '{{baseUrl}}/admin/drugs/warfarin', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('药物管理详情完整', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.id).to.eql('warfarin'); pm.expect(b.data.name).to.eql('华法林'); });"
    ]
  }),
  request('20 后台证据列表', 'GET', '{{baseUrl}}/admin/evidence?page=1&size=8', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('证据管理列表可读取', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.total).to.be.at.least(8); });"
    ]
  }),
  request('21 后台证据详情', 'GET', '{{baseUrl}}/admin/evidence/ev-001', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('证据管理详情完整', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.id).to.eql('ev-001'); });"
    ]
  }),
  request('22 后台新增临时药物', 'POST', '{{baseUrl}}/admin/drugs', {
    headers: [...bearer('adminToken'), ...jsonHeader()],
    body: {
      id: '{{tempDrugId}}',
      name: 'Postman 临时测试药物',
      className: '测试类别',
      usualDose: '仅用于接口测试',
      riskTags: '测试数据'
    },
    prerequest: [
      "pm.environment.set('tempDrugId', 'postman-test-' + Date.now());"
    ],
    tests: [
      "pm.test('HTTP 201', () => pm.response.to.have.status(201));",
      "pm.test('临时药物新增成功', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.id).to.eql(pm.environment.get('tempDrugId')); });"
    ]
  }),
  request('23 后台修改临时药物', 'PUT', '{{baseUrl}}/admin/drugs/{{tempDrugId}}', {
    headers: [...bearer('adminToken'), ...jsonHeader()],
    body: { usualDose: '修改后的测试用法' },
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('临时药物更新成功', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); });"
    ]
  }),
  request('24 后台删除临时药物', 'DELETE', '{{baseUrl}}/admin/drugs/{{tempDrugId}}', {
    headers: bearer('adminToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('临时药物删除成功', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); });"
    ]
  }),
  request('25 获取个人资料', 'GET', '{{baseUrl}}/auth/me', {
    headers: bearer('userToken'),
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('个人资料可读取', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.username).to.eql('wei_lin'); });"
    ]
  }),
  request('26 修改个人资料', 'PUT', '{{baseUrl}}/auth/me', {
    headers: [...bearer('userToken'), ...jsonHeader()],
    body: { fullName: '林晓', email: 'wei_lin@example.com' },
    tests: [
      "pm.test('HTTP 200', () => pm.response.to.have.status(200));",
      "pm.test('个人资料更新成功', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(0); pm.expect(b.data.fullName).to.eql('林晓'); });"
    ]
  }),
  request('27 用户注册-重复账号校验', 'POST', '{{baseUrl}}/auth/register', {
    headers: jsonHeader(),
    body: {
      fullName: '重复账号测试',
      username: 'wei_lin',
      email: 'wei_lin@example.com',
      password: 'Camp2026',
      captchaId: '{{captchaId}}',
      captchaCode: '{{captchaCode}}'
    },
    tests: [
      "pm.test('HTTP 409', () => pm.response.to.have.status(409));",
      "pm.test('重复账号响应统一', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(409); pm.expect(b).to.have.property('data'); });"
    ]
  }),
  request('28 管理员注册-错误注册码校验', 'POST', '{{baseUrl}}/auth/admin/register', {
    headers: jsonHeader(),
    body: {
      fullName: '管理员路由测试',
      username: 'postman_admin_route',
      email: 'postman_admin_route@example.com',
      password: 'Camp2026',
      adminCode: 'wrong-code',
      captchaId: '{{captchaId}}',
      captchaCode: '{{captchaCode}}'
    },
    tests: [
      "pm.test('HTTP 403', () => pm.response.to.have.status(403));",
      "pm.test('错误注册码响应统一', () => { const b = pm.response.json(); pm.expect(b.code).to.eql(403); pm.expect(b.msg).to.include('注册码'); pm.expect(b).to.have.property('data'); });"
    ]
  })
];

collection.item.push(...additions);

const captchaPreRequest = {
  listen: 'prerequest',
  script: {
    type: 'text/javascript',
    exec: [
      "pm.sendRequest({ url: pm.environment.get('baseUrl') + '/auth/captcha', method: 'GET' }, (error, response) => {",
      "  pm.test('图形验证码获取成功', () => { pm.expect(error).to.be.null; pm.expect(response.code).to.eql(200); });",
      "  const data = response.json().data;",
      "  const svg = atob(data.image.split(',')[1]);",
      "  const code = [...svg.matchAll(/<text[^>]*>([^<])<\\/text>/g)].map(item => item[1]).join('');",
      "  pm.environment.set('captchaId', data.captchaId);",
      "  pm.environment.set('captchaCode', code);",
      "});"
    ]
  }
};

for (const name of [
  '10 用户登录',
  '11 管理员登录并保存 Token',
  '27 用户注册-重复账号校验',
  '28 管理员注册-错误注册码校验'
]) {
  const item = collection.item.find(requestItem => requestItem.name === name);
  item.event = [
    captchaPreRequest,
    ...(item.event || []).filter(event => event.listen !== 'prerequest')
  ];
}

await fs.writeFile(target, `${JSON.stringify(collection, null, 2)}\n`, 'utf8');
console.log(`${target} (${collection.item.length} requests)`);
