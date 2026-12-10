# JavaScript 效果与动画清单

| 编号 | 类型 | 名称 | 用途 | 触发方式 | 实现位置 |
|---|---|---|---|---|---|
| 1 | JavaScript | 首页轮播 | 展示用药核对、风险识别和审计流程 | 每 4.2 秒自动播放，点击圆点切换 | `frontend/js/wei_home.js` |
| 2 | JavaScript | Tab 分类 | 切换证据分类 | 点击分类标签 | `frontend/js/wei_evidence.js` |
| 3 | JavaScript | 滚动监听 | 导航阴影与返回顶部按钮 | 页面 `scroll` 事件 | `frontend/js/wei_common.js` |
| 4 | JavaScript | 本地存储 | 保持大字模式、登录信息和搜索历史 | 页面加载、点击按钮、搜索提交 | `frontend/js/wei_common.js`、`wei_cases.js` |
| 5 | JavaScript | 表单校验 | 校验登录、注册和后台编辑表单 | 表单 `submit` 事件 | `frontend/js/wei_auth.js`、`wei_admin_auth.js` |
| 6 | JavaScript | 搜索过滤 | 按关键词和风险等级筛选患者 | 输入框 `input` 和回车 | `frontend/js/wei_cases.js` |
| 7 | JavaScript | AI 对话请求 | 调用规则引擎或 LLM 并渲染回答 | 聊天表单 `submit` | `frontend/js/wei_consult.js` |
| 8 | 动画 | CSS Transition | 按钮、卡片和弹窗状态反馈 | Hover、点击和弹窗打开 | `frontend/css/wei_main.css` |
| 9 | 动画 | CSS Animation | 风险徽标呼吸、页面进入和 Toast 提示 | 页面加载和状态变化 | `frontend/css/wei_main.css`、`wei_project.css` |
| 10 | 动画 | Canvas | 首页风险环图和后台趋势图 | 页面加载、Resize、图表数据更新 | `frontend/js/wei_home.js`、`wei_admin_dashboard.js` |

## 动画参数

| 动画 | 时长 | 缓动 | 说明 |
|---|---|---|---|
| 按钮与卡片 Hover | 160 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | 只做轻微位移和颜色变化 |
| 页面区块进入 | 550 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | IntersectionObserver 首次进入时触发 |
| 轮播切换 | 500 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | 点击圆点或自动播放 |
| 风险徽标呼吸 | 2.2 s | `ease-in-out` | 循环提示高风险项目 |
| Canvas 风险环图 | 约 800 ms | 每帧插值 | `requestAnimationFrame` 绘制 |

