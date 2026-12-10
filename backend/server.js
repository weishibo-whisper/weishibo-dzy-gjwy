/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const path = require('node:path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { weiCheckDatabase } = require('./config/wei_db');
const { weiOk, weiFail } = require('./utils');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const port = Number(process.env.PORT || 9412);

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', async (_req, res, next) => {
  try {
    const database = await weiCheckDatabase();
    return weiOk(res, { service: 'wei-mediguardian', database }, '数据库连接正常');
  } catch (error) {
    next(error);
  }
});

app.use('/api/auth', require('./routes/wei_auth'));
app.use('/api', require('./routes/wei_public'));
app.use('/api/ai', require('./routes/wei_ai'));
app.use('/api/admin', require('./routes/wei_admin'));

app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.use((req, res) => weiFail(res, '接口不存在', 404, 404));

app.use((error, _req, res, _next) => {
  console.error('[wei_backend]', error);
  const duplicate = error?.code === 'ER_DUP_ENTRY';
  return weiFail(
    res,
    duplicate ? '记录已存在，请检查编号' : '服务器内部错误',
    duplicate ? 409 : 500,
    duplicate ? 409 : 500
  );
});

app.listen(port, () => {
  console.log(`wei_mediguardian running at http://localhost:${port}`);
});

