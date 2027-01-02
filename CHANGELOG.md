# ArthERP Pro — Changelog & Release Notes

All notable changes, enhancements, and fixes for **ArthERP Pro** are documented here.
This changelog follows structured release categories (**Added**, **Changed**, **Fixed**, **Security**).

---

## [v4.9.0] — 2027-01-02

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.9.0/ArthERP_Pro_Setup.exe) · **Size:** `27.25 MB` (`27,245,838` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `4426a718e7ce9e619f078dbb2413aaa38f02d6644db523ca4163beea75fdbf32`
> **Support policy:** v4.9.x actively supported and recommended; v4.8.x previous supported release; v4.7.x and earlier legacy / unsupported.

### Added, Hardened & Refined
- **GSTR-1 NIC JSON & Uniform `Decimal` Math:** Added `b2cl`, `cdnr`, and `cdnur` sections to `nic_json` output and standardized `Decimal` `ROUND_HALF_UP` rounding across billing, FIFO COGS caching, UOM conversions, and CMP-08 calculations.
- **Hardware Licensing & DB Integrity (`Schema v10`):** Introduced stable `MachineGuid` hardware fingerprinting (`v2`) with full backward compatibility for existing `v1` activations, explicit license error surfacing instead of silent fallback, nested transaction guards, and tax-bound SHA-256 hash chain `v2`.
- **Print Templates, CA & Counter Polish:** Replaced legacy print footer glyphs cleanly, fixed `80mm`/`58mm` thermal right-edge alignment, displayed `Paid` & `Balance Due` on partial-payment bills, showed real HSN codes on `A5` summaries, formatted print dates as `DD/MM/YYYY`, and wired FIFO invoice allocation into Wasooli settlements + COA opening balance journals.

---

## [v4.8.0] — 2026-12-31

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.8.0/ArthERP_Pro_Setup.exe) · **Size:** `27.97 MB` (`27,969,248` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `bb0c8076a8d025469bdb1c358587671d78b7aa93311aeab66ed28b74f986f620`
> **Support policy:** v4.8.x actively supported and recommended; v4.7.x previous supported release; v4.6.x and earlier legacy / unsupported.

### Added, Hardened & Upgraded
- **1 January 2027 GST E-Way Bill Readiness (`Schema v9`):** Added strict `TEXT`-enforced SQLite storage, validation, NIC JSON, CSV, Excel (`@` text cell format), and Modern/Classic/GST/A5/Thermal print rendering for **12/14-digit Individual** and **10/11-digit Consolidated** E-Way Bills with zero scientific notation or truncation.
- **Release Portal Rebuild & Documentation Hygiene:** Rebuilt the bilingual public portal around live 7-Day Demo workflows at exact `9:5` / A5 aspect ratios, updated printable PDF handbooks, and added `CONTRIBUTING.md` & `ROADMAP.md`.

---

## [v4.7.0] — 2026-12-29

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.7.0/ArthERP_Pro_Setup.exe) · **Size:** `27.96 MB` (`27,958,278` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `cffa147e1d5b3b7c9eaceec997ef3ffa145772feafcfb971247f4c3d818f4426`
> **Support policy:** v4.7.x actively supported and recommended; v4.6.x previous supported release; v4.5.x and earlier legacy / unsupported.

### Changed, Trimmed & Verified
- **Streamlined Settings & Dependency Trim:** Simplified `F10` Settings into 5 focused tabs (`Business Profile & Themes`, `Invoice Numbering Series`, `Godowns (Optional)`, `AES-256 Backup & Security`, `License & Support`), retired legacy voice/HTTP packaging dependencies for faster startup and a smaller `27.96 MB` (`27,958,278`-byte) installer, and added automated cleanup guard tests.
- **Release Portal & Guide Refresh:** Refreshed all 9 setup portal screenshots from live `ArthERP Pro v4.7.0` 7-Day Demo builds and regenerated the 3 printable PDF handbooks.

---

## [v4.6.0] — 2026-12-29

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.6.0/ArthERP_Pro_Setup.exe) · **Size:** `29.12 MB` (`29,124,792` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `40b202bd9d1ebc2c08619248d5b72fae67067124e33b02d46684fc82a649b0de`
> **Support policy:** v4.6.x actively supported and recommended; v4.5.x previous supported release; v4.4.x and earlier legacy / unsupported.

### Added, Hardened & Refactored
- **GST `Decimal` / `ROUND_HALF_UP` Precision:** Replaced floating-point rounding in tax and invoice-line calculations so HTML/PDF print totals and round-off always match stored database figures.
- **Canonical Core & Clean Architecture (`-33,906` LOC):** Consolidated GSTIN Mod-36 validation, introduced `GDriveCredentialsProvider`, decoupled internal licensing packaging cleanly, and retired legacy compatibility modules with automated architectural guard verification.
- **UI Polish:** Standardized MainWindow error-banner controls to `34px` (`MIN_BUTTON_HEIGHT`).

---

## [v4.5.0] — 2026-12-29

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.5.0/ArthERP_Pro_Setup.exe) · **Size:** `29.29 MB` (`29,289,694` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `6cd896ea2111a48931ee8fe1371cc4361d4be66ac6b8cd21c27fd487a7195d23`
> **Support policy:** v4.5.x actively supported and recommended; v4.4.x previous supported release; v4.3.x and earlier legacy / unsupported.

### Added, Hardened & Optimized
- **Security & Access Hardening:** Blocked frozen-build debug bypass flags, enforced strict parameterized SQLite queries, hardened salted PBKDF2 PIN hashing & throttling, and enforced service-layer RBAC, import, print-template XSS & updater security checks.
- **Reliability & `.arthbak` Crash Recovery:** Added graceful SQLite WAL checkpoint shutdown, per-view error boundaries across MainWindow modules, idempotent sequential migrations, round-trip `.arthbak` backup/restore drill coverage, and append-only audit trail logging (`core/rea_audit.py`).
- **SQLite Performance Boost:** Achieved 22× faster Khata aging and 3.5× faster GSTR-3B summaries via indexed/batched SQLite paths plus debounced FTS5 counter search.
- **Counter Ergonomics & Futuristic Peacock Feather UI:** Added `Ctrl+K` Command Palette, non-blocking POS Undo toast, autosaved POS cart drafts with close guard, 4-step interactive Onboarding Tour, consolidated Notification Inbox (`Alerts`), collapsible `F10` Advanced Settings, and unified design tokens across 6 WCAG 2.1 AA themes.

---

## [v4.4.0] — 2026-12-28

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.4.0/ArthERP_Pro_Setup.exe) · **Size:** `29.25 MB` (`29,250,842` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `1044eb5cd9c2910803cea79ff55fa5a8fefcecab0a41f72aa4832b70937f21a2`
> **Support policy:** v4.5.x actively supported and recommended; v4.4.x previous supported release; v4.3.x and earlier legacy / unsupported.

### Added & Improved
- **POS & Print Redesign:** Mode-first discount/scheme controls (`[% / ₹]` before value), linear counter keyboard flow, redesigned A4/A5/thermal invoices & CA-grade 2-tier P&L reports with Bank Details and dynamic NPCI UPI QR.
- **Statutory & Report Fidelity:** Restored `CIN`/`FSSAI`/`Udyam`, flat discount, informational scheme value, and thermal GST/cess display; preserved caller-supplied Trial Balance & Balance Sheet totals and status.
- **Reliability & Cleanup:** Additive SQLite migrations `v007`–`v008`, legacy embedded gateway removal, fixed dangling `SettingsView` startup crash, and raised custom scheme dialog buttons to `34px`.
- **Documentation & Portal Sync:** Removed retired local gateway references and pinned installer downloads to GitHub Release assets with offline signed license verification per PC.

---

## [v4.3.1] — 2026-12-16

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/5cca467700d95527ccf41e72d41c1f2b003eb23b/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.76 MB` (`30,758,745` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `56d32c68e9b16ab86746a2399e92279fb6fa5cf391b1478f11a3bee9139b2188`
> **Support policy:** v4.3.x actively supported and recommended; v4.2.x previous supported release; v4.1.x and earlier legacy / unsupported.

### Fixed & Improved
- **A5 Print & PDF Precision Pass:** Fixed missing `BILLED TO` middle vertical divider in PDF output across Tax Invoice, Cash Memo, Estimate, Credit/Debit Note, and Purchase Bill templates, aligned the `HSN/SAC` summary outer frame cleanly with `items-grid`, and split the bottom A5 footer corners (`धन्यवाद! पुनः पधारें!` left, `This is a Computer-Generated Invoice` / `Purchase Record` right).
- **Portal & Release Sync Guard:** Updated `release-windows.yml` to sync only release manifest files (`version.json`) without overwriting hardened portal HTML/CSS/JS assets.

---

## [v4.3.0] — 2026-12-14

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/a0bb4fba4ae040c307dc20ff520fd4ded7e72022/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.73 MB` (`30,729,865` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `9fc409172786590c93c9cb8ad1426291956a75b9b19004f805f3bd51c465e151`
> **Support policy:** v4.3.x actively supported and recommended; v4.2.x previous supported release; v4.1.x and earlier legacy / unsupported.

### Changed & Improved
- **Streamlined Indian GST & Business ERP:** Focused `F1`–`F12` navigation, splash/login branding (`Offline-First Indian GST & Business ERP`), Tax Invoice / Cash Memo / Challan prints, and GSTR-1 (`B2B`, `B2C`, `CDNR`, `HSN`), GSTR-3B & GSTR-2B workflows.
- **Full Legacy SQLite Backward Compatibility:** Preserves all existing SQLite database tables and columns cleanly so prior client `.db` files open and migrate without errors.

---

## [v4.2.2] — 2026-12-13

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/89dc12d59a12ce9f5919d07d07a231057177fc56/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.83 MB` (`30,827,012` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `af9a109a6f470991764f60c34a4ce4166034872eb7c2d75f0cdf4985d3a16396`
> **Support policy:** v4.2.x actively supported and recommended; v4.1.x previous supported release; v4.0.x and earlier legacy / unsupported.

### Fixed & Improved
- **Idempotent Legacy Schema Upgrades & Case Normalization:** Safely upgrades legacy SQLite databases idempotently on first launch and automatically normalizes entered GSTIN values to uppercase.
- **Single-Instance Desktop Guard (`QtNetwork`):** Prevents duplicate concurrent desktop instances (`SingleInstanceGuard` via `QLocalServer`/`QLocalSocket`) and ensures `Qt6Network.dll` is preserved in the frozen PyInstaller Windows bundle.
- **Purchase Bills & Windows Build Reliability:** Enforces accurate view-only purchase bill labels and updates `build_windows_release.ps1` + GitHub Actions packaging to target Python `3.12` cleanly.

---

## [v4.2.1] — 2026-12-11

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/a1892b4b20583063eec9f149ffe7933e737964e1/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.40 MB` (`30,398,849` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `75622e24fa3b3881e4a0bccee3e27558046a1a143a0cce5324083c779e565dca`
> **Support policy:** v4.2.x actively supported and recommended; v4.1.x previous supported release; v4.0.x and earlier legacy / unsupported.

### Added / Changed
- **Business-Neutral Bulk / Wholesale & Dispatch Naming:** Replaced narrow vertical wording in Settings (`F10`), POS (`F2`), and documentation with **Bulk / Wholesale & Dispatch** covering `MT ↔ 50kg Bag` dual-UOM, `Vehicle No.`, `Delivery Site`, `Freight / Hamali`, and optional Godowns (while keeping database schema `v6` 100% backward compatible).
- **A5 Print & Cash Memo Polish:** Closed the outer right frame border across all item and totals rows, made `GRAND TOTAL` display actual uniform item UOM (e.g. `15 BAG`, or `Qty` when mixed) instead of hardcoded `Pcs`, ensured `Unregistered Dealer` subtitle only renders when seller GSTIN is unregistered, and placed seller email on its own clean header line.
- **Release Portal & Security Hardening:** Bundled `Noto Sans Devanagari` WOFF2 for cross-platform Hindi rendering, balanced `.tour-grid` & single-row `F1`–`F12` shortcuts bar, standardized **AES-256 Recovery Key** wording, and added `verify_release.py` guards against internal docs in `docs/`.

---

## [v4.2.0] — 2026-12-11

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/5bb394ae817ed7759b27a7a48554adbc5b457480/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.40 MB` (`30,396,615` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `a3f9535ae006fafb9800bf1e5cbb6c562d748328a220e208cf9ddb322f396fd2`
> **Support policy:** v4.2.x actively supported and recommended; v4.1.x previous supported release; v4.0.x and earlier legacy / unsupported.

### Added
- **OneDrive Auto-Backup (`F10 → AES-256 Backup & Security`):** Auto-detects `%OneDriveCommercial%` / `%OneDrive%` / `%USERPROFILE%\OneDrive`, writes AES-256 `.arthbak` snapshots into `<OneDrive>\ArthERP_Pro_Backups\`, supports configurable interval / app-exit / manual backup, and reports clear status.
- **Bulk / Wholesale & Dispatch & Optional 2-Godown Support (`Schema v6`):** Adds `MT ↔ 50kg Bag` (`1 MT = 20 Bags`) dual-UOM stock conversion, optional domestic `Vehicle No.`, `Delivery Site Address`, and `Freight / Hamali` fields on `F2` POS & prints, live `check_credit_limit` POS checkout warning, and optional `F10` multi-godown tracking (`Main / Shop` + up to 2 configurable Godowns) with `F3` stock transfer and `F2`/`F7` selection.
- **Benchmark Print & PDF Layout Upgrade:** Hides empty UPI QR box (`Set in F10`) and `-` bank placeholders across all print formats, enforces continuous vertical column borders through filler rows to `Sub Total`, prevents column/amount wrapping, and applies Royal Morpankh (`#0F4C5C`) print hierarchy with crisp `धन्यवाद! पुनः पधारें!` footer.
- **One-Time Locked Invoice Numbering Series (`F10 → Invoice Numbering Series`):** Configurable Domestic (`MBA/26-27/001`) invoice series with strict 16-character GST Rule 46 validation and permanent audit lock once saved.
- **Unified 3-Zone Responsive Modal Architecture (`ResponsiveModalDialog`):** Pinned header bar, scrollable form body (`16px` padding, `12px` spacing), and sticky `Cancel`/`Save` footer (`<= 560px` laptop-safe height for `1280×720` & `1366×768`).
- **Custom 4/6/8-Digit HSN Entry & Keyboard Ergonomics:** Direct custom HSN code acceptance in `HsnPickerDialog` and disabled secondary `autoDefault` so `Enter` always saves cleanly.

### Changed
- **Enterprise UI/UX Redesign (`Peacock Feather Light` & `Dark`):** Enforced `34px` minimum height on form controls and primary buttons, `8px` card/control border-radius, crisp `1px` borders (`#CBD5E1` Light / `#334155` Dark), clear Peacock Teal focus rings (`#0F766E` / `#14B8A6`), and zero clipped toolbars across `F1`–`F10`.
- **Single Source of Truth (`v4.2.0`):** Synchronized `v4.2.0` across `version.json`, NSIS installer metadata, Login dialog, window title bar, and footer.

---

## [v4.1.0] — 2026-12-05

> **Release Package:** [`ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/952134b45b7885fe83b419496e9bb0cde57d5e04/releases/ArthERP_Pro_Setup.exe) · **Size:** `30.17 MB` (`30,165,751` bytes, NSIS Solid LZMA) · **Min Upgrade From:** `v2.0.0`
> **SHA-256:** `2139f882db75480f1deb827626755d8875f8889bc40ff93f16307302935b1960`
> **Documentation correction (2026-12-08):** Corrects previously misattributed v4.1.0 artifact metadata; the v4.1.0 tag and installer are unchanged.

### Added
- **Slim NSIS Solid LZMA Production Installer:** Compact `46.5 MB` Windows installer stamped cleanly with `DisplayVersion 4.1.0` and zero legacy `2.4.0` strings.
- **MIT Fluent-Blue Design Tokens & Ghost Buttons:** Introduced crisp Lucide `1.75px` Ghost action buttons and unified contrast-safe design tokens across all modules.
- **Cumulative v3.1 Production Rollup:** Bundles the updatable **HSN/SAC FTS5 Directory** (official JSON sync, CSV/JSON import, Item Master picker), upgraded **7-Day Demo Mode** (`artherp_demo.db`), and **`760×480` Peacock Feather Split Login Card** into the audited production installer.

### Changed
- **WCAG AA Contrast Enforcement Across All 8 Palettes:** Enforced `>= 4.5:1` contrast via `ensure_contrast()` across every Light and Dark theme palette.
- **Full Codebase Audit:** Completed comprehensive stability, packaging, and metadata audit across UI, services, and installer scripts.

### Fixed
- **Segmented Pill Light/Dark Contrast:** Fixed pill control text and active-state contrast across both Light and Dark themes.
- **Purchases Record Dialog (`NameError`):** Verified fix for `PurchasesView.open_record_purchase_dialog` in production builds.
- **Offline Speech Diagnostics Archive:** Preserved offline **Windows SAPI** speech fallback compatibility across legacy diagnostic builds.

---

## [v3.0.2] — 2026-12-03

### Added
- **Updatable HSN/SAC FTS5 Directory:** Added `hsn_sac_master` SQLite FTS5 directory seeded with Indian HSN/SAC codes, an `HSN/SAC Directory` tab in the GST Center (Official JSON update, CSV/JSON import, manual rate + effective date), and searchable HSN lookup inside Add/Edit Item.
- **Upgraded 7-Day Demo Shop (`artherp_demo.db`):** Pre-populated `Try Demo Shop` with realistic 7-day retail sample data (10 items, 5 parties, 2 purchases, 7 GST bills, 2 expenses, 2 cheques).
- **Peacock Feather Split Login Card:** Introduced the redesigned `760×480` split login experience.

### Changed
- **UI & Accessibility Polish:** Enforced `>= 4.5:1` WCAG contrast across all 8 palettes, bordered `18×18` checkboxes, uniform `38px` toolbars, pure English UI labels, `680px` Full Party Master dialog, and cleaner Settings Business/Logo/Recovery layout.

### Fixed
- Fixed `PurchasesView.open_record_purchase_dialog` (`NameError`).
- Hardened legacy offline **Windows SAPI** speech fallback compatibility.

---

## [v3.0.1] — 2026-12-03

### Changed
- **Peacock Feather 3.0 Shell & Theme Overhaul:** Standardized `14px` card radius, `1px` hairline borders, `38px` inputs, animated `PillToggleSwitch`, `42px` tabular `QTableView`/`QTableWidget` rows, and automatic QSS cache invalidation on version bumps.
- **POS Billing & Executive Overview:** Added inline `+/-` cart quantity stepper (preserving fractional quantities), `80mm | 58mm | A4 | A5` printer format pills synced with print templates, and Overview `Today | 7D | 30D` trend chart alignment.
- **Module Views & Drawers:** Unified `style_numeric_table` styling across Inventory, Khata, Purchases, Reports, and GST; improved catalog filters in Inventory; refined `SlideOverDrawer` status extraction and party-change reset.

---

## [v3.0.0] — 2026-12-03

### Added
- **Double-Entry Accounting Engine (Schema v3):** Full Chart of Accounts, balanced Journal Entries, Shadow Posting, and Khata-vs-Accounts Receivable parity.
- **Financial Reports & Auditor Mode:** Added Trial Balance, Balance Sheet, Daybook drill-down, Account Ledger, 5-check Reconciliation Dashboard, and Auditor Mode CSV export.
- **CTS-2010 Bank Cheque Printing Kiosk:** Calibrated CTS-2010 cheque printing templates, X/Y mm alignment offsets, Indian Rupee words conversion, automatic Khata deduction on cheque date, and 1-click Bounced/Cancelled reversal.
- **Peacock Feather Theme & Bundled Typography:** Default Light/Dark Peacock Feather palette with bundled `.ttf` fonts (`Plus Jakarta Sans`, `Inter`, `DM Sans`, `JetBrains Mono`, `IBM Plex Mono`, `Noto Sans Devanagari`) and `lucide` SVG icons.

### Changed
- **Repository & Service Architecture:** Extracted all UI SQL into typed Repository & Service layers.

### Security
- **Automated Pre-Migration Encrypted Backups:** Automatic AES-256 backup snapshot taken before schema migrations.
- **Dual-Key Offline Licensing:** Strengthened offline hardware-bound cryptographic signature verification.

---

## [v2.4.2] — 2026-11-26

### Added
- **Creative Note Boxes:** Introduced `CreativeNoteBox` callouts with accent left borders and subtle glow across Firm Settings, Document Scheme guides, and GST return dashboards.
- **Direct UPI QR Checkout Archive (v2.4.x Legacy):** High-conversion UPI checkout with dynamic QR, 1-click UPI ID copy, and real-time counter status updates.

### Changed
- **Restored Peacock Feather Theme:** Re-introduced the signature Peacock Teal palette (`#0F766E`, `#0D9488`, `#14B8A6`) for both Dark and Light modes to reduce eye fatigue during long billing shifts.
- **Firm Settings Validation:**
  - Enforced strict 10-digit Indian mobile number validation with permanent `+91` prefix badge (strips legacy formatting automatically).
  - Enforced upload limits (Max `1.0 MB` for Firm Logo, Max `500 KB` for Authorised Signature) with dimension guidelines (`300×120px` / `300×150px`) for crisp invoices and compact backups.

### Quality
- All 46 automated unit tests passing 100% (`0` errors, `0` failures).

---

## [v2.4.0] — 2026-11-19

### Added
- **A5 Portrait Smart Adaptive Template:** Automatic pagination (`1` page for `<= 12` items, `2` pages for `13–26` items).
- **Dual Printing Modes:** Full Color and Laser-Safe Pure Black & White invoice modes.
- **Accounting & Inventory Foundations:** FIFO COGS calculation, indirect expenses tracking, and annual Financial Year (FY) Closing wizard.
- **Reliability & Encryption:** Draft cart crash recovery and AES-256 encrypted automated backups.
