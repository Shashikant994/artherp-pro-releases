# ArthERP Pro — Software Audit Report (Pre-v3.1.0)

**Date:** 2026-12-03  
**Scope:** Full static AST & security audit (`artherp_core/**/*.py`, 87 files), theme contrast audit (4 themes / 8 Light & Dark palettes), UI geometry & UX audit, and baseline test suite (`pytest -q`).

---

## 1. Executive Summary

- **Baseline Tests:** `119 passed` in `pytest -q` (85.18s).
- **Critical Runtime & Data Bugs Found:**
  1. `artherp_core/ui/purchases_view.py:380-381` — `NameError: name 'items' is not defined` inside `open_record_purchase_dialog()` (`if items:` instead of `if options["items"]:`).
  2. `artherp_core/printing/soundbox.py` + `artherp_core/ui/settings_view.py:1711` — ArthPay Soundbox Voice Test runs synchronously/unsafely on UI thread or without safe asyncio/worker isolation and offline Windows SAPI fallback.
  3. `artherp_core/migration/sample_data.py` — `open_demo_database()` seeds only 4 parties and 8 items, with 0 purchases, 0 GST invoices, 0 expenses, and 0 cheques; `artherp_demo.db` also needs force-seeding if missing/empty and `ServiceContainer` rebinding.
  4. **Missing Updatable HSN/SAC Directory:** No FTS5 `hsn_sac_master` table, no searchable HSN picker in `inventory_view.py`, and no HSN/SAC Directory management tab in `gst_view.py`.

---

## 2. Static AST & Security Findings

| Severity | File & Line | Finding | Planned Fix |
| :--- | :--- | :--- | :--- |
| **Critical** | `artherp_core/ui/purchases_view.py:380-381` | `NameError`: `items` undefined in `open_record_purchase_dialog` | Use `options["items"]` safely |
| **High** | `artherp_core/database/db.py:478-488` | `update_firm_profile(**kwargs)` builds `SET {k} = ?` without column whitelist | Whitelist keys against `FirmRepository._ALLOWED_PROFILE_FIELDS` |
| **Medium** | `artherp_core/ui/update_dialog.py:361` | `subprocess.Popen([setup_path], shell=True)` fallback | Remove `shell=True` fallback; use `os.startfile` / direct `subprocess.Popen([setup_path])` |
| **Low / Info** | `artherp_core/database/backup.py:73`, `arthpay_client.py:94`, `components.py:365`, `login_pin_dialog.py:336`, `pos_billing.py:2196` | Forward references in module/function scope | Verify runtime order & add type/lint cleanliness |
| **Hygiene** | Various (`70` locations) | Silent `except Exception: pass` blocks | Log debug context via `logger.debug(...)` where appropriate |

---

## 3. Theme Contrast & Visual / UX Audit

### 3.1 Theme Contrast (`artherp_core/ui/theme.py`)
Audited all 4 themes (`peacock_azure`, `forest`, `nordic`, `bahikhata`) across 8 Light/Dark palettes:
- **`nordic.light` & `nordic.dark`:** `#FFFFFF` on `cta` (`#059669`) yields **3.77:1** (fails WCAG AA 4.5:1). Fix via `ensure_contrast(fg, bg, 4.5)` and darker emerald CTA (`#047857`).
- **`text_muted` & `QComboBox::drop-down`:** Standardize crisp `text_muted` (`#334155`/`#475569` Light, `#A5BEC9` Dark), add `ensure_contrast()` utility, and fix `QComboBox::drop-down` Light border.

### 3.2 Raycast/Linear Discipline & Lucide Iconography
- Enforce default `peacock_azure` theme, `14px` card radius, `1px` hairline borders, max **1 `#0E7490` Primary CTA** per card/toolbar, uniform Ghost secondary buttons (`8px` icon-text gap; eliminate rainbow green/orange/brown buttons).
- Enforce `setFixedHeight(38)` on all toolbar inputs/combos/buttons (`stretch=1` on search).
- Fix invisible `F6 Hold` icon & `Clear` button in `pos_billing.py` using `1.75px` Lucide SVGs matched strictly to button text color.
- Replace boxless/floating `✓` checkboxes with `PillToggleSwitch` or `18x18px` bordered `QCheckBox::indicator`.
- Add MIT `danieldev23/fluent-blue` token patterns (`CommandPalette`, `Toast`, `DataTable`) and `blader/humanizer` microcopy (`kbd` hints `F2/F5/F8/Ctrl+K`, calm empty states, plain human errors).

