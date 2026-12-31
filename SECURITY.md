# Security & Integrity Policy — ArthERP Pro

**Arth Info Solutions • Smart Billing, Smarter Growth**

ArthERP Pro is engineered from the ground up as an **offline-first, cryptographically verified** retail ERP. This document outlines how we protect your business data, how to verify every official release, and how to report security concerns.

---

## 1. Release Integrity & SHA-256 Verification

Every official ArthERP Pro Windows installer published in this repository is accompanied by a cryptographic **SHA-256** digest recorded in [`version.json`](./version.json) (and mirrored in [`releases/version.json`](./releases/version.json)).

### Verify Before Installing (Windows PowerShell)

```powershell
$expected = "bb0c8076a8d025469bdb1c358587671d78b7aa93311aeab66ed28b74f986f620"
$actual   = (Get-FileHash .\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { Write-Host "VERIFIED: Official ArthERP Pro v4.8.0 Installer" -ForegroundColor Green } `
else { Write-Host "WARNING: Checksum mismatch! Do NOT run this file." -ForegroundColor Red }
```

The release-validation workflow runs on pushes to `main` and pull requests to `main`, and verifies that:
- `version.json`, `releases/version.json`, and `docs/version.json` match the strict updater schema identically.
- `releases/SHA256SUMS.txt` and all documented installer digests and exact byte sizes match the canonical manifest.
- README, CHANGELOG, INSTALL_GUIDE, SECURITY, Client Quick Start, and all printable PDFs match current metadata with zero internal licensing or legacy module leakage.
- Portal HTML/JS stay strictly runtime-hydrated from `version.json` with zero hardcoded fallback literals.
- Zero private keys (`*.pem`, `*.key`), local databases (`*.db`, `*.sqlite`), source code directories, or internal manuals exist in this public repository.

---

## 2. Cryptographic & Offline Data Architecture

| Layer | Protection Mechanism |
| :--- | :--- |
| **Data Ownership (Offline-First)** | All billing, GST, E-Way Bill, Khata, and double-entry accounting records stay locally on your shop computer in an embedded SQLite WAL database. Zero mandatory cloud storage or third-party telemetry. |
| **Encrypted Daily Backups** | Automated daily backups (`%LOCALAPPDATA%\ArthERP\backups\*.arthbak`) and pre-migration upgrade snapshots are encrypted with **AES-256** using your unique 32-character **Disaster Recovery Key**. |
| **Offline Hardware-Bound Licensing** | Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions — no constant online check-ins required. |

---

## 3. Supported Versions

| Version | Security & Upgrade Support |
| :---: | :--- |
| `v4.8.x` | Actively supported and recommended |
| `v4.7.x` | Previous supported release |
| `v4.6.x` and earlier | Legacy / unsupported |

---

## 4. Reporting a Security Issue

If you discover a checksum discrepancy, suspicious mirror, or potential security vulnerability, please report it privately rather than opening a public GitHub issue:

- **Security Email:** [support.arthinfo@gmail.com](mailto:support.arthinfo@gmail.com)
- **Urgent WhatsApp Contact:** [`+91-9839700750`](https://wa.me/919839700750)

> **Privacy Reminder:** Never attach live shop `.db` files, `.lic` license files, or your 32-character **AES-256 Disaster Recovery Key** to any email or public issue report.

---

*Made with ❤️ for Indian Businesses. • © 2026 Arth Info Solutions*
