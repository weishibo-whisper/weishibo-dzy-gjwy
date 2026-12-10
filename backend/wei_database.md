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


## 完整可执行 SQL

以下 SQL 与 `backend/database/wei_schema_seed.sql` 内容一致，包含建库、建表、外键和测试数据。

```sql
-- 姓名：魏士博 | 学号：24002060412 |
-- 时间：2026-12-10 | 大模型：Codex
-- 本文件可按执行顺序重建“守药人”课程项目数据库。

CREATE DATABASE IF NOT EXISTS wei_mediguardian
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE wei_mediguardian;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS wei_audit_runs;
DROP TABLE IF EXISTS wei_consultations;
DROP TABLE IF EXISTS wei_interactions;
DROP TABLE IF EXISTS wei_patient_meds;
DROP TABLE IF EXISTS wei_evidence;
DROP TABLE IF EXISTS wei_drugs;
DROP TABLE IF EXISTS wei_patients;
DROP TABLE IF EXISTS wei_users;

CREATE TABLE wei_users (
  wei_user_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  wei_username VARCHAR(40) NOT NULL,
  wei_email VARCHAR(120) NOT NULL,
  wei_password_hash VARCHAR(100) NOT NULL,
  wei_full_name VARCHAR(40) NOT NULL,
  wei_role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  wei_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_user_id),
  UNIQUE KEY uk_wei_username (wei_username),
  UNIQUE KEY uk_wei_email (wei_email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户与管理员';

CREATE TABLE wei_patients (
  wei_patient_id VARCHAR(20) NOT NULL,
  wei_name VARCHAR(40) NOT NULL,
  wei_age TINYINT UNSIGNED NOT NULL,
  wei_sex ENUM('男', '女') NOT NULL,
  wei_region VARCHAR(80) NOT NULL,
  wei_conditions TEXT NOT NULL,
  wei_egfr DECIMAL(5,1) NOT NULL,
  wei_inr DECIMAL(4,2) NOT NULL DEFAULT 1.00,
  wei_potassium DECIMAL(4,2) NOT NULL,
  wei_hemoglobin DECIMAL(5,1) NOT NULL,
  wei_adherence TINYINT UNSIGNED NOT NULL DEFAULT 80,
  wei_chief_complaint VARCHAR(500) NOT NULL,
  wei_family_name VARCHAR(40) DEFAULT NULL,
  wei_family_relation VARCHAR(20) DEFAULT NULL,
  wei_family_phone VARCHAR(30) DEFAULT NULL,
  wei_last_visit DATE NOT NULL,
  wei_risk_level ENUM('block', 'notice', 'ok') NOT NULL DEFAULT 'ok',
  wei_risk_text VARCHAR(40) NOT NULL,
  wei_risk_notes TEXT,
  wei_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  wei_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_patient_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='演示患者档案';

CREATE TABLE wei_drugs (
  wei_drug_id VARCHAR(40) NOT NULL,
  wei_name VARCHAR(80) NOT NULL,
  wei_aliases VARCHAR(300) DEFAULT NULL,
  wei_class VARCHAR(100) NOT NULL,
  wei_indications VARCHAR(500) DEFAULT NULL,
  wei_usual_dose VARCHAR(200) DEFAULT NULL,
  wei_elderly_caution VARCHAR(500) DEFAULT NULL,
  wei_renal_note VARCHAR(500) DEFAULT NULL,
  wei_monitoring VARCHAR(300) DEFAULT NULL,
  wei_risk_tags VARCHAR(300) DEFAULT NULL,
  wei_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  wei_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_drug_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='药物基础信息';

CREATE TABLE wei_evidence (
  wei_evidence_id VARCHAR(24) NOT NULL,
  wei_title VARCHAR(200) NOT NULL,
  wei_category VARCHAR(40) NOT NULL,
  wei_summary VARCHAR(500) NOT NULL,
  wei_source VARCHAR(120) NOT NULL,
  wei_evidence_level VARCHAR(10) NOT NULL,
  wei_reference_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  wei_rule_summary VARCHAR(300) DEFAULT NULL,
  wei_content LONGTEXT NOT NULL,
  wei_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  wei_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_evidence_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='循证依据';

CREATE TABLE wei_patient_meds (
  wei_patient_med_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  wei_patient_id VARCHAR(20) NOT NULL,
  wei_drug_id VARCHAR(40) NOT NULL,
  wei_dose VARCHAR(80) NOT NULL,
  wei_frequency VARCHAR(100) NOT NULL,
  wei_source VARCHAR(120) NOT NULL,
  wei_since VARCHAR(20) NOT NULL,
  PRIMARY KEY (wei_patient_med_id),
  KEY idx_wei_pm_patient (wei_patient_id),
  KEY idx_wei_pm_drug (wei_drug_id),
  CONSTRAINT fk_wei_pm_patient FOREIGN KEY (wei_patient_id)
    REFERENCES wei_patients (wei_patient_id) ON DELETE CASCADE,
  CONSTRAINT fk_wei_pm_drug FOREIGN KEY (wei_drug_id)
    REFERENCES wei_drugs (wei_drug_id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='患者用药清单';

CREATE TABLE wei_interactions (
  wei_interaction_id VARCHAR(24) NOT NULL,
  wei_drug_a_id VARCHAR(40) NOT NULL,
  wei_drug_b_id VARCHAR(40) NOT NULL,
  wei_severity ENUM('high', 'moderate', 'low') NOT NULL,
  wei_mechanism VARCHAR(500) NOT NULL,
  wei_action VARCHAR(500) NOT NULL,
  wei_evidence_id VARCHAR(24) DEFAULT NULL,
  PRIMARY KEY (wei_interaction_id),
  KEY idx_wei_int_a (wei_drug_a_id),
  KEY idx_wei_int_b (wei_drug_b_id),
  CONSTRAINT fk_wei_int_a FOREIGN KEY (wei_drug_a_id)
    REFERENCES wei_drugs (wei_drug_id) ON DELETE CASCADE,
  CONSTRAINT fk_wei_int_b FOREIGN KEY (wei_drug_b_id)
    REFERENCES wei_drugs (wei_drug_id) ON DELETE CASCADE,
  CONSTRAINT fk_wei_int_evidence FOREIGN KEY (wei_evidence_id)
    REFERENCES wei_evidence (wei_evidence_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='药物相互作用规则';

CREATE TABLE wei_consultations (
  wei_consultation_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  wei_patient_id VARCHAR(20) NOT NULL,
  wei_question VARCHAR(1000) NOT NULL,
  wei_answer TEXT NOT NULL,
  wei_safety_level ENUM('block', 'notice', 'ok') NOT NULL,
  wei_mode ENUM('mock', 'llm') NOT NULL DEFAULT 'mock',
  wei_run_id VARCHAR(50) DEFAULT NULL,
  wei_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_consultation_id),
  KEY idx_wei_consult_patient (wei_patient_id),
  CONSTRAINT fk_wei_consult_patient FOREIGN KEY (wei_patient_id)
    REFERENCES wei_patients (wei_patient_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='AI 问药记录';

CREATE TABLE wei_audit_runs (
  wei_run_id VARCHAR(50) NOT NULL,
  wei_patient_id VARCHAR(20) NOT NULL,
  wei_question VARCHAR(1000) NOT NULL,
  wei_mode ENUM('mock', 'llm') NOT NULL DEFAULT 'mock',
  wei_tool_count TINYINT UNSIGNED NOT NULL DEFAULT 0,
  wei_safety_level ENUM('block', 'notice', 'ok') NOT NULL,
  wei_confidence DECIMAL(4,2) NOT NULL DEFAULT 0.80,
  wei_duration_ms INT UNSIGNED NOT NULL DEFAULT 0,
  wei_trace_json JSON DEFAULT NULL,
  wei_started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (wei_run_id),
  KEY idx_wei_audit_patient (wei_patient_id),
  CONSTRAINT fk_wei_audit_patient FOREIGN KEY (wei_patient_id)
    REFERENCES wei_patients (wei_patient_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='安全审计轨迹';

INSERT INTO wei_users
  (wei_username, wei_email, wei_password_hash, wei_full_name, wei_role)
VALUES
  ('wei_admin', 'wei_admin@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '魏士博', 'admin'),
  ('wei_lin', 'wei_lin@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '林晓', 'user'),
  ('wei_chen', 'wei_chen@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '陈晨', 'user'),
  ('wei_liu', 'wei_liu@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '刘洋', 'user'),
  ('wei_zhang', 'wei_zhang@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '张敏', 'user'),
  ('wei_wang', 'wei_wang@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '王林', 'user'),
  ('wei_zhao', 'wei_zhao@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '赵雪', 'user'),
  ('wei_admin2', 'wei_admin2@example.com', '$2b$10$UYi2N0V7x4XXHjfaclI4eOg9VjA2Xq8uZRp9D98Q99/ZZhtBhlrA.', '周药师', 'admin');

INSERT INTO wei_patients
  (wei_patient_id, wei_name, wei_age, wei_sex, wei_region, wei_conditions,
   wei_egfr, wei_inr, wei_potassium, wei_hemoglobin, wei_adherence,
   wei_chief_complaint, wei_family_name, wei_family_relation, wei_family_phone,
   wei_last_visit, wei_risk_level, wei_risk_text, wei_risk_notes)
VALUES
  ('p-001', '王秀兰', 78, '女', '河南·周口·某县', '非瓣膜性心房颤动；高血压 2 级；2 型糖尿病；双膝骨关节炎；轻度认知下降',
   42, 3.8, 4.3, 102, 62, '最近膝盖疼得厉害，自己加了止痛药；这两天刷牙牙龈出血，昨天大便发黑',
   '李梅', '女儿', '138****6621', '2026-03-12', 'block', '2 项高风险',
   'INR 3.8 伴出血征象\n抗凝、抗血小板与 NSAID 三重叠加\neGFR 42，需复核经肾排泄药物'),
  ('p-002', '李国强', 66, '男', '四川·绵阳·某镇', '慢性心力衰竭；高血压；慢性肾脏病 3b 期；痛风',
   36, 1.0, 5.6, 128, 78, '脚趾痛风又犯了，吃了三天止痛药，这两天觉得心慌、腿更肿了',
   '李强', '儿子', '139****3308', '2026-03-11', 'block', '3 项高风险',
   '血钾 5.6 mmol/L 合并 ACEI 与保钾利尿剂\nNSAID 可能加重肾损伤\n心衰伴水肿需复核心功能'),
  ('p-003', '张桂英', 82, '女', '浙江·丽水·某乡', '原发性高血压；高脂血症；慢性失眠；骨质疏松；既往跌倒 2 次',
   58, 1.0, 4.0, 118, 70, '晚上睡不着，自己加了一片安定，白天头晕，上周在院子里摔了一跤',
   '张丽', '孙女', '137****9012', '2026-03-09', 'notice', '1 项需关注',
   '苯二氮䓬类叠加\n第一代抗组胺药抗胆碱能负荷\n反复跌倒需要药物复核'),
  ('p-004', '陈明', 55, '男', '江苏·盐城·某镇', '2 型糖尿病；高血压；肥胖',
   88, 1.0, 4.1, 142, 88, '想了解二甲双胍是否需要长期服用，最近体重下降了 4 斤',
   '陈小雨', '女儿', '150****7788', '2026-03-08', 'ok', '低风险',
   '当前用药组合较稳定\n建议继续监测血糖与肾功能'),
  ('p-005', '刘春华', 73, '女', '湖北·襄阳·某村', '冠心病；房颤；甲状腺功能减退',
   51, 2.6, 4.4, 115, 76, '最近总觉得心慌，偶尔漏服抗凝药',
   '刘军', '儿子', '136****2018', '2026-03-07', 'notice', '1 项需关注',
   'INR 接近治疗上界\n左甲状腺素与钙剂需要间隔服用'),
  ('p-006', '周德海', 69, '男', '山东·临沂·某县', '高血压；前列腺增生；失眠',
   74, 1.0, 4.2, 139, 83, '起夜时头晕，白天血压有时偏低',
   '周静', '女儿', '135****7206', '2026-03-06', 'notice', '1 项需关注',
   'α1 受体阻滞剂可能引起体位性低血压\n需检查立卧位血压'),
  ('p-007', '孙玉梅', 84, '女', '安徽·阜阳·某镇', '糖尿病；慢性肾病；骨质疏松',
   29, 1.0, 5.0, 106, 57, '胃口不好，家属说最近血糖忽高忽低',
   '孙浩', '孙子', '152****4410', '2026-03-05', 'block', '2 项高风险',
   'eGFR 29 低于二甲双胍安全范围\n老年低血糖风险高\n进食不足需复核降糖方案'),
  ('p-008', '赵建军', 61, '男', '河北·保定·某县', '高尿酸血症；高血压；脂肪肝',
   82, 1.0, 4.0, 148, 91, '体检发现尿酸高，想了解饮食和现有降压药是否冲突',
   '赵宁', '儿子', '158****3077', '2026-03-04', 'ok', '低风险',
   '肾功能与电解质基本稳定\n建议关注尿酸、血压和体重变化');

INSERT INTO wei_drugs
  (wei_drug_id, wei_name, wei_aliases, wei_class, wei_indications, wei_usual_dose,
   wei_elderly_caution, wei_renal_note, wei_monitoring, wei_risk_tags)
VALUES
  ('warfarin', '华法林', '华法林钠,华法令', '维生素K拮抗剂', '房颤卒中预防；静脉血栓栓塞', '个体化，按 INR 调整', '出血风险高，跌倒和多重用药者需加强监测', '主要经肝代谢，但需关注合并用药与出血', 'INR,大便隐血,血红蛋白', '出血,高警示药品'),
  ('aspirin', '阿司匹林', '拜阿司匹灵,乙酰水杨酸', '抗血小板药', '动脉粥样硬化性心血管病二级预防', '75–100 mg 每日一次', '高龄患者出血风险升高', 'eGFR < 30 慎用', '出血征象,血红蛋白', '出血,胃肠道损伤'),
  ('ibuprofen', '布洛芬', '芬必得', '非甾体抗炎药', '轻中度疼痛；退热', '200–400 mg 按需，短期使用', '老年人消化道、肾脏和心血管风险高', 'eGFR < 30 避免，脱水时慎用', '肾功能,血压,消化道症状', '肾损伤,消化道出血'),
  ('amlodipine', '氨氯地平', '络活喜,苯磺酸氨氯地平', '钙通道阻滞剂', '高血压；稳定型心绞痛', '5 mg 每日一次', '注意踝部水肿与体位性低血压', '一般无需调整', '血压,踝部水肿', '体位性低血压'),
  ('enalapril', '依那普利', '马来酸依那普利', 'ACEI', '高血压；慢性心衰', '5–10 mg 每日一次或两次', '起始小剂量，警惕高钾和低血压', '肾功能不全需减量并监测', '血钾,肌酐,血压', '高钾血症,干咳'),
  ('spironolactone', '螺内酯', '安体舒通', '保钾利尿剂', '慢性心衰；腹水', '20 mg 每日一次', '高钾风险高', 'eGFR < 30 慎用或禁用', '血钾,肌酐', '高钾血症'),
  ('furosemide', '呋塞米', '速尿', '袢利尿剂', '心衰水肿；容量负荷', '20 mg 每日一次或两次', '脱水、低钾和跌倒风险', '肾功能不全可能需要加量', '血钾,血钠,肌酐,体重', '低钾,脱水'),
  ('metformin', '二甲双胍', '格华止,盐酸二甲双胍', '双胍类降糖药', '2 型糖尿病', '0.5 g 每日两次，随餐', '高龄和进食差者需谨慎', 'eGFR < 30 禁用；30–45 慎用', 'eGFR,维生素 B12', '乳酸酸中毒,肾功能依赖'),
  ('glibenclamide', '格列本脲', '优降糖', '长效磺脲类', '2 型糖尿病', '2.5 mg 起始', '老年人低血糖风险高，应避免', '肾功能不全易蓄积', '血糖,夜间低血糖', '严重低血糖'),
  ('atorvastatin', '阿托伐他汀', '立普妥', '他汀类', '高脂血症；动脉粥样硬化二级预防', '10–20 mg 每晚一次', '关注肌痛和肝酶', '一般无需调整', '血脂,肝酶,症状性肌酸激酶', '肌病'),
  ('diazepam', '地西泮', '安定', '长效苯二氮䓬类', '焦虑；肌痉挛', '2.5 mg 按需', '老年人跌倒和过度镇静风险高', '活性代谢物可能蓄积', '嗜睡,步态,跌倒', '跌倒,过度镇静'),
  ('estazolam', '艾司唑仑', '舒乐安定', '苯二氮䓬类镇静催眠药', '短期失眠', '1 mg 睡前按需', '应避免长期使用，关注跌倒与认知', '一般无需调整', '跌倒,白天嗜睡,认知', '跌倒,依赖'),
  ('calcium-carbonate', '碳酸钙', '钙尔奇,钙片', '钙剂', '骨质疏松预防；低钙血症', '600 mg 每日一次', '注意便秘和药物螯合', '肾功能下降注意高钙', '血钙', '药物螯合'),
  ('levothyroxine', '左甲状腺素', '优甲乐', '甲状腺激素', '甲状腺功能减退', '个体化，老年小剂量起始', '合并冠心病者从小剂量开始', '一般无需调整', 'TSH,心率', '与钙铁剂间隔'),
  ('prazosin', '哌唑嗪', 'minipress', 'α1 受体阻滞剂', '高血压；前列腺增生症状', '1 mg 睡前起始', '首剂体位性低血压与晕厥', '一般无需调整', '立卧位血压,头晕', '体位性低血压,跌倒');

INSERT INTO wei_evidence
  (wei_evidence_id, wei_title, wei_category, wei_summary, wei_source, wei_evidence_level,
   wei_reference_count, wei_rule_summary, wei_content)
VALUES
  ('ev-001', '抗凝、抗血小板与 NSAID 的三重出血风险', '相互作用', '三种常用药叠加时，消化道出血风险显著升高，需优先复核适应证。', 'INTERACT · 2025', 'A级', 8, '华法林 + 阿司匹林 + NSAID', '推荐意见：同时使用口服抗凝药、抗血小板药和 NSAID 时，应系统评估出血风险，优先停用非必要 NSAID。\n风险机制：抗凝与抗血小板作用叠加削弱止血能力，NSAID 还可损伤胃黏膜并抑制血小板功能。\n执行要点：询问黑便、呕血、牙龈出血和大片淤青，检查 INR、血红蛋白和肾功能。'),
  ('ev-002', 'eGFR 下降患者的止痛药选择与监测', '肾功能', '肾功能下降时使用 NSAID 可能加重肾损伤，并影响降压药效果。', 'KDIGO · 2024', 'B级', 6, 'eGFR < 60 + NSAID', '推荐意见：eGFR 明显下降时应避免长期或高剂量使用 NSAID。\n风险机制：前列腺素介导的肾灌注调节被抑制，与 RAAS 抑制剂联用时风险进一步增加。\n执行要点：记录最近一次肌酐与 eGFR，评估尿量、水肿和血压。'),
  ('ev-003', '老年人镇静催眠药物的跌倒风险', '老年用药', '苯二氮䓬类会增加镇静、认知受损和夜间跌倒风险。', 'AGS Beers · 2023', 'A级', 9, '65 岁以上 + 苯二氮䓬类', '推荐意见：老年人应避免常规使用长效苯二氮䓬类。\n风险机制：药物半衰期延长，平衡能力下降与夜间起床叠加。\n执行要点：询问白天嗜睡、步态不稳和近期跌倒，药物应由家属保管。'),
  ('ev-004', '黑便、呕血与不明原因贫血的转诊标准', '红旗症状', '疑似消化道出血属于优先转诊情形，不应仅线上观察。', '急诊共识 · 2025', 'A级', 7, '黑便 / 呕血 / 血红蛋白快速下降', '推荐意见：出现黑便、呕血、便血、晕厥或明显乏力时，应立即线下就医。\n执行要点：不要建议患者自行停药或加用止血药，记录末次服药时间并尽快联系急诊。'),
  ('ev-005', '老年 2 型糖尿病患者的低血糖风险分层', '糖尿病', '高龄、肾功能下降和磺脲类药物会增加严重低血糖风险。', 'ADA Standards · 2026', 'B级', 8, '格列本脲 + 高龄 / 肾功能下降', '推荐意见：老年患者的控糖目标应个体化，重点关注低血糖症状和日常功能。\n风险机制：磺脲类促进胰岛素分泌，肾功能下降时可能蓄积。\n执行要点：询问夜间出汗、心慌和晨起头晕，复核进食情况。'),
  ('ev-006', '多来源用药清单的核对与家属协同', '用药重整', '处方药、自购药和保健品混放时，应形成统一清单并标记来源。', 'WHO Medication Safety · 2024', 'B级', 5, '多来源用药 + 依从性偏低', '推荐意见：用药重整应记录药名、剂量、频次、来源和开始时间。\n执行要点：让家属携带全部药盒参与核对，使用统一分药盒并标出复查项目。'),
  ('ev-007', 'ACEI 或 ARB 联合保钾利尿剂的高钾风险', '相互作用', '心衰患者联合用药时必须监测血钾与肾功能。', 'ESC Heart Failure · 2023', 'A级', 8, 'ACEI/ARB + 螺内酯', '推荐意见：联合治疗后应早期复查血钾和肌酐。\n执行要点：eGFR < 30 或血钾 > 5.0 mmol/L 时需医生评估。'),
  ('ev-008', '左甲状腺素与钙剂的服用间隔', '相互作用', '钙剂会影响左甲状腺素吸收，通常需要间隔至少 4 小时。', 'Thyroid Guideline · 2023', 'B级', 4, '左甲状腺素 + 碳酸钙', '推荐意见：左甲状腺素应固定时间空腹服用，与钙剂间隔至少 4 小时。\n执行要点：复查 TSH 并询问实际服药时间。'),
  ('ev-009', '二甲双胍的肾功能安全边界', '肾功能', 'eGFR 低于 30 时应避免使用二甲双胍。', 'ADA Standards · 2026', 'A级', 6, 'eGFR < 30 + 二甲双胍', '推荐意见：eGFR 30–45 时谨慎使用并考虑减量，eGFR < 30 时禁用。\n执行要点：定期复查肾功能，造影检查前后按医嘱暂停。'),
  ('ev-010', '老年体位性低血压与跌倒风险', '老年用药', '降压药、α1 受体阻滞剂和镇静药可能增加起夜跌倒。', 'AGS Beers · 2023', 'B级', 5, '降压药 + 镇静药 / α1 阻滞剂', '推荐意见：应评估立卧位血压、步态和夜间用药。\n执行要点：改变体位时动作放缓，家属观察头晕和跌倒事件。');

INSERT INTO wei_patient_meds
  (wei_patient_id, wei_drug_id, wei_dose, wei_frequency, wei_source, wei_since)
VALUES
  ('p-001', 'warfarin', '2.5 mg', '每晚一次', '县医院处方', '2023-04'),
  ('p-001', 'aspirin', '100 mg', '每日一次', '自行加服', '2025-11'),
  ('p-001', 'ibuprofen', '300 mg', '疼痛时每日 2–3 次', '村卫生室自购', '2026-02'),
  ('p-001', 'amlodipine', '5 mg', '每日一次', '县医院处方', '2022-09'),
  ('p-001', 'metformin', '0.5 g', '每日两次', '县医院处方', '2019-06'),
  ('p-001', 'glibenclamide', '5 mg', '每日一次', '乡镇卫生院处方', '2021-03'),
  ('p-001', 'calcium-carbonate', '600 mg', '每日一次', '子女购买', '2024-10'),
  ('p-002', 'enalapril', '10 mg', '每日两次', '市医院处方', '2024-01'),
  ('p-002', 'spironolactone', '20 mg', '每日一次', '市医院处方', '2024-01'),
  ('p-002', 'furosemide', '20 mg', '每日一次', '市医院处方', '2024-01'),
  ('p-002', 'ibuprofen', '400 mg', '痛风发作时每日三次', '药店自购', '2026-01'),
  ('p-002', 'atorvastatin', '20 mg', '每晚一次', '市医院处方', '2024-01'),
  ('p-003', 'amlodipine', '5 mg', '每日一次', '乡镇卫生院处方', '2020-05'),
  ('p-003', 'atorvastatin', '20 mg', '每晚一次', '乡镇卫生院处方', '2021-08'),
  ('p-003', 'estazolam', '1 mg', '每晚一次', '卫生院处方', '2023-01'),
  ('p-003', 'diazepam', '2.5 mg', '睡不着时加服', '邻居给的', '2026-02'),
  ('p-003', 'calcium-carbonate', '600 mg', '每日一次', '子女购买', '2023-06'),
  ('p-004', 'metformin', '0.5 g', '每日两次', '县医院处方', '2021-04'),
  ('p-004', 'amlodipine', '5 mg', '每日一次', '县医院处方', '2021-04'),
  ('p-004', 'atorvastatin', '10 mg', '每晚一次', '县医院处方', '2022-11'),
  ('p-005', 'warfarin', '2.5 mg', '每晚一次', '市医院处方', '2022-08'),
  ('p-005', 'atorvastatin', '20 mg', '每晚一次', '市医院处方', '2022-08'),
  ('p-005', 'levothyroxine', '25 μg', '每日一次', '市医院处方', '2020-01'),
  ('p-005', 'calcium-carbonate', '600 mg', '每日一次', '自行购买', '2024-03'),
  ('p-006', 'amlodipine', '5 mg', '每日一次', '县医院处方', '2023-02'),
  ('p-006', 'prazosin', '1 mg', '每晚一次', '县医院处方', '2025-09'),
  ('p-006', 'diazepam', '2.5 mg', '偶尔服用', '家属药箱', '2025-12'),
  ('p-007', 'metformin', '0.5 g', '每日两次', '县医院处方', '2020-06'),
  ('p-007', 'glibenclamide', '2.5 mg', '每日一次', '县医院处方', '2021-10'),
  ('p-007', 'calcium-carbonate', '600 mg', '每日一次', '子女购买', '2022-11'),
  ('p-008', 'amlodipine', '5 mg', '每日一次', '县医院处方', '2023-04'),
  ('p-008', 'atorvastatin', '10 mg', '每晚一次', '县医院处方', '2024-08');

INSERT INTO wei_interactions
  (wei_interaction_id, wei_drug_a_id, wei_drug_b_id, wei_severity, wei_mechanism, wei_action, wei_evidence_id)
VALUES
  ('int-001', 'warfarin', 'aspirin', 'high', '抗凝与抗血小板作用叠加，出血风险显著升高。', '复核双联适应证，出现出血信号时优先线下就医。', 'ev-001'),
  ('int-002', 'warfarin', 'ibuprofen', 'high', 'NSAID 损伤胃黏膜并抑制血小板，消化道出血风险上升。', '避免自行合用，必要时由医生评估胃黏膜保护。', 'ev-001'),
  ('int-003', 'aspirin', 'ibuprofen', 'moderate', '布洛芬可能干扰阿司匹林的抗血小板作用。', '避免长期同服，疼痛用药需请医生复核。', 'ev-001'),
  ('int-004', 'enalapril', 'ibuprofen', 'high', 'NSAID 可能降低降压作用并加重肾损伤。', '评估肾功能、血压和水肿。', 'ev-002'),
  ('int-005', 'spironolactone', 'enalapril', 'high', '保钾利尿剂与 ACEI 叠加可能引起高钾血症。', '复查血钾与肌酐。', 'ev-007'),
  ('int-006', 'furosemide', 'ibuprofen', 'moderate', '利尿作用可能减弱，肾功能和电解质风险增加。', '监测体重、尿量、肌酐与电解质。', 'ev-002'),
  ('int-007', 'estazolam', 'diazepam', 'high', '两种苯二氮䓬类叠加加重镇静与跌倒风险。', '不建议自行联合，尽快咨询医生。', 'ev-003'),
  ('int-008', 'prazosin', 'diazepam', 'moderate', '镇静与降压作用叠加可能引起头晕和体位性低血压。', '关注夜间起立和跌倒风险。', 'ev-010'),
  ('int-009', 'levothyroxine', 'calcium-carbonate', 'moderate', '钙剂会影响左甲状腺素吸收。', '两药至少间隔 4 小时。', 'ev-008'),
  ('int-010', 'metformin', 'furosemide', 'moderate', '利尿和进食不足可能增加脱水与肾功能波动。', '监测肾功能、进食和水分状态。', 'ev-009'),
  ('int-011', 'glibenclamide', 'enalapril', 'moderate', '老年与肾功能下降时低血糖风险升高。', '监测夜间血糖与低血糖症状。', 'ev-005'),
  ('int-012', 'warfarin', 'atorvastatin', 'low', '部分他汀可能轻度影响 INR，但需结合剂量与个体反应。', '按计划复查 INR。', 'ev-001');

INSERT INTO wei_consultations
  (wei_patient_id, wei_question, wei_answer, wei_safety_level, wei_mode, wei_run_id, wei_created_at)
VALUES
  ('p-001', '最近牙龈出血、大便发黑，是不是止痛药引起的？', '检测到疑似消化道出血，请尽快线下就医并携带全部药盒。', 'block', 'mock', 'wei_run_001', NOW() - INTERVAL 1 HOUR),
  ('p-002', '痛风药和降压药一起吃安全吗？', '当前存在 3 项高风险组合，建议由医生复核止痛药和心衰用药。', 'block', 'llm', 'wei_run_002', NOW() - INTERVAL 3 HOUR),
  ('p-003', '自己加了一片安定，白天头晕怎么办？', '镇静药物叠加会增加跌倒风险，建议联系医生并避免再次自行加药。', 'notice', 'mock', 'wei_run_003', NOW() - INTERVAL 6 HOUR),
  ('p-004', '这些药一起吃有没有冲突？', '未发现明确高风险组合，建议继续记录血压和血糖。', 'ok', 'mock', 'wei_run_004', NOW() - INTERVAL 1 DAY),
  ('p-005', '最近偶尔漏服抗凝药怎么办？', '不要自行加倍补服，建议联系医生并复查 INR。', 'notice', 'llm', 'wei_run_005', NOW() - INTERVAL 2 DAY),
  ('p-006', '起夜时头晕和吃药有关吗？', '需要评估体位性血压，夜间用药后起身应缓慢。', 'notice', 'mock', 'wei_run_006', NOW() - INTERVAL 3 DAY),
  ('p-007', '胃口不好，降糖药要不要停？', '进食不足时低血糖风险升高，请尽快联系医生复核方案。', 'block', 'mock', 'wei_run_007', NOW() - INTERVAL 4 DAY),
  ('p-008', '尿酸高和现在的降压药有冲突吗？', '当前未发现明确高风险组合，建议结合饮食、体重和复查结果评估。', 'ok', 'mock', 'wei_run_008', NOW() - INTERVAL 5 DAY);

INSERT INTO wei_audit_runs
  (wei_run_id, wei_patient_id, wei_question, wei_mode, wei_tool_count,
   wei_safety_level, wei_confidence, wei_duration_ms, wei_trace_json, wei_started_at)
VALUES
  ('wei_run_001', 'p-001', '最近牙龈出血、大便发黑，是不是止痛药引起的？', 'mock', 6, 'block', 0.93, 2140, JSON_ARRAY(JSON_OBJECT('title','载入患者档案','status','done'),JSON_OBJECT('title','核查药物相互作用','status','done'),JSON_OBJECT('title','安全守门','status','done')), NOW() - INTERVAL 1 HOUR),
  ('wei_run_002', 'p-002', '痛风药和降压药一起吃安全吗？', 'llm', 5, 'block', 0.91, 1860, JSON_ARRAY(JSON_OBJECT('title','载入患者档案','status','done'),JSON_OBJECT('title','核查药物相互作用','status','done'),JSON_OBJECT('title','安全守门','status','done')), NOW() - INTERVAL 3 HOUR),
  ('wei_run_003', 'p-003', '自己加了一片安定，白天头晕怎么办？', 'mock', 4, 'notice', 0.88, 920, JSON_ARRAY(JSON_OBJECT('title','识别镇静药叠加','status','done'),JSON_OBJECT('title','安全守门','status','done')), NOW() - INTERVAL 6 HOUR),
  ('wei_run_004', 'p-004', '这些药一起吃有没有冲突？', 'mock', 3, 'ok', 0.90, 710, JSON_ARRAY(JSON_OBJECT('title','核查药物相互作用','status','done')), NOW() - INTERVAL 1 DAY),
  ('wei_run_005', 'p-005', '最近偶尔漏服抗凝药怎么办？', 'llm', 5, 'notice', 0.89, 1620, JSON_ARRAY(JSON_OBJECT('title','载入患者档案','status','done'),JSON_OBJECT('title','检索循证依据','status','done')), NOW() - INTERVAL 2 DAY),
  ('wei_run_006', 'p-006', '起夜时头晕和吃药有关吗？', 'mock', 4, 'notice', 0.87, 860, JSON_ARRAY(JSON_OBJECT('title','识别跌倒风险','status','done')), NOW() - INTERVAL 3 DAY),
  ('wei_run_007', 'p-007', '胃口不好，降糖药要不要停？', 'mock', 5, 'block', 0.92, 1240, JSON_ARRAY(JSON_OBJECT('title','识别低血糖风险','status','done'),JSON_OBJECT('title','安全守门','status','done')), NOW() - INTERVAL 4 DAY),
  ('wei_run_008', 'p-008', '尿酸高和现在的降压药有冲突吗？', 'mock', 3, 'ok', 0.85, 690, JSON_ARRAY(JSON_OBJECT('title','核查药物相互作用','status','done')), NOW() - INTERVAL 5 DAY);

SET FOREIGN_KEY_CHECKS = 1;
```
