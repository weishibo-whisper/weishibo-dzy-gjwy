/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiBcrypt = require('bcryptjs');
const { weiPool } = require('../config/wei_db');
const { weiSignUser } = require('../middleware/wei_auth');
const { weiOk, weiFail } = require('../utils');
const { weiIssueCaptcha, weiVerifyCaptcha } = require('../captcha');

function weiPublicUser(row) {
  return {
    id: row.wei_user_id,
    username: row.wei_username,
    email: row.wei_email,
    fullName: row.wei_full_name,
    role: row.wei_role,
    createdAt: row.wei_created_at
  };
}

function weiCaptcha(_req, res) {
  res.set('Cache-Control', 'no-store');
  return weiOk(res, weiIssueCaptcha(), '验证码已生成');
}

async function weiRegister(req, res, role = 'user') {
  if (!weiVerifyCaptcha(req.body.captchaId, req.body.captchaCode)) {
    return weiFail(res, '图形验证码错误或已过期');
  }
  const { username = '', email = '', password = '', fullName = '' } = req.body;
  if (!/^[A-Za-z0-9_]{4,20}$/.test(username)) {
    return weiFail(res, '用户名需为 4–20 位字母、数字或下划线');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return weiFail(res, '邮箱格式不正确');
  }
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,32}$/.test(password)) {
    return weiFail(res, '密码至少 8 位，并同时包含字母和数字');
  }
  if (role === 'admin' && req.body.adminCode !== process.env.ADMIN_REGISTER_CODE) {
    return weiFail(res, '管理员注册码错误', 403, 403);
  }
  const [exists] = await weiPool.query(
    'SELECT wei_user_id FROM wei_users WHERE wei_username=? OR wei_email=? LIMIT 1',
    [username, email]
  );
  if (exists.length) return weiFail(res, '用户名或邮箱已存在', 409, 409);
  const hash = await weiBcrypt.hash(password, 10);
  const [result] = await weiPool.query(
    `INSERT INTO wei_users
     (wei_username, wei_email, wei_password_hash, wei_full_name, wei_role)
     VALUES (?, ?, ?, ?, ?)`,
    [username, email, hash, fullName || username, role]
  );
  const [rows] = await weiPool.query(
    'SELECT * FROM wei_users WHERE wei_user_id=?',
    [result.insertId]
  );
  return weiOk(res, { user: weiPublicUser(rows[0]) }, '注册成功', 201);
}

async function weiLogin(req, res, requiredRole = '') {
  if (!weiVerifyCaptcha(req.body.captchaId, req.body.captchaCode)) {
    return weiFail(res, '图形验证码错误或已过期');
  }
  const account = String(req.body.account || '').trim();
  const password = String(req.body.password || '');
  if (!account || !password) return weiFail(res, '请输入用户名和密码');
  const [rows] = await weiPool.query(
    `SELECT * FROM wei_users
     WHERE wei_username=? OR wei_email=? LIMIT 1`,
    [account, account]
  );
  if (!rows.length || !(await weiBcrypt.compare(password, rows[0].wei_password_hash))) {
    return weiFail(res, '用户名或密码错误', 401, 401);
  }
  if (requiredRole && rows[0].wei_role !== requiredRole) {
    return weiFail(res, '该账号无后台权限', 403, 403);
  }
  return weiOk(res, {
    token: weiSignUser(rows[0]),
    user: weiPublicUser(rows[0])
  }, '登录成功');
}

async function weiMe(req, res) {
  const [rows] = await weiPool.query(
    'SELECT * FROM wei_users WHERE wei_user_id=?',
    [req.weiUser.id]
  );
  if (!rows.length) return weiFail(res, '用户不存在', 404, 404);
  return weiOk(res, weiPublicUser(rows[0]));
}

async function weiUpdateMe(req, res) {
  const { email = '', fullName = '' } = req.body;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return weiFail(res, '邮箱格式不正确');
  }
  await weiPool.query(
    `UPDATE wei_users SET
     wei_email=COALESCE(NULLIF(?,''),wei_email),
     wei_full_name=COALESCE(NULLIF(?,''),wei_full_name)
     WHERE wei_user_id=?`,
    [email, fullName, req.weiUser.id]
  );
  const [rows] = await weiPool.query(
    'SELECT * FROM wei_users WHERE wei_user_id=?',
    [req.weiUser.id]
  );
  return weiOk(res, weiPublicUser(rows[0]), '资料已更新');
}

module.exports = { weiCaptcha, weiRegister, weiLogin, weiMe, weiUpdateMe };

