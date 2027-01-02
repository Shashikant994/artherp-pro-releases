#!/usr/bin/env python3
"""
Generate branded, print-ready Peacock Feather PDF documentation for ArthERP Pro.
Reads release metadata dynamically from version.json so PDFs stay in sync with releases.

Outputs:
  - docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf  (1-page counter cheat sheet)
  - docs/pdf/ArthERP_Pro_Client_QuickStart.pdf   (client onboarding handbook)
  - docs/pdf/ArthERP_Pro_Install_Guide.pdf       (install, verify & troubleshooting guide)
"""

from __future__ import annotations

import json
import os
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Flowable,
    Image,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

REPO_ROOT = Path(__file__).resolve().parent.parent
VERSION_FILE = REPO_ROOT / "version.json"
LOGO_PATH = REPO_ROOT / "docs" / "assets" / "brand-logo.png"
OUT_DIR = REPO_ROOT / "docs" / "pdf"

# Official Brand & Support Constants
PUBLISHER = "Arth Info Solutions"
TAGLINE = "Smart Billing, Smarter Growth"
WHATSAPP_DISPLAY = "+91-9839700750"
WHATSAPP_URL = "https://wa.me/919839700750"
SUPPORT_EMAIL = "support.arthinfo@gmail.com"
FOOTER_BRAND = f"© 2026 {PUBLISHER}  |  WhatsApp: {WHATSAPP_DISPLAY}  |  {SUPPORT_EMAIL}"

# Peacock Feather Design Tokens (WCAG AA >= 4.5:1)
NAVY = colors.HexColor("#0B253A")
NAVY_DARK = colors.HexColor("#081A2A")
PEACOCK = colors.HexColor("#0F766E")
PEACOCK_LIGHT = colors.HexColor("#E6F4F1")
SAPPHIRE = colors.HexColor("#0284C7")
SAPPHIRE_BRIGHT = colors.HexColor("#0EA5E9")
SAPPHIRE_LIGHT = colors.HexColor("#E0F2FE")
CANVAS = colors.HexColor("#F4F7FA")
BORDER = colors.HexColor("#CBD5E1")
BORDER_SOFT = colors.HexColor("#E2E8F0")
INK = colors.HexColor("#0F172A")
MUTED = colors.HexColor("#475569")
AMBER_BG = colors.HexColor("#FEF3C7")
AMBER_BORDER = colors.HexColor("#D97706")
AMBER_TEXT = colors.HexColor("#92400E")
WHITE = colors.white

SHORTCUTS = [
    ("F1", "Dashboard", "Live daily bikri KPIs, Today / 7D / 30D sales sparklines &amp; galla/cashflow summary."),
    ("F2", "Billing &amp; POS Counter", "Barcode scan, &lt;20ms FTS5 lookup, discounts, 10+1 schemes &amp; checkout."),
    ("F3", "Inventory Master", "50K+ SKU table (60 FPS), MRP/GST/stock, HSN picker &amp; barcode labels."),
    ("F4", "Khata &amp; Party Ledger", "Customer &amp; supplier accounts, &gt;15/&gt;30d aging &amp; WhatsApp Vasooli queue."),
    ("F5", "GST Statutory Center", "GSTR-1, GSTR-3B summary, GSTR-2B import &amp; updatable HSN/SAC FTS5."),
    ("F6", "Reports &amp; Financial P&amp;L", "Daybook, Trial Balance, P&amp;L, Balance Sheet, Dead Stock &amp; Auditor CSV."),
    ("F7", "Purchases &amp; Inward", "Supplier purchase bills, FIFO COGS &amp; automatic GSTR-2B reconcile."),
    ("F8", "Reprint &amp; Bill History", "Instant Thermal (80mm/58mm) or Laser (A4/A5) invoice reprint studio."),
    ("F9", "Receive Payment / Vasooli", "Collect customer credit balance, record vouchers &amp; cheque entries."),
    ("F10", "Settings &amp; Integrations", "Firm profile, GSTIN, UPI ID, Invoice Series, Godowns, Backups &amp; Licensing."),
    ("F11", "Customer 2nd Display", "Dual-monitor live cart, savings banner &amp; dynamic UPI payment QR."),
    ("F12", "Save &amp; Silent Print", "Complete POS checkout, silent thermal print &amp; auto cash drawer open."),
]


def register_fonts() -> tuple[str, str, str]:
    font_candidates = [
        (
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"),
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"),
        ),
        (
            Path(r"C:\Windows\Fonts\segoeui.ttf"),
            Path(r"C:\Windows\Fonts\segoeuib.ttf"),
            Path(r"C:\Windows\Fonts\consola.ttf"),
            Path(r"C:\Windows\Fonts\consolab.ttf"),
        ),
        (
            Path(r"C:\Windows\Fonts\arial.ttf"),
            Path(r"C:\Windows\Fonts\arialbd.ttf"),
            Path(r"C:\Windows\Fonts\consola.ttf"),
            Path(r"C:\Windows\Fonts\consolab.ttf"),
        ),
    ]
    for sans, sans_b, mono, mono_b in font_candidates:
        if sans.exists() and sans_b.exists() and mono.exists():
            pdfmetrics.registerFont(TTFont("ArthSans", str(sans)))
            pdfmetrics.registerFont(TTFont("ArthSans-Bold", str(sans_b)))
            pdfmetrics.registerFont(TTFont("ArthMono", str(mono)))
            if mono_b.exists():
                pdfmetrics.registerFont(TTFont("ArthMono-Bold", str(mono_b)))
            pdfmetrics.registerFontFamily(
                "ArthSans",
                normal="ArthSans",
                bold="ArthSans-Bold",
                italic="ArthSans",
                boldItalic="ArthSans-Bold",
            )
            return "ArthSans", "ArthSans-Bold", "ArthMono"
    return "Helvetica", "Helvetica-Bold", "Courier"


