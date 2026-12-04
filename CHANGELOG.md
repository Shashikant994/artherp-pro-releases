# ArthERP Pro — Changelog & Release Notes

All notable changes, features, and fixes for ArthERP Pro are documented here.

---

## [v3.1.0] — 2026-12-04

### Installer, Contrast & Release Polish
- **Slim NSIS Solid LZMA Installer:** Built a compact 46.5 MB (`48,760,178` bytes) installer with `DisplayVersion 3.1.0` and zero legacy `2.4.0` strings.
- **WCAG AA Contrast & Design Tokens:** Enforced `>=4.5:1` contrast across all 8 theme palettes via `ensure_contrast()`, crisp Lucide `1.75px` Ghost buttons, MIT Fluent-Blue contrast & design tokens, and fixed Segmented Pill Light/Dark contrast.
- **Updatable HSN/SAC FTS5 Directory:** Added official JSON sync, CSV/JSON import, and an Item Master searchable HSN/SAC picker.
- **Stability, Demo Mode & Login UI:** Fixed `PurchasesView.open_record_purchase_dialog` (`NameError`), added SAPI offline fallback for Soundbox Voice Test, upgraded the 7-day Demo Mode dataset, and introduced the `760x480` Peacock Feather Split Login Card.

---

## [v3.0.2] — 2026-12-03

### Fixes, Demo Mode & HSN/SAC Directory
- **Critical Stability & Demo Mode:** Fixed `PurchasesView.open_record_purchase_dialog` (`NameError`), hardened ArthPay Soundbox Voice Test with safe SAPI offline fallback, and upgraded `Try Demo Shop` (`artherp_demo.db`) with rich 7-day sample data (10 items, 5 parties, 2 purchases, 7 GST bills, 2 expenses, 2 cheques).
- **Updatable HSN/SAC FTS5 Directory:** Added `hsn_sac_master` SQLite FTS5 directory seeded with Indian HSN/SAC codes, `HSN/SAC Directory` tab in GST Center (Official JSON update, CSV/JSON import, manual rate + effective date), and searchable HSN lookup in Add/Edit Item.
- **WCAG >=4.5:1 Contrast & UI Polish:** Enforced `>=4.5:1` contrast across all 8 palettes, bordered `18x18` checkboxes, uniform `38px` toolbars, pure English UI labels, `680px` Full Party Master dialog, clean Settings Business/Logo/Recovery layout, and `760x480` Peacock Feather Split Login Card.

---

## [v3.0.1] — 2026-12-03

### UI & Layout Overhaul (Peacock Feather 3.0)
- **Shell & Theme Polish:** `14px` card radius, `1px` hairline borders, `38px` inputs, animated `PillToggleSwitch`, `42px` tabular `QTableView`/`QTableWidget` rows, and automatic QSS cache invalidation on version bumps.
- **POS Billing & Overview:** Inline `+/-` cart quantity stepper (preserving fractional quantities), `80mm | 58mm | A4 | A5` printer format pills synced with print templates, and Overview `Today | 7D | 30D` trend chart alignment.
- **Module Views & Drawers:** Consistent `style_numeric_table` styling across Inventory, Khata, Purchases, Reports, and GST, working catalog filters in Inventory, and `SlideOverDrawer` status extraction & party-change reset.

---

## [v3.0.0] — 2026-12-03

### Accounting, Inventory & Reliability
- **Double-Entry Accounting Engine (Schema v3):** Full Chart of Accounts, balanced Journal Entries, Shadow Posting, and Khata-vs-Accounts Receivable parity.
- **Financial Reports & Auditor Mode:** Added Trial Balance, Balance Sheet, Daybook drill-down, Account Ledger, 5-check Reconciliation Dashboard, and Auditor Mode CSV export.
- **Repository & Service Architecture:** Extracted all UI SQL into typed Repository & Service layers with automated Pre-Migration encrypted backups and Dual-Key Ed25519 licensing.

### Bank Cheque Printing Kiosk & UI
- **CTS-2010 Bank Cheque Printing Kiosk:** Added calibrated CTS-2010 cheque printing templates, X/Y mm offsets, Indian Rupee words conversion, automatic Khata deduction on cheque date, and 1-click Bounced/Cancelled reversal.
- **Peacock Feather Theme & Bundled Typography:** Default Light/Dark Peacock Feather palette with bundled `.ttf` fonts (`Plus Jakarta Sans`, `Inter`, `DM Sans`, `JetBrains Mono`, `IBM Plex Mono`, `Noto Sans Devanagari`) and `lucide` SVG icons.

---

## [v2.4.2] — 2026-11-26

### 🦚 UI & Visual Refresh
- **Restored Peacock Feather Theme:** Re-introduced the signature Peacock Teal palette (`#0F766E`, `#0D9488`, `#14B8A6`) for both Dark and Light modes. Completely eliminates eye fatigue during continuous billing shifts.
- **Creative Note Boxes:** Introduced `CreativeNoteBox` callouts with accent left borders and subtle glow across Firm Settings, Document Scheme guides, and GST return dashboards.

### ⚙️ Firm Settings & Validation
- **10-Digit Mobile Number Validation:** Enforced strict 10-digit limit with permanent `+91` prefix badge. Automatically strips leading formatting upon database retrieval.
- **Logo & Signature Upload Limits:** Added strict file size validation (Max 1.0 MB for Firm Logo, Max 500 KB for Authorised Signature) with helpful dimension guidelines (300×120px / 300×150px) to prevent slow invoice rendering and bulky database backups.

### 💳 ArthPay Integration (Laravel 12 UPI Gateway)
- **Midnight Collection Rollover:** Automatic daily reset for multi-account UPI rotation without cron dependency.
- **Zero-Friction Access:** Persistent 1-year device authentication cookie eliminating daily login/PIN friction for counter operators.
- **Redesigned Checkout & Dashboard:** Modern high-conversion UPI checkout with dynamic QR, 1-click UPI ID copy, mobile app deep-links (GPay, PhonePe, Paytm, BHIM), and real-time order filtering.

### 🧪 Test Verification
- All 46 automated unit tests passing 100% (0 errors, 0 failures).

---

## [v2.4.0] — 2026-11-19
- Introduced A5 Portrait Smart Adaptive template (1 page for <=12 items, 2 pages for 13–26 items).
- Added Dual Printing Modes (Full Color & Laser-Safe Pure B&W).
- Implemented FIFO COGS calculation, indirect expenses tracking, and annual FY Closing wizard.
- Integrated draft cart crash recovery and AES-256 encrypted auto-backups.
