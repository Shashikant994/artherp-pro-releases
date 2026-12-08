# ArthERP Pro `v4.2.0` — Installation, Upgrade & Troubleshooting Guide

**ArthERP Info Solutions • Smart Billing Smarter Growth**

> **Current Release:** `v4.2.0` (`2026-12-07`) · **Installer:** `ArthERP_Pro_Setup.exe` (`30.37 MB` / `30,374,194 bytes`, NSIS Solid LZMA) · **Platform:** Windows 10 / 11 (64-bit)
> **Support policy:** v4.2.x actively supported and recommended; v4.1.x previous supported release; v4.0.x and earlier legacy / unsupported.
>
> Looking for a print-ready copy? Download [`docs/pdf/ArthERP_Pro_Install_Guide.pdf`](./docs/pdf/ArthERP_Pro_Install_Guide.pdf).

This guide walks you through installing ArthERP Pro on a fresh Windows PC, safely upgrading an existing installation, verifying installer integrity, and resolving common setup questions.

---

## 1. System Requirements

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 10 (64-bit) | Windows 10 or Windows 11 (64-bit) |
| **CPU** | 2.0 GHz Dual-core x64 | Intel Core i3 / AMD Ryzen 3 or faster |
| **RAM** | 4 GB | 8 GB |
| **Disk Space** | 250 MB free | 1 GB+ SSD (for daily encrypted backups) |
| **Display** | `1366 × 768` | `1920 × 1080` (+ optional 2nd monitor for `F11` Customer Screen) |
| **Network** | Optional (100% offline-capable) | Internet only for UPI payment confirmation, HSN JSON sync & updates |

---

## 2. Download & Verify Integrity (Recommended)

1. Download **`ArthERP_Pro_Setup.exe`** from [`releases/ArthERP_Pro_Setup.exe`](https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/be854d599aca7320c243138305ba95416d285363/releases/ArthERP_Pro_Setup.exe) or the Release Portal.
2. *(Recommended)* Verify the **SHA-256 checksum** in Windows PowerShell to ensure the installer has not been corrupted or tampered with:

```powershell
Get-FileHash .\ArthERP_Pro_Setup.exe -Algorithm SHA256
```

Confirm the hash matches `version.json` exactly:

```text
379819f80f8194ab02008ddcf528724955954df394a2f707277c1a3b9ad15d85
```

---

## 3. Step-by-Step Windows Installation

1. Double-click **`ArthERP_Pro_Setup.exe`**.
2. If **Windows Defender SmartScreen** displays *"Windows protected your PC"*:
   - Click **More info**.
   - Confirm the file name is `ArthERP_Pro_Setup.exe` (and you verified the SHA-256 hash above).
   - Click **Run anyway**.
3. Follow the setup wizard and click **Install**.
4. ArthERP Pro installs cleanly per-user to:
   ```text
   %LOCALAPPDATA%\Programs\ArthERP_Pro
   ```
   and creates an **ArthERP Pro** shortcut on your Desktop and Start Menu.
5. **Zero External Dependencies:** No separate SQL server, Python runtime, or web server setup is required. The embedded SQLite WAL database and local ArthPay UPI gateway daemon (`127.0.0.1:8088`) start automatically.

---

## 4. First-Time Launch: Demo Mode vs. Live Business Setup

Double-click the **ArthERP Pro** Desktop icon to open the Peacock Feather Split Login screen.

### Option A: Explore Safely with "Try Demo Shop" (Recommended First)
Click **Try Demo Shop** on the login screen to launch an isolated 7-day sample retail database (`artherp_demo.db`) pre-populated with:
- 10 retail SKUs with barcodes & GST rates
- 5 sample parties (customers & suppliers)
- 7 GST sales bills, 2 purchase invoices, 2 expenses & 2 bank cheques

Practice POS billing (`F2`), thermal printing, Soundbox announcements, GST reports (`F5`), and Financial P&L (`F6`) with zero risk to your live accounts.

### Option B: Configure Your Live Business Profile
On first live launch, the **30-Day Full Feature Trial** activates automatically.

1. Press **`F10`** (or click **Settings & Integrations** in the left navigation bar).
2. Complete your **Business Profile**:
   - **Business Trade Name** and **Legal Entity Name**.
   - **State Code** and **Taxation Scheme** (`Regular`, `Composition`, or `Unregistered`).
   - **GSTIN** (if GST-registered) and **10-digit Official Mobile Number** (`+91` prefix is applied automatically).
   - **Bank Name, Account Number, IFSC**, and **UPI ID** (required for dynamic invoice & counter QR codes).
   - Click **Upload Logo** (Max `1.0 MB`, recommended `300 × 120 px`) and **Upload Signature** (Max `500 KB`, recommended `300 × 150 px`).
   - Click **Save Business Profile**.
