#!/usr/bin/env python3
"""Fill the official Advanced Web Design project-report template."""

from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from docx.text.paragraph import Paragraph
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = Path(
    r"C:\Users\小鹿\.codex\visualizations\2026\12\11"
    r"\01a26325-4007-7160-8500-c5c13d582c32\correct-template"
    r"\高级网页设计I 三级项目报告2026.docx"
)
TARGET = ROOT / "24002060412-魏士博-高级网页设计I三级项目报告-模板版.docx"
IMAGES = ROOT / "report" / "images"
PREPARED = IMAGES / "prepared"
ROUTES = IMAGES / "postman-routes"


def copy_run_font(source_run, target_run):
    if source_run is None:
        return
    target_run.font.name = source_run.font.name
    target_run.font.size = source_run.font.size
    target_run.font.bold = source_run.font.bold
    if source_run.font.color and source_run.font.color.rgb:
        target_run.font.color.rgb = source_run.font.color.rgb
    source_rpr = source_run._element.rPr
    if source_rpr is not None and source_rpr.rFonts is not None:
        east_asia = source_rpr.rFonts.get(qn("w:eastAsia"))
        if east_asia:
            target_run._element.get_or_add_rPr().get_or_add_rFonts().set(
                qn("w:eastAsia"),
                east_asia,
            )


def set_cell_text(cell, text):
    paragraph = cell.paragraphs[0]
    source_run = paragraph.runs[0] if paragraph.runs else None
    for run in list(paragraph.runs):
        paragraph._p.remove(run._element)
    run = paragraph.add_run(text)
    copy_run_font(source_run, run)
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER


def clear_paragraph(paragraph):
    for child in list(paragraph._p):
        if child.tag != qn("w:pPr"):
            paragraph._p.remove(child)


def insert_paragraph_after(paragraph):
    new_element = OxmlElement("w:p")
    if paragraph._p.pPr is not None:
        new_element.append(deepcopy(paragraph._p.pPr))
    paragraph._p.addnext(new_element)
    return Paragraph(new_element, paragraph._parent)


def set_image_caption_paragraph(paragraph, image_path, caption):
    clear_paragraph(paragraph)
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    paragraph.paragraph_format.keep_together = True
    paragraph.paragraph_format.keep_with_next = False
    paragraph.paragraph_format.space_before = Pt(4)
    paragraph.paragraph_format.space_after = Pt(8)
    with Image.open(image_path) as image:
        ratio = image.height / image.width
    if ratio > 1.1:
        width = Inches(3.45)
    elif ratio > 0.9:
        width = Inches(4.6)
    elif ratio > 0.72:
        width = Inches(5.15)
    else:
        width = Inches(5.6)
    run = paragraph.add_run()
    shape = run.add_picture(str(image_path), width=width)
    shape._inline.docPr.set("descr", caption)
    shape._inline.docPr.set("title", caption)
    caption_run = paragraph.add_run()
    caption_run.add_break()
    caption_run.add_text(caption)
    set_run(caption_run, 10.5, west="Arial", east="宋体")
    return paragraph


def fill_placeholder(paragraph, items):
    tail = paragraph
    for index, (image_path, caption) in enumerate(items):
        target = tail if index == 0 else insert_paragraph_after(tail)
        set_image_caption_paragraph(target, image_path, caption)
        tail = target
    return tail


def set_run(run, size=11, bold=False, west="Arial", east="宋体", color="000000"):
    run.font.name = west
    run._element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), east)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = RGBColor.from_string(color)


def insert_body_paragraph_after(paragraph, text, bold_prefix=""):
    new_paragraph = insert_paragraph_after(paragraph)
    new_paragraph.style = "Normal"
    new_paragraph.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    new_paragraph.paragraph_format.line_spacing = 1.2
    new_paragraph.paragraph_format.space_before = Pt(6)
    new_paragraph.paragraph_format.space_after = Pt(6)
    if bold_prefix:
        prefix_run = new_paragraph.add_run(bold_prefix)
        set_run(prefix_run, 11, bold=True)
    run = new_paragraph.add_run(text)
    set_run(run, 11)
    return new_paragraph


document = Document(TEMPLATE)
paragraphs = {paragraph.text.strip(): paragraph for paragraph in document.paragraphs}

set_cell_text(document.tables[0].rows[0].cells[1], "24002060412")
set_cell_text(document.tables[0].rows[0].cells[3], "魏士博")

