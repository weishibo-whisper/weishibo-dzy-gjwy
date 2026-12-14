<!--
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
-->

# 守药人接口文档

服务地址为 `http://127.0.0.1:9412`。除 `GET` 请求外，请求体统一使用
`Content-Type: application/json`。所有接口统一返回：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {}
}
```

`code=0` 表示成功，`400` 表示参数错误，`401` 表示未登录，
`403` 表示无权限，`404` 表示资源不存在，`409` 表示资源冲突。

## 1. 健康检查

请求：

```http
GET /api/health
```

响应示例：

```json
{
  "code": 0,
  "msg": "数据库连接正常",
  "data": {
    "service": "wei-mediguardian",
    "database": {
      "wei_version": "8.0.30",
      "wei_database": "wei_mediguardian"
    }
  }
}
```

## 2. 公开统计

请求：

```http
GET /api/stats/public
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "patients": 8,
    "drugs": 15,
    "evidence": 10,
    "runs": 32,
    "riskDistribution": [
      { "level": "block", "count": 3 },
      { "level": "notice", "count": 3 },
      { "level": "ok", "count": 2 }
    ]
  }
}
```

## 3. 患者列表与搜索

请求：

```http
GET /api/patients?page=1&size=8&kw=王&risk=block
```

参数：

- `page`：页码，默认 `1`
- `size`：每页条数，默认 `8`
- `kw`：搜索姓名、疾病或地区
- `risk`：`block`、`notice`、`ok`

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 1,
    "page": 1,
    "size": 8,
    "list": [
      {
        "id": "p-001",
        "name": "王秀兰",
        "age": 78,
        "sex": "女",
        "region": "河南·周口·某县",
        "conditions": "非瓣膜性心房颤动；高血压 2 级；2 型糖尿病",
        "riskLevel": "block",
        "riskText": "2 项高风险",
        "lastVisit": "2026-03-12",
        "medCount": 7
      }
    ]
  }
}
```

## 4. 患者详情

请求：

```http
GET /api/patients/p-001
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "patient": {
      "id": "p-001",
      "name": "王秀兰",
      "age": 78,
      "sex": "女",
      "conditions": "非瓣膜性心房颤动；高血压 2 级",
      "egfr": 42,
      "inr": 3.8,
      "riskLevel": "block",
      "riskText": "2 项高风险"
    },
    "meds": [
      {
        "id": 1,
        "drugId": "warfarin",
        "name": "华法林",
        "className": "维生素K拮抗剂",
        "dose": "2.5 mg",
        "frequency": "每晚一次",
        "source": "县医院处方",
        "since": "2023-04",
        "riskTags": ["出血", "高警示药品"]
      }
    ],
    "interactions": [
      {
        "id": "int-001",
        "a": "华法林",
        "b": "阿司匹林",
        "severity": "high",
        "mechanism": "抗凝与抗血小板作用叠加",
        "action": "出现出血信号时优先线下就医"
      }
    ]
  }
}
```

## 5. 证据列表、搜索和分类

请求：

```http
GET /api/evidence?page=1&size=8&kw=出血&category=相互作用
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 2,
    "page": 1,
    "size": 8,
    "list": [
      {
        "id": "ev-001",
        "title": "抗凝、抗血小板与 NSAID 的三重出血风险",
        "category": "相互作用",
        "summary": "三种常用药叠加时，消化道出血风险显著升高。",
        "source": "INTERACT · 2025",
        "level": "A级",
        "refs": 8,
        "rule": "华法林 + 阿司匹林 + NSAID"
      }
    ]
  }
}
```

## 6. 证据详情

请求：

```http
GET /api/evidence/ev-001
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "id": "ev-001",
    "title": "抗凝、抗血小板与 NSAID 的三重出血风险",
    "category": "相互作用",
    "summary": "三种常用药叠加时，消化道出血风险显著升高。",
    "source": "INTERACT · 2025",
    "level": "A级",
    "refs": 8,
    "rule": "华法林 + 阿司匹林 + NSAID",
    "content": "推荐意见：同时使用口服抗凝药、抗血小板药和 NSAID 时，应系统评估出血风险。",
    "updatedAt": "2026-12-11 13:50:00"
  }
}
```

## 7. 审计列表

请求：

