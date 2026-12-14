#!/usr/bin/env python3
"""Add the official iconfont project screenshot to the finalized report."""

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
SOURCE = ROOT / "24002060412-魏士博-项目报告-最终版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-iconfont截图版.docx"
ICONFONT_IMAGE = ROOT / "report" / "images" / "iconfont-project.png"
PROMPT_IMAGE = ROOT / "report" / "images" / "prompt.png"


def replace_paragraph_text(paragraph, old, new):
    if old not in paragraph.text:
        return False
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return True
    paragraph.text = paragraph.text.replace(old, new)
    return True


def replace_numbered_text(paragraph, pattern, start, end, delta):
    text = paragraph.text
    for number in range(end, start - 1, -1):
        old = pattern.format(number=number)
        new = pattern.format(number=number + delta)
        if old in text:
            replace_paragraph_text(paragraph, old, new)


def set_paragraph_text(paragraph, text):
    if not paragraph.runs:
        paragraph.add_run(text)
        return
    paragraph.runs[0].text = text
    for run in paragraph.runs[1:]:
        run._element.getparent().remove(run._element)


def iter_paragraphs(document):
    yield from document.paragraphs
    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                yield from cell.paragraphs


document = Document(SOURCE)

for paragraph in document.paragraphs:
    replace_paragraph_text(
        paragraph,
        "提示词记录包含 19 条任务",
        "提示词记录包含 20 条任务",
    )
    replace_paragraph_text(
        paragraph,
        "以下截图覆盖项目目录、提示词、数据库、接口、后台管理、Git 发布和 AI 工具使用过程",
        "以下截图覆盖项目目录、静态资源与图标、提示词、数据库、接口、后台管理、Git 发布和 AI 工具使用过程",
    )

for paragraph in iter_paragraphs(document):
    replace_numbered_text(paragraph, "图 {number}", 17, 25, 1)
    replace_numbered_text(paragraph, "2.2.{number}", 2, 7, 1)

heading_template = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text.startswith("2.2.1 ")
)
body_template = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text.startswith("以下截图覆盖项目目录")
)
caption_template = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text == "图 16 前后端分离目录结构"
)
prompt_heading = next(
    paragraph for paragraph in document.paragraphs
    if paragraph.text.startswith("2.2.3 提示词记录文件")
)

heading = deepcopy(heading_template._p)
body = deepcopy(body_template._p)
caption = deepcopy(caption_template._p)
heading_paragraph = Paragraph(heading, prompt_heading._parent)
body_paragraph = Paragraph(body, prompt_heading._parent)
caption_paragraph = Paragraph(caption, prompt_heading._parent)
set_paragraph_text(heading_paragraph, "2.2.2 静态资源与图标")
set_paragraph_text(
    body_paragraph,
    "项目图标来自 iconfont.cn 官方项目 5260515。下载包包含 21 个图标以及 "
    "WOFF2、WOFF、TTF 和 JSON 文件，已放入 frontend/fonts。页面在 "
    "wei_main.css 中通过 @font-face 加载本地 WOFF2，导航、搜索、按钮、"
    "风险提示和表格操作均由字体图标渲染，不依赖 CDN。",
)
set_paragraph_text(
    caption_paragraph,
    "图 17 iconfont.cn 项目 5260515 与 21 个字形",
)
prompt_heading._p.addprevious(heading)
prompt_heading._p.addprevious(body)

image_paragraph = prompt_heading.insert_paragraph_before("", style=body_template.style)
image_paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
image_paragraph.paragraph_format.space_before = Pt(6)
image_paragraph.paragraph_format.space_after = Pt(4)
image_run = image_paragraph.add_run()
inline_shape = image_run.add_picture(str(ICONFONT_IMAGE), width=Inches(5.9))
doc_pr = inline_shape._inline.docPr
doc_pr.set("descr", "iconfont.cn 项目 5260515 与 21 个图标字形")
doc_pr.set("title", "iconfont 官网项目截图")

prompt_heading._p.addprevious(caption)

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_iconfont-report-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        data = (
            PROMPT_IMAGE.read_bytes()
            if item.filename == "word/media/image18.png"
            else source_zip.read(item.filename)
        )
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()
print(TARGET)