def load_meta() -> dict:
    with VERSION_FILE.open("r", encoding="utf-8") as fh:
        data = json.load(fh)
    size_mb = data["size_bytes"] / 1_000_000
    data["size_mb"] = f"{size_mb:.2f} MB"
    return data


class HeroBanner(Flowable):
    """Deep Navy Peacock Feather hero banner with crisp white logo pill and metadata badge."""

    def __init__(self, width: float, title: str, subtitle: str, badge: str, height: float = 34 * mm):
        super().__init__()
        self.width = width
        self.height = height
        self.title = title
        self.subtitle = subtitle
        self.badge = badge

    def draw(self):
        c = self.canv
        w, h = self.width, self.height
        c.saveState()
        # Rounded Navy background
        c.setFillColor(NAVY)
        c.roundRect(0, 0, w, h, 8, fill=1, stroke=0)
        # Peacock teal accent stripe at bottom
        c.setFillColor(PEACOCK)
        c.rect(0, 0, w * 0.62, 3.2, fill=1, stroke=0)
        c.setFillColor(SAPPHIRE_BRIGHT)
        c.rect(w * 0.62, 0, w * 0.38, 3.2, fill=1, stroke=0)

        # Crisp white pill behind logo (prevents any dark-edge artifact)
        logo_pill_w = 48 * mm
        logo_pill_h = 16.5 * mm
        pill_x = 6 * mm
        pill_y = (h - logo_pill_h) / 2 + 1
        c.setFillColor(WHITE)
        c.roundRect(pill_x, pill_y, logo_pill_w, logo_pill_h, 5, fill=1, stroke=0)
        if LOGO_PATH.exists():
            c.drawImage(
                str(LOGO_PATH),
                pill_x + 3 * mm,
                pill_y + 2 * mm,
                width=logo_pill_w - 6 * mm,
                height=logo_pill_h - 4 * mm,
                preserveAspectRatio=True,
                anchor="c",
                mask="auto",
            )

        # Text block on right side of logo
        text_x = pill_x + logo_pill_w + 6 * mm
        c.setFillColor(WHITE)
        c.setFont("ArthSans-Bold", 14.5)
        c.drawString(text_x, h - 10.5 * mm, self.title)

        c.setFillColor(colors.HexColor("#CBD5E1"))
        c.setFont("ArthSans", 8.4)
        c.drawString(text_x, h - 16.0 * mm, self.subtitle)

        # Version / document badge pill
        c.setFont("ArthSans-Bold", 7.8)
        bw = c.stringWidth(self.badge, "ArthSans-Bold", 7.8) + 12
        bh = 15
        bx = text_x
        by = 4.6 * mm
        c.setFillColor(PEACOCK)
        c.roundRect(bx, by, bw, bh, 7.5, fill=1, stroke=0)
        c.setFillColor(WHITE)
        c.drawString(bx + 6, by + 4.3, self.badge)
        c.restoreState()


class CalloutBox(Flowable):
    """Left-accented callout card matching ArthERP CreativeNoteBox."""

    def __init__(
        self,
        width: float,
        title: str,
        body: str,
        bg=PEACOCK_LIGHT,
        accent=PEACOCK,
        title_color=NAVY,
        styles=None,
    ):
        super().__init__()
        self.width = width
        self.bg = bg
        self.accent = accent
        self.title_p = Paragraph(f"<b>{title}</b>", styles["callout_title"])
        self.title_p.style.textColor = title_color
        self.body_p = Paragraph(body, styles["callout_body"])
        self.pad_x = 11
        self.pad_y = 8
        inner_w = width - 2 * self.pad_x - 4
        _, th = self.title_p.wrap(inner_w, 500)
        _, bh = self.body_p.wrap(inner_w, 500)
        self.th = th
        self.bh = bh
        self.height = th + bh + 2 * self.pad_y + 3

    def draw(self):
        c = self.canv
        c.saveState()
        c.setFillColor(self.bg)
        c.setStrokeColor(self.accent)
        c.setLineWidth(0.5)
        c.roundRect(0, 0, self.width, self.height, 5, fill=1, stroke=1)
        # Bold left accent bar
        c.setFillColor(self.accent)
        c.roundRect(0, 0, 4, self.height, 2, fill=1, stroke=0)
        x = self.pad_x + 4
        self.title_p.drawOn(c, x, self.height - self.pad_y - self.th)
        self.body_p.drawOn(c, x, self.pad_y)
        c.restoreState()


