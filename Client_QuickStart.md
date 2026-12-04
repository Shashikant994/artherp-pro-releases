# 🛍️ ArthERP Pro — Client Quick Start & Installation Guide
**High-Speed Retail Billing, Indian GST Compliance & Smart Soundbox POS**

Welcome to **ArthERP Pro** — the modern, reliable, and offline-first ERP designed specifically for Indian retail shops, supermarkets, pharmacies, and distributors.

---

## ⚡ 1. 1-Click Fast Installation

1. Double-click **`ArthERP_Pro_Setup.exe`**.
2. Follow the standard setup wizard.
3. The software installs cleanly to `%LOCALAPPDATA%\Programs\ArthERP_Pro` and places an **ArthERP Pro** shortcut on your Desktop.
4. **No Server Configuration Needed:** ArthERP Pro is fully self-contained. The embedded SQLite high-speed database engine and personal UPI gateway daemon (`127.0.0.1:8088`) run automatically in the background.

---

## ⌨️ 2. Essential POS Keyboard Shortcuts

ArthERP Pro is built for rapid, 100% mouse-free counter billing:

| Shortcut | Function / Screen |
| :---: | :--- |
| **`F1`** | **New Bill / Quick Sale** — Opens a new billing tab instantly |
| **`F2`** | **POS Billing Counter** — Barcode scan, item lookup & fast checkout |
| **`F3`** | **Inventory Master** — Items, MRP, Purchase Price, GST & Stock levels |
| **`F4`** | **Khata & Party Ledger** — Customer/Supplier accounts & Vasooli queue |
| **`F5`** | **GST Returns & Reconcile** — GSTR-1, GSTR-3B summary & GSTR-2B purchase import |
| **`F6`** | **Reports & Analytics** — Daybook, P&L, Tax registers & Dead stock |
| **`F7`** | **Purchase Invoices** — Inward stock entry & supplier bill management |
| **`F8`** | **Reprint / Bill History** — Instant Thermal (80mm/58mm) or Laser (A4/A5) reprint |
| **`F9`** | **Receive Payment / Vasooli** — Collect customer balance & record vouchers |
| **`F10`** | **Settings & Profile** — Business info, GSTIN, UPI ID, Printers & Soundbox |
| **`F11`** | **Customer 2nd Screen** — Toggle customer-facing dual monitor display |
| **`F12`** | **Save & Print (F12 / F10 in POS)** — Complete checkout & trigger receipt print |

---

## 🔑 3. Single-Node Standalone Licensing & Activation

ArthERP Pro uses secure, hardware-bound Ed25519 digital signatures.

### How to Activate Your Software:
1. Launch ArthERP Pro and press **`F10`** (or click **Settings**).
2. Go to the **Licensing & Updates** tab.
3. Click **"Copy Machine ID"** (e.g., `MCH-9F8A-77C1-4D2B`).
4. Send your Machine ID to your authorized ArthERP dealer or publisher via WhatsApp/Email.
5. You will receive either a **License PIN** (e.g., `ARTH-ABCD-1234-EF56-7890`) or a `.lic` file:
   * **If PIN:** Enter your PIN in the box and click **"Activate via PIN"**.
   * **If File:** Click **"Load License File (.lic)"** and select your file.
6. Your software is permanently activated with your registered firm name and book segments!

> 📌 **Single-Node Architecture Note:** Each license is securely tied to this computer node to guarantee maximum offline performance and local database integrity. (Multi-counter networked LAN modes are configured under Enterprise LAN licenses).

---

## 🛡️ 4. Crucial: New-PC Backup Recovery Key

> [!IMPORTANT]
> **Write down your Backup Recovery Key right after installation!**

ArthERP Pro encrypts all automated daily backups using **AES-256** encryption to protect your trade secrets, financial records, and customer credit list.

1. Go to **Settings (`F10`) → Backups & Security**.
2. Locate your **Disaster Recovery Key** (a 32-character secure passkey).
3. Click **"Copy Recovery Key"** or write it down in a safe physical diary or email draft.
4. **Why this is critical:**
   * Daily automated backups are stored at `%LOCALAPPDATA%\ArthERP\backups\*.arthbak`.
   * If your computer fails, gets stolen, or Windows is reinstalled, install ArthERP Pro on your new PC and select **"Restore from Backup"**.
   * Entering your saved Recovery Key will restore **100% of your bills, party balances, and stock history in under 5 seconds**!

---

## 🔊 5. Smart Soundbox Voice Announcements & 0% UPI

ArthERP Pro includes an embedded voice soundbox that speaks directly through your counter speakers or Bluetooth box:

1. In **POS Billing (`F2`)**, when you select **UPI**, a dynamic QR code appears for the customer.
2. When the customer completes payment, ArthERP Pro detects it, highlights green `PAID VIA ARTHPAY`, and speaks aloud:
   * *"₹520 ArthPay par prapt hue"* (Hindi) or *"Payment of Rupees 520 received on ArthPay"* (English).
3. Receipt prints automatically and the drawer opens without touching the mouse!
4. Customize your voice settings in **Settings (`F10`) → Smart Soundbox**:
   * Switch between **Hindi / English**.
   * Adjust speech volume and speed.
   * Add a personalized shop greeting (e.g., *"Shree Ganesh Supermarket mein aapka swagat hai"*).

---

## 🖥️ 6. Optional Customer-Facing 2nd Screen (F11)

If you have a dual-monitor counter or secondary display facing customers:
1. Press **`F11`** (or click **2nd Screen** in POS Billing).
2. Drag the customer window to your secondary display.
3. The customer sees their live cart items, savings banner, and instant scannable payment QR code.
4. On payment completion, an animated emerald green confirmation screen appears automatically.

---

## 🖨️ 7. Printer Compatibility

* **Thermal Receipt Printers:** TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta (80mm 48-column / 58mm 32-column).
* **Laser / Inkjet Printers:** HP, Canon, Brother, Epson (A4 Classic, A4 Modern, A5 Adaptive Portrait).
* Go to **Settings (`F10`) → Printers** to select your printer and print a calibration test ruler.

---

**ArthERP Pro Customer Support:**
For technical assistance or license renewal, contact your authorized distributor.
*Website: [https://github.com/Shashikant994/artherp-pro-releases](https://github.com/Shashikant994/artherp-pro-releases)*
