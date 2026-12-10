/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiPath = require('node:path');
const weiExpress = require('express');
const weiCors = require('cors');
const weiDotenv = require('dotenv');
const { weiCheckDatabase } = require('./config/wei_db');
const { weiOk, weiFail } = require('./utils');

weiDotenv.config({ path: weiPath.join(__dirname, '.env') });

const weiApp = weiExpress();
const weiPort = Number(process.env.PORT || 9412);

weiApp.use(weiCors());
weiApp.use(weiExpress.json({ limit: '2mb' }));
weiApp.use(weiExpress.urlencoded({ extended: true }));

weiApp.get('/api/health', async (_req, res, next) => {
  try {
    const database = await weiCheckDatabase();
    return weiOk(res, { service: 'wei-mediguardian', database }, '数据库连接正常');
  } catch (error) {
    next(error);
  }
});

weiApp.use('/api/auth', require('./routes/wei_auth'));
weiApp.use('/api', require('./routes/wei_public'));
weiApp.use('/api/ai', require('./routes/wei_ai'));
weiApp.use('/api/admin', require('./routes/wei_admin'));

weiApp.use(weiExpress.static(weiPath.join(__dirname, '..', 'frontend')));
weiApp.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(weiPath.join(__dirname, '..', 'frontend', 'index.html'));
});

weiApp.use((req, res) => weiFail(res, '接口不存在', 404, 404));

weiApp.use((error, _req, res, _next) => {
  console.error('[wei_backend]', error);
  const duplicate = error?.code === 'ER_DUP_ENTRY';
  return weiFail(
    res,
    duplicate ? '记录已存在，请检查编号' : '服务器内部错误',
    duplicate ? 409 : 500,
    duplicate ? 409 : 500
  );
});

weiApp.listen(weiPort, () => {
  console.log(`wei_mediguardian running at http://localhost:${weiPort}`);
});