def make_styles(sans: str, sans_b: str, mono: str) -> dict[str, ParagraphStyle]:
    base = getSampleStyleSheet()
    return {
        "h2": ParagraphStyle(
            "ArthH2",
            parent=base["Heading2"],
            fontName=sans_b,
            fontSize=11.5,
            leading=15,
            textColor=NAVY,
            spaceBefore=10,
            spaceAfter=4,
        ),
        "h3": ParagraphStyle(
            "ArthH3",
            parent=base["Heading3"],
            fontName=sans_b,
            fontSize=9.8,
            leading=13,
            textColor=PEACOCK,
            spaceBefore=6,
            spaceAfter=3,
        ),
        "body": ParagraphStyle(
            "ArthBody",
            parent=base["Normal"],
            fontName=sans,
            fontSize=8.8,
            leading=13,
            textColor=INK,
            spaceAfter=4,
        ),
        "bullet": ParagraphStyle(
            "ArthBullet",
            parent=base["Normal"],
            fontName=sans,
            fontSize=8.6,
            leading=12.6,
            textColor=INK,
            leftIndent=12,
            firstLineIndent=-8,
            spaceAfter=2.5,
        ),
        "mono": ParagraphStyle(
            "ArthMonoBox",
            parent=base["Normal"],
            fontName=mono,
            fontSize=7.6,
            leading=11,
            textColor=NAVY,
            backColor=CANVAS,
            borderPadding=6,
            borderColor=BORDER,
            borderWidth=0.6,
            borderRadius=4,
            spaceBefore=3,
            spaceAfter=6,
        ),
        "tbl_hdr": ParagraphStyle(
            "ArthTblHdr",
            parent=base["Normal"],
            fontName=sans_b,
            fontSize=8.2,
            leading=10.5,
            textColor=WHITE,
        ),
        "tbl_cell": ParagraphStyle(
            "ArthTblCell",
            parent=base["Normal"],
            fontName=sans,
            fontSize=8.1,
            leading=11.2,
            textColor=INK,
        ),
        "tbl_key": ParagraphStyle(
            "ArthTblKey",
            parent=base["Normal"],
            fontName=sans_b,
            fontSize=8.5,
            leading=11,
            textColor=NAVY,
            alignment=TA_CENTER,
        ),
        "callout_title": ParagraphStyle(
            "ArthCalloutTitle",
            parent=base["Normal"],
            fontName=sans_b,
            fontSize=9.2,
            leading=12,
            textColor=NAVY,
        ),
        "callout_body": ParagraphStyle(
            "ArthCalloutBody",
            parent=base["Normal"],
            fontName=sans,
            fontSize=8.2,
            leading=11.8,
            textColor=INK,
        ),
        "card_title": ParagraphStyle(
            "ArthCardTitle",
            parent=base["Normal"],
            fontName=sans_b,
            fontSize=9.0,
            leading=11.5,
            textColor=NAVY,
        ),
        "card_desc": ParagraphStyle(
            "ArthCardDesc",
            parent=base["Normal"],
            fontName=sans,
            fontSize=7.8,
            leading=10.6,
            textColor=MUTED,
        ),
        "strip_title": ParagraphStyle(
            "ArthStripTitle",
            parent=base["Normal"],
            fontName=sans_b,
            fontSize=8.4,
            leading=11,
            textColor=PEACOCK,
            spaceAfter=2,
        ),
        "strip_body": ParagraphStyle(
            "ArthStripBody",
            parent=base["Normal"],
            fontName=sans,
            fontSize=7.5,
            leading=10.5,
            textColor=INK,
        ),
        "small_muted": ParagraphStyle(
            "ArthSmallMuted",
            parent=base["Normal"],
            fontName=sans,
            fontSize=7.4,
            leading=10,
            textColor=MUTED,
            alignment=TA_CENTER,
        ),
    }


def make_page_chrome(doc_title: str, version: str):
    def _draw(canvas, doc):
        canvas.saveState()
        w, h = A4
        # Top thin accent line on pages > 1
        if doc.page > 1:
            canvas.setStrokeColor(PEACOCK)
            canvas.setLineWidth(1.2)
            canvas.line(doc.leftMargin, h - 12 * mm, w - doc.rightMargin, h - 12 * mm)
            canvas.setFont("ArthSans-Bold", 7.8)
            canvas.setFillColor(NAVY)
            canvas.drawString(doc.leftMargin, h - 10 * mm, f"ArthERP Pro v{version} — {doc_title}")
            canvas.setFont("ArthSans", 7.5)
            canvas.setFillColor(MUTED)
            canvas.drawRightString(w - doc.rightMargin, h - 10 * mm, f"{PUBLISHER}  •  {TAGLINE}")
        # Footer on every page
        canvas.setStrokeColor(BORDER_SOFT)
        canvas.setLineWidth(0.6)
        canvas.line(doc.leftMargin, 12.5 * mm, w - doc.rightMargin, 12.5 * mm)
        canvas.setFont("ArthSans", 7.1)
        canvas.setFillColor(MUTED)
        canvas.drawString(
            doc.leftMargin,
            8.5 * mm,
            f"ArthERP Pro v{version}  |  {FOOTER_BRAND}",
        )
        canvas.drawRightString(w - doc.rightMargin, 8.5 * mm, f"Page {doc.page}")
        canvas.restoreState()

    return _draw


def section_heading(num: str, text: str, styles: dict, width: float) -> Table:
    p = Paragraph(f"<font color='#0F766E'><b>{num}</b></font>  {text}", styles["h2"])
    t = Table([[p]], colWidths=[width])
    t.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
                ("LINEBELOW", (0, 0), (-1, -1), 0.9, BORDER_SOFT),
            ]
        )
    )
    return t


