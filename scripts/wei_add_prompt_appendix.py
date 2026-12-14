#!/usr/bin/env python3
"""Append every prompt record to the development-record report."""

from datetime import datetime, timezone
from itertools import groupby
from pathlib import Path

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "24002060412-魏士博-项目报告-开发记录最终版.docx"
TARGET = ROOT / "24002060412-魏士博-项目报告-最终交付版.docx"
PROMPT_FILE = ROOT / "weishibo-prompt.md"


def set_font(run, size, bold=False, west="Times New Roman", east="宋体", color="000000"):
    run.font.name = west
    run._element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), east)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = RGBColor.from_string(color)


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_width(cell, width):
    cell.width = width
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_w = tc_pr.find(qn("w:tcW"))
    if tc_w is None:
        tc_w = OxmlElement("w:tcW")
        tc_pr.append(tc_w)
    tc_w.set(qn("w:w"), str(int(width.inches * 1440)))
    tc_w.set(qn("w:type"), "dxa")


def repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    header = OxmlElement("w:tblHeader")
    header.set(qn("w:val"), "true")
    tr_pr.append(header)


def prevent_row_split(row):
    tr_pr = row._tr.get_or_add_trPr()
    cant_split = OxmlElement("w:cantSplit")
    tr_pr.append(cant_split)


def set_table_borders(table, color="D9D9D9"):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        node = borders.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            borders.append(node)
        node.set(qn("w:val"), "single")
        node.set(qn("w:sz"), "6")
        node.set(qn("w:space"), "0")
        node.set(qn("w:color"), color)


def set_cell_margins(table, top=70, start=80, bottom=70, end=80):
    tbl_pr = table._tbl.tblPr
    margins = tbl_pr.find(qn("w:tblCellMar"))
    if margins is None:
        margins = OxmlElement("w:tblCellMar")
        tbl_pr.append(margins)
    for key, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = margins.find(qn(f"w:{key}"))
        if node is None:
            node = OxmlElement(f"w:{key}")
            margins.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def write_cell(cell, text, bold=False, color="000000", alignment=WD_ALIGN_PARAGRAPH.LEFT):
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    paragraph = cell.paragraphs[0]
    paragraph.alignment = alignment
    paragraph.paragraph_format.space_before = Pt(0)
    paragraph.paragraph_format.space_after = Pt(0)
    paragraph.paragraph_format.line_spacing = 1.12
    run = paragraph.add_run(text)
    set_font(run, 8.5, bold=bold, color=color)


rows = []
for line in PROMPT_FILE.read_text(encoding="utf-8").splitlines():
    if line.startswith("| 2026-"):
        cells = [cell.strip() for cell in line.split("|")[1:-1]]
        if len(cells) == 4:
            rows.append({
                "date": cells[0][:10],
                "time": cells[0],
                "prompt": cells[1],
                "model": cells[2],
                "output": cells[3],
            })

if len(rows) < 10:
    raise RuntimeError(f"Expected at least 10 prompt rows, found {len(rows)}")
record_count = len(rows)

document = Document(SOURCE)

prompt_screenshot = ROOT / "report" / "images" / "prompt-current.png"
prompt_shape = next(
    item
    for item in document.inline_shapes
    if item._inline.graphic.graphicData.pic.blipFill.blip.embed == "rId24"
)
prompt_part = document.part.related_parts["rId24"]
prompt_part._blob = prompt_screenshot.read_bytes()
with Image.open(prompt_screenshot) as image:
    prompt_ratio = image.height / image.width
prompt_shape.height = int(prompt_shape.width * prompt_ratio)
prompt_shape._inline.docPr.set("name", "prompt-current.png")
prompt_shape._inline.docPr.set(
    "descr",
    f"提示词记录共 {record_count} 条，图中展示最近 10 条及验证结果",
)

for paragraph in document.paragraphs:
    if paragraph.text.startswith("提示词记录包含"):
        if paragraph.runs:
            text = paragraph.runs[0].text
            text = text.replace("28 条任务", f"{record_count} 条任务")
            text = text.replace("36 条任务", f"{record_count} 条任务")
            paragraph.runs[0].text = (
                text
                + f"图 18 展示最近 10 条节选，完整 {record_count} 条记录见附录 B。"
            )
        break

heading = document.add_paragraph(style="Heading 1")
heading.paragraph_format.page_break_before = True
heading.paragraph_format.space_before = Pt(0)
heading.paragraph_format.space_after = Pt(12)
heading_run = heading.add_run("附录 B 完整开发过程记录")
set_font(heading_run, 15, bold=True, west="Arial", east="微软雅黑")

intro = document.add_paragraph()
intro.paragraph_format.line_spacing = 1.5
intro.paragraph_format.space_after = Pt(10)
intro_run = intro.add_run(
    f"以下按日期和时间完整列出 weishibo-prompt.md 中的 {record_count} 条开发记录，"
    "包括任务背景、提示词、约束、验收要求、使用模型和实际产出。"
)
set_font(intro_run, 10.5)

column_widths = [Inches(0.83), Inches(2.72), Inches(0.52), Inches(1.68)]
headers = ["日期时间", "提示词与验收要求", "模型", "产出与修改"]

groups = groupby(rows, key=lambda row: row["date"])
for group_index, (day, day_rows) in enumerate(groups):
    day_rows = list(day_rows)
    subheading = document.add_paragraph(style="Heading 2")
    if group_index:
        subheading.paragraph_format.page_break_before = True
    subheading.paragraph_format.space_before = Pt(0)
    subheading.paragraph_format.space_after = Pt(7)
    subheading_run = subheading.add_run(f"{day} · {len(day_rows)} 条")
    set_font(subheading_run, 11.5, bold=True, west="Arial", east="微软雅黑")

    table = document.add_table(rows=1, cols=4)
    table.autofit = False
    table.alignment = WD_ALIGN_PARAGRAPH.CENTER
    set_table_borders(table)
    set_cell_margins(table)

    header_row = table.rows[0]
    repeat_table_header(header_row)
    prevent_row_split(header_row)
    for index, text in enumerate(headers):
        cell = header_row.cells[index]
        set_cell_width(cell, column_widths[index])
        set_cell_shading(cell, "244A3D")
        write_cell(
            cell,
            text,
            bold=True,
            color="FFFFFF",
            alignment=WD_ALIGN_PARAGRAPH.CENTER,
        )

    for row_index, item in enumerate(day_rows):
        table_row = table.add_row()
        prevent_row_split(table_row)
        values = [item["time"], item["prompt"], item["model"], item["output"]]
        for column_index, value in enumerate(values):
            cell = table_row.cells[column_index]
            set_cell_width(cell, column_widths[column_index])
            if row_index % 2 == 1:
                set_cell_shading(cell, "F3F6F4")
            write_cell(
                cell,
                value,
                bold=column_index == 2,
                color="176D57" if column_index == 2 else "000000",
                alignment=WD_ALIGN_PARAGRAPH.CENTER
                if column_index in (0, 2)
                else WD_ALIGN_PARAGRAPH.LEFT,
            )

document.core_properties.modified = datetime.now(timezone.utc)
document.save(TARGET)
print(TARGET)