project_values = {
    "项目名称": "守药人 MediGuardian 用药安全网站",
    "选题来源": "□ 给定题目　　☑ 自拟题目",
    "所选端": "☑ PC 端　　□ 移动端",
    "后端路径": "☑ 全栈　　□ Baas　　□ mock",
    "AI 编程工具": "Codex",
    "使用大模型": "GPT-5（开发辅助）；DeepSeek deepseek-chat（站内问药）",
    "发布地址": "https://github.com/weishibo-whisper/weishibo-dzy-gjwy",
    "前台页面数量": "11 个",
    "JavaScript效果数量和名称": "10 个，包括：轮播、分类 Tab、滚动监听、本地存储、表单校验、搜索过滤、AI 对话、分页、弹窗和返回顶部",
    "动画数量": "9 处：Transition、页面进入、列表进入、轮播、高风险呼吸、装饰圆环、弹窗、Canvas 和 Toast",
    "前端使用接口数量": "19 个",
    "后台管理实体数量": "3 个：患者、药物、循证证据",
    "扩展功能或技术": "DeepSeek、安全守门、图形验证码、JWT 角色权限、审计轨迹、Canvas 图表",
    "开发起止时间": "2026年 12月 10日 至 2026年 12月 14日",
}
for row in document.tables[1].rows:
    key = row.cells[0].text.strip()
    if key in project_values:
        set_cell_text(row.cells[1], project_values[key])

image_sets = {
    "首页原图": [(PREPARED / "03-home.png", "首页原图")],
    "首页实现图": [(PREPARED / "01-home.png", "首页实现图")],
    "栏目 / 列表页实现图": [
        (PREPARED / "02-cases.png", "随访名单列表页"),
        (PREPARED / "05-evidence.png", "循证依据列表页"),
    ],
    "内容 / 详情页实现图": [
        (PREPARED / "03-case-detail.png", "患者详情页"),
        (PREPARED / "06-evidence-detail.png", "循证依据详情页"),
    ],
    "个人中心（我的）实现图": [
        (PREPARED / "11-profile.png", "个人中心页面"),
    ],
    "登录 / 注册页实现图": [
        (IMAGES / "auth-login-new.png", "用户登录页"),
        (IMAGES / "auth-register-new.png", "用户注册页"),
        (IMAGES / "auth-admin-login-new.png", "管理员登录页"),
        (IMAGES / "auth-admin-register-new.png", "管理员注册页"),
    ],
    "其他页面实现图（如LLM调用）": [
        (PREPARED / "04-consult.png", "智能诊台页面"),
        (PREPARED / "16-ai-real-result.png", "DeepSeek 真实问药结果"),
        (PREPARED / "07-audit.png", "安全审计列表"),
        (PREPARED / "08-audit-detail.png", "运行轨迹回放"),
    ],
    "项目目录结构截图": [
        (IMAGES / "project-structure-vscode.png", "VS Code 项目目录结构"),
    ],
    "提示词记录文件截图": [
        (IMAGES / "template-prompt-1.png", "提示词记录第 1 页"),
        (IMAGES / "template-prompt-2.png", "提示词记录第 2 页"),
        (IMAGES / "template-prompt-3.png", "提示词记录第 3 页"),
        (IMAGES / "template-prompt-4.png", "提示词记录第 4 页"),
    ],
    "数据库表与测试数据截图": [
        (IMAGES / "database-workbench.png", "MySQL Workbench 数据库记录与测试数据"),
    ],
    "接口测试截图": [
        (IMAGES / "postman-complete-run-61.png", "Postman 28 个请求、61 项断言全部通过"),
        *zip(
            sorted(ROUTES.glob("*.png")),
            [
                "01 健康检查",
                "02 患者列表",
                "03 患者搜索",
                "04 患者详情",
                "05 证据列表",
                "06 证据搜索",
                "07 证据详情",
                "08 审计列表并保存 runId",
                "09 审计详情",
                "10 用户登录",
                "11 管理员登录并保存 Token",
                "12 后台统计未登录 401",
                "13 后台统计管理员 Token",
                "14 AI 红旗症状咨询",
                "15 公开统计",
                "16 后台患者列表",
                "17 后台患者详情",
                "18 后台药物列表",
                "19 后台药物详情",
                "20 后台证据列表",
                "21 后台证据详情",
                "22 后台新增临时药物",
                "23 后台修改临时药物",
                "24 后台删除临时药物",
                "25 获取个人资料",
                "26 修改个人资料",
                "27 用户重复注册校验",
                "28 管理员错误注册码校验",
            ],
        ),
    ],
    "后台管理 / 仪表盘截图": [
        (IMAGES / "admin-dashboard-current.png", "后台仪表盘与实时数据图表"),
        (PREPARED / "13-admin-cases.png", "患者管理"),
        (PREPARED / "14-admin-drugs.png", "药物管理"),
        (PREPARED / "15-admin-evidence.png", "循证证据管理"),
    ],
    "Git 提交记录截图": [
        (IMAGES / "github-repository-final.png", "GitHub 公共仓库与提交记录"),
    ],
    "AI 工具使用截图": [
        (IMAGES / "template-ai-summary.png", "AI 工具使用与验证摘要"),
    ],
}

