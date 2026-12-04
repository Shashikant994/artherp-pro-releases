# 🛍️ ArthERP Pro v3.1.0 — Smart Retail Billing & GST Suite

[![Version](https://img.shields.io/badge/Version-3.1.0-0EA5E9.svg)](https://github.com/Shashikant994/artherp-pro-releases/releases)
[![Python 3.14](https://img.shields.io/badge/Python-3.14-blue.svg)](https://www.python.org/)
[![PySide6](https://img.shields.io/badge/GUI-PySide6%20Qt6-teal.svg)](https://www.qt.io/)
[![Database](https://img.shields.io/badge/Database-SQLite%20WAL%20(50K%20SKU)-emerald.svg)](https://sqlite.org/)
[![Security](https://img.shields.io/badge/Crypto-Ed25519%20%7C%20AES--256-gold.svg)](https://cryptography.io/)

ArthERP Pro is an offline-first, high-speed retail billing and Indian GST statutory management suite. Built for Indian general retail, supermarkets, hardware, apparel, electricals, and distribution counters.

---

## 📦 Latest Release (`v3.1.0`)

- **Installer:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/raw/main/releases/ArthERP_Pro_Setup.exe) (46.5 MB NSIS Solid LZMA)
- **SHA-256:** `7bfb6581d3816fcadd8cac7c12304fcd2b765e4f8bdce3c356edb0ae3970a2af`
- **Setup Instructions:** See [`INSTALL_GUIDE.md`](./INSTALL_GUIDE.md) and [`CHANGELOG.md`](./CHANGELOG.md).

---

## 📚 Documentation Split

For clean deployment and security separation, the documentation is partitioned into two dedicated guides:

1. **[`Client_QuickStart.md`](./Client_QuickStart.md)**:
   * End-user client guide bundled with client installers.
   * Covers 1-click installation, `F2` POS counter, thermal printer calibration, embedded Smart Soundbox voice controls, and New-PC Disaster Recovery Key instructions.
   * **Strictly excludes any publisher-only tools.**

2. **`Publisher_Guide.md`** *(internal publisher repository only)*:
   * Private internal administrator manual for the software publisher / master distributor.
   * Covers `ArthERP_License_Issuer.exe`, Ed25519 root private key management, Generation-1 license issuance, locked-expiry hardware transfers, and support segment resets.

---

## ⚡ Core Keyboard Shortcuts (F1–F12)

| Key | View / Action |
|:---:|:---|
| **`F1`** | **Executive Overview** — Live daily counter metrics, sparklines & cashflow health |
| **`F2`** | **Billing & POS Counter** — Dual discounts, schemes (10+1 / 5+1 / 2+1), weighing scale & checkout |
| **`F3`** | **Inventory Master** — Virtual 60 FPS QTableView, instant FTS5 search & barcode printing |
| **`F4`** | **Khata & Ledgers** — Overdue aging analysis, WhatsApp Vasooli queue (>15 / >30 days) |
| **`F5`** | **GST Statutory Center** — GSTR-1, GSTR-3B summary & GSTR-2B purchase import dialog |
| **`F6`** | **Reports & Financial P&L** — Daybook, stock registers, trading account & balance sheet |
| **`F7`** | **Purchases & Inward** — Supplier bill inward & automated GSTR-2B reconciliation |
| **`F8`** | **Reprint & Past Bills** — Instant thermal (80mm/58mm) or laser (A4/A5) reprint studio |
| **`F9`** | **Receive Payment / Vasooli** — Collect customer balance & record vouchers |
| **`F10`** | **Settings & Integrations** — Business profile, GSTIN, UPI gateway, printers & Soundbox |
| **`F11`** | **Customer 2nd Display** — Dual monitor customer-facing cart, grand total & QR screen |
| **`F12`** | **Save & Silent Print** — Instant checkout and silent thermal receipt printing |

---

## 🎨 Royal Morpankh Theme (Peacock Edition)

ArthERP Pro features the **Royal Morpankh Signature Palette** (Daytime crisp `#F4F7FA` canvas, `#0B253A` deep navy sidebar, and `#0EA5E9` sapphire accents; Dark `#08121E` canvas, `#0F1E2E` surface cards, and `#38BDF8` sapphire plume highlights) with strict WCAG AA/AAA (`>=4.5:1`) contrast adherence across all dialogs, tables, and buttons.
