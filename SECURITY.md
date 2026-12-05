# Security & Integrity Policy — ArthERP Pro

**ArthERP Info Solutions • Smart Billing Smarter Growth**

ArthERP Pro is engineered from the ground up as an **offline-first, cryptographically verified** retail ERP. This document outlines how we protect your business data, how to verify every official release, and how to report security concerns.

---

## 1. Release Integrity & SHA-256 Verification

Every official ArthERP Pro Windows installer published in this repository is accompanied by a cryptographic **SHA-256** digest recorded in [`version.json`](./version.json) (and mirrored in [`releases/version.json`](./releases/version.json)).

### Verify Before Installing (Windows PowerShell)

```powershell
$expected = "2139f882db75480f1deb827626755d8875f8889bc40ff93f16307302935b1960"
$actual   = (Get-FileHash .\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { Write-Host "VERIFIED: Official ArthERP Pro v4.1.0 Installer" -ForegroundColor Green } `
else { Write-Host "WARNING: Checksum mismatch! Do NOT run this file." -ForegroundColor Red }
```

Our automated GitHub Actions workflow (`.github/workflows/validate-release.yml`) verifies on every push and pull request that:
- `version.json`, `releases/version.json`, and `docs/version.json` are strictly synchronized and schema-valid.
- `releases/ArthERP_Pro_Setup.exe` matches the published `sha256` hash and exact `size_bytes`.
- Zero private keys (`*.pem`, `*.key`), local databases (`*.db`, `*.sqlite`), source code directories, or internal publisher manuals exist in this public repository.

---

## 2. Cryptographic Architecture

| Layer | Protection Mechanism |
| :--- | :--- |
| **Data Ownership (Offline-First)** | All billing, GST, Khata, and double-entry accounting records stay locally on your shop computer in an embedded SQLite WAL database. Zero mandatory cloud storage or third-party telemetry. |
| **Encrypted Daily Backups** | Automated daily backups (`%LOCALAPPDATA%\ArthERP\backups\*.arthbak`) and pre-migration upgrade snapshots are encrypted with **AES-256** using your unique 32-character **Disaster Recovery Key**. |
| **Tamper-Proof Licensing** | Standalone software licenses are verified locally using hardware-bound **Ed25519** asymmetric digital signatures — no constant online DRM check-ins required. |
| **Local UPI Daemon Isolation** | The embedded ArthPay gateway helper binds strictly to loopback (`127.0.0.1:8088`), keeping counter traffic isolated to your local machine. |

---

## 3. Supported Versions

| Version | Security & Upgrade Support |
| :---: | :--- |
| `v3.1.x` | Actively supported (recommended) |
| `v3.0.x` | Supported via direct in-place upgrade to `v4.1.0` |
| `v2.x` | Direct in-place upgrade supported (`min_upgrade_version: 2.0.0`) |
| `< v2.0.0` | Unsupported — contact your authorized distributor for migration assistance |

---

## 4. Reporting a Security Issue

If you discover a checksum discrepancy, suspicious mirror, or potential security vulnerability, please report it privately rather than opening a public GitHub issue:

- **Security Email:** [tiwarishashikant365@gmail.com](mailto:tiwarishashikant365@gmail.com)
- **Urgent WhatsApp Contact:** [`+91-9839700750`](https://wa.me/919839700750)

> **Privacy Reminder:** Never attach live shop `.db` files, `.lic` license files, or your 32-character **AES-256 Disaster Recovery Key** to any email or public issue report.

---

*Made with ❤️ for Indian Businesses. • © 2026 ArthERP Info Solutions*
