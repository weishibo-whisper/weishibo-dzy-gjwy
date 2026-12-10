/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiExpress = require('express');
const { weiAsync } = require('../utils');
const { weiAuth } = require('../middleware/wei_auth');
const weiController = require('../controllers/wei_admin');

const weiRouter = weiExpress.Router();
weiRouter.use(weiAuth('admin'));
weiRouter.get('/stats', weiAsync(weiController.weiStats));
weiRouter.get('/:entity', weiAsync(weiController.weiList));
weiRouter.get('/:entity/:id', weiAsync(weiController.weiGet));
weiRouter.post('/:entity', weiAsync(weiController.weiCreate));
weiRouter.put('/:entity/:id', weiAsync(weiController.weiUpdate));
weiRouter.delete('/:entity/:id', weiAsync(weiController.weiDelete));

module.exports = weiRouter;

