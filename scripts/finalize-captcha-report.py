#!/usr/bin/env python3
"""Apply graphical-captcha screenshots and wording to the final report."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-登录注册满分版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-登录验证码最终版.docx"
IMAGES = ROOT / "report" / "images"


def set_text(paragraph, text):
    if paragraph.runs:
        paragraph.runs[0].text = text
        for run in paragraph.runs[1:]:
            run._element.getparent().remove(run._element)
    else:
        paragraph.add_run(text)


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
        "提示词记录包含 27 条任务",
        "提示词记录包含 28 条任务",
    )
    if paragraph.text.startswith("登录和注册表单使用 required"):
        set_text(
            paragraph,
            paragraph.text
            + " 登录和注册表单还接入 4 位图形验证码，验证码由后端生成并一次性校验，"
            "5 分钟内有效；错误或过期后自动刷新，点击“换一张”可主动更换。",
        )

prompt = IMAGES / "prompt.png"
with Image.open(prompt) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
for shape in document.inline_shapes:
    if shape._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24":
        shape.height = round(shape.width * prompt_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

replacements = {
    "word/media/image9.png": IMAGES / "auth-login-new.png",
    "word/media/image10.png": IMAGES / "auth-register-new.png",
    "word/media/image11.png": IMAGES / "auth-admin-login-new.png",
    "word/media/image12.png": IMAGES / "auth-admin-register-new.png",
    "word/media/image18.png": prompt,
}

staged = TARGET.with_name("_captcha-report-staged.docx")
TARGET.replace(staged)
with ZipFile(staged, "r") as source_zip, ZipFile(TARGET, "w") as target_zip:
    for item in source_zip.infolist():
        data = (
            replacements[item.filename].read_bytes()
            if item.filename in replacements
            else source_zip.read(item.filename)
        )
        target_zip.writestr(item, data, compress_type=ZIP_DEFLATED)
staged.unlink()

print(TARGET)
