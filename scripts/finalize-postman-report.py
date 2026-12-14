#!/usr/bin/env python3
"""Add complete Postman evidence to the project report."""

from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt
from docx.text.paragraph import Paragraph
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-数据库截图版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-接口完整测试版.docx"
IMAGES = ROOT / "report" / "images"
OVERVIEW = IMAGES / "postman-routes-overview.png"
SEARCH = IMAGES / "postman-search.png"
ADMIN_LOGIN = IMAGES / "postman-admin-login.png"
ADMIN_STATS = IMAGES / "postman-admin-stats.png"
PROMPT = IMAGES / "prompt.png"


def set_paragraph_text(paragraph, text):
    if paragraph.runs:
        paragraph.runs[0].text = text
        for run in paragraph.runs[1:]:
            run._element.getparent().remove(run._element)
    else:
        paragraph.add_run(text)


def replace_paragraph_text(paragraph, old, new):
    if old not in paragraph.text:
        return
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return
    paragraph.text = paragraph.text.replace(old, new)


def replace_number(paragraph, number):
    replace_paragraph_text(paragraph, f"图 {number}", f"图 {number + 3}")


document = Document(SOURCE)

for paragraph in document.paragraphs:
    replace_paragraph_text(
        paragraph,
        "提示词记录包含 25 条任务",
        "提示词记录包含 26 条任务",
    )

for paragraph in document.paragraphs:
    for number in range(26, 20, -1):
        replace_number(paragraph, number)
for table in document.tables:
    for row in table.rows:
        for cell in row.cells:
            for paragraph in cell.paragraphs:
                for number in range(26, 20, -1):
                    replace_number(paragraph, number)

old_caption = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text == "图 20 接口与未登录鉴权测试"
)
set_paragraph_text(
    old_caption,
    "图 20 Postman 28 个接口与 59 项断言全部通过",
)

summary_paragraph = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text.startswith("所有接口统一返回")
)
set_paragraph_text(
    summary_paragraph,
    "Postman 完整集合实际运行 28 个请求，产生 59 项通过断言、0 项失败；"
    "覆盖列表、搜索、详情、登录注册、个人资料、AI 咨询、后台统计、"
    "三类实体管理和临时数据 CRUD。所有接口统一返回 code、msg 和 data；"
    "未登录访问后台统计返回 HTTP 401，管理员 Token 可正常访问统计接口。",
)

heading = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text.startswith("2.2.6 后台管理与仪表盘")
)
caption_template = old_caption
body_template = summary_paragraph

figures = [
    (
        SEARCH,
        "图 21 患者列表搜索与统一 JSON 响应",
        "Postman 患者搜索请求参数与统一 JSON 响应",
    ),
    (
        ADMIN_LOGIN,
        "图 22 管理员登录并保存 Token",
        "Postman 管理员登录请求与 Token 响应",
    ),
    (
        ADMIN_STATS,
        "图 23 管理员 Token 访问后台统计",
        "Postman 使用管理员 Token 访问后台统计的 HTTP 200 响应",
    ),
]

for image_path, caption_text, alt_text in figures:
    image_paragraph = heading.insert_paragraph_before("", style=body_template.style)
    image_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    image_paragraph.paragraph_format.keep_with_next = True
    image_paragraph.paragraph_format.space_before = Pt(4)
    image_paragraph.paragraph_format.space_after = Pt(2)
    image_run = image_paragraph.add_run()
    inline_shape = image_run.add_picture(str(image_path), width=Inches(5.55))
    doc_pr = inline_shape._inline.docPr
    doc_pr.set("descr", alt_text)
    doc_pr.set("title", alt_text)

    caption_element = deepcopy(caption_template._p)
    caption = Paragraph(caption_element, heading._parent)
    set_paragraph_text(caption, caption_text)
    heading._p.addprevious(caption_element)

with Image.open(OVERVIEW) as overview:
    overview_ratio = overview.height / overview.width
with Image.open(PROMPT) as prompt:
    prompt_ratio = prompt.height / prompt.width

for shape in document.inline_shapes:
    rid = shape._inline.graphic.graphicData.pic.blipFill.blip.embed
    if rid == "rId24":
        shape.height = round(shape.width * prompt_ratio)
    elif rid == "rId26":
        shape.width = Inches(4.9)
        shape.height = round(shape.width * overview_ratio)
        doc_pr = shape._inline.docPr
        doc_pr.set("descr", "Postman 28 个接口逐一测试截图总览")
        doc_pr.set("title", "Postman 28 个接口测试总览")

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_postman-report-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        if item.filename == "word/media/image18.png":
            data = PROMPT.read_bytes()
        elif item.filename == "word/media/image20.png":
            data = OVERVIEW.read_bytes()
        else:
            data = source_zip.read(item.filename)
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()

print(TARGET)
