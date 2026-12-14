#!/usr/bin/env python3
"""Refresh prompt-record evidence in the final course report."""

from datetime import datetime, timezone
from pathlib import Path

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-图表最终版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-开发记录最终版.docx"
SCREENSHOT = ROOT / "report" / "images" / "prompt-current.png"

document = Document(SOURCE)

for paragraph in document.paragraphs:
    if paragraph.text.startswith("提示词记录包含 28 条任务"):
        paragraph.text = paragraph.text.replace(
            "提示词记录包含 28 条任务",
            "提示词记录包含 36 条任务",
        )
        break

shape = next(
    item
    for item in document.inline_shapes
    if item._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24"
)
part = document.part.related_parts["rId24"]
part._blob = SCREENSHOT.read_bytes()
with Image.open(SCREENSHOT) as image:
    ratio = image.height / image.width
shape.height = int(shape.width * ratio)
shape._inline.docPr.set("name", "prompt-current.png")
shape._inline.docPr.set(
    "descr",
    "提示词记录共 36 条，图中展示最近 10 条及验证结果",
)
shape._inline.docPr.set("title", "提示词记录最新节选")

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
