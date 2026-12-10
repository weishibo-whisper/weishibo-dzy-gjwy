<!--
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
-->

# 数据库文档

数据库名称：`wei_mediguardian`

完整可执行建库、建表与测试数据 SQL：

```text
backend/database/wei_schema_seed.sql
```

在新机器上执行：

```powershell
cd backend
npm install
npm run db:init
```

或直接导入：

```powershell
mysql -u root -p < backend/database/wei_schema_seed.sql
```

## 表结构与执行顺序

| 顺序 | 表名 | 作用 | 主要关联 | 测试数据 |
|---|---|---|---|---|
| 1 | `wei_users` | 用户与管理员 | 登录、角色鉴权 | 8 条 |
| 2 | `wei_patients` | 患者档案与检验指标 | 前台列表、详情 | 8 条 |
| 3 | `wei_drugs` | 药物基础资料 | 患者用药、后台药物管理 | 15 条 |
| 4 | `wei_evidence` | 循证依据 | 证据列表、详情 | 10 条 |
| 5 | `wei_patient_meds` | 患者实际用药清单 | 关联患者与药物 | 32 条 |
| 6 | `wei_interactions` | 药物相互作用规则 | 关联两种药物与证据 | 12 条 |
| 7 | `wei_consultations` | AI 问药记录 | 关联患者 | 8 条 |
| 8 | `wei_audit_runs` | 运行轨迹与安全审计 | 关联患者 | 8 条 |

## 主要字段

### `wei_patients`

- `wei_patient_id`：患者编号，主键
- `wei_name`、`wei_age`、`wei_sex`、`wei_region`
- `wei_conditions`：疾病摘要
- `wei_egfr`、`wei_inr`、`wei_potassium`、`wei_hemoglobin`
- `wei_chief_complaint`：主诉
- `wei_risk_level`：`block`、`notice`、`ok`
- `wei_risk_notes`：风险摘要，换行分隔

### `wei_patient_meds`

- `wei_patient_id`：患者外键
- `wei_drug_id`：药物外键
- `wei_dose`、`wei_frequency`
- `wei_source`：处方或自行加服来源
- `wei_since`：开始使用时间

### `wei_interactions`

- `wei_drug_a_id`、`wei_drug_b_id`
- `wei_severity`：`high`、`moderate`、`low`
- `wei_mechanism`：机制
- `wei_action`：处理动作
- `wei_evidence_id`：关联循证依据

### `wei_audit_runs`

- `wei_run_id`：运行编号
- `wei_patient_id`：患者外键
- `wei_question`：用户问题
- `wei_mode`：`mock` 或 `llm`
- `wei_tool_count`：工具调用数
- `wei_safety_level`：`block`、`notice`、`ok`
- `wei_confidence`：工程置信度
- `wei_trace_json`：可回放轨迹

## 测试数据说明

种子数据包含王秀兰、李国强、张桂英等 8 位虚构患者，覆盖抗凝出血、
肾功能下降、高钾、老年跌倒和低血糖等场景。所有姓名、电话和病情均为课程
演示数据，不对应真实个人。