def styled_table(headers: list[str], rows: list[list[str]], col_widths: list[float], styles: dict, center_first=False):
    data = [[Paragraph(h, styles["tbl_hdr"]) for h in headers]]
    for row in rows:
        rendered = []
        for idx, val in enumerate(row):
            st = styles["tbl_key"] if (center_first and idx == 0) else styles["tbl_cell"]
            rendered.append(Paragraph(val, st))
        data.append(rendered)
    tbl = Table(data, colWidths=col_widths, repeatRows=1)
    cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), NAVY),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [WHITE, CANVAS]),
        ("GRID", (0, 0), (-1, -1), 0.45, BORDER_SOFT),
        ("BOX", (0, 0), (-1, -1), 0.7, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 4.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
    ]
    if center_first:
        cmds.append(("BACKGROUND", (0, 1), (0, -1), SAPPHIRE_LIGHT))
    tbl.setStyle(TableStyle(cmds))
    return tbl


# ---------------------------------------------------------------------------
# 1. One-Page Printable POS Counter Shortcuts Card
# ---------------------------------------------------------------------------
def build_shortcuts_card(meta: dict, styles: dict):
    out_path = OUT_DIR / "ArthERP_Pro_POS_Shortcuts_Card.pdf"
    margin = 12 * mm
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=11 * mm,
        bottomMargin=14 * mm,
        title=f"ArthERP Pro v{meta['version']} — POS Counter Shortcuts Card",
        author=PUBLISHER,
    )
    usable_w = A4[0] - 2 * margin
    story = [
        HeroBanner(
            usable_w,
            "POS Counter Shortcuts Card",
            "Print & laminate beside your billing monitor for 100% mouse-free speed",
            f"v{meta['version']}  •  F1–F12 Quick Reference",
            height=30 * mm,
        ),
        Spacer(1, 5 * mm),
    ]

    # Build 2-column grid of 12 keycap cards (6 rows x 2 columns)
    col_gap = 4 * mm
    card_w = (usable_w - col_gap) / 2
    key_col = 15 * mm
    txt_col = card_w - key_col

    def make_card(key: str, title: str, desc: str) -> Table:
        key_p = Paragraph(
            f"<font color='#FFFFFF'><b>{key}</b></font>",
            ParagraphStyle(
                "KeyCap",
                fontName="ArthSans-Bold",
                fontSize=11,
                leading=13,
                alignment=TA_CENTER,
                textColor=WHITE,
            ),
        )
        body_p = Paragraph(
            f"<b><font color='#0B253A'>{title}</font></b><br/>"
            f"<font color='#475569' size='7.7'>{desc}</font>",
            styles["card_desc"],
        )
        accent_bg = PEACOCK if key in ("F2", "F12") else (SAPPHIRE if key in ("F5", "F11") else NAVY)
        card = Table([[key_p, body_p]], colWidths=[key_col, txt_col], rowHeights=[22.5 * mm])
        card.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (0, 0), accent_bg),
                    ("BACKGROUND", (1, 0), (1, 0), WHITE),
                    ("BOX", (0, 0), (-1, -1), 0.75, BORDER),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("LEFTPADDING", (0, 0), (0, 0), 2),
                    ("RIGHTPADDING", (0, 0), (0, 0), 2),
                    ("LEFTPADDING", (1, 0), (1, 0), 7),
                    ("RIGHTPADDING", (1, 0), (1, 0), 6),
                    ("TOPPADDING", (0, 0), (-1, -1), 4),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ]
            )
        )
        return card

    grid_rows = []
    for i in range(0, 12, 2):
        left = make_card(*SHORTCUTS[i])
        right = make_card(*SHORTCUTS[i + 1])
        grid_rows.append([left, "", right])

    grid = Table(grid_rows, colWidths=[card_w, col_gap, card_w])
    grid.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3.4 * mm),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(grid)
    story.append(Spacer(1, 2.5 * mm))

    # Bottom 3-column Counter Tips Strip
    strip_gap = 3.5 * mm
    sw = (usable_w - 2 * strip_gap) / 3
    tip_cells = [
        [
            Paragraph("1. Fast POS Checkout (F2 → F12)", styles["strip_title"]),
            Paragraph(
                "• Scan barcode or type item (&lt;20ms search).<br/>"
                "• Use inline <b>+/-</b> stepper for qty (fractions safe).<br/>"
                "• Pick format pill: <b>80mm | 58mm | A4 | A5</b>.<br/>"
                "• Press <b>F12</b> to save, print &amp; open drawer.",
                styles["strip_body"],
            ),
        ],
        [
            Paragraph("2. Dynamic NPCI UPI QR &amp; 2nd Screen", styles["strip_title"]),
            Paragraph(
                "• Choose <b>UPI</b> in POS (F2) for dynamic NPCI QR.<br/>"
                "• Exact amount pre-filled — zero manual typing.<br/>"
                "• Customer sees live cart &amp; QR on <b>F11</b> screen.<br/>"
                "• Zero third-party gateway fees or extra hardware.",
                styles["strip_body"],
            ),
        ],
        [
            Paragraph("3. Daily Safety &amp; Recovery", styles["strip_title"]),
            Paragraph(
                "• Auto daily AES-256 backups: <b>*.arthbak</b>.<br/>"
                "• Keep 32-char <b>AES-256 Recovery Key</b> (F10) written safely.<br/>"
                "• Restore 100% data on a new PC in &lt;5 sec.<br/>"
                "• Use <b>Try Demo Shop</b> to train new staff safely.",
                styles["strip_body"],
            ),
        ],
    ]

    tip_tables = []
    for title_p, body_p in tip_cells:
        t = Table([[title_p], [body_p]], colWidths=[sw])
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), CANVAS),
                    ("BOX", (0, 0), (-1, -1), 0.7, BORDER),
                    ("LINEABOVE", (0, 0), (-1, 0), 2.2, PEACOCK),
                    ("LEFTPADDING", (0, 0), (-1, -1), 7),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                    ("TOPPADDING", (0, 0), (0, 0), 6),
                    ("BOTTOMPADDING", (0, 0), (0, 0), 2),
                    ("TOPPADDING", (0, 1), (0, 1), 1),
                    ("BOTTOMPADDING", (0, 1), (0, 1), 6),
                ]
            )
        )
        tip_tables.append(t)

    strip = Table([[tip_tables[0], "", tip_tables[1], "", tip_tables[2]]], colWidths=[sw, strip_gap, sw, strip_gap, sw])
    strip.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(strip)
    story.append(Spacer(1, 3.5 * mm))
    story.append(
        Paragraph(
            f"<b>ArthERP Pro v{meta['version']} — {TAGLINE}</b>  •  "
            "<font color='#0F766E'><b>Teal = Primary POS Flow (F2 / F12)</b></font>  |  "
            "<font color='#0284C7'><b>Sapphire = GST &amp; Customer Display (F5 / F11)</b></font>  |  "
            "<font color='#0B253A'><b>Navy = Core ERP Modules</b></font>",
            styles["small_muted"],
        )
    )

    doc.build(
        story,
        onFirstPage=make_page_chrome("POS Counter Shortcuts Card", meta["version"]),
        onLaterPages=make_page_chrome("POS Counter Shortcuts Card", meta["version"]),
    )
    return out_path