```http
GET /api/audit?page=1&size=8
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 32,
    "page": 1,
    "size": 8,
    "list": [
      {
        "runId": "wei_run_001",
        "patientId": "p-001",
        "patientName": "王秀兰",
        "question": "牙龈出血、大便发黑怎么办？",
        "mode": "llm",
        "toolCount": 3,
        "safetyLevel": "block",
        "confidence": 0.93,
        "durationMs": 480
      }
    ]
  }
}
```

## 8. 审计详情

请求：

```http
GET /api/audit/wei_run_001
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "runId": "wei_run_001",
    "patientId": "p-001",
    "patientName": "王秀兰",
    "question": "牙龈出血、大便发黑怎么办？",
    "mode": "llm",
    "toolCount": 3,
    "safetyLevel": "block",
    "confidence": 0.93,
    "durationMs": 1288,
    "trace": [
      { "title": "载入患者档案", "status": "done", "detail": "王秀兰" },
      { "title": "核查药物相互作用", "status": "done", "detail": "3 组，高风险 2 组" },
      { "title": "调用大模型", "status": "done", "detail": "deepseek-chat" },
      { "title": "安全守门", "status": "done", "detail": "block" }
    ]
  }
}
```

## 9. 获取图形验证码

请求：

```http
GET /api/auth/captcha
```

响应示例：

```json
{
  "code": 0,
  "msg": "验证码已生成",
  "data": {
    "captchaId": "c0d8c12e5f3f4f2d9e8a7b6c5d4e3f2a1b0c",
    "image": "data:image/svg+xml;base64,PHN2Zy...",
    "expiresIn": 300
  }
}
```

验证码 5 分钟有效且只能使用一次。登录和注册时需同时提交
`captchaId` 与 `captchaCode`，验证码不区分大小写。

## 10. 用户注册

请求：

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "username": "wei_demo",
  "email": "wei_demo@example.com",
  "password": "Camp2026",
  "fullName": "演示用户",
  "captchaId": "CAPTCHA_ID",
  "captchaCode": "A7K2"
}
```

成功响应示例（`HTTP 201`）：

```json
{
  "code": 0,
  "msg": "注册成功",
  "data": {
    "user": {
      "id": 9,
      "username": "wei_demo",
      "email": "wei_demo@example.com",
      "fullName": "演示用户",
      "role": "user",
      "createdAt": "2026-12-14T04:00:00.000Z"
    }
  }
}
```

## 11. 用户登录

请求：

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "account": "wei_lin",
  "password": "Camp@2026",
  "captchaId": "CAPTCHA_ID",
  "captchaCode": "A7K2"
}
```

响应示例：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": 2,
      "username": "wei_lin",
      "role": "user"
    }
  }
}
```

## 12. 获取当前用户

请求：

```http
GET /api/auth/me
Authorization: Bearer USER_JWT_TOKEN
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "id": 2,
    "username": "wei_lin",
    "email": "wei_lin@example.com",
    "fullName": "林晓",
    "role": "user",
    "createdAt": "2026-12-10T02:00:00.000Z"
  }
}
```

## 13. 修改当前用户

请求：

```http
PUT /api/auth/me
Authorization: Bearer USER_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "email": "wei_lin@example.com",
  "fullName": "林晓"
}
```

响应示例：

```json
{
  "code": 0,
  "msg": "资料已更新",
  "data": {
    "id": 2,
    "username": "wei_lin",
    "email": "wei_lin@example.com",
    "fullName": "林晓",
    "role": "user"
  }
}
```

## 14. 管理员登录

请求：

```http
POST /api/auth/admin/login
Content-Type: application/json
```

```json
{
  "account": "wei_admin",
  "password": "Camp@2026",
  "captchaId": "CAPTCHA_ID",
  "captchaCode": "A7K2"
}
```

响应示例：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "token": "ADMIN_JWT_TOKEN",
    "user": {
      "id": 1,
      "username": "wei_admin",
      "role": "admin"
    }
  }
}
```

## 15. 管理员注册

请求：

```http
POST /api/auth/admin/register
Content-Type: application/json
```

```json
{
  "username": "wei_admin_demo",
  "email": "wei_admin_demo@example.com",
  "password": "Camp2026",
  "fullName": "演示管理员",
  "adminCode": "ADMIN_REGISTER_CODE",
  "captchaId": "CAPTCHA_ID",
  "captchaCode": "A7K2"
}
```

成功响应示例（`HTTP 201`）：

```json
{
  "code": 0,
  "msg": "注册成功",
  "data": {
    "user": {
      "id": 10,
      "username": "wei_admin_demo",
      "role": "admin"
    }
  }
}
```

