#!/usr/bin/env python3
"""Finalize the iconfont project report without rebuilding its layout."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-iconfont官网版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-最终版.docx"
REPORT_IMAGES = ROOT / "report" / "images"
REPLACEMENT_IMAGES = {
    "word/media/image11.png": REPORT_IMAGES / "admin-login.png",
    "word/media/image12.png": REPORT_IMAGES / "admin-register.png",
    "word/media/image18.png": REPORT_IMAGES / "prompt.png",
}


def replace_paragraph_text(paragraph, old, new):
    if old not in paragraph.text:
        return False
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return True
    paragraph.text = paragraph.text.replace(old, new)
    return True


document = Document(SOURCE)
date = "2026年12月10日"
date_range = f"{date} 至 {date}"

for paragraph in document.paragraphs:
    replace_paragraph_text(
        paragraph,
        "提示词记录包含 18 条任务",
        "提示词记录包含 19 条任务",
    )

for table in document.tables:
    for row in table.rows:
        for cell in row.cells:
            for paragraph in cell.paragraphs:
                if paragraph.text == date:
                    replace_paragraph_text(paragraph, date, "2026年12月11日")
                elif paragraph.text == date_range:
                    replace_paragraph_text(
                        paragraph,
                        date_range,
                        f"{date} 至 2026年12月11日",
                    )

with Image.open(REPORT_IMAGES / "prompt.png") as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
staged = TARGET.with_name("_report-staged.docx")
document.save(staged)

with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        data = (
            REPLACEMENT_IMAGES[item.filename].read_bytes()
            if item.filename in REPLACEMENT_IMAGES
            else source_zip.read(item.filename)
        )
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)

staged.unlink()
print(TARGET)