# ---------------------------------------------------------------------------
# 2. Client Quick Start Handbook (Multi-Page)
# ---------------------------------------------------------------------------
def build_client_quickstart(meta: dict, styles: dict):
    out_path = OUT_DIR / "ArthERP_Pro_Client_QuickStart.pdf"
    margin = 15 * mm
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=16 * mm,
        bottomMargin=17 * mm,
        title=f"ArthERP Pro v{meta['version']} — Client Quick Start Handbook",
        author=PUBLISHER,
    )
    usable_w = A4[0] - 2 * margin
    story = [
        HeroBanner(
            usable_w,
            "Client Quick Start Handbook",
            f"{PUBLISHER}  •  {TAGLINE}",
            f"Release v{meta['version']}  •  {meta['release_date']}  •  Windows 10/11",
        ),
        Spacer(1, 5 * mm),
        Paragraph(
            f"Welcome to <b>ArthERP Pro</b> by <b>{PUBLISHER}</b> — the modern, reliable, offline-first ERP designed specifically "
            "for Indian retail shops, supermarkets, hardware stores, apparel outlets, books, and wholesale distributors.",
            styles["body"],
        ),
    ]

    # Section 1: 1-Click Installation
    story.append(section_heading("01", "1-Click Fast Installation", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    for item in [
        f"• Double-click <b>ArthERP_Pro_Setup.exe</b> ({meta['size_mb']} slim NSIS Solid LZMA installer). If Windows SmartScreen prompts, click <b>More info → Run anyway</b>.",
        "• Follow the setup wizard and click <b>Install</b>. Files install cleanly to <b>%LOCALAPPDATA%\\Programs\\ArthERP_Pro</b> with a Desktop shortcut.",
        "• <b>Zero Server Setup:</b> The embedded SQLite WAL database (50,000+ SKUs) and dynamic NPCI UPI QR generator start automatically — no external server required.",
        "• <b>Safe Staff Practice:</b> Click <b>Try Demo Shop</b> on the Peacock Feather Split Login screen to test 7 days of sample GST bills, inventory, parties & cheques without touching live books.",
    ]:
        story.append(Paragraph(item, styles["bullet"]))

    # Section 2: Unified F1-F12 Shortcuts
    story.append(Spacer(1, 2 * mm))
    story.append(section_heading("02", "Essential POS Keyboard Shortcuts (F1–F12)", styles, usable_w))
    story.append(Spacer(1, 2.5 * mm))
    story.append(
        styled_table(
            ["Key", "Module / Screen", "Counter Action & Highlights"],
            [[k, f"<b>{t}</b>", d] for k, t, d in SHORTCUTS],
            [16 * mm, 48 * mm, usable_w - 64 * mm],
            styles,
            center_first=True,
        )
    )

    # Section 3: Licensing
    story.append(Spacer(1, 3 * mm))
    story.append(section_heading("03", "Single-Node Standalone Licensing & Activation", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "ArthERP Pro uses offline-verifiable, hardware-bound digital license signatures for fast local operation without constant cloud DRM checks.",
            styles["body"],
        )
    )
    for item in [
        "• Launch ArthERP Pro, press <b>F10</b> (Settings & Integrations), and open the <b>License &amp; Support</b> tab.",
        f"• Click <b>Copy Machine ID</b> (example: <b>MCH-9F8A-77C1-4D2B</b>) and send it to <b>{PUBLISHER}</b> via WhatsApp (<b>{WHATSAPP_DISPLAY}</b>) or Email (<b>{SUPPORT_EMAIL}</b>).",
        f"• Activate using either your <b>License PIN</b> (e.g., ARTH-ABCD-1234-EF56-7890) via <b>Activate via PIN</b>, or load your offline signed <b>.lic</b> file issued by <b>{PUBLISHER}</b> (annual AMC renewals &amp; hardware transfers supported).",
        "• Multi-counter networked LAN environments are configured under Enterprise LAN licenses.",
    ]:
        story.append(Paragraph(item, styles["bullet"]))

    # Section 4: Critical Recovery Key Callout
    story.append(Spacer(1, 3 * mm))
    story.append(
        KeepTogether(
            [
                section_heading("04", "Crucial: New-PC AES-256 Backup Recovery Key", styles, usable_w),
                Spacer(1, 2.5 * mm),
                CalloutBox(
                    usable_w,
                    "IMPORTANT — Record Your 32-Character AES-256 Recovery Key Right After Setup!",
                    "ArthERP Pro encrypts automated daily backups (<b>%LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak</b>) with "
                    "<b>AES-256</b> encryption. Go to <b>Settings (F10) → Backups &amp; Security</b>, click <b>Copy Recovery Key</b>, "
                    "and write it in a safe physical diary or email draft. If your PC fails or Windows is reinstalled, "
                    "install ArthERP Pro on the new PC, choose <b>Restore from Backup</b>, and enter your AES-256 Recovery Key to restore "
                    "<b>100% of bills, Khata balances, accounting ledgers &amp; stock in under 5 seconds</b>.",
                    bg=AMBER_BG,
                    accent=AMBER_BORDER,
                    title_color=AMBER_TEXT,
                    styles=styles,
                ),
            ]
        )
    )

    # Section 5: Dynamic NPCI UPI QR & Split Payments
    story.append(Spacer(1, 3 * mm))
    story.append(section_heading("05", "Dynamic NPCI UPI QR & Split Counter Payments", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    for item in [
        "• In <b>POS Billing (F2)</b>, select <b>UPI</b> to show a dynamic exact-amount NPCI QR code on your counter invoice and <b>F11</b> customer display.",
        "• Record instant Cash, UPI, Card, or Split payments cleanly with automatic Khata &amp; Daybook postings.",
        "• Receipt prints cleanly and cash drawer opens automatically — zero mouse clicks required.",
        "• Configure your shop UPI ID, prefix formatting, and thermal/A4/A5 print layout preferences in <b>F10 → Business Profile &amp; Themes</b>.",
    ]:
        story.append(Paragraph(item, styles["bullet"]))

    # Section 6: GST, HSN/SAC & Cheque Kiosk
    story.append(Spacer(1, 2.5 * mm))
    story.append(section_heading("06", "GST Center, HSN/SAC FTS5 & CTS-2010 Cheque Kiosk", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    for item in [
        "• <b>Updatable HSN/SAC FTS5 Directory (F5):</b> Search Indian HSN/SAC codes instantaneously, sync Official JSON updates, import CSV/JSON rate sheets, and pick codes directly while adding items in Inventory (<b>F3</b>).",
        "• <b>Double-Entry Accounting & Auditor Mode (F6):</b> Automatic Chart of Accounts, Trial Balance, P&amp;L, Balance Sheet, 5-check Reconciliation Dashboard, and 1-click Auditor Mode CSV export for your CA.",
        "• <b>Jan 2027 E-Way Bill Readiness:</b> Stores, exports (NIC JSON / CSV / Excel text-safe cells), and prints both 12/14-digit Individual and 10/11-digit Consolidated E-Way Bills without number truncation.",
        "• <b>CTS-2010 Bank Cheque Printing Kiosk:</b> Calibrated cheque templates with X/Y mm offsets, automatic Indian Rupee words, Khata auto-deduction, and 1-click Bounced/Cancelled reversal.",
    ]:
        story.append(Paragraph(item, styles["bullet"]))

    # Section 7: 2nd Display & Printers
    story.append(Spacer(1, 2.5 * mm))
    story.append(
        KeepTogether(
            [
                section_heading("07", "Customer 2nd Display (F11) & Printer Compatibility", styles, usable_w),
                Spacer(1, 2 * mm),
                styled_table(
                    ["Hardware Category", "Supported Devices & Configuration"],
                    [
                        [
                            "<b>Thermal Receipt Printers</b>",
                            "TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta — 80mm (48-col) &amp; 58mm (32-col). Print calibration ruler in <b>F10 → Printers</b>.",
                        ],
                        [
                            "<b>Laser / Inkjet Printers</b>",
                            "HP, Canon, Brother, Epson — A4 Classic, A4 Modern &amp; A5 Smart Adaptive Portrait (1 pg &lt;=12 items, 2 pg 13–26 items) in Full Color or Pure B&amp;W.",
                        ],
                        [
                            "<b>Customer 2nd Display</b>",
                            "Press <b>F11</b> in POS, drag window to secondary customer monitor. Displays live cart, savings banner, dynamic UPI QR &amp; green paid screen.",
                        ],
                        [
                            "<b>Eye-Comfort Themes</b>",
                            "8 WCAG AA (&gt;=4.5:1) verified themes led by Peacock Feather Light &amp; Dark modes (<b>F10 → Appearance</b>).",
                        ],
                    ],
                    [44 * mm, usable_w - 44 * mm],
                    styles,
                ),
            ]
        )
    )

    doc.build(
        story,
        onFirstPage=make_page_chrome("Client Quick Start Handbook", meta["version"]),
        onLaterPages=make_page_chrome("Client Quick Start Handbook", meta["version"]),
    )
    return out_path


# ---------------------------------------------------------------------------
# 3. Installation, Integrity Verification & Troubleshooting Guide
# ---------------------------------------------------------------------------
def build_install_guide(meta: dict, styles: dict):
    out_path = OUT_DIR / "ArthERP_Pro_Install_Guide.pdf"
    margin = 15 * mm
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=16 * mm,
        bottomMargin=17 * mm,
        title=f"ArthERP Pro v{meta['version']} — Installation & Setup Guide",
        author=PUBLISHER,
    )
    usable_w = A4[0] - 2 * margin
    story = [
        HeroBanner(
            usable_w,
            "Installation & Setup Guide",
            f"{PUBLISHER}  •  {TAGLINE}",
            f"v{meta['version']}  •  {meta['size_mb']} NSIS LZMA  •  {meta['release_date']}",
        ),
        Spacer(1, 5 * mm),
    ]

    # Section 1: System Requirements
    story.append(section_heading("01", "System Requirements", styles, usable_w))
    story.append(Spacer(1, 2.5 * mm))
    story.append(
        styled_table(
            ["Component", "Minimum", "Recommended (Busy Retail Counters)"],
            [
                ["<b>Operating System</b>", "Windows 10 (64-bit)", "Windows 10 / Windows 11 (64-bit, updated)"],
                ["<b>Processor</b>", "Dual-core x64 (2.0 GHz+)", "Intel Core i3 / AMD Ryzen 3 or faster"],
                ["<b>Memory (RAM)</b>", "4 GB RAM", "8 GB RAM"],
                ["<b>Disk Space</b>", "250 MB free", "1 GB+ SSD (for automated AES-256 backups)"],
                ["<b>Display</b>", "1366 × 768", "1920 × 1080 (+ optional 2nd customer monitor)"],
                ["<b>Internet</b>", "Optional (100% offline-first)", "Needed only for UPI alerts, HSN sync &amp; updates"],
            ],
            [36 * mm, 52 * mm, usable_w - 88 * mm],
            styles,
        )
    )

    # Section 2: Download & SHA-256 Verification
    story.append(Spacer(1, 3 * mm))
    story.append(section_heading("02", "Download & Verify SHA-256 Integrity", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            f"Download <b>ArthERP_Pro_Setup.exe</b> ({meta['size_mb']}, {meta['size_bytes']:,} bytes) from the official "
            "release portal, then run this command in Windows PowerShell to confirm file authenticity:",
            styles["body"],
        )
    )
    story.append(
        Paragraph(
            f"(Get-FileHash .\\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower()<br/>"
            f"# Official v{meta['version']} SHA-256:<br/>"
            f"{meta['sha256']}",
            styles["mono"],
        )
    )

    # Section 3: Installation Steps
    story.append(section_heading("03", "Step-by-Step Installation & First Launch", styles, usable_w))
    story.append(Spacer(1, 2 * mm))
    for item in [
        "• <b>Step 1 — Run Installer:</b> Double-click <b>ArthERP_Pro_Setup.exe</b>. If Windows SmartScreen appears, click <b>More info → Run anyway</b> (after confirming the SHA-256 hash above).",
        "• <b>Step 2 — Complete Wizard:</b> Follow the wizard and click <b>Install</b>. Installs cleanly to <b>%LOCALAPPDATA%\\Programs\\ArthERP_Pro</b> with a Desktop shortcut.",
        "• <b>Step 3 — Optional Demo Practice:</b> Click <b>Try Demo Shop</b> on the login screen to test a 7-day sample retail dataset safely.",
        "• <b>Step 4 — Live Business Profile (30-Day Full Trial):</b> Press <b>F10</b> (Settings &amp; Profile), enter Trade Name, Legal Name, State Code, Taxation Scheme (Regular/Composition/Unregistered), GSTIN, 10-digit Mobile (+91), Bank/IFSC &amp; UPI ID.",
        "• <b>Step 5 — Branding &amp; Safety:</b> Upload Firm Logo (max 1.0 MB, 300×120px) &amp; Signature (max 500 KB, 300×150px), click <b>Save Business Profile</b>, then immediately save your <b>32-char AES-256 Recovery Key</b> under <b>Backups &amp; Security</b>.",
        "• <b>Step 6 — Issue First Bill:</b> Press <b>F2</b> (POS Billing Counter), scan a barcode or search (&lt;20ms), choose print format (<b>80mm | 58mm | A4 | A5</b>), and press <b>F12</b> (Save &amp; Silent Print).",
    ]:
        story.append(Paragraph(item, styles["bullet"]))

    # Section 4: Safe Upgrades
    story.append(Spacer(1, 2.5 * mm))
    story.append(
        KeepTogether(
            [
                section_heading("04", f"Upgrading Safely from v{meta['min_upgrade_version']}+ to v{meta['version']}", styles, usable_w),
                Spacer(1, 2 * mm),
                CalloutBox(
                    usable_w,
                    "Zero-Data-Loss In-Place Upgrades with Automatic Pre-Migration Backup",
                    f"Close ArthERP Pro completely, then run <b>ArthERP_Pro_Setup.exe (v{meta['version']})</b>. "
                    "Your existing database, license, and backups remain untouched. On first launch, ArthERP Pro "
                    "automatically creates an encrypted <b>Pre-Migration Backup</b> before updating database schemas "
                    "(Schema v3 Double-Entry Accounting &amp; HSN/SAC FTS5) and refreshes theme caches automatically.",
                    bg=PEACOCK_LIGHT,
                    accent=PEACOCK,
                    title_color=NAVY,
                    styles=styles,
                ),
            ]
        )
    )

    # Section 5: Troubleshooting Matrix
    story.append(Spacer(1, 3 * mm))
    story.append(
        KeepTogether(
            [
                section_heading("05", "Troubleshooting & Quick Fixes", styles, usable_w),
                Spacer(1, 2.5 * mm),
                styled_table(
                    ["Symptom", "Recommended Solution"],
                    [
                        [
                            "<b>SmartScreen blocks installer</b>",
                            "Verify the official SHA-256 hash above, then click <b>More info → Run anyway</b>.",
                        ],
                        [
                            "<b>Antivirus false positive</b>",
                            "Add an exclusion for <b>%LOCALAPPDATA%\\Programs\\ArthERP_Pro</b> after confirming the SHA-256 checksum.",
                        ],
                        [
                            "<b>UPI QR not displaying on bill</b>",
                            "Verify your valid UPI ID (e.g. <b>shop@upi</b>) is saved under <b>F10 → Business Profile &amp; Themes</b> and UPI payment mode is selected.",
                        ],
                        [
                            "<b>Thermal receipt clips / wraps</b>",
                            "Match paper width (<b>80mm</b> 48-col vs <b>58mm</b> 32-col) in <b>F10 → Printers</b> and run the calibration test ruler.",
                        ],
                        [
                            "<b>Logo / Signature rejected</b>",
                            "Keep Logo <b>&lt;= 1.0 MB</b> (300×120px) and Signature <b>&lt;= 500 KB</b> (300×150px) in PNG or JPG format.",
                        ],
                        [
                            "<b>New PC data recovery</b>",
                            "Install ArthERP Pro, click <b>Restore from Backup</b>, pick your latest <b>*.arthbak</b> file &amp; enter your 32-char AES-256 Recovery Key.",
                        ],
                    ],
                    [48 * mm, usable_w - 48 * mm],
                    styles,
                ),
            ]
        )
    )

    # Section 6: Technician Reference Paths & Support Checklist
    story.append(Spacer(1, 4 * mm))
    story.append(
        KeepTogether(
            [
                section_heading("06", "Key Windows Paths &amp; Pre-Support Checklist", styles, usable_w),
                Spacer(1, 2.5 * mm),
                styled_table(
                    ["Item", "Default Location / Value"],
                    [
                        ["<b>Program Install Folder</b>", "%LOCALAPPDATA%\\Programs\\ArthERP_Pro"],
                        ["<b>Encrypted Daily Backups</b>", "%LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak (AES-256)"],
                        ["<b>Demo Sandbox Database</b>", "artherp_demo.db (isolated 7-day sample retail dataset)"],
                        ["<b>Dynamic UPI QR Engine</b>", "Built-in offline NPCI upi://pay QR generator (invoices & F11 display)"],
                        ["<b>Official Release Portal</b>", "https://github.com/Shashikant994/artherp-pro-releases"],
                    ],
                    [48 * mm, usable_w - 48 * mm],
                    styles,
                ),
                Spacer(1, 3.5 * mm),
                CalloutBox(
                    usable_w,
                    f"Support &amp; Licensing — {PUBLISHER}",
                    "Keep your <b>Machine ID</b> (Settings F10 → Licensing &amp; Updates) and current ArthERP Pro "
                    f"version (<b>v{meta['version']}</b>) handy. Reach us directly on WhatsApp: <b>{WHATSAPP_DISPLAY}</b> "
                    f"or Email: <b>{SUPPORT_EMAIL}</b>. Never share your 32-character AES-256 Recovery Key or .lic file in public forums.",
                    bg=SAPPHIRE_LIGHT,
                    accent=SAPPHIRE,
                    title_color=NAVY,
                    styles=styles,
                ),
            ]
        )
    )

    doc.build(
        story,
        onFirstPage=make_page_chrome("Installation & Setup Guide", meta["version"]),
        onLaterPages=make_page_chrome("Installation & Setup Guide", meta["version"]),
    )
    return out_path


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sans, sans_b, mono = register_fonts()
    styles = make_styles(sans, sans_b, mono)
    meta = load_meta()

    outputs = [
        build_shortcuts_card(meta, styles),
        build_client_quickstart(meta, styles),
        build_install_guide(meta, styles),
    ]
    for path in outputs:
        print(f"Generated: {path.relative_to(REPO_ROOT)} ({path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
