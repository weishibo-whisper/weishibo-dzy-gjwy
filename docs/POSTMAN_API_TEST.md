# Postman API 测试说明

## 准备工作

1. 启动数据库和网站：

```powershell
cd D:\传智杯\gaoji-web\backend
npm start
```

2. 打开 Postman。
3. 导入集合文件：

```text
docs/postman/weishibo-api-complete.postman_collection.json
```

4. 导入环境文件：

```text
docs/postman/weishibo-api.postman_environment.json
```

5. 在 Postman 右上角选择“守药人本地环境”。

## 执行测试

1. 在集合上点击 `Run collection`。
2. 保持请求原始顺序。
3. 点击 `Run 守药人 API 完整测试`。
4. 全部 28 个请求应通过，集合中共有 61 项断言通过。

本次运行会新增一条带时间戳的临时药物，并在后续请求中修改和删除。
测试完成后数据库中不会保留该临时记录。

登录、注册、管理员登录和管理员注册请求会在 Pre-request Script 中自动获取
`GET /api/auth/captcha`，解析当前图形验证码并写入一次性挑战参数。

## 关键预期

| 请求 | 预期结果 |
|---|---|
| 健康检查 | `code=0`，MySQL 8.0.30，数据库名 `wei_mediguardian` |
| 患者列表 | `total=8` |
| 患者搜索 | `kw=王` 时返回 1 条，姓名为王秀兰 |
| 患者详情 | 7 种在用药、3 组相互作用 |
| 证据列表 | 至少 8 条证据 |
| 证据搜索 | `kw=出血` 时返回 2 条 |
| 证据详情 | `ev-001` 详情和正文可读取 |
| 审计列表 | 自动保存第一条记录的 `runId` |
| 审计详情 | 返回同一 `runId` 和执行轨迹 |
| 用户登录 | 返回用户 Token，角色为 `user` |
| 管理员登录 | 自动保存管理员 Token，角色为 `admin` |
| 未登录后台统计 | HTTP 401，且仍有 `code/msg/data` |
| 管理员后台统计 | HTTP 200，患者 8、药物 15 |
| AI 红旗咨询 | `safetyLevel=block` 并返回 `runId` |
| 后台三类实体 | 患者、药物、证据的列表和详情均可读取 |
| 临时药物 CRUD | 新增返回 201，修改和删除返回 200 |
| 个人资料 | 用户 Token 可读取并修改资料 |
| 用户重复注册 | HTTP 409，统一错误响应 |
| 管理员错误注册码 | HTTP 403，统一错误响应 |

## 适合放进报告的截图

优先截取以下两个画面：

1. `Run collection` 结果页，显示 28 个请求全部通过。
2. 患者搜索或后台统计请求页，左侧显示请求，右侧显示带 `code`、`msg`、
   `data` 的 JSON 响应。

截图不要展示 Postman 环境中的账号、密码或 Token 明文。
