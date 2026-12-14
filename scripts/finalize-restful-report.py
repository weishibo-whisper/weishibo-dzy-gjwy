#!/usr/bin/env python3
"""Update the report API evidence after aligning search routes with REST."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-动画最终版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-接口满分版.docx"
PROMPT_IMAGE = ROOT / "report" / "images" / "prompt.png"
API_IMAGE = ROOT / "report" / "images" / "api.png"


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
        "提示词记录包含 23 条任务",
        "提示词记录包含 24 条任务",
    )

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_restful-report-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        if item.filename == "word/media/image18.png":
            data = PROMPT_IMAGE.read_bytes()
        elif item.filename == "word/media/image20.png":
            data = API_IMAGE.read_bytes()
        else:
            data = source_zip.read(item.filename)
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()

print(TARGET)
