<!--
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
-->

# 接口文档

所有接口统一返回：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {}
}
```

`code=0` 表示成功，`code=401` 表示未登录，`code=403` 表示无权限，
`code=404` 表示资源不存在。

## 健康检查

```text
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

## 公开统计

```text
GET /api/stats/public
```

返回患者、药物、证据、审计数量及风险分布。

## 患者列表与搜索

```text
GET /api/patients?page=1&size=8&kw=王&risk=block
GET /api/patients/search?kw=王&page=1&size=8
```

参数：

- `page`：页码
- `size`：每页条数
- `kw`：搜索姓名、疾病或地区
- `risk`：`block`、`notice`、`ok`

## 患者详情

```text
GET /api/patients/p-001
```

返回患者、在用药清单和药物相互作用。前端通过
`case-detail.html?id=p-001` 读取 URL 参数后调用该接口。

## 证据列表、搜索和分类

```text
GET /api/evidence?page=1&size=8&kw=出血&category=相互作用
GET /api/evidence/search?kw=出血&page=1&size=8
```

## 证据详情

```text
GET /api/evidence/ev-001
```

前端对应地址：

```text
evidence-detail.html?id=ev-001
```

## 审计列表与详情

```text
GET /api/audit?page=1&size=8
GET /api/audit/wei_run_001
```

## 用户注册与登录

```text
POST /api/auth/register
POST /api/auth/login
```

登录请求示例：

```json
{
  "account": "wei_lin",
  "password": "Camp@2026"
}
```

响应包含 JWT：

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

## 当前用户

```text
GET /api/auth/me
PUT /api/auth/me
Authorization: Bearer JWT_TOKEN
```

## 管理员登录与注册

```text
POST /api/auth/admin/login
POST /api/auth/admin/register
```

管理员注册需额外提交 `adminCode`，注册码从后端环境变量读取。

## AI 用药咨询

```text
POST /api/ai/consult
```

请求示例：

```json
{
  "patientId": "p-001",
  "question": "最近牙龈出血、大便发黑，是不是止痛药引起的？"
}
```

红旗症状返回 `block`，并写入审计轨迹：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "runId": "wei_run_...",
    "mode": "mock",
    "safetyLevel": "block",
    "answer": "检测到疑似消化道出血，请尽快线下就医……"
  }
}
```

## 后台统计

```text
GET /api/admin/stats
Authorization: Bearer ADMIN_JWT_TOKEN
```

未携带管理员 token 返回 HTTP 401。

## 后台实体 CRUD

```text
GET    /api/admin/:entity
GET    /api/admin/:entity/:id
POST   /api/admin/:entity
PUT    /api/admin/:entity/:id
DELETE /api/admin/:entity/:id
```

`entity` 可取 `patients`、`drugs`、`evidence`。列表支持 `page`、`size`、
`kw` 参数，所有接口均需要管理员角色。