### 3.3 Forms, Language Toggle & Login Screen
- **Mixed Hindi-English Strings:** `reprint_dialog.py:906,966` (`"Sales Invoices (बिक्री बिल)"`, `"Inward Purchases (खरीद बिल)"`) and `templates.py:489,502` contain hardcoded Devanagari in English UI. Serve Hindi strictly via Language Toggle.
- **`settings_view.py` (`max-width: 880px`):** Fix swapped `City / Town` vs `Business Address`, add full-width 2-col `Complete Business Address` (`QPlainTextEdit`, `76px`), 2 side-by-side `Firm Logo` / `Authorised Sign` Upload Cards (`300x120 px · Max 1 MB`), and 3 clean 2-col cards in `Backups & Recovery` (`Master Recovery Key` as plain label).
- **Full Party Master (`680px` 2-col):** Only `Party / Trade Name *` and `Phone *` required; all firm-level fields optional; `#0E7490` CTA.
- **`LoginPinDialog` (`760x480` Peacock Feather Split Card):** Left `#0F1F26` (Logo + `ArthERP Pro` without duplicate `PRO` + `Smart Billing, Smarter Growth` + 3 Lucide lines + `Published by ArthInfo solutions` & `tiwarishashikant365@gmail.com`); Right `#FFFFFF`/`#0D1B22` (`Unlock Workspace` + `Owner / Cashier` pill + 4 rounded PIN boxes + modern `3x4` keypad + `#0E7490` CTA + `Forgot PIN?` & `Try Demo Shop`).

---

## 4. Verification Results (Post-Fix, Pre-Release v3.1.0)

- **AST & Security Fixes Verified:**
  - `artherp_core/ui/purchases_view.py`: fixed `NameError: name 'items' is not defined` in `open_record_purchase_dialog()` (`options["items"]`).
  - `artherp_core/database/db.py`: whitelisted `update_firm_profile(**kwargs)` columns against `FirmRepository._ALLOWED_PROFILE_FIELDS`.
  - `artherp_core/ui/update_dialog.py`: removed `shell=True` fallback when launching downloaded installer.
  - `artherp_core/gst/hsn_directory.py` + `artherp_core/services/gst_service.py`: added `COMMON_HSN_SAC` and `get_hsn_info()`, routed all UI HSN operations through `GstService` (zero `.get_connection()` in `artherp_core/ui/*.py`).
  - `artherp_core/services/khata_service.py` + `artherp_core/ui/party_dialog.py`: routed `PartyMasterDialog` creation through `KhataService.create_party()`.
  - `artherp_core/printing/soundbox.py`: added `asyncio.set_event_loop` + `asyncio.wait_for(..., timeout=6.0)` + `force_test=True` + offline Windows SAPI fallback.
  - `artherp_core/migration/sample_data.py`: force-seeds 7-day dataset (5 parties, 10 items, 2 purchases, 7 GST bills, 2 expenses, 2 cheques) when `artherp_demo.db` is missing or incomplete.
- **UI & Design Token Verification:**
  - `tests/test_theme_contrast.py`: all 4 themes (8 Light/Dark palettes) pass `>= 4.5:1` WCAG AA contrast (`nordic` CTA `#047857`), plus `ensure_contrast()` helper.
  - `artherp_core/ui/theme.py`: added `QComboBox::drop-down` border fix and `18x18px` bordered `QCheckBox::indicator` across all themes.
  - `artherp_core/ui/pos_billing.py`, `inventory_view.py`, `purchases_view.py`, `settings_view.py`: enforced Raycast/Linear single `#0E7490` Primary CTA per card/toolbar, uniform Ghost secondary buttons with `1.75px` Lucide SVGs matched to button text color, and `38px` toolbar alignment.
  - `artherp_core/ui/login_pin_dialog.py`: redesigned as `760x480` Peacock Feather Split Card (`ArthERP Pro` without duplicate `PRO` badge, 4 rounded PIN boxes, `3x4` keypad, `Try Demo Shop`).
  - `artherp_core/printing/templates.py`: removed hardcoded Hindi text from English invoice pages.
- **Automated Checks:**
  - `python -m compileall -q artherp_core`: **0 errors**
  - `python -m pytest -q`: **132 passed** (including `tests/test_theme_contrast.py` and `tests/test_v310_fixes.py`)
  - `python scripts/verify_ui_and_geometry.py`: **PASS: 0 geometry issues across 9 views x 3 sizes x 2 themes**

