#!/usr/bin/env python3
"""Apply final interface counts and redacted authentication screenshots."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-接口完整测试版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-接口满分最终版.docx"
IMAGES = ROOT / "report" / "images"
PROMPT = IMAGES / "prompt.png"
ADMIN_LOGIN = IMAGES / "postman-admin-login-safe.png"
ADMIN_STATS = IMAGES / "postman-admin-stats-safe-pair.png"


def set_text(paragraph, text):
    if paragraph.runs:
        paragraph.runs[0].text = text
        for run in paragraph.runs[1:]:
            run._element.getparent().remove(run._element)
    else:
        paragraph.add_run(text)


def set_cell_text(cell, text):
    set_text(cell.paragraphs[0], text)


def replace_text(paragraph, old, new):
    if old not in paragraph.text:
        return
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return
    paragraph.text = paragraph.text.replace(old, new)


document = Document(SOURCE)
for paragraph in document.paragraphs:
    replace_text(
        paragraph,
        "提示词记录包含 26 条任务",
        "提示词记录包含 27 条任务",
    )
    if paragraph.text.startswith("Postman 完整集合实际运行 28 个请求"):
        set_text(
            paragraph,
            paragraph.text
            + " 管理员鉴权通过 Authorization: Bearer {{adminToken}} 传递；"
            "报告截图已对账号、密码和 Token 实际值进行脱敏。",
        )

for table in document.tables:
    for row in table.rows:
        if row.cells[0].text == "前端使用接口数量":
            set_cell_text(row.cells[1], "19 个")

with Image.open(PROMPT) as prompt:
    prompt_ratio = prompt.height / prompt.width
with Image.open(ADMIN_STATS) as stats:
    stats_ratio = stats.height / stats.width

for shape in document.inline_shapes:
    rid = shape._inline.graphic.graphicData.pic.blipFill.blip.embed
    if rid == "rId24":
        shape.height = round(shape.width * prompt_ratio)
    elif rid == "rId36":
        shape.width = shape.width
        shape.height = round(shape.width * stats_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

staged = TARGET.with_name("_secure-interface-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        if item.filename == "word/media/image18.png":
            data = PROMPT.read_bytes()
        elif item.filename == "word/media/image29.png":
            data = ADMIN_LOGIN.read_bytes()
        elif item.filename == "word/media/image30.png":
            data = ADMIN_STATS.read_bytes()
        else:
            data = source_zip.read(item.filename)
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()

print(TARGET)
