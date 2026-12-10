/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

function weiOk(res, data = {}, msg = 'ok', status = 200) {
  return res.status(status).json({ code: 0, msg, data });
}

function weiFail(res, msg = '请求失败', code = 1, status = 400, data = null) {
  return res.status(status).json({ code, msg, data });
}

function weiAsync(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function weiPagination(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const size = Math.min(50, Math.max(1, Number(query.size) || 8));
  return { page, size, offset: (page - 1) * size };
}

module.exports = { weiOk, weiFail, weiAsync, weiPagination };

