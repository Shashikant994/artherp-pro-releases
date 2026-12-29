<div align="center">

<p>
  <img src="./assets/brand-logo.png" alt="ArthERP Pro — Smart Billing, Smarter Growth" width="380" />
</p>

# ArthERP Pro `v4.5.0` — Smart Billing Smarter Growth

**ArthERP Pro** by **Arth Info Solutions** — *Smart Billing Smarter Growth*. An offline-first, high-speed retail POS, Indian GST compliance, bulk &amp; multi-godown dispatch, double-entry accounting &amp; Smart Soundbox ERP built for Indian general retail, supermarkets, wholesale distributors, hardware, apparel, electricals &amp; books — paired with the publisher-only **Arth License Issuer** companion for Ed25519 licensing and AMC upgrades.

[![Version](https://img.shields.io/badge/Version-4.5.0-0EA5E9?style=for-the-badge)](./CHANGELOG.md)
[![Windows](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20(64--bit)-0B253A?style=for-the-badge)](./INSTALL_GUIDE.md)
[![Installer](https://img.shields.io/badge/Installer-27.93%20MB%20NSIS%20LZMA-0F766E?style=for-the-badge)](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.5.0/ArthERP_Pro_Setup.exe)
[![Database](https://img.shields.io/badge/Engine-SQLite%20WAL%20%7C%2050K%2B%20SKUs-14B8A6?style=for-the-badge)](#core-capabilities)
[![Security](https://img.shields.io/badge/Crypto-Ed25519%20%7C%20AES--256-D97706?style=for-the-badge)](./SECURITY.md)

[Download Setup (`v4.5.0`)](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.5.0/ArthERP_Pro_Setup.exe) · [Installation Guide](./INSTALL_GUIDE.md) · [Client Quick Start](./Client_QuickStart.md) · [Changelog](./CHANGELOG.md) · [Printable PDFs](./docs/pdf/) · [Release Portal](./docs/index.html)

</div>

---

## Latest Release (`v4.5.0` — 2026-12-29)

| Artifact | Details |
| :--- | :--- |
| **Windows Installer** | [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.5.0/ArthERP_Pro_Setup.exe) |
| **Package Format** | Slim NSIS Solid LZMA (`29.29 MB` / `27.93 MiB` · `29,289,694` bytes) |
| **Minimum Upgrade From** | `v2.0.0` (automatic pre-migration AES-256 backup included) |
| **Update Manifest** | [`version.json`](./version.json) (synced with [`releases/version.json`](./releases/version.json)) |
| **SHA-256 Checksum** | `6cd896ea2111a48931ee8fe1371cc4361d4be66ac6b8cd21c27fd487a7195d23` |
| **Support policy** | v4.5.x actively supported and recommended; v4.4.x previous supported release; v4.3.x and earlier legacy / unsupported. |

### Verify Installer Integrity (Windows PowerShell)

Before running the installer on your billing PC, verify the downloaded file hash matches the official release manifest:

```powershell
(Get-FileHash .\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "6cd896ea2111a48931ee8fe1371cc4361d4be66ac6b8cd21c27fd487a7195d23"
```

> Expected output: **`True`**. See [`SECURITY.md`](./SECURITY.md) for our cryptographic integrity and offline privacy guarantees.

---

## Core Capabilities

| Module | What You Get Out of the Box |
| :--- | :--- |
| **High-Speed POS Billing (`F2`)** | Sub-20ms FTS5 item & barcode lookup across 50,000+ SKUs, inline `+/-` quantity steppers, dual discounts, promotional schemes (`10+1` / `5+1` / `2+1`), weighing scale support, draft cart crash recovery, and silent receipt printing. |
| **Smart Soundbox & Dynamic UPI QR** | Dynamic NPCI `upi://pay` QR generation right on the counter invoice & `F11` customer display, plus Hindi/English neural voice announcements (with offline Windows SAPI fallback) and personalized shop greetings. |
| **Indian GST & HSN/SAC Center (`F5`)** | Regular, Composition & Unregistered taxation schemes, GSTR-1 & GSTR-3B summaries, GSTR-2B purchase reconciliation, and an **updatable HSN/SAC FTS5 directory** (official JSON sync, CSV/JSON import, and Item Master searchable picker). |
| **Double-Entry Accounting & Auditor Mode (`F6`)** | Schema v3 double-entry engine with Chart of Accounts, balanced Journal Entries, Shadow Posting, Khata-vs-AR parity, Trial Balance, Trading & P&L, Balance Sheet, 5-check Reconciliation Dashboard, and 1-click Auditor Mode CSV export. |
| **Khata, Vasooli & Cheque Kiosk (`F4` / `F9`)** | Customer & supplier ledgers, overdue aging buckets (`>15` / `>30` days), WhatsApp Vasooli queue, and calibrated **CTS-2010 Bank Cheque Printing Kiosk** with Indian Rupee words, X/Y mm offsets & 1-click Bounced/Cancelled reversal. |
| **Flexible Printing & 2nd Display (`F8` / `F11`)** | 80mm/58mm Thermal receipts (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta), A4 Classic/Modern & A5 Portrait Smart Adaptive laser templates (Color & pure B&W), plus dual-monitor customer-facing cart & QR display. |
| **7-Day Interactive Demo Shop** | Explore ArthERP Pro safely via **Try Demo Shop** (`artherp_demo.db`) pre-loaded with 7 days of sample GST bills, inventory items, parties, purchases, expenses, and cheques — without touching your real books. |
| **Offline-First Security & OneDrive Auto-Backup** | Zero mandatory cloud lock-in, hardware-bound **Ed25519** digital licensing, automated local **AES-256** encrypted backups (`*.arthbak`), and optional scheduled/exit **OneDrive Auto-Backup** (`<OneDrive>\ArthERP_Pro_Backups\`). |
| **Bulk / Wholesale & Dispatch (Multi-Godown Ready) (`F2` / `F3` / `F7`)** | Built-in `MT ↔ 50kg Bag` (`1 MT = 20 Bags`) dual-UOM stock conversion, optional `Vehicle No.`, `Delivery Site`, `Freight/Hamali` print fields, live POS Credit Limit warnings, and optional `Main + up to 2 Godowns` stock tracking. |

---

## Essential Keyboard Shortcuts (`F1`–`F12`)

ArthERP Pro is engineered for rapid, 100% mouse-free retail counter operation. Print the 1-page [**POS Shortcuts Counter Card (PDF)**](./docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf) and place it next to your billing monitor.

| Key | Screen / Action | Highlights |
| :---: | :--- | :--- |
| **`F1`** | **Executive Overview** | Live daily counter KPIs, `Today \| 7D \| 30D` trend sparklines & cashflow health |
| **`F2`** | **Billing & POS Counter** | Barcode scan, `<20ms` FTS5 lookup, dual discounts, schemes (`10+1`/`5+1`/`2+1`), weighing scale & checkout |
| **`F3`** | **Inventory Master** | Virtual 60 FPS `QTableView`, MRP/GST/stock levels, HSN/SAC picker & barcode label printing |
| **`F4`** | **Khata & Party Ledger** | Customer/supplier accounts, overdue aging analysis & WhatsApp Vasooli queue (`>15` / `>30` days) |
| **`F5`** | **GST Statutory Center** | GSTR-1, GSTR-3B summary, GSTR-2B purchase import & updatable HSN/SAC FTS5 directory |
| **`F6`** | **Reports & Financial P&L** | Daybook drill-down, Trial Balance, P&L, Balance Sheet, Dead Stock & Auditor Mode CSV |
| **`F7`** | **Purchases & Inward** | Supplier purchase bill entry, FIFO COGS tracking & automated GSTR-2B reconciliation |
| **`F8`** | **Reprint & Bill History** | Instant Thermal (`80mm`/`58mm`) or Laser (`A4`/`A5`) invoice reprint studio |
| **`F9`** | **Receive Payment / Vasooli** | Collect customer credit balances, record vouchers & manage cheque entries |
| **`F10`** | **Settings & Integrations** | Business profile, GSTIN, UPI ID, printers, Smart Soundbox, backups & licensing |
| **`F11`** | **Customer 2nd Display** | Toggle customer-facing dual monitor live cart, savings banner & dynamic UPI QR |
| **`F12`** | **Save & Silent Print** | Complete POS checkout, print receipt silently & open cash drawer |

---

## System Requirements

| Component | Minimum | Recommended (Busy Counters) |
| :--- | :--- | :--- |
| **Operating System** | Windows 10 (64-bit) | Windows 10 / 11 (64-bit, updated) |
| **Processor** | Dual-core x64 CPU (2.0 GHz+) | Quad-core Intel i3 / Ryzen 3 or higher |
| **Memory (RAM)** | 4 GB RAM | 8 GB RAM |
| **Storage** | 250 MB free disk space | 1 GB+ SSD (for daily AES-256 backups) |
| **Display** | `1366 × 768` | `1920 × 1080` (+ optional 2nd customer monitor) |
| **Peripherals** | Any USB barcode scanner / Windows printer | 80mm/58mm Thermal + A4 Laser + Counter speaker |

---

## Documentation & Printable Guides

For clean deployment and strict security separation, this public repository contains **client-facing documentation only** (internal publisher/licensing manuals are maintained privately outside this repository).

| Guide | Markdown | Printable Branded PDF | Best For |
| :--- | :---: | :---: | :--- |
| **Installation & Setup Guide** | [`INSTALL_GUIDE.md`](./INSTALL_GUIDE.md) | [`ArthERP_Pro_Install_Guide.pdf`](./docs/pdf/ArthERP_Pro_Install_Guide.pdf) | First-time Windows install, SHA-256 verify, upgrades & troubleshooting |
| **Client Quick Start Handbook** | [`Client_QuickStart.md`](./Client_QuickStart.md) | [`ArthERP_Pro_Client_QuickStart.pdf`](./docs/pdf/ArthERP_Pro_Client_QuickStart.pdf) | Counter staff onboarding, Soundbox, 2nd display, licensing & backup recovery |
| **1-Page POS Shortcuts Card** | — | [`ArthERP_Pro_POS_Shortcuts_Card.pdf`](./docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf) | Printing & laminating right beside the retail counter monitor |
| **Changelog & Release Notes** | [`CHANGELOG.md`](./CHANGELOG.md) | — | Full version history from `v2.4.0` through `v4.5.0` |
| **Security & Privacy Policy** | [`SECURITY.md`](./SECURITY.md) | — | Ed25519 licensing, AES-256 backups, checksum verification & disclosure |
| **Interactive Web Portal** | [`docs/index.html`](./docs/index.html) | — | Bilingual (English / हिंदी) download & documentation portal (GitHub Pages ready) |

---

## Peacock Feather Design System (Peacock Edition)

ArthERP Pro v4.5.0 ships with unified design tokens (`SPACE_*`, `TYPE_SCALE`, `RADIUS_CARD`) across 6 WCAG 2.1 AA theme palettes led by the **Peacock Feather Signature Theme**:

- **Daytime Light Mode:** Crisp `#F4F7FA` canvas, `#0B253A` deep navy navigation shell, `#0F766E` peacock teal & `#0EA5E9` sapphire accents.
- **Shift-Ready Dark Mode:** `#08121E` canvas, `#0F1E2E` elevated surface cards, and `#38BDF8` sapphire plume highlights engineered to reduce eye strain during long retail billing shifts.
- **Accessibility Guaranteed:** Strict **WCAG AA (`>= 4.5:1`)** contrast enforcement via `ensure_contrast()`, bundled typography (`Plus Jakarta Sans`, `Inter`, `DM Sans`, `JetBrains Mono`, `IBM Plex Mono`, `Noto Sans Devanagari`), and crisp `1.75px` Lucide SVG icons.

---

## Support & Licensing — Arth Info Solutions

- **WhatsApp Activation & Support:** [`+91-9839700750`](https://wa.me/919839700750)
- **Email Support:** [support.arthinfo@gmail.com](mailto:support.arthinfo@gmail.com)
- **Official Releases:** [https://github.com/Shashikant994/artherp-pro-releases](https://github.com/Shashikant994/artherp-pro-releases)

---

<div align="center">
  <sub>Made with ❤️ for Indian Businesses. • © 2026 <strong>Arth Info Solutions</strong> · <a href="./SECURITY.md">Security</a> · <a href="./CHANGELOG.md">Release History</a></sub>
</div>
