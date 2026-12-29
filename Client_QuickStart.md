# ArthERP Pro — Client Quick Start & Counter Handbook

**Arth Info Solutions • Smart Billing Smarter Growth • High-Speed Retail Billing, Indian GST Compliance & Smart Soundbox POS (`v4.6.0`)**

> Need a print-ready handbook for your shop counter? Download [`docs/pdf/ArthERP_Pro_Client_QuickStart.pdf`](./docs/pdf/ArthERP_Pro_Client_QuickStart.pdf) and the 1-page [`docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf`](./docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf).

Welcome to **ArthERP Pro** by **Arth Info Solutions** — the modern, reliable, offline-first ERP built specifically for Indian general retail shops, supermarkets, hardware stores, apparel outlets, electricals, books, and wholesale/dispatch counters.

**Support policy:** v4.6.x actively supported and recommended; v4.5.x previous supported release; v4.4.x and earlier legacy / unsupported.

---

## 1. 1-Click Fast Installation

1. Double-click **`ArthERP_Pro_Setup.exe`** (`29.12 MB` / `27.78 MiB` · `29,124,792 bytes`). *(If Windows SmartScreen prompts, click **More info → Run anyway**.)*
2. Follow the setup wizard and click **Install**.
3. The software installs cleanly to `%LOCALAPPDATA%\Programs\ArthERP_Pro` and places an **ArthERP Pro** shortcut on your Desktop.
4. **No Server Configuration Needed:** ArthERP Pro is 100% self-contained with an embedded SQLite WAL database engine (tested for 50,000+ SKUs) — no external server setup required.
5. **Want to practice first?** Click **Try Demo Shop** on the login card to explore a 7-day sample retail dataset (`artherp_demo.db`) before entering live firm records.

---

## 2. Essential POS Keyboard Shortcuts (`F1`–`F12`)

ArthERP Pro is engineered for rapid, 100% mouse-free counter billing:

| Shortcut | Screen / Function | What It Does |
| :---: | :--- | :--- |
| **`F1`** | **Executive Overview** | Live daily counter KPIs, `Today \| 7D \| 30D` trend charts & cashflow health |
| **`F2`** | **Billing & POS Counter** | Barcode scan, `<20ms` item lookup, discounts, schemes (`10+1`/`5+1`/`2+1`) & fast checkout |
| **`F3`** | **Inventory Master** | Items, MRP, purchase price, GST/HSN picker, stock levels & barcode printing |
| **`F4`** | **Khata & Party Ledger** | Customer/supplier accounts, overdue aging (`>15`/`>30` days) & WhatsApp Vasooli queue |
| **`F5`** | **GST Statutory Center** | GSTR-1, GSTR-3B summary, GSTR-2B purchase import & HSN/SAC FTS5 Directory |
| **`F6`** | **Reports & Financial P&L** | Daybook, Trial Balance, P&L, Balance Sheet, Tax registers, Dead Stock & Auditor Mode CSV |
| **`F7`** | **Purchases & Inward** | Supplier inward stock entry, FIFO COGS & automated GSTR-2B reconciliation |
| **`F8`** | **Reprint & Bill History** | Instant Thermal (`80mm`/`58mm`) or Laser (`A4`/`A5`) invoice reprint studio |
| **`F9`** | **Receive Payment / Vasooli** | Collect customer balance, record payment vouchers & manage cheque entries |
| **`F10`** | **Settings & Integrations** | Business profile, GSTIN, UPI ID, Printers, Smart Soundbox, Backups & Licensing |
| **`F11`** | **Customer 2nd Display** | Toggle dual-monitor customer-facing live cart, savings & dynamic QR screen |
| **`F12`** | **Save & Silent Print** | Complete POS checkout, print receipt silently & open cash drawer |

---

## 3. Single-Node Standalone Licensing & Activation

ArthERP Pro uses offline-verifiable, hardware-bound **Ed25519** digital signatures.

