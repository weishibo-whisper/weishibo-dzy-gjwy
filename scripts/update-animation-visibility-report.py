#!/usr/bin/env python3
"""Record the animation visibility improvements in the project report."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-动画满分版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-动画增强版.docx"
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
        "提示词记录包含 21 条任务",
        "提示词记录包含 22 条任务",
    )

animation_table = next(
    table for table in document.tables
    if table.rows and table.rows[0].cells[0].text == "动画"
)
for row in animation_table.rows[1:]:
    label = row.cells[0].text
    if label == "首页轮播切换":
        set_cell_text(row.cells[1], "自动播放 4.2s、点击圆点或左右按钮；活跃页码 220ms 拉长")
        set_cell_text(row.cells[2], "500 ms / 220 ms")
    elif label == "Canvas 风险环图":
        set_cell_text(row.cells[1], "图表首次进入视口或数据重绘时")
    elif label == "首页装饰圆环旋转":
        set_cell_text(row.cells[2], "9 s")

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_animation-visibility-staged.docx")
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
