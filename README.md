<div align="center">

<p>
  <img src="./docs/assets/brand-logo.png" alt="ArthERP Pro — Smart Billing, Smarter Growth" width="380" />
</p>

# ArthERP Pro `v4.9.0`: Smart Billing, Smarter Growth

**ArthERP Pro** by **Arth Info Solutions**: *Smart Billing, Smarter Growth*. Offline-first Windows POS billing, Indian GST &amp; Jan 2027 E-Way Bill compliance, bulk &amp; multi-godown dispatch, double-entry accounting, and dynamic NPCI UPI QR built for Indian retail stores, supermarkets, hardware outlets, apparel shops, electricals, books, and wholesalers, backed by offline signed license keys per PC and annual AMC support from Arth Info Solutions.

[![Version](https://img.shields.io/badge/Version-4.9.0-1D4ED8?style=for-the-badge)](./CHANGELOG.md)
[![Windows](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20(64--bit)-0F172A?style=for-the-badge)](./INSTALL_GUIDE.md)
[![Installer](https://img.shields.io/badge/Installer-25.98%20MiB%20NSIS%20LZMA-0F766E?style=for-the-badge)](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.9.0/ArthERP_Pro_Setup.exe)
[![Database](https://img.shields.io/badge/Engine-SQLite%20WAL%20%7C%2050K%2B%20SKUs-0284C7?style=for-the-badge)](#core-capabilities)
[![Security](https://img.shields.io/badge/Security-AES--256%20%7C%20SHA--256-D97706?style=for-the-badge)](./SECURITY.md)

[Book Free Demo on WhatsApp](https://wa.me/919839700750?text=Hello%20Arth%20Info%20Solutions%2C%20I%20would%20like%20to%20book%20a%20free%20live%20demo%20of%20ArthERP%20Pro.) · [Download Setup (`v4.9.0`)](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.9.0/ArthERP_Pro_Setup.exe) · [Installation Guide](./INSTALL_GUIDE.md) · [Client Quick Start](./Client_QuickStart.md) · [Changelog](./CHANGELOG.md) · [Printable PDFs](./docs/pdf/) · [Release Portal](./docs/index.html)

</div>

---

## Latest Release (`v4.9.0`, 2027-01-02)

| Artifact | Details |
| :--- | :--- |
| **Windows Installer** | [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.9.0/ArthERP_Pro_Setup.exe) |
| **Package Format** | Slim NSIS Solid LZMA (`27.25 MB` / `25.98 MiB` · `27,245,838` bytes) |
| **Minimum Upgrade From** | `v2.0.0` (automatic pre-migration AES-256 backup included) |
| **Update Manifest** | [`version.json`](./version.json) (synced with [`releases/version.json`](./releases/version.json) &amp; [`docs/version.json`](./docs/version.json)) |
| **SHA-256 Checksum** | `4426a718e7ce9e619f078dbb2413aaa38f02d6644db523ca4163beea75fdbf32` |
| **Support policy** | v4.9.x actively supported and recommended; v4.8.x previous supported release; v4.7.x and earlier legacy / unsupported. |

### Verify Installer Integrity (Windows PowerShell)

Before running the installer on your billing PC, verify the downloaded file hash matches the official release manifest:

```powershell
(Get-FileHash .\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "4426a718e7ce9e619f078dbb2413aaa38f02d6644db523ca4163beea75fdbf32"
```

> Expected output: **`True`**. See [`SECURITY.md`](./SECURITY.md) for our cryptographic integrity and offline privacy guarantees.

---

## Core Capabilities

| Module | What You Get Out of the Box |
| :--- | :--- |
| **High-Speed POS Billing (`F2`)** | Sub-20ms FTS5 item &amp; barcode lookup across 50,000+ SKUs, inline `+/-` quantity steppers, dual discounts, promotional schemes (`10+1` / `5+1` / `2+1`), Undo toast, draft cart crash recovery, and silent receipt printing. |
| **Dynamic NPCI UPI QR & Split Payments** | Dynamic NPCI `upi://pay` QR generation right on the counter invoice &amp; `F11` customer display, plus instant Cash/UPI/Card split checkout and automated Khata &amp; Daybook postings. |
| **Indian GST & Jan 2027 E-Way Bill Center (`F5`)** | Regular, Composition &amp; Unregistered schemes, Decimal GSTR-1 &amp; GSTR-3B summaries, GSTR-2B reconciliation, **12/14-digit Individual &amp; 10/11-digit Consolidated E-Way Bills stored/exported strictly as TEXT**, and an updatable HSN/SAC FTS5 directory. |
| **Double-Entry Accounting & Auditor Mode (`F6`)** | Schema v3 double-entry engine with Chart of Accounts, balanced Journal Entries, Shadow Posting, Khata-vs-AR parity, Trial Balance, Trading &amp; P&amp;L, Balance Sheet, 5-check Reconciliation Dashboard, and 1-click Auditor Mode CSV export. |
| **Khata, Vasooli & Cheque Kiosk (`F4` / `F9`)** | Customer &amp; supplier ledgers, overdue aging buckets (`>15` / `>30` days), WhatsApp Vasooli queue, and calibrated **CTS-2010 Bank Cheque Printing Kiosk** with Indian Rupee words, X/Y mm offsets &amp; 1-click Bounced/Cancelled reversal. |
| **Flexible Printing & 2nd Display (`F8` / `F11`)** | 80mm/58mm Thermal receipts (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta), A4 Classic/Modern &amp; A5 Portrait Smart Adaptive laser templates (Color &amp; pure B&amp;W), plus dual-monitor customer-facing cart &amp; QR display. |
| **7-Day Interactive Demo Shop** | Explore ArthERP Pro safely via **Try Demo Shop** (`artherp_demo.db`) pre-loaded with 7 days of sample GST bills, inventory items, parties, purchases, expenses, and cheques without touching your real books. |
| **Offline-First Security & OneDrive Auto-Backup** | Zero mandatory cloud lock-in, offline signed license keys per PC, automated local **AES-256** encrypted backups (`*.arthbak`), and optional scheduled/exit **OneDrive Auto-Backup** (`<OneDrive>\ArthERP_Pro_Backups\`). |
| **Bulk / Wholesale & Dispatch (Multi-Godown Ready) (`F2` / `F3` / `F7`)** | Built-in `MT ↔ 50kg Bag` (`1 MT = 20 Bags`) dual-UOM stock conversion, optional `Vehicle No.`, `Delivery Site`, `Freight/Hamali` &amp; `E-Way Bill` print fields, live POS Credit Limit warnings, and optional `Main + up to 2 Godowns` stock tracking. |

---

## Essential Keyboard Shortcuts (`F1`–`F12`)

ArthERP Pro is engineered for rapid, 100% mouse-free retail counter operation. Print the 1-page [**POS Shortcuts Counter Card (PDF)**](./docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf) and place it next to your billing monitor.

| Key | Screen / Action | Highlights |
| :---: | :--- | :--- |
| **`F1`** | **Dashboard** | Live daily counter bikri KPIs, `Today \| 7D \| 30D` trend sparklines &amp; galla/cashflow summary |
| **`F2`** | **Billing & POS Counter** | Barcode scan, `<20ms` FTS5 lookup, dual discounts, schemes (`10+1`/`5+1`/`2+1`), Undo toast &amp; checkout |
| **`F3`** | **Inventory Master** | Virtual 60 FPS `QTableView`, MRP/GST/stock levels, HSN/SAC picker &amp; barcode label printing |
| **`F4`** | **Khata & Party Ledger** | Customer/supplier accounts, overdue aging analysis &amp; WhatsApp Vasooli queue (`>15` / `>30` days) |
| **`F5`** | **GST Statutory Center** | GSTR-1, GSTR-3B summary, GSTR-2B purchase import, E-Way Bill register &amp; HSN/SAC directory |
| **`F6`** | **Reports & Financial P&L** | Daybook drill-down, Trial Balance, P&amp;L, Balance Sheet, Dead Stock &amp; Auditor Mode CSV |
| **`F7`** | **Purchases & Inward** | Supplier purchase bill entry, FIFO COGS tracking &amp; automated GSTR-2B reconciliation |
| **`F8`** | **Reprint & Bill History** | Instant Thermal (`80mm`/`58mm`) or Laser (`A4`/`A5`) invoice reprint studio |
| **`F9`** | **Receive Payment / Vasooli** | Collect customer credit balances, record vouchers &amp; manage cheque entries |
| **`F10`** | **Settings & Integrations** | Clean 5-tab settings (Business Profile, Invoice Series, Godowns, AES-256 Backup &amp; Security, License &amp; Support) |
| **`F11`** | **Customer 2nd Display** | Toggle customer-facing dual monitor live cart, savings banner &amp; dynamic UPI QR |
| **`F12`** | **Save & Silent Print** | Complete POS checkout, print receipt silently &amp; open cash drawer |

---

## System Requirements

| Component | Minimum | Recommended (Busy Counters) |
| :--- | :--- | :--- |
| **Operating System** | Windows 10 (64-bit) | Windows 10 / 11 (64-bit, updated) |
| **Processor** | Dual-core x64 CPU (2.0 GHz+) | Quad-core Intel i3 / Ryzen 3 or higher |
| **Memory (RAM)** | 4 GB RAM | 8 GB RAM |
| **Storage** | 250 MB free disk space | 1 GB+ SSD (for daily AES-256 backups) |
| **Display** | `1366 × 768` | `1920 × 1080` (+ optional 2nd customer monitor) |
| **Peripherals** | Any USB barcode scanner / Windows printer | 80mm/58mm Thermal + A4 Laser |

---

## Documentation & Printable Guides

| Guide | Markdown | Printable Branded PDF | Best For |
| :--- | :---: | :---: | :--- |
| **Installation & Setup Guide** | [`INSTALL_GUIDE.md`](./INSTALL_GUIDE.md) | [`ArthERP_Pro_Install_Guide.pdf`](./docs/pdf/ArthERP_Pro_Install_Guide.pdf) | First-time Windows install, SHA-256 verify, upgrades &amp; troubleshooting |
| **Client Quick Start Handbook** | [`Client_QuickStart.md`](./Client_QuickStart.md) | [`ArthERP_Pro_Client_QuickStart.pdf`](./docs/pdf/ArthERP_Pro_Client_QuickStart.pdf) | Counter staff onboarding, Dynamic UPI QR, 2nd display, licensing &amp; backup recovery |
| **1-Page POS Shortcuts Card** | `-` | [`ArthERP_Pro_POS_Shortcuts_Card.pdf`](./docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf) | Printing &amp; laminating right beside the retail counter monitor |
| **Sample GST Invoice (PDF)** | `-` | [`ArthERP_Pro_Sample_Invoice.pdf`](./docs/pdf/ArthERP_Pro_Sample_Invoice.pdf) | 1-page A5 Tax Invoice printed from the built-in Demo Shop with NPCI UPI QR |
| **Changelog & Release Notes** | [`CHANGELOG.md`](./CHANGELOG.md) | `-` | Full version history through `v4.9.0` |
| **Security & Privacy Policy** | [`SECURITY.md`](./SECURITY.md) | `-` | SHA-256 verification, AES-256 backups, offline licensing &amp; disclosure |
| **Interactive Web Portal** | [`docs/index.html`](./docs/index.html) | `-` | Bilingual (English / हिन्दी) download &amp; documentation portal |

> **Historical Release Asset Note:** Releases prior to `v4.4.0` (`v4.1.0` and `v4.3.1`) remain verified via immutable 40-character commit-pinned `raw.githubusercontent.com` URLs in [`releases/HISTORICAL_RELEASES.json`](./releases/HISTORICAL_RELEASES.json); starting in `v4.4.0`, all installer assets are hosted on GitHub Releases.

---

## Support & Licensing: Arth Info Solutions

- **WhatsApp Activation, Demo & Support:** [`+91-9839700750`](https://wa.me/919839700750)
- **Email Support:** [support.arthinfo@gmail.com](mailto:support.arthinfo@gmail.com)
- **Official Releases:** [https://github.com/Shashikant994/artherp-pro-releases](https://github.com/Shashikant994/artherp-pro-releases)

---

<div align="center">
  <sub>Made with ❤️ for Indian Businesses. • © 2026 <strong>Arth Info Solutions</strong> · Smart Billing, Smarter Growth · <a href="./SECURITY.md">Security</a> · <a href="./CHANGELOG.md">Release History</a></sub>
</div>
