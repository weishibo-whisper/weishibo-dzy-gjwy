#!/usr/bin/env python3
"""Append all verified Postman route screenshots to the final report."""

from datetime import datetime, timezone
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-最终提交版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-完整接口截图版.docx"
ROUTES = ROOT / "report" / "images" / "postman-routes"
REFRESHED_IMAGES = {
    "rId34": (
        ROUTES / "03-patient-search.png",
        "03-patient-search.png",
        "Postman 患者搜索请求与统一 JSON 响应",
    ),
    "rId35": (
        ROUTES / "11-admin-login.png",
        "11-admin-login.png",
        "Postman 管理员登录、验证码请求与 Token 响应",
    ),
    "rId36": (
        ROUTES / "13-admin-stats-200.png",
        "13-admin-stats-200.png",
        "Postman 管理员 Token 访问后台统计的 HTTP 200 响应",
    ),
}

ROUTE_NAMES = [
    "健康检查",
    "患者列表",
    "患者搜索",
    "患者详情",
    "证据列表",
    "证据搜索",
    "证据详情",
    "审计列表并保存 runId",
    "审计详情",
    "用户登录",
    "管理员登录并保存 Token",
    "后台统计未登录 401",
    "后台统计管理员 Token",
    "AI 红旗症状咨询",
    "公开统计",
    "后台患者列表",
    "后台患者详情",
    "后台药物列表",
    "后台药物详情",
    "后台证据列表",
    "后台证据详情",
    "后台新增临时药物",
    "后台修改临时药物",
    "后台删除临时药物",
    "获取个人资料",
    "修改个人资料",
    "用户重复注册校验",
    "管理员错误注册码校验",
]

ROUTE_STATUSES = [
    *(["200"] * 11),
    "401",
    *(["200"] * 9),
    "201",
    *(["200"] * 4),
    "409",
    "403",
]


def set_run_font(run, size=10.5, bold=False, west="Times New Roman", east="宋体"):
    run.font.name = west
    run._element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), east)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = RGBColor(0, 0, 0)


def add_caption(document, text, keep_with_next):
    paragraph = document.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    paragraph.paragraph_format.space_before = Pt(2)
    paragraph.paragraph_format.space_after = Pt(7)
    paragraph.paragraph_format.keep_with_next = keep_with_next
    run = paragraph.add_run(text)
    set_run_font(run, size=9, west="Times New Roman", east="宋体")
    run.font.color.rgb = RGBColor(80, 80, 80)
    return paragraph


document = Document(SOURCE)

for shape in document.inline_shapes:
    relationship_id = shape._inline.graphic.graphicData.pic.blipFill.blip.embed
    replacement = REFRESHED_IMAGES.get(relationship_id)
    if not replacement:
        continue
    image_path, image_name, description = replacement
    part = document.part.related_parts[relationship_id]
    part._blob = image_path.read_bytes()
    with Image.open(image_path) as image:
        ratio = image.height / image.width
    shape.width = Inches(5.45)
    shape.height = int(shape.width * ratio)
    shape._inline.docPr.set("name", image_name)
    shape._inline.docPr.set("descr", description)
    shape._inline.docPr.set("title", description)

heading = document.add_paragraph(style="Heading 1")
heading.paragraph_format.page_break_before = True
heading.paragraph_format.space_before = Pt(0)
heading.paragraph_format.space_after = Pt(12)
heading_run = heading.add_run("附录 A 接口逐一测试截图")
set_run_font(heading_run, size=15, bold=True, west="Arial", east="微软雅黑")

intro = document.add_paragraph()
intro.paragraph_format.line_spacing = 1.5
intro.paragraph_format.space_after = Pt(10)
intro_run = intro.add_run(
    "以下 28 张截图按 Postman 集合的执行顺序排列，均来自当前版本的实际运行结果。"
    "每张截图显示对应请求、HTTP 状态、JSON 响应和测试结果；登录与注册请求会先自动获取"
    "一次性图形验证码。28 个请求共产生 61 项通过断言，失败 0 项。"
)
set_run_font(intro_run, size=10.5, west="Times New Roman", east="宋体")

files = sorted(ROUTES.glob("*.png"))
if len(files) != 28:
    raise RuntimeError(f"Expected 28 route screenshots, found {len(files)}")

for index, (image_path, route_name, expected_status) in enumerate(
    zip(files, ROUTE_NAMES, ROUTE_STATUSES)
):
    image_paragraph = document.add_paragraph()
    if index % 2 == 0 and index > 0:
        image_paragraph.paragraph_format.page_break_before = True
    image_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    image_paragraph.paragraph_format.space_before = Pt(0)
    image_paragraph.paragraph_format.space_after = Pt(0)
    image_paragraph.paragraph_format.keep_with_next = True

    with Image.open(image_path) as image:
        ratio = image.height / image.width
    run = image_paragraph.add_run()
    inline_shape = run.add_picture(str(image_path), width=Inches(5.25))
    inline_shape.height = int(inline_shape.width * ratio)
    inline_shape._inline.docPr.set(
        "descr",
        f"Postman 接口 {index + 1:02d} {route_name} 测试截图",
    )
    inline_shape._inline.docPr.set(
        "title",
        f"Postman 接口 {index + 1:02d} {route_name}",
    )

    add_caption(
        document,
        f"附图 A-{index + 1:02d} {route_name}（HTTP {expected_status}）",
        keep_with_next=index % 2 == 0,
    )

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
