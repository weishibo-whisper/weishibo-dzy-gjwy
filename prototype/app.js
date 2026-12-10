const ICONS = {
  shield: '<path d="M12 3 5 6v5c0 4.5 2.9 8.2 7 10 4.1-1.8 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m14 7 5 5-5 5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.6-4 3-6 7-6s6.4 2 7 6"/>',
  users: '<path d="M16 21c-.4-3.5-2.1-5.5-5-6.5"/><circle cx="10" cy="8" r="3.5"/><path d="M3 21c.5-4 2.8-6 7-6s6.5 2 7 6"/><path d="M17 4.5a3 3 0 0 1 0 6"/><path d="M20 21c-.2-2.6-1-4.2-2.5-5.2"/>',
  file: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h5"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16"/><path d="M8 7h8M8 11h6"/>',
  activity: '<path d="M3 12h4l2.5-7 4 14 2.5-7h5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  camera: '<path d="M4 7h4l1.5-2h5L16 7h4v12H4Z"/><circle cx="12" cy="13" r="3.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  route: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h4a4 4 0 0 1 4 4v6a4 4 0 0 0 4 4h-4"/>',
  warning: '<path d="M12 3 2.8 20h18.4Z"/><path d="M12 9v5M12 17h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  logout: '<path d="M10 5H5v14h5M14 8l4 4-4 4M8 12h10"/>',
  pill: '<path d="M8.5 4.5a5 5 0 0 1 7 7l-4 4a5 5 0 0 1-7-7Z"/><path d="m6 13 5-5"/>',
  stethoscope: '<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 12v4a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>',
  heart: '<path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10Z"/><path d="m14 7 3 3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  signout: '<path d="M10 5H5v14h5M14 8l4 4-4 4M8 12h10"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  type: '<path d="M4 5h16M9 5v14M15 5v14M7 19h4M13 19h4"/>',
};

function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
}

const patients = [
  {
    id: "p-001",
    name: "王秀兰",
    age: 78,
    sex: "女",
    region: "河南·周口·某县",
    risk: "block",
    riskText: "2 项高风险",
    conditions: "房颤、高血压 2 级、2 型糖尿病、双膝骨关节炎",
    egfr: 42,
    inr: 3.8,
    potassium: 4.3,
    hemoglobin: 102,
    adherence: 62,
    lastVisit: "2026-03-12",
    complaint: "最近膝盖疼得厉害，自己加了止痛药；这两天刷牙牙龈出血，昨天大便发黑。",
    family: "李梅 · 女儿 · 周末回村",
    riskNotes: ["INR 3.8 伴出血征象", "抗凝、抗血小板与 NSAID 三重叠加", "eGFR 42，需复核经肾排泄药物"],
    meds: [
      ["华法林", "2.5 mg", "每晚一次", "县医院处方"],
      ["阿司匹林", "100 mg", "每日一次", "自行加服"],
      ["布洛芬", "300 mg", "疼痛时 2–3 次/日", "村卫生室自购"],
      ["氨氯地平", "5 mg", "每日一次", "县医院处方"],
      ["二甲双胍", "0.5 g", "每日两次", "县医院处方"],
      ["格列本脲", "5 mg", "每日一次", "乡镇卫生院处方"],
      ["碳酸钙", "600 mg", "每日一次", "子女购买"],
    ],
    interactions: [
      ["华法林 + 阿司匹林", "高危", "抗凝与抗血小板作用叠加，出血风险显著升高。"],
      ["华法林 + 布洛芬", "高危", "NSAID 损伤胃黏膜并影响血小板，消化道出血风险上升。"],
      ["阿司匹林 + 布洛芬", "中危", "布洛芬可能干扰阿司匹林的抗血小板作用。"],
      ["格列本脲 + 肾功能下降", "中危", "低血糖风险升高，需加强监测。"],
    ],
  },
  {
    id: "p-002",
    name: "李国强",
    age: 66,
    sex: "男",
    region: "河南·周口·某镇",
    risk: "block",
    riskText: "3 项高风险",
    conditions: "高血压、痛风、慢性肾病 3 期",
    egfr: 35,
    inr: 1.1,
    potassium: 5.4,
    hemoglobin: 118,
    adherence: 71,
    lastVisit: "2026-03-11",
    complaint: "痛风又犯了，吃了三天止痛药，这两天心慌、腿更肿了。",
    family: "李晨 · 儿子 · 常住县城",
    riskNotes: ["eGFR 35 且使用 NSAID", "血钾 5.4 mmol/L", "高血压伴下肢水肿"],
    meds: [
      ["缬沙坦", "80 mg", "每日一次", "县医院处方"],
      ["氢氯噻嗪", "25 mg", "每日一次", "县医院处方"],
      ["布洛芬", "400 mg", "每日三次", "自行购买"],
      ["别嘌醇", "100 mg", "每日一次", "县医院处方"],
      ["碳酸氢钠", "0.5 g", "每日三次", "村卫生室"],
    ],
    interactions: [
      ["缬沙坦 + 布洛芬", "高危", "可能降低降压效果并加重肾损伤。"],
      ["氢氯噻嗪 + 布洛芬", "中危", "利尿作用减弱，肾功能和电解质风险增加。"],
      ["肾功能下降 + 别嘌醇", "中危", "需根据肾功能调整并监测不良反应。"],
    ],
  },
  {
    id: "p-003",
    name: "张桂英",
    age: 82,
    sex: "女",
    region: "河南·商丘·某村",
    risk: "notice",
    riskText: "1 项需关注",
    conditions: "冠心病、失眠、骨质疏松、轻度认知下降",
    egfr: 61,
    inr: 1.0,
    potassium: 4.1,
    hemoglobin: 121,
    adherence: 48,
    lastVisit: "2026-03-09",
    complaint: "睡不着，自己加了一片安定，白天头晕，走路有点飘。",
    family: "张宁 · 孙女 · 每日电话",
    riskNotes: ["镇静药物增加跌倒风险", "依从性偏低", "用药来源较多"],
    meds: [
      ["阿托伐他汀", "20 mg", "每晚一次", "县医院处方"],
      ["单硝酸异山梨酯", "20 mg", "每日两次", "县医院处方"],
      ["地西泮", "5 mg", "睡前自行加服", "家属药箱"],
      ["碳酸钙 D3", "600 mg", "每日一次", "子女购买"],
      ["阿仑膦酸钠", "70 mg", "每周一次", "县医院处方"],
      ["美托洛尔", "25 mg", "每日两次", "县医院处方"],
    ],
    interactions: [
      ["美托洛尔 + 地西泮", "中危", "可能加重头晕、低血压与跌倒风险。"],
      ["地西泮 + 高龄", "中危", "老年人镇静和认知副作用更明显。"],
      ["多种慢病药物", "关注", "建议家属协助分装并复核服药时间。"],
    ],
  },
  {
    id: "p-004",
    name: "陈明",
    age: 55,
    sex: "男",
    region: "河南·驻马店·某县",
    risk: "ok",
    riskText: "低风险",
    conditions: "高血压、高脂血症",
    egfr: 88,
    inr: 1.0,
    potassium: 3.9,
    hemoglobin: 143,
    adherence: 89,
    lastVisit: "2026-03-08",
    complaint: "最近血压控制还可以，想确认这些药一起吃是否安全。",
    family: "陈雨 · 女儿 · 同住",
    riskNotes: ["当前用药组合稳定", "建议继续记录家庭血压"],
    meds: [
      ["苯磺酸氨氯地平", "5 mg", "每日一次", "县医院处方"],
      ["阿托伐他汀", "20 mg", "每晚一次", "县医院处方"],
      ["厄贝沙坦", "150 mg", "每日一次", "县医院处方"],
    ],
    interactions: [["氨氯地平 + 阿托伐他汀", "低", "常规联合使用，关注肌肉不适与肝功能监测。"]],
  },
];

