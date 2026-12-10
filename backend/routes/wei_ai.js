/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const express = require('express');
const { weiAsync } = require('../utils');
const { weiConsult } = require('../controllers/wei_ai');

const router = express.Router();
router.post('/consult', weiAsync(weiConsult));

module.exports = router;

