#!/usr/bin/env python3
"""Align the report animation table with the implemented frontend effects."""

from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from docx.shared import Inches
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-iconfont截图版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-动画满分版.docx"
PROMPT_IMAGE = ROOT / "report" / "images" / "prompt.png"
ICONFONT_IMAGE = ROOT / "report" / "images" / "iconfont-project.png"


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
        "提示词记录包含 20 条任务",
        "提示词记录包含 21 条任务",
    )

overview = next(
    table for table in document.tables
    if any(row.cells[0].text == "动画数量" for row in table.rows)
)
for row in overview.rows:
    if row.cells[0].text == "动画数量":
        set_cell_text(
            row.cells[1],
            "7 处：Transition、页面进入、轮播、高风险呼吸、装饰圆环、Canvas 和 Toast",
        )

animation_table = next(
    table for table in document.tables
    if table.rows and table.rows[0].cells[0].text == "动画"
)
for row in animation_table.rows[1:]:
    label = row.cells[0].text
    if label == "首页轮播切换":
        set_cell_text(row.cells[1], "自动播放、点击圆点或左右按钮")
    elif label == "风险徽标呼吸":
        set_cell_text(row.cells[0], "高风险徽标呼吸")
        set_cell_text(row.cells[1], "首页、患者详情和 AI 转诊结果显示高风险时持续循环")
    elif label == "Canvas 风险环图":
        set_cell_text(row.cells[2], "800 ms")
        set_cell_text(row.cells[3], "requestAnimationFrame 按经过时间线性插值")

last_row = deepcopy(animation_table.rows[-1]._tr)
animation_table._tbl.append(last_row)
ring_row = animation_table.rows[-1]
for cell, text in zip(
    ring_row.cells,
    [
        "首页装饰圆环旋转",
        "首页加载后持续播放",
        "18 s",
        "linear infinite；低对比装饰，不遮挡内容",
    ],
):
    set_cell_text(cell, text)

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
with Image.open(ICONFONT_IMAGE) as iconfont_image:
    iconfont_ratio = iconfont_image.height / iconfont_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)
    elif shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId33":
        shape.width = Inches(5.2)
        shape.height = round(shape.width * iconfont_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_animation-report-staged.docx")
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