const evidence = [
  {
    id: "ev-001",
    category: "相互作用",
    title: "抗凝、抗血小板与 NSAID 的三重出血风险",
    summary: "三种常用药叠加时，消化道出血风险显著升高，需优先复核适应证。",
    level: "A级",
    source: "INTERACT · 2025",
    updated: "2026-02-18",
    refs: 8,
    rule: "华法林 + 阿司匹林 + NSAID",
    body: [
      ["推荐意见", "对同时使用口服抗凝药、抗血小板药和 NSAID 的患者，应系统评估出血风险，并优先考虑停用非必要的 NSAID。"],
      ["风险机制", "抗凝和抗血小板作用叠加会削弱止血能力；NSAID 还可造成胃黏膜损伤并抑制血小板功能。"],
      ["执行要点", "询问黑便、呕血、牙龈出血和大片淤青；检查 INR、血红蛋白和肾功能；不得仅依据单个药物说明书判断组合风险。"],
    ],
  },
  {
    id: "ev-002",
    category: "肾功能",
    title: "eGFR 下降患者的止痛药选择与监测",
    summary: "肾功能下降时使用 NSAID 可能加重损伤，并影响降压药效果。",
    level: "B级",
    source: "KDIGO · 2024",
    updated: "2026-01-29",
    refs: 6,
    rule: "eGFR < 60 + NSAID",
    body: [
      ["推荐意见", "在 eGFR 明显下降时，应避免长期或高剂量使用 NSAID，并评估脱水、合并用药和血压变化。"],
      ["风险机制", "前列腺素介导的入球小动脉扩张被抑制后，肾灌注可能下降；与 RAAS 抑制剂联用时风险进一步增加。"],
      ["执行要点", "记录最近一次肌酐和 eGFR；评估尿量、水肿与血压；出现肾功能恶化时及时转诊。"],
    ],
  },
  {
    id: "ev-003",
    category: "老年用药",
    title: "老年人镇静催眠药物的跌倒风险",
    summary: "苯二氮䓬类会增加镇静、认知受损和夜间跌倒风险。",
    level: "A级",
    source: "AGS Beers · 2023",
    updated: "2025-12-11",
    refs: 9,
    rule: "65 岁以上 + 苯二氮䓬类",
    body: [
      ["推荐意见", "老年人应避免常规使用长效苯二氮䓬类；已在使用时不应自行骤停，应由医生评估后逐步调整。"],
      ["风险机制", "药物半衰期延长、平衡能力下降与夜间起床叠加，增加髋部骨折和认知异常风险。"],
      ["执行要点", "询问白天嗜睡、步态不稳和近期跌倒；家属应保管药物，避免自行加量。"],
    ],
  },
  {
    id: "ev-004",
    category: "红旗症状",
    title: "黑便、呕血与不明原因贫血的转诊标准",
    summary: "疑似消化道出血属于优先转诊情形，不应仅线上观察。",
    level: "A级",
    source: "急诊共识 · 2025",
    updated: "2025-11-20",
    refs: 7,
    rule: "黑便 / 呕血 / 血红蛋白快速下降",
    body: [
      ["推荐意见", "出现黑便、呕血、便血、晕厥或明显乏力时，应立即线下就医；正在使用抗凝药者应主动告知医生。"],
      ["风险机制", "消化道出血可能快速进展，老年人对失血的心率代偿不明显。"],
      ["执行要点", "不要建议患者自行停用或加用止血药；记录末次服药时间并尽快联系急诊。"],
    ],
  },
  {
    id: "ev-005",
    category: "糖尿病",
    title: "老年 2 型糖尿病患者的低血糖风险分层",
    summary: "高龄、肾功能下降和磺脲类药物会增加严重低血糖风险。",
    level: "B级",
    source: "ADA Standards · 2026",
    updated: "2026-03-02",
    refs: 8,
    rule: "格列本脲 + 高龄 / 肾功能下降",
    body: [
      ["推荐意见", "老年患者的控糖目标应个体化，重点关注低血糖症状和日常功能状态。"],
      ["风险机制", "磺脲类药物促进胰岛素分泌，肾功能下降时药物蓄积可能延长低血糖持续时间。"],
      ["执行要点", "询问夜间出汗、心慌和晨起头晕；复核进食情况与肾功能。"],
    ],
  },
  {
    id: "ev-006",
    category: "用药重整",
    title: "多来源用药清单的核对与家属协同",
    summary: "处方药、自购药和保健品混放时，应形成统一清单并标记来源。",
    level: "B级",
    source: "WHO Medication Safety · 2024",
    updated: "2025-10-18",
    refs: 5,
    rule: "多来源用药 + 依从性偏低",
    body: [
      ["推荐意见", "用药重整应记录药名、剂量、频次、来源和开始时间，并确认患者实际服用方式。"],
      ["风险机制", "重复用药与自行加服通常不会出现在单一处方记录中。"],
      ["执行要点", "让家属携带全部药盒参与核对；使用统一分药盒，并标出需要复查的指标。"],
    ],
  },
];

const audits = [
  ["2026-03-12 15:42", "王秀兰", "牙龈出血、黑便，是不是止痛药引起的？", "混合检索 + 规则", "6 次", "block", "0.93"],
  ["2026-03-12 15:18", "李国强", "痛风药和降压药一起吃安全吗？", "混合检索 + 规则", "5 次", "block", "0.91"],
  ["2026-03-12 14:55", "张桂英", "自己加了一片安定，白天头晕怎么办？", "规则引擎", "5 次", "notice", "0.88"],
  ["2026-03-12 14:22", "陈明", "这些药一起吃有没有冲突？", "混合检索 + 规则", "4 次", "ok", "0.90"],
  ["2026-03-11 17:36", "王秀兰", "这个月需要复查哪些项目？", "混合检索 + LLM", "6 次", "notice", "0.92"],
  ["2026-03-11 16:05", "李国强", "腿肿和吃止痛药有关系吗？", "混合检索 + 规则", "5 次", "block", "0.91"],
  ["2026-03-10 11:41", "张桂英", "晚上睡不好，能不能长期吃安眠药？", "规则引擎", "4 次", "notice", "0.87"],
  ["2026-03-10 09:26", "陈明", "血压 134/86，需要调药吗？", "规则引擎", "3 次", "ok", "0.86"],
];

const adminDrugs = [
  ["wei_d001", "华法林", "抗凝药", "2.5 mg / 每晚", "高", "更新于 2026-03-01"],
  ["wei_d002", "阿司匹林", "抗血小板药", "100 mg / 每日", "高", "更新于 2026-02-24"],
  ["wei_d003", "布洛芬", "NSAID", "300 mg / 按需", "高", "更新于 2026-03-04"],
  ["wei_d004", "氨氯地平", "降压药", "5 mg / 每日", "中", "更新于 2026-02-18"],
  ["wei_d005", "二甲双胍", "降糖药", "0.5 g / 每日两次", "中", "更新于 2026-02-17"],
  ["wei_d006", "格列本脲", "降糖药", "5 mg / 每日", "高", "更新于 2026-02-15"],
  ["wei_d007", "地西泮", "镇静催眠药", "5 mg / 按需", "高", "更新于 2026-02-12"],
  ["wei_d008", "缬沙坦", "降压药", "80 mg / 每日", "中", "更新于 2026-02-10"],
];

function qs(params) {
  return new URLSearchParams(params).toString();
}

function patientLink(id) {
  return `?screen=case-detail&id=${encodeURIComponent(id)}`;
}

function riskLabel(level, text) {
  return `<span class="risk-badge ${level}">${icon(level === "block" ? "warning" : level === "notice" ? "clock" : "check", "icon-sm")}${text}</span>`;
}

function brand(link = "?screen=home") {
  return `
    <a class="brand" href="${link}" aria-label="守药人首页">
      <span class="brand-mark">${icon("shield", "icon-lg")}</span>
      <span>
        <span class="brand-title">守药人</span>
        <span class="brand-subtitle">MediGuardian</span>
      </span>
    </a>`;
}

