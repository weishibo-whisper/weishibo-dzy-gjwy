/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const express = require('express');
const { weiAsync } = require('../utils');
const { weiAuth } = require('../middleware/wei_auth');
const controller = require('../controllers/wei_admin');

const router = express.Router();
router.use(weiAuth('admin'));
router.get('/stats', weiAsync(controller.weiStats));
router.get('/:entity', weiAsync(controller.weiList));
router.get('/:entity/:id', weiAsync(controller.weiGet));
router.post('/:entity', weiAsync(controller.weiCreate));
router.put('/:entity/:id', weiAsync(controller.weiUpdate));
router.delete('/:entity/:id', weiAsync(controller.weiDelete));

module.exports = router;

