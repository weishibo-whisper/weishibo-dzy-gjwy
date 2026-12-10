# Figma 原型交付说明

## 原型方向

原型采用“医疗文书”视觉体系：

- 暖白纸面、近黑正文、医疗绿主操作、风险红提示。
- 1px 细线划分层级，圆角控制在 6–8px。
- 剂量、指标、耗时使用等宽数字。
- 页面为 1440px PC 端，不做响应式。

## Figma 文件结构

建议建立四个 Page：

1. `00-封面与流程`
2. `01-设计系统`
3. `02-前台页面`
4. `03-后台管理`

## 逐帧清单

| 帧名称 | 对应页面 |
|---|---|
| Cover | 项目封面 |
| Flow | 前台与后台用户流程 |
| Design System | 颜色、字体、组件 |
| 01-Home | 首页 |
| 02-Cases | 随访名单 |
| 03-Case Detail | 患者详情 |
| 04-Consult | 智能诊台 |
| 05-Evidence | 循证依据 |
| 06-Evidence Detail | 证据详情 |
| 07-Audit | 安全审计 |
| 08-Audit Detail | 轨迹回放 |
| 09-Login | 登录 |
| 10-Register | 注册 |
| 11-Profile | 个人中心 |
| A01-Admin Login | 管理员登录 |
| A02-Admin Register | 管理员注册 |
| A03-Dashboard | 仪表盘 |
| A04-Cases | 患者管理 |
| A05-Drugs | 药物管理 |
| A06-Evidence | 证据管理 |

## 原型连线

```text
Home -> Cases -> Case Detail -> Consult
Home -> Evidence -> Evidence Detail
Home -> Audit -> Audit Detail
Login -> Profile
Register -> Login
Admin Login -> Dashboard
Dashboard -> Cases / Drugs / Evidence
```

## 教师审核时需要提交

- Figma 只读分享链接。
- 首页原型截图。
- 页面清单与流程图。
- 一句说明：项目走“自拟题目 + 原创原型”路径，最终实现与 Figma 原型一致。

## 导入 Figma

1. 新建 Figma Design 文件，命名为 `24002060412-魏士博-守药人-原型`。
2. 建立 `00-封面与流程`、`01-设计系统`、`02-前台页面`、`03-后台管理` 四个 Page。
3. 把 `prototype/exports/figma/` 中对应的 PNG 拖入相应 Page。
4. 按文件编号建立 Frame，例如 `01-Home`、`02-Cases`、`03-Case Detail`。
5. 在 Prototype 模式中按本文件“原型连线”一节连接主要跳转。
6. 只读分享给任课教师，并把链接加入项目报告。

PNG 的作用是快速建立高保真视觉稿。若希望后续在 Figma 中逐层修改，
可以另行把页面区块重绘为可编辑 Frame，但本次课程提交不强制要求可编辑图层。

## 一致性检查

- 页面标题、导航、页脚与最终 HTML 一致。
- 按钮文案、风险颜色、表格字段与最终实现一致。
- 所有前台必选页面都有独立 Figma 帧。
- 后台三个实体均有列表原型，并标注新增/编辑弹窗。

