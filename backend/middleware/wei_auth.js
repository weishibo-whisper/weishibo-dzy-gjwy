/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiJwt = require('jsonwebtoken');
const { weiFail } = require('../utils');

function weiReadToken(req) {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : '';
}

function weiAuth(requiredRole = '') {
  return (req, res, next) => {
    const token = weiReadToken(req);
    if (!token) return weiFail(res, '未登录', 401, 401);
    try {
      const user = weiJwt.verify(token, process.env.JWT_SECRET || 'wei-dev-secret');
      if (requiredRole && user.role !== requiredRole) {
        return weiFail(res, '无权访问', 403, 403);
      }
      req.weiUser = user;
      next();
    } catch {
      return weiFail(res, '登录状态已过期', 401, 401);
    }
  };
}

function weiSignUser(user) {
  const payload = {
    id: user.wei_user_id,
    username: user.wei_username,
    role: user.wei_role
  };
  return weiJwt.sign(
    payload,
    process.env.JWT_SECRET || 'wei-dev-secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

module.exports = { weiAuth, weiSignUser };