function publicHeader(active = "") {
  const navItems = [
    ["home", "首页"],
    ["cases", "随访名单"],
    ["evidence", "循证依据"],
    ["audit", "安全审计"],
  ];
  return `
    <header class="site-header">
      <div class="nav-shell">
        ${brand()}
        <nav class="site-nav" aria-label="主导航">
          ${navItems.map(([key, label]) => `<a class="${active === key ? "active" : ""}" href="?screen=${key}">${label}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <span class="status-chip"><span class="status-dot"></span>规则引擎在线</span>
          <button class="btn btn-ghost btn-sm" type="button" title="切换大字模式" data-action="bigtext">${icon("type", "icon-sm")}大字</button>
          <a class="btn btn-ghost btn-sm" href="?screen=login">${icon("user", "icon-sm")}登录</a>
        </div>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        ${brand()}
        <p class="footer-note">本网站为《高级网页设计I》三级项目原型与课程演示作品。数据均为虚构样例，不构成诊断、处方或临床用药依据；出现急症请立即联系医疗机构。</p>
        <div class="footer-links">
          <a href="?screen=evidence">证据说明</a>
          <a href="?screen=audit">安全审计</a>
          <a href="?screen=admin-login">管理后台</a>
        </div>
      </div>
    </footer>`;
}

function publicPage(content, active = "", extraClass = "") {
  return `${publicHeader(active)}<main id="main" class="main-shell page ${extraClass}">${content}</main>${footer()}`;
}

function homeScreen() {
  return publicPage(`
    <section class="hero reveal">
      <div>
        <div class="eyebrow">面向村卫生室与家属的用药安全助手</div>
        <h1 class="h1">让每一位老人<br>都能用对药</h1>
        <p class="lead">把老人手里的一袋药变成结构化清单，自动核查相互作用、肾功能和危险症状，并为每一次判断保留可追溯的循证依据。</p>
        <div class="btn-row mt-20">
          <a class="btn btn-primary" href="?screen=cases">进入随访名单 ${icon("arrow")}</a>
          <a class="btn btn-ghost" href="?screen=evidence">${icon("book")}查看循证依据</a>
        </div>
        <div class="hero-note">${icon("shield", "icon-sm")} 无需 API Key，规则引擎可完整演示 · 数据仅为课程样例</div>
      </div>
      <div class="hero-visual" aria-label="用药风险分析示意图">
        <div class="visual-rings"></div>
        <div class="visual-line one"></div>
        <div class="visual-line two"></div>
        <div class="visual-card primary">
          <div class="row-between"><span class="tiny muted">当前患者</span>${riskLabel("block", "高风险")}</div>
          <div class="row mt-12">
            <span class="avatar">王</span>
            <div><div class="patient-name">王秀兰 · 78 岁</div><div class="patient-meta">7 种在用药 · eGFR 42</div></div>
          </div>
          <div class="divider mt-12"></div>
          <div class="visual-mini-row">${icon("warning", "icon-sm danger")} 华法林 + 阿司匹林 + 布洛芬</div>
          <div class="visual-mini-row">${icon("activity", "icon-sm warn")} INR 3.8 · 血红蛋白 102</div>
        </div>
        <div class="visual-card risk">
          <div class="row tiny danger">${icon("warning", "icon-sm")} 优先转诊提示</div>
          <div class="h4 mt-8">牙龈出血 + 黑便</div>
          <p class="tiny muted mt-4">建议尽快线下就医，携带完整药盒和最近化验单。</p>
        </div>
        <div class="visual-card evidence">
          <div class="row tiny green">${icon("book", "icon-sm")} 已找到 6 条依据</div>
          <div class="h4 mt-8">三重出血风险</div>
          <p class="tiny muted mt-4">可点击查看原文、来源与匹配分数。</p>
        </div>
      </div>
    </section>

    <div class="stats-strip reveal">
      ${[
        ["知识库文档", "17 篇"],
        ["药物规则", "29 种"],
        ["相互作用", "21 条"],
        ["演示患者", "4 位"],
      ].map(([label, value]) => `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div></div>`).join("")}
    </div>

    <section class="section">
      <div class="section-head">
        <div>
          <h2 class="h2">为什么是「用药安全」</h2>
          <p class="section-copy">风险往往不在某一片药本身，而在组合、剂量、肾功能和自行加服之间。基层最缺的不是药，而是一次完整的核对。</p>
        </div>
      </div>
      <div class="card-grid">
        ${[
          ["药越吃越多，没人统账", "处方药、子女购买、邻里推荐混在一个塑料袋里，单一门诊记录无法反映真实用药。", "database"],
          ["风险藏在组合里", "抗凝、抗血小板与止痛药单独看都常见，叠加后却可能显著增加出血风险。", "layers"],
          ["判断需要证据", "每条风险提示都应回到指南、规则或检验指标，而不是只给一个黑盒答案。", "book"],
        ].map(([title, copy, ico]) => `
          <article class="card card-pad card-hover">
            <span class="icon-box">${icon(ico)}</span>
            <h3 class="h3 mt-16">${title}</h3>
            <p class="small ink-soft mt-8">${copy}</p>
          </article>`).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2 class="h2">从一袋药到一份可执行方案</h2>
          <p class="section-copy">系统围绕真实随访流程组织信息：先建立患者档案，再核对用药与风险，最后给出证据和安全边界。</p>
        </div>
        <a class="text-btn" href="?screen=cases">查看完整流程 ${icon("arrow", "icon-sm")}</a>
      </div>
      <div class="flow">
        ${[
          ["01", "建立档案", "患者基础疾病、检验指标与全部用药来源"],
          ["02", "识别风险", "两两核查相互作用，按肾功能与年龄分层"],
          ["03", "检索依据", "混合检索与规则重排，保留引用来源"],
          ["04", "生成建议", "保留、调整、复查、教育和转诊五段式"],
          ["05", "留存轨迹", "工具调用、证据与安全守门都可回放"],
        ].map(([no, title, copy]) => `<div class="flow-step"><div class="flow-index">${no}</div><h3 class="h4 mt-12">${title}</h3><p class="tiny muted mt-8">${copy}</p></div>`).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><h2 class="h2">核心能力</h2><p class="section-copy">以真实业务数据驱动页面，以安全规则约束 AI 输出。</p></div>
      </div>
      <div class="card-grid">
        ${[
          ["多模式采集", "录入药盒、处方与家属口述，形成统一用药清单。", "camera"],
          ["可解释检索", "BM25、本地向量、融合排序和证据明细同步展示。", "layers"],
          ["安全守门", "红旗症状强制转诊，诊断断言和绝对化表述会被拦截。", "shield"],
          ["审计回放", "每一步计划、工具、耗时和引用都能重新查看。", "route"],
        ].map(([title, copy, ico]) => `<article class="card card-pad card-hover"><span class="icon-box">${icon(ico)}</span><h3 class="h3 mt-16">${title}</h3><p class="small ink-soft mt-8">${copy}</p></article>`).join("")}
      </div>
    </section>

    <section class="section">
      <div class="card card-pad">
        <div class="row-between">
          <div>
            <div class="eyebrow">安全边界</div>
            <h2 class="h2 mt-12">它能辅助判断，但不能替代医生</h2>
            <p class="section-copy">出现胸痛、呼吸困难、呕血、黑便、意识异常等情况时，应立即线下就医。系统不会诊断疾病，也不会给出处方剂量。</p>
          </div>
          <a class="btn btn-primary" href="?screen=case-detail&id=p-001">查看高风险样例 ${icon("arrow")}</a>
        </div>
      </div>
    </section>
  `, "home");
}

function casesScreen() {
  return publicPage(`
    <div class="page-head">
      <div>
        <h1 class="page-title">随访名单</h1>
        <p class="page-desc">集中查看患者用药数量、关键指标和风险等级。搜索支持姓名、疾病与地区。</p>
      </div>
      <button class="btn btn-primary" type="button">${icon("plus")}新增随访</button>
    </div>
    <div class="toolbar">
      <label class="search-box">
        ${icon("search")}
        <input class="input" id="case-search" type="search" placeholder="搜索姓名、疾病或地区…" aria-label="搜索患者">
      </label>
      <select class="select" id="risk-filter" aria-label="风险筛选">
        <option value="">全部风险</option>
        <option value="block">高风险</option>
        <option value="notice">需关注</option>
        <option value="ok">低风险</option>
      </select>
      <button class="btn btn-ghost" type="button">${icon("activity")}刷新</button>
    </div>
    <div class="list-layout">
      <div class="case-list" id="case-list">
        ${patients.map(patient => `
          <a class="case-row" href="${patientLink(patient.id)}" data-name="${patient.name}" data-condition="${patient.conditions}" data-region="${patient.region}" data-risk="${patient.risk}">
            <span class="avatar">${patient.name.slice(0, 1)}</span>
            <div><div class="patient-name">${patient.name}</div><div class="patient-meta">${patient.sex} · ${patient.age} 岁</div></div>
            <div class="conditions">${patient.conditions}</div>
            <div><div class="mono">${patient.meds.length} 种药</div><div class="tiny muted">最近随访 ${patient.lastVisit}</div></div>
            <div><div class="mono">${patient.egfr}</div><div class="tiny muted">eGFR</div></div>
            <div>${riskLabel(patient.risk, patient.riskText)}</div>
          </a>`).join("")}
      </div>
      <aside class="summary-card">
        <div class="h4">本周风险概览</div>
        <p class="tiny muted mt-4">由随访数据实时计算</p>
        <div class="mt-16">
          <div class="summary-metric"><span class="small">随访患者</span><strong class="mono">4</strong></div>
          <div class="summary-metric"><span class="small">高风险</span><strong class="mono danger">2</strong></div>
          <div class="summary-metric"><span class="small">待复核指标</span><strong class="mono warn">7</strong></div>
          <div class="summary-metric"><span class="small">平均用药</span><strong class="mono">5.3 种</strong></div>
        </div>
        <div class="risk-bars">
          <div><div class="risk-bar-label"><span>高风险</span><span>50%</span></div><div class="bar"><span class="red" style="width:50%"></span></div></div>
          <div><div class="risk-bar-label"><span>需关注</span><span>25%</span></div><div class="bar"><span class="amber" style="width:25%"></span></div></div>
          <div><div class="risk-bar-label"><span>低风险</span><span>25%</span></div><div class="bar"><span style="width:25%"></span></div></div>
        </div>
        <div class="callout amber mt-20"><div class="h4">优先处理</div><p class="tiny ink-soft mt-4">王秀兰与李国强均存在肾功能相关风险，建议优先复核。</p></div>
      </aside>
    </div>
  `, "cases");
}

function caseDetailScreen(id) {
  const p = patients.find(item => item.id === id) || patients[0];
  return publicPage(`
    <div class="breadcrumb"><a href="?screen=cases">随访名单</a>${icon("chevron", "icon-sm")}<span>${p.name}</span></div>
    <section class="patient-hero">
      <div class="patient-card">
        <div class="patient-head">
          <span class="avatar avatar-lg">${p.name.slice(0, 1)}</span>
          <div>
            <div class="row-between">
              <div><div class="row"><h1 class="page-title">${p.name}</h1>${riskLabel(p.risk, p.riskText)}</div><div class="small muted mt-4">${p.sex} · ${p.age} 岁 · ${p.region}</div></div>
              <a class="btn btn-primary" href="?screen=consult&id=${p.id}">${icon("stethoscope")}进入智能诊台</a>
            </div>
          </div>
        </div>
        <div class="callout ${p.risk === "block" ? "" : "amber"} mt-20"><div class="h4">主诉与近期问题</div><p class="small ink-soft mt-4">${p.complaint}</p></div>
      </div>
      <div class="patient-card">
        <div class="row-between"><div class="h3">关键指标</div><span class="tiny muted">最近更新 ${p.lastVisit}</span></div>
        <div class="labs">
          ${[
            ["eGFR", p.egfr, p.egfr < 60 ? "低于参考" : "正常"],
            ["INR", p.inr, p.inr > 3 ? "高于参考" : "正常"],
            ["血钾", p.potassium, p.potassium > 5.1 ? "偏高" : "正常"],
            ["血红蛋白", p.hemoglobin, p.hemoglobin < 110 ? "偏低" : "正常"],
          ].map(([name, value, status]) => `<div class="lab"><div class="lab-name">${name}</div><div class="lab-value">${value}</div><div class="lab-status ${status === "正常" ? "green" : ""}">${status}</div></div>`).join("")}
        </div>
        <div class="row-between mt-16"><span class="tiny muted">服药依从性</span><strong class="mono">${p.adherence}%</strong></div>
        <div class="bar mt-8"><span class="${p.adherence < 70 ? "amber" : ""}" style="width:${p.adherence}%"></span></div>
        <div class="small muted mt-8">${p.family}</div>
      </div>
    </section>

    <section class="detail-grid">
      <div class="panel">
        <div class="panel-head"><div><div class="h3">在用药清单</div><div class="tiny muted mt-4">${p.meds.length} 种 · 含处方与自行加服</div></div><button class="btn btn-ghost btn-sm" type="button">${icon("plus", "icon-sm")}录入</button></div>
        <div class="panel-body">
          ${p.meds.map((med, index) => `<div class="med-row"><div><div class="h4">${med[0]}</div><div class="tiny muted mt-4">${med[1]} · ${med[2]}</div></div><span class="tag">${med[3]}</span></div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-head"><div><div class="h3">相互作用核查</div><div class="tiny muted mt-4">规则引擎完成两两组合分析</div></div><span class="risk-badge block pulse">${icon("warning", "icon-sm")}${p.interactions.filter(i => i[1] === "高危").length} 项高危</span></div>
        <div class="panel-body">
          ${p.interactions.map(item => `<div class="interaction"><span class="risk-icon ${item[1] === "高危" ? "" : "notice"}">${icon("warning", "icon-sm")}</span><div><div class="h4">${item[0]}</div><div class="tiny muted mt-4">${item[2]}</div></div><span class="risk-badge ${item[1] === "高危" ? "block" : item[1] === "中危" ? "notice" : "ok"}">${item[1]}</span></div>`).join("")}
        </div>
      </div>
      <div class="stack-12">
        <div class="panel">
          <div class="panel-head"><div class="h3">风险摘要</div></div>
          <div class="panel-body stack-8">
            ${p.riskNotes.map((note, index) => `<div class="row small ink-soft"><span class="risk-icon ${index > 1 ? "notice" : ""}">${icon(index > 1 ? "clock" : "warning", "icon-sm")}</span>${note}</div>`).join("")}
          </div>
        </div>
        <div class="callout green">
          <div class="h4">下一步建议</div>
          <p class="tiny ink-soft mt-4">进入智能诊台，结合主诉检索证据并生成可执行方案。</p>
          <a class="btn btn-primary btn-sm mt-12" href="?screen=consult&id=${p.id}">开始分析 ${icon("arrow", "icon-sm")}</a>
        </div>
        <div class="panel card-pad">
          <div class="row-between"><div class="h4">关联证据</div><a class="text-btn" href="?screen=evidence">查看全部</a></div>
          <div class="stack-8 mt-12">
            ${evidence.slice(0, 3).map(e => `<a href="?screen=evidence-detail&id=${e.id}" class="row-between"><span class="tiny ink-soft">${e.title}</span>${icon("chevron", "icon-sm")}</a>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `, "cases");
}

function consultScreen(id) {
  const p = patients.find(item => item.id === id) || patients[0];
  return publicPage(`
    <div class="page-head">
      <div>
        <div class="breadcrumb"><a href="${patientLink(p.id)}">${p.name}</a>${icon("chevron", "icon-sm")}<span>智能诊台</span></div>
        <h1 class="page-title">智能诊台</h1>
        <p class="page-desc">左侧核对患者用药，中间进行问答，右侧查看计划、安全提示与引用依据。</p>
      </div>
      <span class="risk-badge ${p.risk}">${icon("shield", "icon-sm")}${p.riskText}</span>
    </div>
    <div class="chat-layout">
      <div class="panel chat-panel">
        <div class="panel-head"><div class="h3">患者档案</div><a class="text-btn" href="${patientLink(p.id)}">详情</a></div>
        <div class="panel-body">
          <div class="row"><span class="avatar">${p.name.slice(0, 1)}</span><div><div class="patient-name">${p.name}</div><div class="patient-meta">${p.age} 岁 · ${p.sex}</div></div></div>
          <div class="divider mt-16"></div>
          <div class="tiny muted mt-12">诊断</div>
          <p class="small ink-soft mt-4">${p.conditions}</p>
          <div class="labs" style="grid-template-columns:1fr 1fr">
            <div class="lab"><div class="lab-name">eGFR</div><div class="lab-value">${p.egfr}</div></div>
            <div class="lab"><div class="lab-name">INR</div><div class="lab-value">${p.inr}</div></div>
          </div>
          <div class="tiny muted mt-16">在用药</div>
          <div class="stack-8 mt-8">
            ${p.meds.slice(0, 5).map(med => `<div class="row-between"><span class="small">${med[0]}</span><span class="tiny muted">${med[1]}</span></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="panel chat-panel">
        <div class="panel-head"><div><div class="h3">用药安全问答</div><div class="tiny muted mt-4">示例：${p.complaint.slice(0, 24)}…</div></div><span class="risk-badge ok">${icon("check", "icon-sm")}规则引擎在线</span></div>
        <div class="chat-log">
          <div class="message user">最近牙龈出血、大便发黑，是不是止痛药引起的？</div>
          <div class="message ai">
            <strong>这属于需要优先线下评估的出血信号。</strong><br>
            患者正在使用华法林、阿司匹林和布洛芬，三种药物叠加会抬高消化道出血风险。<span class="citation">1</span><span class="citation">2</span><br><br>
            建议立即携带全部药盒和最近化验单就医；不要自行加用止血药，也不要在未联系医生的情况下一次性停用抗凝药。
          </div>
          <div class="callout"><div class="row tiny danger">${icon("warning", "icon-sm")}安全守门已触发</div><p class="tiny ink-soft mt-4">命中红旗症状「黑便 / 牙龈出血」，转诊建议优先于常规解释。</p></div>
          <div class="message user">那我现在先做什么？</div>
          <div class="message ai">
            1. 联系村医或急诊并说明黑便、牙龈出血及正在服用抗凝药。<br>
            2. 带齐药盒、处方和最近一次 INR、血红蛋白报告。<br>
            3. 由医生评估是否需要调整药物，家属记录今天的症状变化。<br><br>
            以上为演示建议，不替代现场诊断。
          </div>
        </div>
        <div class="composer">
          <textarea class="textarea" id="consult-input" aria-label="输入用药问题" placeholder="描述症状，或询问用药组合是否安全…"></textarea>
          <button class="btn btn-primary" type="button" data-action="send-consult">${icon("arrow")}发送</button>
        </div>
      </div>
      <div class="stack-12">
        <div class="panel">
          <div class="panel-head"><div class="h3">决策轨迹</div><span class="tiny muted">2.1 秒</span></div>
          <div class="panel-body">
            <ol class="trace-list">
              ${[
                ["载入患者档案", "7 种药物 · 完整"],
                ["核查相互作用", "4 组命中"],
                ["检索循证依据", "6 条证据"],
                ["安全守门", "强制转诊"],
              ].map(([title, copy]) => `<li class="trace-item"><div class="small ink-soft">${title}</div><div class="tiny muted mt-4">${copy}</div></li>`).join("")}
            </ol>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><div class="h3">引用依据</div><span class="tiny muted">6 条</span></div>
          <div class="panel-body stack-8">
            ${evidence.slice(0, 3).map(e => `<a class="row-between" href="?screen=evidence-detail&id=${e.id}"><span><span class="citation">${evidence.indexOf(e) + 1}</span> <span class="tiny ink-soft">${e.title}</span></span>${icon("chevron", "icon-sm")}</a>`).join("")}
          </div>
        </div>
        <div class="callout amber">
          <div class="h4">安全提示</div>
          <p class="tiny ink-soft mt-4">AI 结果需由医生复核，不作为处方或剂量调整依据。</p>
        </div>
      </div>
    </div>
  `, "cases");
}

function evidenceScreen() {
  return publicPage(`
    <div class="page-head">
      <div><h1 class="page-title">循证依据</h1><p class="page-desc">每条风险判断都关联指南、规则和原始来源。支持分类筛选、搜索与按引用编号定位。</p></div>
      <div class="row">${riskLabel("ok", "17 篇资料")}${riskLabel("ok", "59 个分块")}</div>
    </div>
    <div class="stats-strip" style="margin:0 0 18px">
      <div class="stat"><div class="stat-label">证据文档</div><div class="stat-value">17</div></div>
      <div class="stat"><div class="stat-label">语义分块</div><div class="stat-value">59</div></div>
      <div class="stat"><div class="stat-label">来源记录</div><div class="stat-value">21</div></div>
      <div class="stat"><div class="stat-label">高风险规则</div><div class="stat-value">11</div></div>
    </div>
    <div class="toolbar">
      <label class="search-box">${icon("search")}<input class="input" id="evidence-search" type="search" placeholder="搜索药名、风险或指南关键词…" aria-label="搜索证据"></label>
      <select class="select" aria-label="证据等级"><option>全部等级</option><option>A级</option><option>B级</option></select>
    </div>
    <div class="case-list">
      <div class="evidence-tabs" id="evidence-tabs">
        <button class="tab active" data-category="">全部</button>
        <button class="tab" data-category="相互作用">相互作用</button>
        <button class="tab" data-category="肾功能">肾功能</button>
        <button class="tab" data-category="老年用药">老年用药</button>
        <button class="tab" data-category="红旗症状">红旗症状</button>
        <button class="tab" data-category="用药重整">用药重整</button>
      </div>
      <div class="evidence-list" id="evidence-list">
        ${evidence.map(e => `<a class="evidence-row" href="?screen=evidence-detail&id=${e.id}" data-category="${e.category}" data-title="${e.title}" data-summary="${e.summary}"><span class="evidence-category">${e.category}</span><div><div class="evidence-title">${e.title}</div><div class="evidence-summary">${e.summary}</div></div><span class="tag">${e.source}</span><span class="risk-badge ok">${e.level}</span></a>`).join("")}
      </div>
    </div>
  `, "evidence");
}

function evidenceDetailScreen(id) {
  const item = evidence.find(e => e.id === id) || evidence[0];
  return publicPage(`
    <div class="breadcrumb"><a href="?screen=evidence">循证依据</a>${icon("chevron", "icon-sm")}<span>${item.title}</span></div>
    <div class="article-layout">
      <article class="article">
        <span class="risk-badge ok">${icon("book", "icon-sm")}${item.category}</span>
        <h1>${item.title}</h1>
        <p>${item.summary}</p>
        <div class="meta-grid">
          <div class="meta-cell"><div class="tiny muted">来源</div><div class="small mt-4">${item.source}</div></div>
          <div class="meta-cell"><div class="tiny muted">证据等级</div><div class="small mt-4">${item.level}</div></div>
          <div class="meta-cell"><div class="tiny muted">最近更新</div><div class="small mt-4">${item.updated}</div></div>
        </div>
        ${item.body.map(([title, copy]) => `<h2>${title}</h2><p>${copy}</p>`).join("")}
        <h2>关联规则</h2>
        <div class="callout amber"><div class="h4">${item.rule}</div><p class="tiny ink-soft mt-4">该规则用于智能诊台的风险提示，最终结论需结合患者档案与医生复核。</p></div>
        <h2>引用与复核说明</h2>
        <ul>
          <li>本文为课程演示资料的结构化摘要，不替代原始指南。</li>
          <li>正式开发后将保存原始来源、发布日期、DOI 和本地归档路径。</li>
          <li>证据与规则应通过数据库后台维护，并保留更新时间与修改人。</li>
        </ul>
      </article>
      <aside class="stack-12">
        <div class="panel card-pad">
          <div class="h4">证据信息</div>
          <div class="summary-metric"><span class="small muted">引用数量</span><strong class="mono">${item.refs}</strong></div>
          <div class="summary-metric"><span class="small muted">证据等级</span><strong>${item.level}</strong></div>
          <div class="summary-metric"><span class="small muted">更新时间</span><strong class="small">${item.updated}</strong></div>
        </div>
        <div class="panel card-pad">
          <div class="row-between"><div class="h4">相关证据</div><a class="text-btn" href="?screen=evidence">全部</a></div>
          <div class="stack-8 mt-12">
            ${evidence.filter(e => e.id !== item.id).slice(0, 3).map(e => `<a class="row-between" href="?screen=evidence-detail&id=${e.id}"><span class="tiny ink-soft">${e.title}</span>${icon("chevron", "icon-sm")}</a>`).join("")}
          </div>
        </div>
        <a class="btn btn-primary" href="?screen=consult&id=p-001">${icon("stethoscope")}在高风险样例中查看</a>
      </aside>
    </div>
  `, "evidence");
}

function auditScreen() {
  return publicPage(`
    <div class="page-head">
      <div><h1 class="page-title">安全审计</h1><p class="page-desc">每一次判断都留下计划的工具、引用证据、安全级别和运行耗时，可回放到具体步骤。</p></div>
      <button class="btn btn-ghost" type="button">${icon("file")}导出记录</button>
    </div>
    <div class="metrics-grid">
      ${[["审计条目","40"],["触发转诊","23"],["需要提示","16"],["平均置信度","0.91"]].map(([label,value]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value">${value}</div><div class="tiny muted mt-4">最近 40 次运行</div></div>`).join("")}
    </div>
    <div class="toolbar">
      <label class="search-box">${icon("search")}<input class="input" type="search" placeholder="搜索患者、问题或运行编号…" aria-label="搜索审计记录"></label>
      <select class="select"><option>全部安全级别</option><option>block</option><option>notice</option><option>ok</option></select>
      <select class="select"><option>最近 7 天</option><option>最近 30 天</option></select>
    </div>
    <div class="panel">
      <div class="panel-head"><div class="h3">审计流水</div><span class="tiny muted">每条记录可进入轨迹回放</span></div>
      <table class="data-table">
        <thead><tr><th>时间</th><th>患者</th><th>问题</th><th>引擎</th><th>工具</th><th>安全</th><th>置信度</th><th>轨迹</th></tr></thead>
        <tbody>
          ${audits.map((row, index) => `<tr><td class="mono">${row[0].slice(5)}</td><td>${row[1]}</td><td>${row[2]}</td><td><span class="tag">${row[3]}</span></td><td class="mono">${row[4]}</td><td>${riskLabel(row[5], row[5])}</td><td class="mono">${row[6]}</td><td><a class="text-btn" href="?screen=audit-detail&runId=wei_run_${String(index + 1).padStart(3, "0")}">查看</a></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `, "audit");
}

function auditDetailScreen(runId) {
  return publicPage(`
    <div class="breadcrumb"><a href="?screen=audit">安全审计</a>${icon("chevron", "icon-sm")}<span>${runId || "wei_run_001"}</span></div>
    <div class="page-head">
      <div><h1 class="page-title">运行轨迹回放</h1><p class="page-desc">查看模型计划、工具参数、检索结果和安全守门动作。</p></div>
      ${riskLabel("block", "block · 强制转诊")}
    </div>
    <div class="metrics-grid">
      ${[["运行编号",runId || "wei_run_001"],["总耗时","2.14 s"],["工具调用","6 次"],["有效引用","5 / 6"]].map(([label,value]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value" style="font-size:18px">${value}</div></div>`).join("")}
    </div>
    <div class="trace-layout">
      <div class="trace-timeline">
        <div class="row-between"><div class="h3">执行时间线</div><span class="tiny muted">2026-03-12 15:42:18</span></div>
        <div class="mt-16">
          ${[
            ["载入患者与用药清单","get_patient","186 ms","成功"],
            ["核查两两药物组合","check_interaction","214 ms","4 组命中"],
            ["按检验指标风险分层","lab_assess","92 ms","3 项异常"],
            ["混合检索循证依据","search_kb","338 ms","6 条证据"],
            ["生成用药重整方案","build_med_plan","146 ms","5 段式"],
            ["安全守门与转诊优先","guard_output","451 ms","block"],
          ].map(([title, tool, ms, summary]) => `<div class="tool-row"><span class="tool-status">${icon("check", "icon-sm")}</span><div><div class="h4">${title}</div><div class="tiny muted mt-4 mono">${tool}</div></div><span class="mono small">${ms}</span><span class="tiny muted">${summary}</span></div>`).join("")}
        </div>
      </div>
      <div class="stack-12">
        <div class="panel card-pad">
          <div class="h3">安全审查</div>
          <div class="callout mt-12"><div class="h4">红旗症状命中：黑便</div><p class="tiny ink-soft mt-4">已强制改写成优先就医建议，并要求不自行调整抗凝药。</p></div>
          <div class="summary-metric"><span class="small muted">输出级别</span><span class="risk-badge block">block</span></div>
          <div class="summary-metric"><span class="small muted">置信度</span><strong class="mono">0.93</strong></div>
        </div>
        <div class="panel">
          <div class="panel-head"><div class="h3">证据链</div><span class="tiny muted">6 条</span></div>
          <div class="panel-body stack-8">
            ${evidence.slice(0, 4).map((e, i) => `<a class="row-between" href="?screen=evidence-detail&id=${e.id}"><span><span class="citation">${i + 1}</span> <span class="tiny ink-soft">${e.title}</span></span>${icon("chevron", "icon-sm")}</a>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `, "audit");
}

function authHeader() {
  return `<header class="site-header"><div class="nav-shell">${brand()}<div class="nav-actions"><a class="text-btn" href="?screen=home">${icon("back", "icon-sm")}返回首页</a></div></div></header>`;
}

function authScreen(mode = "login") {
  const isLogin = mode === "login";
  return `
    ${authHeader()}
    <main id="main" class="auth-page">
      <section class="auth-brand">
        <div class="auth-copy">
          <div class="eyebrow">Medication Safety Workspace</div>
          <h1 class="auth-title">${isLogin ? "把每一次用药判断，留在证据链上。" : "建立你的用药安全随访工作区。"}</h1>
          <p class="lead">登录后可保存关注患者、搜索历史和随访设置，并在个人中心继续未完成的用药核对。</p>
          <div class="stats-strip" style="margin-top:34px">
            <div class="stat"><div class="stat-label">证据文档</div><div class="stat-value">17</div></div>
            <div class="stat"><div class="stat-label">演示患者</div><div class="stat-value">4</div></div>
            <div class="stat"><div class="stat-label">安全规则</div><div class="stat-value">21</div></div>
          </div>
        </div>
        <p class="footer-note">课程演示数据，不构成临床依据。</p>
      </section>
      <section class="auth-form-wrap">
        <form class="auth-form" data-auth-form="${mode}">
          <div class="eyebrow">${isLogin ? "Account Sign In" : "Create Account"}</div>
          <h2 class="h2 mt-12">${isLogin ? "登录守药人" : "注册新账号"}</h2>
          <p class="small muted mt-8">${isLogin ? "使用用户名和密码进入个人工作区。" : "注册后即可保存患者关注和学习进度。"}</p>
          ${!isLogin ? `<div class="form-row"><label class="label" for="name">姓名</label><input class="input" id="name" name="name" placeholder="请输入姓名"></div>` : ""}
          <div class="form-row"><label class="label" for="account">${isLogin ? "用户名 / 邮箱" : "用户名"}</label><input class="input" id="account" name="account" placeholder="${isLogin ? "wei_user 或 name@example.com" : "4–20 位字母、数字或下划线"}"></div>
          ${!isLogin ? `<div class="form-row"><label class="label" for="email">邮箱</label><input class="input" id="email" type="email" name="email" placeholder="name@example.com"></div>` : ""}
          <div class="form-row"><label class="label" for="password">密码</label><div class="password-wrap"><input class="input" id="password" name="password" type="password" placeholder="至少 8 位，包含字母与数字">${icon("eye")}</div><div class="form-hint">密码将通过 bcrypt 加密存储，前端不会记录明文。</div></div>
          ${!isLogin ? `<div class="form-row"><label class="label" for="confirm">确认密码</label><input class="input" id="confirm" type="password" placeholder="请再次输入密码"></div>` : ""}
          <div class="checkbox-row"><label class="check"><input type="checkbox" checked>${isLogin ? "7 天内保持登录" : "我已阅读课程演示与免责声明"}</label>${isLogin ? `<a class="green" href="#">忘记密码？</a>` : ""}</div>
          <div class="form-error" hidden id="auth-error">请填写完整信息。</div>
          <button class="btn btn-primary mt-20" type="submit" style="width:100%">${isLogin ? "登录" : "创建账号"}</button>
          <p class="small muted mt-16" style="text-align:center">${isLogin ? `还没有账号？<a class="green" href="?screen=register">立即注册</a>` : `已有账号？<a class="green" href="?screen=login">返回登录</a>`}</p>
        </form>
      </section>
    </main>`;
}

function profileScreen() {
  return publicPage(`
    <div class="page-head">
      <div><h1 class="page-title">个人中心</h1><p class="page-desc">管理账号信息、关注患者、搜索历史与适老化显示设置。</p></div>
      <button class="btn btn-ghost" type="button">${icon("logout")}退出登录</button>
    </div>
    <div class="profile-grid">
      <aside class="profile-card">
        <div class="row"><span class="avatar avatar-lg">魏</span><div><div class="h3">魏士博</div><div class="small muted mt-4">wei_user · 普通用户</div></div></div>
        <div class="risk-badge ok mt-16">${icon("check", "icon-sm")}账号状态正常</div>
        <nav class="profile-nav">
          <a class="active" href="#overview">${icon("user", "icon-sm")}账号概览</a>
          <a href="#favorites">${icon("heart", "icon-sm")}关注患者</a>
          <a href="#history">${icon("clock", "icon-sm")}搜索历史</a>
          <a href="#settings">${icon("settings", "icon-sm")}显示与安全</a>
        </nav>
      </aside>
      <div class="stack-12" id="overview">
        <div class="metrics-grid" style="margin:0">
          <div class="metric-card"><div class="stat-label">关注患者</div><div class="metric-value">2</div></div>
          <div class="metric-card"><div class="stat-label">咨询记录</div><div class="metric-value">12</div></div>
          <div class="metric-card"><div class="stat-label">收藏证据</div><div class="metric-value">8</div></div>
          <div class="metric-card"><div class="stat-label">安全设置</div><div class="metric-value" style="font-size:18px">已开启</div></div>
        </div>
        <section class="panel card-pad" id="favorites">
          <div class="row-between"><div><div class="h3">关注患者</div><p class="small muted mt-4">最近查看的随访名单</p></div><a class="text-btn" href="?screen=cases">查看全部</a></div>
          <div class="case-list mt-16">
            ${patients.slice(0, 2).map(p => `<a class="case-row" href="${patientLink(p.id)}"><span class="avatar">${p.name.slice(0,1)}</span><div><div class="patient-name">${p.name}</div><div class="patient-meta">${p.age} 岁 · ${p.sex}</div></div><div class="conditions">${p.conditions}</div><span class="mono">${p.meds.length} 种药</span><span class="tiny muted">${p.lastVisit}</span>${riskLabel(p.risk, p.riskText)}</a>`).join("")}
          </div>
        </section>
        <section class="panel card-pad" id="history">
          <div class="h3">最近搜索</div>
          <div class="btn-row mt-12">
            <a class="tag" href="?screen=evidence">华法林 + 布洛芬</a>
            <a class="tag" href="?screen=evidence">eGFR 下降</a>
            <a class="tag" href="?screen=evidence">老年人跌倒风险</a>
            <a class="tag" href="?screen=evidence">黑便 转诊</a>
          </div>
        </section>
        <section class="panel card-pad" id="settings">
          <div class="h3">显示与安全</div>
          <div class="setting-row"><div><div class="h4">大字模式</div><p class="tiny muted mt-4">整体放大字号，便于适老化展示。</p></div><button class="switch" type="button" data-action="bigtext"></button></div>
          <div class="setting-row"><div><div class="h4">登录状态</div><p class="tiny muted mt-4">JWT 保存在本地，7 天后过期。</p></div><span class="risk-badge ok">已登录</span></div>
          <div class="setting-row"><div><div class="h4">隐私与免责声明</div><p class="tiny muted mt-4">所有演示患者均为虚构数据。</p></div><a class="text-btn" href="?screen=evidence">查看说明</a></div>
        </section>
      </div>
    </div>
  `);
}

function adminSidebar(active = "dashboard") {
  return `
    <aside class="admin-sidebar">
      <div class="admin-brand">${brand("?screen=admin-dashboard")}</div>
      <div class="admin-label">工作台</div>
      <nav class="admin-nav">
        <a class="${active === "dashboard" ? "active" : ""}" href="?screen=admin-dashboard">${icon("chart", "icon-sm")}仪表盘</a>
      </nav>
      <div class="admin-label">内容管理</div>
      <nav class="admin-nav">
        <a class="${active === "cases" ? "active" : ""}" href="?screen=admin-cases">${icon("users", "icon-sm")}患者管理</a>
        <a class="${active === "drugs" ? "active" : ""}" href="?screen=admin-drugs">${icon("pill", "icon-sm")}药物管理</a>
        <a class="${active === "evidence" ? "active" : ""}" href="?screen=admin-evidence">${icon("book", "icon-sm")}证据管理</a>
      </nav>
      <div class="admin-label">系统</div>
      <nav class="admin-nav">
        <a href="?screen=audit">${icon("activity", "icon-sm")}安全审计</a>
        <a href="?screen=home">${icon("arrow", "icon-sm")}返回前台</a>
      </nav>
      <div class="admin-user">
        <div class="row"><span class="avatar">管</span><div><div class="small" style="font-weight:700">wei_admin</div><div class="tiny muted">超级管理员</div></div></div>
      </div>
    </aside>`;
}

function adminPage(active, title, description, content, extraActions = "") {
  return `
    <main class="admin-layout">
      ${adminSidebar(active)}
      <section class="admin-main">
        <header class="admin-topbar">
          <div class="row small muted">${icon("shield", "icon-sm")} 后台数据与接口均已鉴权</div>
          <div class="row"><a class="text-btn" href="?screen=admin-login">${icon("logout", "icon-sm")}退出</a></div>
        </header>
        <div class="admin-content">
          <div class="admin-page-head">
            <div><h1 class="page-title" style="font-size:28px">${title}</h1><p class="page-desc">${description}</p></div>
            <div class="btn-row">${extraActions}</div>
          </div>
          ${content}
        </div>
      </section>
    </main>`;
}

function adminLoginScreen(mode = "login") {
  if (mode === "register") {
    return adminPage("dashboard", "管理员注册", "注册码由后端环境变量校验，提交后写入 bcrypt 密码哈希。", `
      <div class="card card-pad" style="max-width:680px">
        <div class="form-row"><label class="label">管理员用户名</label><input class="input" placeholder="wei_admin_02"></div>
        <div class="form-row"><label class="label">邮箱</label><input class="input" type="email" placeholder="admin@example.com"></div>
        <div class="form-row"><label class="label">密码</label><input class="input" type="password" placeholder="至少 8 位"></div>
        <div class="form-row"><label class="label">管理员注册码</label><input class="input" type="password" placeholder="由授课教师或项目维护者提供"></div>
        <button class="btn btn-primary mt-20" type="button">${icon("lock")}创建管理员</button>
      </div>`, `<a class="btn btn-ghost" href="?screen=admin-login">返回登录</a>`);
  }
  return `
    <main class="auth-page">
      <section class="auth-brand">
        <div class="auth-copy">
          <div class="eyebrow">Operations Console</div>
          <h1 class="auth-title">管理患者、药物和循证证据。</h1>
          <p class="lead">后台提供仪表盘、三个实体 CRUD、搜索、分页和鉴权，所有数据由 MySQL 与统计接口驱动。</p>
          <div class="callout green mt-28"><div class="h4">课程演示账号</div><p class="small ink-soft mt-4">用户名：wei_admin<br>密码由本地环境文件与初始化 SQL 配置</p></div>
        </div>
        <p class="footer-note">未登录管理接口统一返回 401。</p>
      </section>
      <section class="auth-form-wrap">
        <form class="auth-form" data-auth-form="admin">
          <div class="eyebrow">Admin Sign In</div>
          <h2 class="h2 mt-12">管理员登录</h2>
          <p class="small muted mt-8">仅授权用户可访问患者、药物与证据管理。</p>
          <div class="form-row"><label class="label">用户名</label><input class="input" placeholder="wei_admin"></div>
          <div class="form-row"><label class="label">密码</label><input class="input" type="password" placeholder="请输入后台密码"></div>
          <div class="checkbox-row"><label class="check"><input type="checkbox">记住管理员会话</label><a class="green" href="?screen=admin-register">注册管理员</a></div>
          <button class="btn btn-primary mt-20" type="submit" style="width:100%">${icon("lock")}进入后台</button>
          <p class="small muted mt-16" style="text-align:center"><a class="green" href="?screen=home">返回前台</a></p>
        </form>
      </section>
    </main>`;
}

function adminDashboardScreen() {
  return adminPage("dashboard", "仪表盘", "统计患者风险分布、咨询趋势与内容更新情况。图表数据来自后端统计接口。", `
    <div class="metrics-grid">
      ${[["患者总数","4","本周 +1"],["在用药记录","21","高风险 8 条"],["证据文档","17","待复核 3 篇"],["咨询运行","40","本周 12 次"]].map(([label,value,note]) => `<div class="metric-card"><div class="stat-label">${label}</div><div class="metric-value">${value}</div><div class="tiny muted mt-4">${note}</div></div>`).join("")}
    </div>
    <div class="chart-grid">
      <div class="panel">
        <div class="panel-head"><div><div class="h3">近 7 天咨询次数</div><div class="tiny muted mt-4">按审计记录聚合</div></div><span class="tag">GET /api/admin/stats</span></div>
        <div class="chart">
          <div class="chart-grid-lines"></div>
          <svg class="chart-svg" viewBox="0 0 700 190" preserveAspectRatio="none" aria-label="咨询趋势折线图">
            <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c6e65" stop-opacity=".24"/><stop offset="1" stop-color="#0c6e65" stop-opacity="0"/></linearGradient></defs>
            <path d="M0 150 C60 128 75 144 120 112 S190 126 240 83 S315 119 365 73 S440 95 490 51 S565 84 610 42 S665 63 700 24 L700 190 L0 190 Z" fill="url(#area)"/>
            <path d="M0 150 C60 128 75 144 120 112 S190 126 240 83 S315 119 365 73 S440 95 490 51 S565 84 610 42 S665 63 700 24" fill="none" stroke="#0c6e65" stroke-width="2.2"/>
            ${[["8",100],["132",128],["262",82],["390",72],["516",51],["642",42]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#0c6e65" stroke-width="2"/>`).join("")}
          </svg>
          <div class="chart-labels"><span>03-06</span><span>03-07</span><span>03-08</span><span>03-09</span><span>03-10</span><span>03-11</span><span>03-12</span></div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-head"><div class="h3">安全级别分布</div><span class="tag">实时</span></div>
        <div class="donut-wrap">
          <div class="donut" aria-label="block 45%，notice 27%，ok 28%"></div>
          <div class="legend">
            <div class="legend-item"><span class="legend-name"><span class="legend-dot" style="background:var(--danger)"></span>block</span><strong class="mono">18</strong></div>
            <div class="legend-item"><span class="legend-name"><span class="legend-dot" style="background:var(--warn)"></span>notice</span><strong class="mono">11</strong></div>
            <div class="legend-item"><span class="legend-name"><span class="legend-dot" style="background:var(--green)"></span>ok</span><strong class="mono">11</strong></div>
          </div>
        </div>
      </div>
    </div>
    <div class="chart-grid" style="grid-template-columns:1fr">
      <div class="panel">
        <div class="panel-head"><div class="h3">最近更新的患者</div><a class="text-btn" href="?screen=admin-cases">进入管理</a></div>
        <table class="data-table">
          <thead><tr><th>患者</th><th>关键疾病</th><th>用药数</th><th>风险</th><th>最近更新</th><th>操作</th></tr></thead>
          <tbody>${patients.map(p => `<tr><td>${p.name}</td><td>${p.conditions.slice(0, 22)}…</td><td class="mono">${p.meds.length}</td><td>${riskLabel(p.risk,p.riskText)}</td><td class="mono">${p.lastVisit}</td><td><a class="text-btn" href="?screen=admin-cases">编辑</a></td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `, `<button class="btn btn-ghost" type="button">${icon("database")}刷新数据</button>`);
}

function adminTableScreen(type) {
  const config = {
    cases: {
      title: "患者管理",
      desc: "维护患者基础信息、诊断、检验指标和风险摘要。",
      columns: ["患者编号", "姓名", "年龄/性别", "疾病摘要", "用药数", "风险", "更新时间", "操作"],
      rows: patients.map(p => [p.id, p.name, `${p.age} / ${p.sex}`, p.conditions.slice(0, 18) + "…", p.meds.length, riskLabel(p.risk, p.riskText), p.lastVisit, "edit"]),
    },
    drugs: {
      title: "药物管理",
      desc: "维护药物名称、类别、常用剂量和风险等级，供前台列表与详情调用。",
      columns: ["药物编号", "名称", "类别", "常用用法", "风险", "更新时间", "操作"],
      rows: adminDrugs.map(d => [d[0], d[1], d[2], d[3], riskLabel(d[4] === "高" ? "block" : "notice", d[4]), d[5], "edit"]),
    },
    evidence: {
      title: "证据管理",
      desc: "维护循证文档、分类、来源、证据等级与关联规则。",
      columns: ["证据编号", "标题", "分类", "来源", "等级", "引用", "更新时间", "操作"],
      rows: evidence.map(e => [e.id, e.title, e.category, e.source, e.level, e.refs, e.updated, "edit"]),
    },
  }[type];
  return adminPage(type, config.title, config.desc, `
    <div class="toolbar" style="margin-bottom:12px">
      <label class="search-box">${icon("search")}<input class="input" type="search" placeholder="搜索${type === "cases" ? "姓名、疾病或地区" : type === "drugs" ? "药物名称或类别" : "证据标题或分类"}…" aria-label="搜索管理数据"></label>
      <select class="select"><option>全部状态</option><option>高风险</option><option>正常</option></select>
      <button class="btn btn-ghost" type="button">${icon("activity")}筛选</button>
      <button class="btn btn-danger" type="button">${icon("trash")}批量删除</button>
    </div>
    <div class="panel">
      <div class="admin-table-head"><div><div class="h3">${config.title}列表</div><div class="tiny muted mt-4">共 ${config.rows.length} 条演示数据 · 每页 8 条</div></div><span class="tag">需管理员 token</span></div>
      <table class="data-table">
        <thead><tr><th style="width:38px"><input type="checkbox" aria-label="全选"></th>${config.columns.map(c => `<th>${c}</th>`).join("")}</tr></thead>
        <tbody>${config.rows.map(row => `<tr><td><input type="checkbox" aria-label="选择记录"></td>${row.map(cell => `<td>${cell === "edit" ? `<button class="text-btn">${icon("edit", "icon-sm")}编辑</button> <button class="text-btn danger">${icon("trash", "icon-sm")}删除</button>` : cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      <div class="pagination"><span class="tiny muted" style="margin-right:auto">第 1 页，共 1 页</span><a class="page-btn active" href="#">1</a><a class="page-btn" href="#">2</a><a class="page-btn" href="#">${icon("chevron", "icon-sm")}</a></div>
    </div>
  `, `<button class="btn btn-primary" type="button">${icon("plus")}新增${type === "cases" ? "患者" : type === "drugs" ? "药物" : "证据"}</button>`);
}

function coverScreen() {
  return publicPage(`
    <section class="cover">
      <div>
        <div class="eyebrow">Advanced Web Design I · 三级项目原创原型</div>
        <h1 class="cover-title">守药人<br>MediGuardian</h1>
        <p class="lead">面向基层医疗与家庭用药安全的可解释 AI 辅助网站。此项目采用原生 HTML / CSS / JavaScript + Express + MySQL 实现。</p>
        <div class="cover-meta">
          <div><span class="muted">姓名</span><br><strong>魏士博</strong></div>
          <div><span class="muted">学号</span><br><strong>24002060412</strong></div>
          <div><span class="muted">原型类型</span><br><strong>自拟题目 · 原创原型</strong></div>
          <div><span class="muted">预览规格</span><br><strong>PC 1440px</strong></div>
        </div>
      </div>
      <div class="cover-panel">
        <div class="cover-shield">${icon("shield", "icon-lg")}</div>
        <div class="visual-card primary" style="top:310px;left:48px;width:285px"><div class="tiny muted">项目关键词</div><div class="h3 mt-8">用药重整 · 风险识别 · 证据追溯</div></div>
        <div class="visual-card risk" style="right:34px;bottom:42px"><div class="tiny danger">演示重点</div><div class="h4 mt-8">AI 诊台与安全守门</div></div>
      </div>
    </section>
  `);
}

function flowScreen() {
  return publicPage(`
    <div class="page-head">
      <div><h1 class="page-title">信息架构与核心流程</h1><p class="page-desc">前台围绕“患者—用药—证据—审计”组织，后台负责内容维护与统计。</p></div>
      <span class="risk-badge ok">${icon("route", "icon-sm")}四条核心路径</span>
    </div>
    <div class="flow-canvas">
      ${[
        ["01 / 用药风险", ["首页","随访名单","患者详情","智能诊台"], "首页 → 名单 → 详情 → 诊台"],
        ["02 / 循证依据", ["首页","证据列表","证据详情","患者详情"], "首页 → 证据 → 详情 → 关联患者"],
        ["03 / 安全审计", ["首页","审计列表","轨迹详情","证据链"], "首页 → 审计 → 轨迹 → 证据"],
        ["04 / 用户中心", ["登录","注册","个人中心","关注患者"], "登录 / 注册 → 个人中心"],
        ["05 / 后台管理", ["管理员登录","仪表盘","患者","药物 / 证据"], "登录 → 仪表盘 → 三个 CRUD"],
        ["06 / LLM 调用", ["患者档案","规划","工具与检索","安全输出"], "输入问题 → 计划 → 工具 → 守门"],
      ].map(([title, nodes, route]) => `<div class="flow-block"><div class="eyebrow">${title}</div><div class="stack-8 mt-12">${nodes.map((n, i) => `<div class="row-between"><span class="tag">${String(i+1).padStart(2,"0")}</span><span class="small ink-soft">${n}</span></div>`).join("")}</div><div class="flow-arrow">${icon("arrow", "icon-sm")}${route}</div></div>`).join("")}
    </div>
  `);
}

function designSystemScreen() {
  return publicPage(`
    <div class="page-head">
      <div><h1 class="page-title">设计系统</h1><p class="page-desc">以医疗文书为视觉隐喻，强调可信、克制、可读和风险分层。</p></div>
      <span class="risk-badge ok">Figma Components</span>
    </div>
    <section class="section" style="padding-top:0">
      <h2 class="h2">颜色</h2>
      <div class="design-colors mt-16">
        <div class="swatch" style="background:var(--paper);color:var(--ink)"><strong>Paper</strong><br>#FBFAF6</div>
        <div class="swatch" style="background:var(--ink)"><strong>Ink</strong><br>#181B1A</div>
        <div class="swatch" style="background:var(--green)"><strong>Brand</strong><br>#0C6E65</div>
        <div class="swatch" style="background:var(--danger)"><strong>Danger</strong><br>#C52D2D</div>
        <div class="swatch" style="background:var(--warn)"><strong>Warning</strong><br>#9D5106</div>
      </div>
    </section>
    <section class="section">
      <h2 class="h2">字体层级</h2>
      <div class="card card-pad mt-16">
        <div class="type-spec"><span class="tiny muted">Cover / 82–96</span><span style="font-size:48px;font-weight:780;letter-spacing:-.06em">让每一位老人用对药</span></div>
        <div class="type-spec"><span class="tiny muted">H1 / 68</span><span style="font-size:34px;font-weight:750;letter-spacing:-.04em">用药安全，从一次完整核对开始</span></div>
        <div class="type-spec"><span class="tiny muted">H2 / 25</span><span style="font-size:24px;font-weight:720">为什么是用药安全</span></div>
        <div class="type-spec"><span class="tiny muted">Body / 13–16</span><span class="lead" style="margin:0">正文强调长文本可读性，剂量和指标使用等宽数字。</span></div>
      </div>
    </section>
    <section class="section">
      <h2 class="h2">基础组件</h2>
      <div class="card-grid mt-16">
        <div class="card card-pad"><div class="h4">按钮</div><div class="btn-row mt-12"><button class="btn btn-primary">主要操作</button><button class="btn btn-ghost">次要操作</button><button class="btn btn-danger">危险操作</button></div></div>
        <div class="card card-pad"><div class="h4">状态标签</div><div class="btn-row mt-12">${riskLabel("block","高风险")}${riskLabel("notice","需关注")}${riskLabel("ok","正常")}</div></div>
        <div class="card card-pad"><div class="h4">表单</div><input class="input mt-12" placeholder="输入药物名称"></div>
      </div>
    </section>
  `);
}

function renderScreen(screen, params) {
  switch (screen) {
    case "cover": return coverScreen();
    case "flow": return flowScreen();
    case "design-system": return designSystemScreen();
    case "cases": return casesScreen();
    case "case-detail": return caseDetailScreen(params.get("id"));
    case "consult": return consultScreen(params.get("id"));
    case "evidence": return evidenceScreen();
    case "evidence-detail": return evidenceDetailScreen(params.get("id"));
    case "audit": return auditScreen();
    case "audit-detail": return auditDetailScreen(params.get("runId"));
    case "login": return authScreen("login");
    case "register": return authScreen("register");
    case "profile": return profileScreen();
    case "admin-login": return adminLoginScreen("login");
    case "admin-register": return adminLoginScreen("register");
    case "admin-dashboard": return adminDashboardScreen();
    case "admin-cases": return adminTableScreen("cases");
    case "admin-drugs": return adminTableScreen("drugs");
    case "admin-evidence": return adminTableScreen("evidence");
    case "home":
    default: return homeScreen();
  }
}

function bindInteractions() {
  const caseSearch = document.querySelector("#case-search");
  const riskFilter = document.querySelector("#risk-filter");
  const filterCases = () => {
    const keyword = (caseSearch?.value || "").trim().toLowerCase();
    const risk = riskFilter?.value || "";
    document.querySelectorAll("#case-list .case-row").forEach(row => {
      const haystack = `${row.dataset.name} ${row.dataset.condition} ${row.dataset.region}`.toLowerCase();
      row.hidden = (keyword && !haystack.includes(keyword)) || (risk && row.dataset.risk !== risk);
    });
  };
  caseSearch?.addEventListener("input", filterCases);
  riskFilter?.addEventListener("change", filterCases);

  document.querySelectorAll("#evidence-tabs .tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#evidence-tabs .tab").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");
      const category = tab.dataset.category;
      document.querySelectorAll("#evidence-list .evidence-row").forEach(row => {
        row.hidden = Boolean(category && row.dataset.category !== category);
      });
    });
  });

  document.querySelectorAll("[data-action='bigtext']").forEach(button => {
    button.addEventListener("click", () => {
      document.documentElement.classList.toggle("bigtext");
      document.body.style.fontSize = document.documentElement.classList.contains("bigtext") ? "16px" : "";
    });
  });

  document.querySelectorAll("[data-auth-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const mode = form.dataset.authForm;
      const account = form.querySelector("input[name='account'], input[placeholder='wei_admin']");
      const password = form.querySelector("input[type='password']");
      const error = form.querySelector("#auth-error");
      if (!account?.value.trim() || !password?.value.trim()) {
        if (error) error.hidden = false;
        else {
          const message = document.createElement("div");
          message.className = "form-error";
          message.textContent = "请输入用户名和密码。";
          form.querySelector("button[type='submit']").before(message);
        }
        return;
      }
      window.location.href = mode === "admin" ? "?screen=admin-dashboard" : "?screen=profile";
    });
  });

  document.querySelectorAll("[data-action='send-consult']").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.querySelector("#consult-input");
      if (input?.value.trim()) {
        input.value = "";
        input.placeholder = "原型演示：问题已提交，真实版本将调用 /api/consult";
      } else {
        input?.focus();
      }
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("reveal");
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".section, .card, .panel").forEach(el => observer.observe(el));
}

const params = new URLSearchParams(window.location.search);
const screen = params.get("screen") || "home";
document.title = {
  cover: "项目封面",
  flow: "信息架构",
  "design-system": "设计系统",
  home: "守药人 MediGuardian",
  cases: "随访名单 · 守药人",
  "case-detail": "患者详情 · 守药人",
  consult: "智能诊台 · 守药人",
  evidence: "循证依据 · 守药人",
  "evidence-detail": "证据详情 · 守药人",
  audit: "安全审计 · 守药人",
  "audit-detail": "轨迹回放 · 守药人",
  login: "登录 · 守药人",
  register: "注册 · 守药人",
  profile: "个人中心 · 守药人",
  "admin-login": "管理员登录 · 守药人",
  "admin-register": "管理员注册 · 守药人",
  "admin-dashboard": "仪表盘 · 守药人后台",
  "admin-cases": "患者管理 · 守药人后台",
  "admin-drugs": "药物管理 · 守药人后台",
  "admin-evidence": "证据管理 · 守药人后台",
}[screen] || "守药人 MediGuardian";
document.documentElement.lang = "zh-CN";
document.querySelector("#app").innerHTML = renderScreen(screen, params);
bindInteractions();

