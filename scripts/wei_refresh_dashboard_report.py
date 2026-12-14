#!/usr/bin/env python3
"""Replace the report dashboard screenshot with the latest verified render."""

from datetime import datetime, timezone
from pathlib import Path

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-完整接口截图版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-图表最终版.docx"
SCREENSHOT = ROOT / "report" / "images" / "admin-dashboard-current.png"

document = Document(SOURCE)
shape = next(
    item
    for item in document.inline_shapes
    if item._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId27"
)
part = document.part.related_parts["rId27"]
part._blob = SCREENSHOT.read_bytes()

with Image.open(SCREENSHOT) as image:
    ratio = image.height / image.width
shape.height = int(shape.width * ratio)
shape._inline.docPr.set("name", "admin-dashboard-current.png")
shape._inline.docPr.set(
    "descr",
    "仪表盘统计卡、近 7 天咨询趋势和患者风险分布均由后端统计接口实时数据驱动",
)
shape._inline.docPr.set(
    "title",
    "后台仪表盘与真实统计图表",
)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
