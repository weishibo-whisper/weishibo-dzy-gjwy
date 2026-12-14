#!/usr/bin/env python3
"""Update authentication screenshots and text in the final report."""

from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from docx import Document
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-接口最终版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-登录注册满分版.docx"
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
        return False
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return True
    paragraph.text = paragraph.text.replace(old, new)
    return True


document = Document(SOURCE)
auth_intro = (
    "登录和注册表单使用 required、pattern、minlength 和 JavaScript 校验，"
    "并配置 username、current-password 和 new-password 自动填充属性。"
    "密码由 bcrypt 哈希存储；登录成功返回 7 天有效 JWT。勾选“7 天内保持登录”时，"
    "Token 保存在 localStorage；取消勾选时只保存在 sessionStorage，刷新页面在当前会话内仍保持登录。"
    "密码字段提供显示与隐藏切换；管理员登录额外校验 admin 角色，页面不再公开测试密码。"
)
for paragraph in document.paragraphs:
    replace_text(
        paragraph,
        "提示词记录包含 26 条任务",
        "提示词记录包含 27 条任务",
    )
    if paragraph.text.startswith("登录和注册表单使用 required"):
        set_text(paragraph, auth_intro)

caption17_index = next(
    index for index, paragraph in enumerate(document.paragraphs)
    if paragraph.text == "图 17 iconfont.cn 项目 5260515 与 21 个字形"
)
image17_paragraph = document.paragraphs[caption17_index - 1]
image17_paragraph.paragraph_format.keep_with_next = True
document.paragraphs[caption17_index].paragraph_format.keep_together = True

prompt = IMAGES / "prompt.png"
iconfont = IMAGES / "iconfont-project.png"
with Image.open(prompt) as prompt_image:
    prompt_ratio = prompt_image.height / prompt_image.width
with Image.open(iconfont) as iconfont_image:
    iconfont_ratio = iconfont_image.height / iconfont_image.width
for shape in document.inline_shapes:
    rid = shape._inline.graphic.graphicData.pic.blipFill.blip.embed
    if rid == "rId24":
        shape.height = round(shape.width * prompt_ratio)
    elif rid == "rId33":
        shape.width = 4_205_200
        shape.height = round(shape.width * iconfont_ratio)

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)

replacements = {
    "word/media/image9.png": IMAGES / "auth-login-new.png",
    "word/media/image10.png": IMAGES / "auth-register-new.png",
    "word/media/image11.png": IMAGES / "auth-admin-login-new.png",
    "word/media/image12.png": IMAGES / "auth-admin-register-new.png",
    "word/media/image18.png": prompt,
}

staged = TARGET.with_name("_auth-report-staged.docx")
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
