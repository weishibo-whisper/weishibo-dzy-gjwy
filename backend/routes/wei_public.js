/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiExpress = require('express');
const { weiAsync } = require('../utils');
const weiController = require('../controllers/wei_public');

const weiRouter = weiExpress.Router();
weiRouter.get('/stats/public', weiAsync(weiController.weiPublicStats));
weiRouter.get('/patients', weiAsync(weiController.weiListPatients));
weiRouter.get('/patients/search', weiAsync(weiController.weiListPatients));
weiRouter.get('/patients/:id', weiAsync(weiController.weiGetPatient));
weiRouter.get('/evidence', weiAsync(weiController.weiListEvidence));
weiRouter.get('/evidence/search', weiAsync(weiController.weiListEvidence));
weiRouter.get('/evidence/:id', weiAsync(weiController.weiGetEvidence));
weiRouter.get('/audit', weiAsync(weiController.weiListAudits));
weiRouter.get('/audit/:runId', weiAsync(weiController.weiGetAudit));

module.exports = weiRouter;

