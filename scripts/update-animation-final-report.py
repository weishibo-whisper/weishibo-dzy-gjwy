#!/usr/bin/env python3
"""Finalize the report with the additional list and modal animations."""

from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-动画增强版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-动画最终版.docx"
PROMPT_IMAGE = ROOT / "report" / "images" / "prompt.png"


def set_cell_text(cell, text):
    paragraph = cell.paragraphs[0]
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


document = Document(SOURCE)

for paragraph in document.paragraphs:
    replace_paragraph_text(
        paragraph,
        "提示词记录包含 22 条任务",
        "提示词记录包含 23 条任务",
    )

overview = next(
    table for table in document.tables
    if any(row.cells[0].text == "动画数量" for row in table.rows)
)
for row in overview.rows:
    if row.cells[0].text == "动画数量":
        set_cell_text(
            row.cells[1],
            "9 处：Transition、页面进入、列表进入、轮播、高风险呼吸、"
            "装饰圆环、弹窗、Canvas 和 Toast",
        )

animation_table = next(
    table for table in document.tables
    if table.rows and table.rows[0].cells[0].text == "动画"
)
for row in animation_table.rows[1:]:
    if row.cells[0].text == "页面区块进入":
        set_cell_text(row.cells[2], "650 ms")

rows_to_add = [
    [
        "列表结果进入",
        "患者或证据接口返回并渲染时",
        "420 ms + 每行 35 ms 延迟",
        "cubic-bezier(0.23, 1, 0.32, 1) 逐行淡入上移",
    ],
    [
        "后台弹窗进入",
        "打开新增或编辑弹窗时",
        "180 ms / 240 ms",
        "遮罩 ease-out；面板 cubic-bezier(0.23, 1, 0.32, 1)",
    ],
    [
        "状态 Toast",
        "登录、保存或错误反馈出现时",
        "180 ms",
        "cubic-bezier(0.23, 1, 0.32, 1) 淡入上移",
    ],
]

for values in rows_to_add:
    template = deepcopy(animation_table.rows[-1]._tr)
    animation_table._tbl.append(template)
    row = animation_table.rows[-1]
    for cell, text in zip(row.cells, values):
        set_cell_text(cell, text)

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_animation-final-staged.docx")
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
