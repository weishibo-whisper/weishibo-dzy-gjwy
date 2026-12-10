/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const express = require('express');
const { weiAsync } = require('../utils');
const controller = require('../controllers/wei_public');

const router = express.Router();
router.get('/stats/public', weiAsync(controller.weiPublicStats));
router.get('/patients', weiAsync(controller.weiListPatients));
router.get('/patients/:id', weiAsync(controller.weiGetPatient));
router.get('/evidence', weiAsync(controller.weiListEvidence));
router.get('/evidence/:id', weiAsync(controller.weiGetEvidence));
router.get('/audit', weiAsync(controller.weiListAudits));
router.get('/audit/:runId', weiAsync(controller.weiGetAudit));

module.exports = router;

