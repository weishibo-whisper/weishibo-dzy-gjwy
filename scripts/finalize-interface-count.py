#!/usr/bin/env python3
"""Change only the frontend interface count in the completed report."""

from datetime import datetime, timezone
from pathlib import Path

from docx import Document


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-接口完整测试版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-接口最终版.docx"


def set_cell_text(cell, text):
    paragraph = cell.paragraphs[0]
    if paragraph.runs:
        paragraph.runs[0].text = text
        for run in paragraph.runs[1:]:
            run._element.getparent().remove(run._element)
    else:
        paragraph.add_run(text)


document = Document(SOURCE)
changed = False
for table in document.tables:
    for row in table.rows:
        if row.cells[0].text == "前端使用接口数量":
            set_cell_text(row.cells[1], "19 个")
            changed = True
if not changed:
    raise RuntimeError("Frontend interface-count row was not found")

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
