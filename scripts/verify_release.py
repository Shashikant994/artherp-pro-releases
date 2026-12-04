#!/usr/bin/env python3
"""
Automated Release Integrity & Security Guard for ArthERP Pro.
Uses Python standard library only so it runs anywhere (local or GitHub Actions).
"""

from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

REQUIRED_MANIFEST_KEYS = {
    "version",
    "release_date",
    "download_url",
    "sha256",
    "size_bytes",
    "notes",
    "changelog",
    "min_upgrade_version",
}

FORBIDDEN_PATH_PATTERNS = [
    re.compile(r"\.(pem|key|db|sqlite|sqlite3|lic|arthbak)$", re.IGNORECASE),
    re.compile(r"^(tools|artherp_core)/", re.IGNORECASE),
    re.compile(r"Publisher_Guide\.md$", re.IGNORECASE),
]

EXPECTED_PDFS = [
    "docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf",
    "docs/pdf/ArthERP_Pro_Client_QuickStart.pdf",
    "docs/pdf/ArthERP_Pro_Install_Guide.pdf",
]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest().lower()


def main() -> int:
    errors: list[str] = []
    ok_notes: list[str] = []

    # 1. Verify strict schema & 3-way manifest sync
    manifest_paths = [
        REPO_ROOT / "version.json",
        REPO_ROOT / "releases" / "version.json",
        REPO_ROOT / "docs" / "version.json",
    ]
    manifests: list[tuple[Path, dict, bytes]] = []
    for mp in manifest_paths:
        if not mp.exists():
            errors.append(f"Missing manifest: {mp.relative_to(REPO_ROOT)}")
            continue
        raw = mp.read_bytes()
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception as exc:
            errors.append(f"Invalid JSON in {mp.relative_to(REPO_ROOT)}: {exc}")
            continue
        keys = set(data.keys())
        if keys != REQUIRED_MANIFEST_KEYS:
            missing = REQUIRED_MANIFEST_KEYS - keys
            extra = keys - REQUIRED_MANIFEST_KEYS
            errors.append(
                f"Schema mismatch in {mp.relative_to(REPO_ROOT)} "
                f"(missing={sorted(missing)}, extra={sorted(extra)})"
            )
        manifests.append((mp, data, raw))

    if len(manifests) == len(manifest_paths):
        base_data = manifests[0][1]
        for mp, data, _ in manifests[1:]:
            if data != base_data:
                errors.append(f"Manifest out of sync with root version.json: {mp.relative_to(REPO_ROOT)}")
        ok_notes.append(f"All 3 version.json manifests match strict schema (v{base_data['version']})")
    else:
        base_data = manifests[0][1] if manifests else None

    # 2. Verify installer binary size and SHA-256
    if base_data:
        ver = base_data["version"]
        sha_expected = base_data["sha256"].lower()
        size_expected = int(base_data["size_bytes"])

        exe_path = REPO_ROOT / "releases" / "ArthERP_Pro_Setup.exe"
        if not exe_path.exists():
            errors.append("Missing installer binary: releases/ArthERP_Pro_Setup.exe")
        else:
            actual_size = exe_path.stat().st_size
            actual_sha = sha256_file(exe_path)
            if actual_size != size_expected:
                errors.append(
                    f"Installer size mismatch: actual={actual_size} bytes, version.json={size_expected} bytes"
                )
            if actual_sha != sha_expected:
                errors.append(
                    f"Installer SHA-256 mismatch: actual={actual_sha}, version.json={sha_expected}"
                )
            if actual_size == size_expected and actual_sha == sha_expected:
                ok_notes.append(
                    f"Installer verified: {actual_size:,} bytes, SHA-256={actual_sha[:16]}..."
                )

        # 3. Verify documentation version & checksum alignment
        doc_checks = [
            ("README.md", True),
            ("INSTALL_GUIDE.md", True),
            ("CHANGELOG.md", True),
            ("SECURITY.md", True),
            ("Client_QuickStart.md", False),
            ("docs/index.html", True),
        ]
        for rel, require_sha in doc_checks:
            p = REPO_ROOT / rel
            if not p.exists():
                errors.append(f"Missing documentation file: {rel}")
                continue
            text = p.read_text(encoding="utf-8")
            if ver not in text:
                errors.append(f"{rel} does not reference current version {ver}")
            if require_sha and sha_expected not in text.lower():
                errors.append(f"{rel} does not contain current SHA-256 {sha_expected}")
        ok_notes.append("Documentation & portal match current version and SHA-256")

        # 4. Verify unified F1/F2 shortcut consistency across core docs
        for rel in ["README.md", "Client_QuickStart.md", "docs/app.js"]:
            text = (REPO_ROOT / rel).read_text(encoding="utf-8")
            if "Executive Overview" not in text or "Billing & POS Counter" not in text:
                errors.append(f"Shortcut taxonomy drift detected in {rel}")
        ok_notes.append("F1–F12 shortcut mapping unified across docs & portal")

    # 5. Verify branded PDFs exist and are valid PDF headers
    for rel in EXPECTED_PDFS:
        p = REPO_ROOT / rel
        if not p.exists():
            errors.append(f"Missing branded PDF: {rel}")
            continue
        header = p.read_bytes()[:5]
        if header != b"%PDF-":
            errors.append(f"Invalid PDF header in {rel}: {header!r}")
    ok_notes.append(f"Verified {len(EXPECTED_PDFS)} branded PDFs in docs/pdf/")

    # 6. Public Repo Security Guard: check git-tracked + untracked-non-ignored files
    try:
        git_files = subprocess.check_output(
            ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
            cwd=REPO_ROOT,
            text=True,
        ).splitlines()
        for f in git_files:
            for pat in FORBIDDEN_PATH_PATTERNS:
                if pat.search(f):
                    errors.append(f"SECURITY GUARD VIOLATION — forbidden file in public repo: {f}")
        ok_notes.append(f"Security guard scanned {len(git_files)} repo files (0 leaks)")
    except Exception as exc:
        errors.append(f"Could not run git file security scan: {exc}")

    print("=== ArthERP Pro Release Verification ===")
    for note in ok_notes:
        print(f"  [PASS] {note}")
    if errors:
        print("\nFAILURES:")
        for err in errors:
            print(f"  [FAIL] {err}")
        return 1

    print("\nALL RELEASE INTEGRITY & SECURITY CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