### How to Activate Your License
1. Launch ArthERP Pro and press **`F10`** (or click **Settings & Integrations**).
2. Open the **Licensing & Updates** tab.
3. Click **"Copy Machine ID"** (e.g., `MCH-9F8A-77C1-4D2B`).
4. Send your Machine ID to **Arth Info Solutions** via WhatsApp ([`+91-9839700750`](https://wa.me/919839700750)) or Email ([support.arthinfo@gmail.com](mailto:support.arthinfo@gmail.com)).
5. You will receive either a **License PIN** (e.g., `ARTH-ABCD-1234-EF56-7890`) or a `.lic` license file:
   - **If License PIN:** Paste your PIN into the box and click **"Activate via PIN"**.
   - **If License File:** Click **"Load License File (.lic)"** and select your file.
6. Your software is activated with your registered firm name and book segments — no internet required for daily operation!

> **Single-Node Architecture Note:** Each standalone license is cryptographically bound to this computer node to guarantee maximum offline speed and local database integrity. Multi-counter networked LAN setups are provisioned under Enterprise LAN licenses.

---

## 4. Crucial: New-PC AES-256 Recovery Key

> [!IMPORTANT]
> **Write down your 32-character AES-256 Recovery Key immediately after installation!**

ArthERP Pro encrypts every automated daily backup using **AES-256** encryption so your trade secrets, GST records, and customer credit (Khata) list stay strictly protected.

1. Go to **Settings (`F10`) → Backups & Security**.
2. Locate your **AES-256 Recovery Key** (a 32-character secure passkey).
3. Click **"Copy Recovery Key"** and record your **AES-256 Recovery Key** in a safe physical diary, laminated card, or secure personal email draft.
4. **Why this is critical:**
   - Automated daily backups are saved to `%LOCALAPPDATA%\ArthERP\backups\*.arthbak` (and automatically before any version upgrade).
   - Copy `*.arthbak` files periodically to a USB drive or cloud folder for off-site safety.
   - If your PC fails, is stolen, or Windows is reinstalled, install ArthERP Pro on the new PC and select **"Restore from Backup"**.
   - Entering your saved **AES-256 Recovery Key** restores **100% of your bills, Khata balances, accounting ledgers, and stock history in under 5 seconds**.

---

## 5. Smart Soundbox Voice Announcements & Dynamic UPI QR

ArthERP Pro includes a built-in voice soundbox that speaks directly through your counter speakers or Bluetooth box — eliminating third-party soundbox rental fees:

1. In **POS Billing (`F2`)**, select **UPI** as payment mode to display a dynamic, exact-amount `upi://pay` QR code (on your invoice and on the optional `F11` Customer 2nd Screen).
2. Once you confirm payment received on your phone/bank app, ArthERP Pro marks the bill **`PAID VIA UPI`** and announces aloud:
   - Hindi: *"₹520 UPI par prapt hue"*
   - English: *"Payment of Rupees 520 received via UPI"*
3. The receipt prints automatically and your cash drawer opens without touching the mouse.
4. Customize voice controls in **Settings (`F10`) → Smart Soundbox**:
   - Switch between **Hindi / English** (with automatic offline Windows **SAPI** fallback if internet is unavailable).
   - Adjust announcement volume and speech speed.
   - Set a custom shop greeting (e.g., *"Shree Ganesh Supermarket mein aapka swagat hai"*).

---

## 6. Updatable HSN/SAC Directory & GST Center (`F5`)

Keep your GST rates accurate as government tax slabs evolve:

1. Open **GST Statutory Center (`F5`) → HSN/SAC Directory** to search Indian HSN/SAC codes instantly via SQLite FTS5.
2. Sync the latest official directory via **Official JSON Update**, import custom **CSV/JSON** rate sheets, or edit individual rates with effective dates.
3. When adding or editing products in **Inventory Master (`F3`)**, use the built-in searchable HSN/SAC picker to auto-fill accurate codes and GST slabs.
4. Export **GSTR-1**, **GSTR-3B** summaries, reconcile supplier invoices via **GSTR-2B**, and share **Auditor Mode CSV** packs directly with your CA from **Reports (`F6`)**.

---

## 7. CTS-2010 Bank Cheque Printing Kiosk

Print clean, bank-compliant cheques directly on your laser/inkjet printer:

- Calibrated **CTS-2010** templates with fine-grained X/Y millimeter alignment offsets.
- Automatic conversion of amounts into Indian Rupee words (*Lakhs / Crores*).
- Automatic Khata party ledger deduction on cheque date, plus 1-click **Bounced / Cancelled** reversal entries to keep your double-entry books 100% accurate.

---

## 8. Optional Customer-Facing 2nd Screen (`F11`)

If your billing counter has a secondary display facing customers:

1. Press **`F11`** (or click **2nd Screen** inside POS Billing `F2`).
2. Drag the customer display window onto the secondary monitor and maximize it.
3. Customers see live scanned items, total savings banner, grand total, and an instant scannable UPI QR code.
4. Upon payment completion, an animated emerald green confirmation screen appears automatically.

---

## 9. Printer Compatibility & Calibration

- **Thermal Receipt Printers:** TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta (`80mm` 48-column / `58mm` 32-column).
- **Laser / Inkjet Printers:** HP, Canon, Brother, Epson — supports **A4 Classic**, **A4 Modern**, and **A5 Smart Adaptive Portrait** (`<=12` items on 1 page, `13–26` items on 2 pages) in both **Full Color** and **Laser-Safe Pure B&W** modes.
- Open **Settings (`F10`) → Printers** to choose your default printer, sync POS format pills (`80mm | 58mm | A4 | A5`), and print a calibration test ruler.

---

## 10. Appearance & Eye-Comfort Themes

Long billing shifts are easier on the eyes with **8 WCAG AA (`>= 4.5:1`) contrast-verified themes** including the signature **Peacock Feather (Peacock Feather)** Light and Dark modes. Switch themes anytime from **Settings (`F10`) → Appearance**.

---

---

## Customer Support & Licensing — Arth Info Solutions

- **Company:** Arth Info Solutions (*Smart Billing Smarter Growth*)
- **WhatsApp Activation & Support:** [`+91-9839700750`](https://wa.me/919839700750)
- **Email Support:** [support.arthinfo@gmail.com](mailto:support.arthinfo@gmail.com)
- **Official Releases:** [https://github.com/Shashikant994/artherp-pro-releases](https://github.com/Shashikant994/artherp-pro-releases)

---

*Made with ❤️ for Indian Businesses. • © 2026 Arth Info Solutions*
