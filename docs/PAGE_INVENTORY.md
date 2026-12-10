# 页面清单

## 前台页面

| 序号 | 文件 | 页面 | 层级 | 核心功能 |
|---|---|---|---|---|
| 1 | `index.html` | 首页 | 一级 | 项目介绍、数据概览、能力入口 |
| 2 | `cases.html` | 随访名单 | 二级 | 搜索、风险筛选、患者列表 |
| 3 | `case-detail.html?id=` | 患者详情 | 三级 | 用药清单、检验指标、相互作用 |
| 4 | `consult.html?id=` | 智能诊台 | 功能页 | AI 问答、安全提示、证据引用 |
| 5 | `evidence.html` | 循证依据 | 二级 | 分类、搜索、证据列表 |
| 6 | `evidence-detail.html?id=` | 证据详情 | 三级 | 正文、来源、关联规则 |
| 7 | `audit.html` | 安全审计 | 功能页 | 风险统计、运行记录、筛选 |
| 8 | `audit-detail.html?runId=` | 轨迹回放 | 三级 | 工具调用、耗时、证据链 |
| 9 | `login.html` | 登录 | 必选 | 表单校验、token 保存 |
| 10 | `register.html` | 注册 | 必选 | 用户注册、密码规则 |
| 11 | `profile.html` | 个人中心 | 必选 | 账号、收藏、搜索历史、设置 |

## 后台页面

| 文件 | 页面 | 核心功能 |
|---|---|---|
| `admin-login.html` | 管理员登录 | 后台鉴权 |
| `admin-register.html` | 管理员注册 | 注册码校验 |
| `admin-dashboard.html` | 仪表盘 | 风险分布、趋势图、数据概览 |
| `admin-cases.html` | 患者管理 | 增删改查、搜索、分页 |
| `admin-drugs.html` | 药物管理 | 增删改查、搜索、分页 |
| `admin-evidence.html` | 证据管理 | 增删改查、搜索、分页 |

患者、药物、证据三个实体覆盖前台列表和详情的主要内容。