for placeholder, items in image_sets.items():
    paragraph = paragraphs.get(placeholder)
    if paragraph is None:
        raise RuntimeError(f"Template placeholder not found: {placeholder}")
    paragraph.paragraph_format.keep_with_next = True
    fill_placeholder(paragraph, items)

prompt_last = paragraphs["提示词记录文件截图"]
for _ in range(len(image_sets["提示词记录文件截图"]) - 1):
    prompt_last = prompt_last._p.getnext()
    prompt_last = Paragraph(prompt_last, paragraphs["提示词记录文件截图"]._parent)
insert_body_paragraph_after(
    prompt_last,
    "提示词记录共 39 条，记录时间、提示词全文、模型、产出与验证结果，"
    "覆盖需求、数据库、接口、页面、测试、文档和发布过程。",
)

test_placeholder = paragraphs["接口测试截图"]
test_last = test_placeholder
for _ in range(len(image_sets["接口测试截图"]) - 1):
    test_last = Paragraph(test_last._p.getnext(), test_last._parent)
insert_body_paragraph_after(
    test_last,
    "Postman 完整集合共 28 个请求、61 项断言，全部通过且失败为 0；"
    "测试覆盖公开列表与详情、搜索、登录注册、鉴权、个人资料、AI 咨询、"
    "后台统计以及患者、药物、证据三类实体的增删改查。",
)

dashboard_last = paragraphs["后台管理 / 仪表盘截图"]
for _ in range(len(image_sets["后台管理 / 仪表盘截图"]) - 1):
    dashboard_last = Paragraph(dashboard_last._p.getnext(), dashboard_last._parent)
insert_body_paragraph_after(
    dashboard_last,
    "仪表盘统计卡、咨询趋势和患者风险分布均读取 /api/admin/stats，"
    "图表数据来自 MySQL；后台三类实体均支持搜索、分页、新增、编辑和删除。",
)

paragraphs["发布网址在线访问截图"]._p.getparent().remove(
    paragraphs["发布网址在线访问截图"]._p
)

summary_heading = paragraphs["三、AI 使用说明与项目总结"]
tail = insert_body_paragraph_after(
    summary_heading,
    "Codex 用于需求拆解、原型结构、数据库设计、接口实现、前端页面和测试脚本；"
    "DeepSeek 用于站内智能问药。AI 生成的代码均经过浏览器回归、Postman 接口测试、"
    "后台 CRUD 专项测试和真实 LLM 调用验证，未直接提交未经检查的生成结果。",
    bold_prefix="AI 使用说明：",
)
tail = insert_body_paragraph_after(
    tail,
    "开发中重点修复了红旗症状匹配、长列表与弹窗交互、后台分页、统计接口驱动、"
    "图形验证码一次性校验、审计 JSON 回放以及 LLM 调用失败降级。"
    "AI 主要负责生成基础结构和调试建议，最终字段、业务规则、异常处理和交付内容由本人逐项验收。",
)
tail = insert_body_paragraph_after(
    tail,
    "守药人 MediGuardian 已完成原型、前台页面、Express RESTful 接口、MySQL 数据库、"
    "管理员后台、DeepSeek 智能问药和安全审计的完整闭环。项目面向基层随访与家庭用药核对，"
    "将患者档案、用药清单、相互作用、循证依据、模型回答和审计记录组织为可追溯流程。"
    "课程演示数据不替代医生诊断或处方。",
    bold_prefix="项目总结：",
)
insert_body_paragraph_after(
    tail,
    "主要不足包括临床规则仍需专业人员复核、未接入真实医院信息系统、模型回答质量依赖外部服务。"
    "后续可补充医疗数据合规、HTTPS、密钥托管、操作日志留存、细粒度权限和联网部署监控。",
)

# Remove any remaining instruction-only paragraphs from the supplied template.
for paragraph in list(document.paragraphs):
    text = paragraph.text.strip()
    if (
        text
        and (
            "（填写要求" in text
            or "（样例）" in text
            or "（粘贴位置）" in text
            or "（可增加更多问题）" in text
            or "全部撰写完成后" in text
        )
    ):
        paragraph._p.getparent().remove(paragraph._p)

document.core_properties.title = "守药人 MediGuardian 用药安全网站项目报告"
document.core_properties.subject = "高级网页设计I 三级项目报告"
document.core_properties.author = "魏士博"
document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
