# 项目开发规则

## 项目身份

- 项目名称：守药人 MediGuardian
- 姓名：魏士博
- 学号：24002060412
- 选题类型：自拟题目、原创 Figma 原型
- 前端端型：PC 端，不要求响应式

## 技术栈

- 前端目录：`frontend/`
- 前端只使用原生 HTML、CSS、JavaScript（ES6+）。
- 禁止 Vue、React、Next.js、jQuery、Bootstrap、Tailwind、任何 UI
  组件库、CSS 框架和 CDN 在线资源。
- 允许 ECharts、Swiper、animate.css、本地 iconfont；依赖文件必须
  下载到 `frontend/` 内，不提交 `node_modules/`。
- 后端目录：`backend/`
- 后端使用 Node.js + Express，RESTful + MVC 风格。
- 所有接口以 `/api/` 开头，统一响应格式：
  `{ "code": 0, "msg": "提示信息", "data": {} }`。
- 数据库使用 MySQL，连接凭据只写入 `backend/.env`。
- Express 使用 `express.static` 托管 `frontend/`。

## 命名约定

- CSS ID、CSS 类、JavaScript 变量、JavaScript 函数、数据库表和字段
  统一以 `wei` 开头。
- 所有前台资源和代码文件使用英文命名，页面入口统一使用 HTML。
- 每个代码文件头部包含：
  `姓名：魏士博 | 学号：24002060412 |`
  `时间：yyyy-mm-dd | 大模型：{模型名称}`

## 页面与数据要求

- 前台至少 11 页，必须包含首页、列表、详情、登录、注册和个人中心。
- 详情页通过 URL 查询参数 `id` 或 `runId` 加载。
- 主数据由 MySQL 和 REST 接口驱动，前端不得写死列表与详情数据。
- 后台至少管理患者、药物、证据三个实体。
- 每个实体必须支持列表、搜索、分页、新增、编辑和删除。
- 后台接口必须验证 JWT 和管理员角色，未登录返回 HTTP 401。
- 仪表盘图表由统计接口真实数据驱动。
- 每张业务表至少准备 8 条有业务意义的测试数据。

## 记录文件

- `weishibo-prompt.md`：追加记录每次开发任务的日期、完整提示词、模型、
  产出和修改，不覆盖历史内容。
- `weishibo-interface.md`：记录接口路径、方法、参数、响应示例和修改时间。
- `weishibo-database.md`：按执行顺序记录 SQL，仅凭文档即可重建数据库。
- `README.md`：持续维护项目概况、技术架构和本地运行步骤。

## 原型优先

- 自拟题目提交原创原型并经教师确认后再进入页面开发。
- 最终页面必须与 `docs/FIGMA_PROTOTYPE.md` 中的原型一致。
- 页面文字使用 HTML 与 CSS 实现，禁止用带文字截图充当页面内容。

## 质量要求

- 不使用浮动布局；使用 Flex 或 Grid。
- 每个页面包含页头、主体和页脚，并设置正确 viewport。
- 至少 6 个 JavaScript 效果和 3 处动画。
- JavaScript 效果和动画在报告中写明触发方式、用途、时长和缓动。
- 本地图片、字体和 iconfont 必须能正常加载。
- 提交前检查浏览器控制台、接口鉴权、URL 传参和图表数据来源。

