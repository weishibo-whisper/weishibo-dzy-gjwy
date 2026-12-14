/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiExpress = require('express');
const { weiAsync } = require('../utils');
const { weiAuth } = require('../middleware/wei_auth');
const weiController = require('../controllers/wei_auth');

const weiRouter = weiExpress.Router();
weiRouter.get('/captcha', weiAsync(weiController.weiCaptcha));
weiRouter.post('/register', weiAsync((req, res) => weiController.weiRegister(req, res, 'user')));
weiRouter.post('/login', weiAsync((req, res) => weiController.weiLogin(req, res)));
weiRouter.post('/admin/register', weiAsync((req, res) => weiController.weiRegister(req, res, 'admin')));
weiRouter.post('/admin/login', weiAsync((req, res) => weiController.weiLogin(req, res, 'admin')));
weiRouter.get('/me', weiAuth(), weiAsync(weiController.weiMe));
weiRouter.put('/me', weiAuth(), weiAsync(weiController.weiUpdateMe));

module.exports = weiRouter;