3. **Immediately Save Your Backup Recovery Key:**
   - Go to **Settings (`F10`) → Backups & Security**.
   - Copy or write down your **32-character AES-256 Disaster Recovery Key** in a safe physical diary or secure email draft.
   - Automated daily backups are saved to `%LOCALAPPDATA%\ArthERP\backups\*.arthbak`.
4. **Configure Your Printer (`F10` → Printers):**
   - Select your Thermal (`80mm` / `58mm`) or Laser (`A4` / `A5`) printer and print a calibration test page.

---

## 5. Issue Your First Bill

1. Press **`F2`** (or click **Billing & POS** in the sidebar) to open the POS Billing Counter. *(Use **`F1`** anytime to return to the Executive Overview dashboard.)*
2. Scan a barcode or type an item name for instant `<20ms` FTS5 search.
3. Adjust quantity using inline `+/-` steppers or apply discounts/schemes (`10+1` / `5+1` / `2+1`).
4. Select your preferred print format pill (`80mm | 58mm | A4 | A5`).
5. Press **`F12`** (**Save & Silent Print**) to complete checkout and issue the invoice!

---

## 6. Safely Upgrading from Earlier Versions (`v2.0.0+` → `v4.2.0`)

ArthERP Pro `v4.2.0` supports direct in-place upgrades from any version **`v2.0.0` or newer**:

1. **Close ArthERP Pro completely** before running the new installer (check the system tray if minimized).
2. *(Best Practice)* Ensure you have your **32-character Disaster Recovery Key** saved safely.
3. Run **`ArthERP_Pro_Setup.exe` (`v4.2.0`)** — it upgrades program binaries cleanly without overwriting your shop database, license, or backups.
4. On first launch after upgrading, ArthERP Pro automatically creates an **encrypted Pre-Migration Backup** before applying any database schema updates (such as Schema v3 Double-Entry Accounting and the HSN/SAC FTS5 directory) and invalidates cached stylesheets automatically.

---

## 7. Troubleshooting & FAQ

| Issue | Resolution |
| :--- | :--- |
| **Windows SmartScreen blocks the installer** | Click **More info → Run anyway** after verifying the official SHA-256 checksum above. |
| **Antivirus flags `ArthERP_Pro_Setup.exe`** | Add an exclusion for `%LOCALAPPDATA%\Programs\ArthERP_Pro` in Windows Security / your antivirus suite, only after verifying the SHA-256 hash matches `version.json`. |
| **Soundbox voice test is silent** | Check your counter speaker/Bluetooth volume in Windows. In `v4.2.0`, ArthERP Pro automatically falls back to offline **Windows SAPI** speech if online TTS is unavailable. Verify voice settings under `F10 → Smart Soundbox`. |
| **Thermal receipt text wraps or clips** | Open `F10 → Printers`, match your exact paper width (`80mm` 48-column vs `58mm` 32-column), and print the calibration test ruler. |
| **Logo or signature upload rejected** | Ensure Firm Logo is **`<= 1.0 MB`** (`300 × 120 px` ideal) and Authorised Signature is **`<= 500 KB`** (`300 × 150 px` ideal) in PNG/JPG format. |
| **Moving to a new PC after hardware failure** | Install ArthERP Pro on the new PC, choose **Restore from Backup**, select your latest `*.arthbak` file, and enter your saved 32-character Recovery Key. Contact **ArthERP Info Solutions** on WhatsApp ([`+91-9839700750`](https://wa.me/919839700750)) for hardware license transfer if needed. |

---

## 8. Installation & Licensing Support

- **Publisher:** ArthERP Info Solutions (*Smart Billing Smarter Growth*)
- **WhatsApp Activation & Support:** [`+91-9839700750`](https://wa.me/919839700750)
- **Email Support:** [tiwarishashikant365@gmail.com](mailto:tiwarishashikant365@gmail.com)

**Next Step:** Read [`Client_QuickStart.md`](./Client_QuickStart.md) for daily counter shortcuts, Smart Soundbox setup, HSN/SAC updates, CTS-2010 Cheque Printing, and Licensing activation.

---

*Made with ❤️ for Indian Businesses. • © 2026 ArthERP Info Solutions*
