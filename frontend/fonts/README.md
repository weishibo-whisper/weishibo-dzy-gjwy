<!--
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
-->

# 本地 iconfont 说明

项目使用 iconfont.cn 官网项目：

- 项目名称：`24002060412-魏士博-守药人-gjwy-dzy`
- 项目 ID：`5260515`
- `iconfont.woff2`、`iconfont.woff`、`iconfont.ttf`：官网下载后放入本地的字体文件。
- `iconfont.json`：官网导出的项目图标映射，用于核对图标名称和 Unicode。

CSS 在 `frontend/css/wei_main.css` 中通过 `@font-face` 引入字体，并使用
`wei-iconfont-*` 类映射导航、风险提示、按钮、表格操作和状态反馈。

