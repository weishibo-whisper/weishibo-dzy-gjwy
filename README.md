<!--
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
-->

# 守药人 MediGuardian

《高级网页设计I》三级项目。项目面向基层医疗与家庭用药安全，提供患者随访、
药物相互作用核查、循证依据、AI 问药、安全审计及后台内容管理。

## 发布地址

GitHub 公开仓库：

```text
https://github.com/weishibo-whisper/weishibo-dzy-gjwy
```

## 技术架构

- 前端：原生 HTML、CSS、JavaScript（ES6+）
- 后端：Node.js + Express，RESTful + MVC 风格
- 数据库：MySQL 8
- 端口：`9412`
- 静态资源：由 Express 的 `express.static` 托管 `frontend/`
- 图标：iconfont.cn 项目 `5260515` 下载到 `frontend/fonts/` 的本地 iconfont
- 登录鉴权：bcrypt 密码哈希 + JWT
- AI 能力：OpenAI 兼容 Chat Completions 接口；未配置密钥时自动降级为规则引擎

项目没有使用 React、Vue、jQuery、Bootstrap、Tailwind、CDN 或在线图片。

## 项目结构

```text
gaoji-web/
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── fonts/
│   ├── index.html
│   ├── cases.html
│   ├── case-detail.html
│   ├── consult.html
│   ├── evidence.html
│   ├── evidence-detail.html
│   ├── audit.html
│   ├── audit-detail.html
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   └── admin-*.html
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── database/
│   ├── server.js
│   ├── wei_interface.md
│   └── wei_database.md
├── docs/
└── weishibo-prompt.md
```

## 本地运行

### 1. 配置数据库连接

复制环境变量模板：

```powershell
Copy-Item backend/.env.example backend/.env
```

编辑 `backend/.env`，填写本机 MySQL 连接信息，并确认：

```env
PORT=9412
DB_NAME=wei_mediguardian
JWT_SECRET=替换为随机长字符串
ADMIN_REGISTER_CODE=替换为管理员注册码
```

### 2. 初始化数据库

```powershell
cd backend
npm install
npm run db:init
```

该命令会执行 `backend/database/wei_schema_seed.sql`，创建数据库、8 张业务表
并写入测试数据。

### 3. 启动项目

```powershell
cd backend
npm start
```

浏览器访问：

```text
http://localhost:9412
```

健康检查：

```text
http://localhost:9412/api/health
```

如果 `9412` 被其他项目占用，可以临时指定测试端口：

```powershell
$env:PORT=9413
npm start
```

正式提交版本仍固定使用 `9412`。

## 测试账号

普通用户：

```text
wei_lin / Camp@2026
```

管理员：

```text
wei_admin / Camp@2026
```

管理员注册码只保存在 `backend/.env`，不进入前端代码和 Git。

## AI 配置

在 `backend/.env` 中设置 OpenAI 兼容接口：

```env
LLM_BASE_URL=模型接口基础地址
LLM_MODEL=模型名称
LLM_API_KEY=模型访问密钥
```

未配置密钥、断网或模型请求失败时，接口会降级到确定性规则引擎，保证演示流程
仍可运行。

## 原型

- Figma 设计文件与原型演示链接：`docs/FIGMA_LINKS.md`
- Figma 导入说明：`docs/FIGMA_PROTOTYPE.md`
- 页面清单：`docs/PAGE_INVENTORY.md`

## 当前验证

- MySQL 8.0.30 数据库初始化成功。
- 前台 11 页、后台 6 页均已渲染。
- 15 个浏览器页面检查通过，无控制台错误。
- 未登录访问 `/api/admin/stats` 返回 HTTP 401。
- 管理员登录、仪表盘统计、患者列表和药物 CRUD 已实测。
- AI 诊台可通过规则引擎识别红旗症状并写入审计轨迹。
- `npm run test:llm` 已完成真实 DeepSeek 连通性测试。
- 真实模型咨询接口实测返回 `mode=llm`，红旗症状返回 `block`。

