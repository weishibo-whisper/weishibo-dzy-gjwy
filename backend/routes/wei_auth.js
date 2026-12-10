/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const express = require('express');
const { weiAsync } = require('../utils');
const { weiAuth } = require('../middleware/wei_auth');
const controller = require('../controllers/wei_auth');

const router = express.Router();
router.post('/register', weiAsync((req, res) => controller.weiRegister(req, res, 'user')));
router.post('/login', weiAsync((req, res) => controller.weiLogin(req, res)));
router.post('/admin/register', weiAsync((req, res) => controller.weiRegister(req, res, 'admin')));
router.post('/admin/login', weiAsync((req, res) => controller.weiLogin(req, res, 'admin')));
router.get('/me', weiAuth(), weiAsync(controller.weiMe));
router.put('/me', weiAuth(), weiAsync(controller.weiUpdateMe));

module.exports = router;

