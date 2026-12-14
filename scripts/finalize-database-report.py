#!/usr/bin/env python3
"""Insert the real MySQL Workbench screenshot into the report."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from docx.shared import Inches
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-接口满分版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-数据库截图版.docx"
PROMPT_IMAGE = ROOT / "report" / "images" / "prompt.png"
DATABASE_IMAGE = ROOT / "report" / "images" / "database-workbench.png"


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
        "提示词记录包含 24 条任务",
        "提示词记录包含 25 条任务",
    )
    replace_paragraph_text(
        paragraph,
        "图 19 数据库表与数据量",
        "图 19 MySQL Workbench 连接与实时数据量",
    )
    replace_paragraph_text(
        paragraph,
        "MySQL 版本 8.0.30，数据库名为 wei_mediguardian。",
        "图 19 为本机 MySQL Workbench 的实际连接结果：MySQL 版本 8.0.30，"
        "数据库名为 wei_mediguardian，字符集为 utf8mb4，8 张业务表均能正常查询。",
    )

with Image.open(PROMPT_IMAGE) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
with Image.open(DATABASE_IMAGE) as database_image:
    database_ratio = database_image.height / database_image.width

for shape in document.inline_shapes:
    rid = shape._inline.graphic.graphicData.pic.blipFill.blip.embed
    if rid == "rId24":
        shape.height = round(shape.width * prompt_ratio)
    elif rid == "rId25":
        shape.width = Inches(5.5)
        shape.height = round(shape.width * database_ratio)
        doc_pr = shape._inline.docPr
        doc_pr.set("descr", "MySQL Workbench 连接 wei_mediguardian 并查询实时数据量")
        doc_pr.set("title", "MySQL Workbench 真实数据库截图")

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_database-report-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        if item.filename == "word/media/image18.png":
            data = PROMPT_IMAGE.read_bytes()
        elif item.filename == "word/media/image19.png":
            data = DATABASE_IMAGE.read_bytes()
        else:
            data = source_zip.read(item.filename)
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()

print(TARGET)