## 16. AI 用药咨询

请求：

```http
POST /api/ai/consult
Content-Type: application/json
```

```json
{
  "patientId": "p-001",
  "question": "最近牙龈出血、大便发黑，是不是止痛药引起的？"
}
```

真实模型调用成功的响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "runId": "wei_run_1797222923812",
    "mode": "llm",
    "model": "deepseek-chat",
    "safetyLevel": "block",
    "durationMs": 1288,
    "answer": "不能继续观察，请立即线下就医。黑便提示疑似消化道出血……",
    "interactions": [
      {
        "wei_interaction_id": "int-001",
        "wei_severity": "high"
      }
    ],
    "trace": [
      { "title": "载入患者档案", "status": "done", "detail": "王秀兰" },
      { "title": "核查药物相互作用", "status": "done", "detail": "3 组，高风险 2 组" },
      { "title": "调用大模型", "status": "done", "detail": "deepseek-chat" },
      { "title": "安全守门", "status": "done", "detail": "block" }
    ]
  }
}
```

模型不可用时仍返回规则引擎结果，此时 `mode` 为 `mock`。

## 17. 后台统计

请求：

```http
GET /api/admin/stats
Authorization: Bearer ADMIN_JWT_TOKEN
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "patients": 8,
    "drugs": 15,
    "evidence": 10,
    "runs": 32,
    "riskDistribution": [
      { "level": "block", "count": 3 },
      { "level": "notice", "count": 3 },
      { "level": "ok", "count": 2 }
    ],
    "consultationTrend": [
      { "day": "2026-12-08", "count": 1 },
      { "day": "2026-12-09", "count": 1 },
      { "day": "2026-12-10", "count": 10 }
    ]
  }
}
```

未携带管理员 Token 时返回 `HTTP 401`；普通用户 Token 返回 `HTTP 403`。

## 18. 后台实体列表

`entity` 可取 `patients`、`drugs`、`evidence`。列表支持 `page`、`size`、`kw`。

请求：

```http
GET /api/admin/drugs?page=1&size=8&kw=华法林
Authorization: Bearer ADMIN_JWT_TOKEN
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 1,
    "page": 1,
    "size": 8,
    "list": [
      {
        "id": "warfarin",
        "name": "华法林",
        "aliases": "华法林钠,华法令",
        "className": "维生素K拮抗剂",
        "indications": "房颤卒中预防；静脉血栓栓塞",
        "usualDose": "个体化，按 INR 调整",
        "riskTags": "出血,高警示药品"
      }
    ]
  }
}
```

## 19. 后台实体详情

请求：

```http
GET /api/admin/drugs/warfarin
Authorization: Bearer ADMIN_JWT_TOKEN
```

响应示例：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "id": "warfarin",
    "name": "华法林",
    "className": "维生素K拮抗剂",
    "indications": "房颤卒中预防；静脉血栓栓塞",
    "usualDose": "个体化，按 INR 调整",
    "elderlyCaution": "出血风险高，跌倒和多重用药者需加强监测",
    "renalNote": "主要经肝代谢，但需关注合并用药与出血",
    "monitoring": "INR,大便隐血,血红蛋白",
    "riskTags": "出血,高警示药品"
  }
}
```

## 20. 后台实体新增

请求：

```http
POST /api/admin/drugs
Authorization: Bearer ADMIN_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "id": "postman-test-drug",
  "name": "测试药物",
  "className": "测试类别",
  "usualDose": "仅供接口测试"
}
```

成功响应示例（`HTTP 201`）：

```json
{
  "code": 0,
  "msg": "新增成功",
  "data": {
    "id": "postman-test-drug"
  }
}
```

## 21. 后台实体修改

请求：

```http
PUT /api/admin/drugs/postman-test-drug
Authorization: Bearer ADMIN_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "usualDose": "修改后的测试用法"
}
```

响应示例：

```json
{
  "code": 0,
  "msg": "更新成功",
  "data": {
    "id": "postman-test-drug"
  }
}
```

## 22. 后台实体删除

请求：

```http
DELETE /api/admin/drugs/postman-test-drug
Authorization: Bearer ADMIN_JWT_TOKEN
```

响应示例：

```json
{
  "code": 0,
  "msg": "删除成功",
  "data": {
    "id": "postman-test-drug"
  }
}
```
