#!/usr/bin/env python3
"""Release integrity and publication consistency checks for ArthERP Pro.

Standard-library only. Run from any directory with:
  python3 scripts/verify_release.py
  python3 scripts/verify_release.py --check-remote
"""
from __future__ import annotations

import argparse
import base64
import datetime as dt
import hashlib
import html
import json
import re
import subprocess
import sys
import time
import zlib
from pathlib import Path, PurePosixPath
from urllib.error import URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

REPO_ROOT = Path(__file__).resolve().parent.parent
REPOSITORY = "Shashikant994/artherp-pro-releases"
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
SHA256_RE = re.compile(r"^[0-9a-f]{64}$")
SEMVER_RE = re.compile(r"^\d+\.\d+\.\d+$")

# Reviewed historical release records. Do not change these to make a check pass;
# changes require verification against that release's own artifact and record.
HISTORICAL_RELEASES = {
    "4.0.0": {
        "release_date": "2026-12-04",
        "sha256": "e61a52efc09ecd8b8724d2136588c8a663484c47287fb585275918ea03649323",
        "size_bytes": 29124921,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.0.0/ArthERP_Pro_Setup.exe",
    },
    "4.1.0": {
        "release_date": "2026-12-05",
        "sha256": "2139f882db75480f1deb827626755d8875f8889bc40ff93f16307302935b1960",
        "size_bytes": 30165751,
        "artifact_url": "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/952134b45b7885fe83b419496e9bb0cde57d5e04/releases/ArthERP_Pro_Setup.exe",
    },
    "4.3.1": {
        "release_date": "2026-12-16",
        "sha256": "56d32c68e9b16ab86746a2399e92279fb6fa5cf391b1478f11a3bee9139b2188",
        "size_bytes": 30758745,
        "artifact_url": "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/5cca467700d95527ccf41e72d41c1f2b003eb23b/releases/ArthERP_Pro_Setup.exe",
    },
    "4.4.0": {
        "release_date": "2026-12-28",
        "sha256": "1044eb5cd9c2910803cea79ff55fa5a8fefcecab0a41f72aa4832b70937f21a2",
        "size_bytes": 29250842,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.4.0/ArthERP_Pro_Setup.exe",
    },
    "4.5.0": {
        "release_date": "2026-12-29",
        "sha256": "6cd896ea2111a48931ee8fe1371cc4361d4be66ac6b8cd21c27fd487a7195d23",
        "size_bytes": 29289694,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.5.0/ArthERP_Pro_Setup.exe",
    },
    "4.6.0": {
        "release_date": "2026-12-29",
        "sha256": "40b202bd9d1ebc2c08619248d5b72fae67067124e33b02d46684fc82a649b0de",
        "size_bytes": 29124792,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.6.0/ArthERP_Pro_Setup.exe",
    },
    "4.7.0": {
        "release_date": "2026-12-29",
        "sha256": "cffa147e1d5b3b7c9eaceec997ef3ffa145772feafcfb971247f4c3d818f4426",
        "size_bytes": 27958278,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.7.0/ArthERP_Pro_Setup.exe",
    },
    "4.8.0": {
        "release_date": "2026-12-31",
        "sha256": "bb0c8076a8d025469bdb1c358587671d78b7aa93311aeab66ed28b74f986f620",
        "size_bytes": 27969248,
        "artifact_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.8.0/ArthERP_Pro_Setup.exe",
    },
}
SUPPORT_POLICY = (
    "v4.9.x actively supported and recommended; "
    "v4.8.x previous supported release; "
    "v4.7.x and earlier legacy / unsupported."
)
PUBLIC_BANNED_TERMS = (
    "Arth License Issuer",
    "publisher-side",
    "2-software",
    "two-software",
    "2-सॉफ्टवेयर",
    "public key only",
    "पब्लिक की",
    "Ed25519",
    "Soundbox",
    "ArthPay",
    "UPI Listener",
    "Pharma Distribution",
    "Not built for",
    "Smart Billing Smarter Growth",
    "ArthERP Info Solutions",
)
FORBIDDEN_PATH_PATTERNS = [
    re.compile(r"\.(pem|key|db|sqlite|sqlite3|lic|arthbak)$", re.IGNORECASE),
    re.compile(r"^(tools|artherp_core)/", re.IGNORECASE),
    re.compile(r"Publisher_Guide\.md$", re.IGNORECASE),
    re.compile(r"^docs/.*(?:audit|security).*\.md$", re.IGNORECASE),
]


def find_forbidden_repo_paths(filenames: list[str]) -> list[str]:
    violations: list[str] = []
    for filename in filenames:
        normalized = filename.replace("\\", "/")
        for pattern in FORBIDDEN_PATH_PATTERNS:
            if pattern.search(normalized):
                violations.append(filename)
                break
    return violations
EXPECTED_PDFS = [
    "docs/pdf/ArthERP_Pro_POS_Shortcuts_Card.pdf",
    "docs/pdf/ArthERP_Pro_Client_QuickStart.pdf",
    "docs/pdf/ArthERP_Pro_Install_Guide.pdf",
    "docs/pdf/ArthERP_Pro_Sample_Invoice.pdf",
]
CURRENT_INSTALLER_URL_RE = re.compile(
    rf"^https://raw\.githubusercontent\.com/{re.escape(REPOSITORY)}/[0-9a-f]{{40}}/"
    r"releases/ArthERP_Pro_Setup\.exe$"
)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _unique_object(pairs: list[tuple[str, object]]) -> dict[str, object]:
    obj: dict[str, object] = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"duplicate JSON key: {key}")
        obj[key] = value
    return obj


def strict_json_loads(raw: str) -> object:
    return json.loads(raw, object_pairs_hook=_unique_object)


def is_version_pinned_url(url: str, version: str) -> bool:
    """Accept only the official versioned Release asset or a commit-pinned raw URL."""
    if not isinstance(url, str):
        return False
    expected_release_path = (
        f"/{REPOSITORY}/releases/download/v{version}/ArthERP_Pro_Setup.exe"
    )
    parts = urlsplit(url)
    if parts.scheme != "https" or parts.query or parts.fragment:
        return False
    if parts.netloc == "github.com" and parts.path == expected_release_path:
        return True
    return parts.netloc == "raw.githubusercontent.com" and bool(
        CURRENT_INSTALLER_URL_RE.fullmatch(url)
    )


def parse_sha256sums(text: str) -> dict[str, str]:
    """Parse sha256sum-compatible lines and reject malformed/duplicate entries."""
    entries: dict[str, str] = {}
    for line_no, raw_line in enumerate(text.splitlines(), 1):
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        match = re.fullmatch(r"([0-9a-fA-F]{64})\s+[*]?(.+?)\s*", line)
        if not match:
            raise ValueError(f"malformed SHA256SUMS line {line_no}")
        digest, filename = match.group(1).lower(), match.group(2)
        rel = PurePosixPath(filename)
        if rel.is_absolute() or ".." in rel.parts or not filename.strip():
            raise ValueError(f"unsafe SHA256SUMS path on line {line_no}: {filename}")
        if filename in entries:
            raise ValueError(f"duplicate SHA256SUMS path: {filename}")
        entries[filename] = digest
    return entries


def extract_js_fallback(text: str) -> dict[str, object]:
    match = re.search(
        r"const\s+FALLBACK_MANIFEST\s*=\s*(\{.*?\n\});",
        text,
        re.DOTALL,
    )
    if not match:
        raise ValueError("FALLBACK_MANIFEST object not found in docs/app.js")
    # The fallback is deliberately kept JSON-compatible so it can be compared
    # structurally with the canonical updater manifest.
    parsed = strict_json_loads(match.group(1))
    if not isinstance(parsed, dict):
        raise ValueError("FALLBACK_MANIFEST is not an object")
    return parsed


def html_element_text(document: str, element_id: str) -> str:
    pattern = re.compile(
        rf"<(?P<tag>[A-Za-z][\w:-]*)\b[^>]*\bid=[\"']{re.escape(element_id)}[\"'][^>]*>"
        rf"(?P<body>.*?)</(?P=tag)\s*>",
        re.IGNORECASE | re.DOTALL,
    )
    match = pattern.search(document)
    if not match:
        raise ValueError(f"HTML element id={element_id!r} not found")
    body = re.sub(r"<[^>]+>", "", match.group("body"))
    return html.unescape(body).strip()


def html_download_href(document: str) -> str:
    match = re.search(
        r"<a\b[^>]*\bid=[\"']download-btn[\"'][^>]*>",
        document,
        re.IGNORECASE | re.DOTALL,
    )
    if not match:
        raise ValueError("download button id=download-btn not found")
    href = re.search(r"\bhref=[\"']([^\"']+)[\"']", match.group(0), re.IGNORECASE)
    if not href:
        raise ValueError("download button has no href")
    return html.unescape(href.group(1))


def extract_markdown_section(text: str, heading_pattern: str) -> str:
    lines = text.splitlines()
    start = next(
        (index for index, line in enumerate(lines) if re.search(heading_pattern, line)),
        None,
    )
    if start is None:
        raise ValueError(f"Markdown section not found: {heading_pattern}")
    end = next(
        (index for index in range(start + 1, len(lines)) if re.match(r"^##\s", lines[index])),
        len(lines),
    )
    return "\n".join(lines[start:end])


def format_decimal_mb(size_bytes: int) -> str:
    return f"{size_bytes / 1_000_000:.2f} MB"


def _read_text(root: Path, relative: str, errors: list[str]) -> str | None:
    path = root / relative
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeError) as exc:
        errors.append(f"Could not read {relative}: {exc}")
        return None


def _load_manifest(root: Path, relative: str, errors: list[str]) -> dict[str, object] | None:
    raw = _read_text(root, relative, errors)
    if raw is None:
        return None
    try:
        data = strict_json_loads(raw)
    except (json.JSONDecodeError, ValueError) as exc:
        errors.append(f"Invalid JSON in {relative}: {exc}")
        return None
    if not isinstance(data, dict):
        errors.append(f"Manifest {relative} must be a JSON object")
        return None
    if set(data) != REQUIRED_MANIFEST_KEYS:
        errors.append(
            f"Schema mismatch in {relative}: missing={sorted(REQUIRED_MANIFEST_KEYS - set(data))}, "
            f"extra={sorted(set(data) - REQUIRED_MANIFEST_KEYS)}"
        )
        return None
    version = data.get("version")
    release_date = data.get("release_date")
    download_url = data.get("download_url")
    sha256 = data.get("sha256")
    size_bytes = data.get("size_bytes")
    notes = data.get("notes")
    changelog = data.get("changelog")
    min_upgrade = data.get("min_upgrade_version")
    if not isinstance(version, str) or not SEMVER_RE.fullmatch(version):
        errors.append(f"Invalid semantic version in {relative}")
    if not isinstance(release_date, str):
        errors.append(f"release_date must be a string in {relative}")
    else:
        try:
            if dt.date.fromisoformat(release_date).isoformat() != release_date:
                raise ValueError("not canonical ISO date")
        except ValueError:
            errors.append(f"release_date must be YYYY-MM-DD in {relative}")
    if not isinstance(sha256, str) or not SHA256_RE.fullmatch(sha256):
        errors.append(f"sha256 must be 64 lowercase hex characters in {relative}")
    if isinstance(size_bytes, bool) or not isinstance(size_bytes, int) or size_bytes <= 0:
        errors.append(f"size_bytes must be a positive integer in {relative}")
    if not isinstance(download_url, str) or not isinstance(version, str) or not is_version_pinned_url(download_url, version):
        errors.append(f"download_url must be an official versioned or commit-pinned URL in {relative}")
    if not isinstance(notes, str) or not notes.strip():
        errors.append(f"notes must be a non-empty string in {relative}")
    if not isinstance(changelog, list) or not changelog or not all(isinstance(item, str) and item.strip() for item in changelog):
        errors.append(f"changelog must be a non-empty array of non-empty strings in {relative}")
    if not isinstance(min_upgrade, str) or not SEMVER_RE.fullmatch(min_upgrade):
        errors.append(f"min_upgrade_version must be semantic version in {relative}")
    return data


def _check_current_url_links(text: str, version: str, expected_url: str, relative: str, errors: list[str]) -> None:
    urls = re.findall(r"https://[^\s)\]>\"']+ArthERP_Pro_Setup\.exe", text)
    if not urls:
        errors.append(f"No installer URL found in {relative}")
        return
    for url in urls:
        if url.rstrip(".,`") != expected_url or not is_version_pinned_url(url.rstrip(".,`"), version):
            errors.append(f"Non-canonical or mutable installer URL in {relative}: {url}")


def _validate_historical(root: Path, changelog: str | None, errors: list[str]) -> bool:
    before = len(errors)
    ledger_path = root / "releases" / "HISTORICAL_RELEASES.json"
    try:
        ledger = strict_json_loads(ledger_path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError, ValueError) as exc:
        errors.append(f"Invalid or missing releases/HISTORICAL_RELEASES.json: {exc}")
        return False
    if ledger != HISTORICAL_RELEASES:
        errors.append("Historical release ledger changed without matching reviewed checks")
    if changelog is None:
        return False
    try:
        section = extract_markdown_section(changelog, r"^##\s+\[v4\.1\.0\]")
    except ValueError as exc:
        errors.append(str(exc))
        return False
    v41 = HISTORICAL_RELEASES["4.1.0"]
    expected_heading = "## [v4.1.0] — 2026-12-05"
    expected_size = "30,165,751 bytes"
    expected_display = "30.17 MB"
    correction_note = (
        "> **Documentation correction (2026-12-08):** Corrects previously misattributed "
        "v4.1.0 artifact metadata; the v4.1.0 tag and installer are unchanged."
    )
    normalized_section = section.replace("`", "")
    for expected, label in [
        (expected_heading, "release date"),
        (v41["artifact_url"], "version-pinned artifact URL"),
        (expected_size, "exact artifact size"),
        (expected_display, "decimal size display"),
        (v41["sha256"], "historical SHA-256"),
        (correction_note, "documentation-correction notice"),
    ]:
        if expected not in normalized_section:
            errors.append(f"CHANGELOG.md v4.1.0 section has incorrect {label}")
    if str(HISTORICAL_RELEASES["4.0.0"]["size_bytes"]) in section:
        errors.append("v4.1.0 changelog contains the v4.0.0 artifact size")
    if HISTORICAL_RELEASES["4.0.0"]["sha256"] in section:
        errors.append("v4.1.0 changelog contains the v4.0.0 artifact checksum")
    current_manifest = _load_manifest(root, "version.json", errors)
    if current_manifest and current_manifest.get("sha256") in section:
        errors.append("v4.1.0 changelog must not reuse the current release checksum")
    return len(errors) == before


def _validate_markdown_release_metadata(root: Path, manifest: dict[str, object], errors: list[str]) -> bool:
    before = len(errors)
    version = str(manifest["version"])
    date = str(manifest["release_date"])
    digest = str(manifest["sha256"])
    size = int(manifest["size_bytes"])
    url = str(manifest["download_url"])
    size_text = f"{size:,} bytes"
    display_size = format_decimal_mb(size)
    support = SUPPORT_POLICY

    readme = _read_text(root, "README.md", errors)
    if readme is not None:
        try:
            section = extract_markdown_section(readme, r"^##\s+Latest Release\b")
            normalized_section = section.replace("`", "")
            for expected, label in [
                (date, "release date"),
                (size_text, "exact size"),
                (display_size, "decimal size"),
                (digest, "SHA-256"),
                (url, "pinned download URL"),
                (support, "support policy"),
            ]:
                if expected not in normalized_section:
                    errors.append(f"README.md Latest Release section has incorrect/missing {label}")
        except ValueError as exc:
            errors.append(str(exc))
        _check_current_url_links(readme, version, url, "README.md", errors)

    changelog = _read_text(root, "CHANGELOG.md", errors)
    if changelog is not None:
        try:
            section = extract_markdown_section(changelog, rf"^##\s+\[v{re.escape(version)}\]")
            normalized_section = section.replace("`", "")
            for expected, label in [
                (f"— {date}", "release date"),
                (size_text, "exact size"),
                (display_size, "decimal size"),
                (digest, "SHA-256"),
                (url, "pinned download URL"),
                (support, "support policy"),
            ]:
                if expected not in normalized_section:
                    errors.append(f"CHANGELOG.md v{version} section has incorrect/missing {label}")
        except ValueError as exc:
            errors.append(str(exc))
        _check_current_url_links(section, version, url, f"CHANGELOG.md v{version}", errors)

    install_guide = _read_text(root, "INSTALL_GUIDE.md", errors)
    if install_guide is not None:
        top = install_guide.split("---", 1)[0]
        normalized_top = top.replace("`", "")
        for expected, label in [
            (date, "release date"),
            (size_text, "exact size"),
            (display_size, "decimal size"),
            (support, "support policy"),
        ]:
            if expected not in normalized_top:
                errors.append(f"INSTALL_GUIDE.md release header has incorrect/missing {label}")
        if digest not in install_guide:
            errors.append("INSTALL_GUIDE.md does not state the current SHA-256")
        _check_current_url_links(install_guide, version, url, "INSTALL_GUIDE.md", errors)

    security = _read_text(root, "SECURITY.md", errors)
    if security is not None:
        if digest not in security:
            errors.append("SECURITY.md does not contain the current release SHA-256")
        maj, minor = (int(x) for x in version.split(".")[:2])
        cur_line = f"`v{maj}.{minor}.x` | Actively supported and recommended"
        prev_line = f"`v{maj}.{max(0, minor - 1)}.x` | Previous supported release"
        leg_line = f"`v{maj}.{max(0, minor - 2)}.x` and earlier | Legacy / unsupported"
        if cur_line not in security:
            errors.append(f"SECURITY.md must contain {cur_line}")
        if prev_line not in security:
            errors.append(f"SECURITY.md must contain {prev_line}")
        if leg_line not in security:
            errors.append(f"SECURITY.md must contain {leg_line}")

    quick_start = _read_text(root, "Client_QuickStart.md", errors)
    if quick_start is not None:
        normalized_quick_start = quick_start.replace("`", "")
        if support not in quick_start:
            errors.append("Client_QuickStart.md does not state the approved support policy")
        if f"v{version}" not in quick_start or size_text not in normalized_quick_start or display_size not in normalized_quick_start:
            errors.append("Client_QuickStart.md current release version/size is inconsistent")
    return len(errors) == before


def _validate_portal_fallbacks(root: Path, manifest: dict[str, object], errors: list[str]) -> bool:
    before = len(errors)
    html_text = _read_text(root, "docs/index.html", errors)
    portal_js_text = _read_text(root, "docs/portal.js", errors)
    theme_init_text = _read_text(root, "docs/theme-init.js", errors)
    app_js_path = root / "docs" / "app.js"
    if html_text is None or portal_js_text is None or theme_init_text is None:
        return False
    try:
        version = str(manifest["version"])
        date = str(manifest["release_date"])
        digest = str(manifest["sha256"])
        size = int(manifest["size_bytes"])
        url = str(manifest["download_url"])

        forbidden_literals = [
            (version, "version literal"),
            (f"v{version}", "prefixed version literal"),
            (date, "release_date literal"),
            (str(size), "raw size_bytes literal"),
            (f"{size:,}", "formatted byte-count literal"),
            (format_decimal_mb(size), "formatted MB size literal"),
            (digest, "sha256 digest literal"),
            (url, "download_url literal"),
            ("ArthERP_Pro_Setup.exe", "installer filename literal"),
            (SUPPORT_POLICY, "support policy literal"),
        ]
        stale_markers = [
            "28.95 MB",
            "30,165,751 B",
            "3c457fae8d6a20698c984d7fb1f70cb26c92a7ac0ce40cb48947927f5c740853",
            "6b09c3d1669ec9668bb0997f5cb441a0c4109d4d6b58332cd73c1779a089b8c7",
            "artherp-pro-core/releases/tag/v4.2.0",
            "raw/main/releases/ArthERP_Pro_Setup.exe",
        ]

        for rel_path, content in (
            ("docs/index.html", html_text),
            ("docs/portal.js", portal_js_text),
            ("docs/theme-init.js", theme_init_text),
        ):
            for literal, label in forbidden_literals:
                if literal and literal in content:
                    errors.append(f"{rel_path} must not contain hardcoded {label}: {literal}")
            for marker in stale_markers:
                if marker in content:
                    errors.append(f"{rel_path} contains stale release fallback data: {marker}")
            if re.search(r"\bv\d+\.\d+\.\d+\b", content):
                errors.append(f"{rel_path} must not contain hardcoded semantic version strings")
            if re.search(r"\b[0-9a-f]{64}\b", content, re.IGNORECASE):
                errors.append(f"{rel_path} must not contain hardcoded 64-char hex SHA-256 digests")
            if "ArthERP Info Solutions" in content:
                errors.append(f"{rel_path} contains non-canonical branding: ArthERP Info Solutions")

        for dead_css in ("docs/styles.css", "docs/refresh.css"):
            if (root / dead_css).exists():
                errors.append(f"Dead stylesheet {dead_css} must be removed (use docs/portal.css only)")
        if '<link rel="stylesheet" href="./portal.css">' not in html_text:
            errors.append("docs/index.html must reference ./portal.css")
        if '<script src="./theme-init.js"></script>' not in html_text:
            errors.append("docs/index.html must load external pre-paint ./theme-init.js")
        if '<script src="./portal.js" defer></script>' not in html_text:
            errors.append("docs/index.html must load ./portal.js")
        if html_download_href(html_text) != "#release":
            errors.append("docs/index.html download button must not hardcode a release download URL")
        if html_element_text(html_text, "m-sha256") != "":
            errors.append("docs/index.html #m-sha256 must be empty until runtime hydration")
        if html_element_text(html_text, "ps-verify-code") != "":
            errors.append("docs/index.html #ps-verify-code must be empty until runtime hydration")
        if '<meta http-equiv="Content-Security-Policy"' not in html_text:
            errors.append("docs/index.html is missing a Content-Security-Policy meta tag")
        if re.search(r"\bonerror\s*=", html_text, re.IGNORECASE):
            errors.append("docs/index.html must not contain inline onerror= handlers")
        if "Arth Info Solutions" not in html_text:
            errors.append("docs/index.html must state canonical publisher branding: Arth Info Solutions")

        if 'fetch("./version.json"' not in portal_js_text:
            errors.append("docs/portal.js must load manifest metadata dynamically from ./version.json")
        if "innerHTML" in portal_js_text:
            errors.append("docs/portal.js must render DOM content with textContent, never innerHTML")
        if "Shashikant994/artherp-pro-releases/" not in portal_js_text or "isTrustedDownloadUrl" not in portal_js_text:
            errors.append("docs/portal.js must validate manifest download_url via isTrustedDownloadUrl")
        if "applyUnavailableState" not in portal_js_text:
            errors.append("docs/portal.js must render a clean unavailable state on manifest fetch failure")
        if "arth-theme" not in theme_init_text or "arth-theme" not in portal_js_text:
            errors.append("Portal theme scripts must share the localStorage key 'arth-theme'")
        if "arth-lang" not in theme_init_text or "arth-lang" not in portal_js_text:
            errors.append("Portal language scripts must share the localStorage key 'arth-lang'")
        portal_css_text = _read_text(root, "docs/portal.css", errors) or ""
        if any(legacy in (html_text + portal_css_text).lower() for legacy in ("#102a24", "orbit-a", "hero-stamp", "float-note")):
            errors.append("Legacy Peacock Feather / orb CSS tokens must remain removed from portal")
        for forbidden_portal in (
            "soundbox",
            "arthpay",
            "upi listener",
            "not built for",
            "pharma distribution",
            "loyalty points",
            "local ai",
            "macos",
            "smart billing smarter growth",
        ):
            if forbidden_portal in html_text.lower() or forbidden_portal in portal_js_text.lower():
                errors.append(f"Excluded portal copy found ({forbidden_portal}) in docs/index.html or docs/portal.js")
        if "Smart Billing, Smarter Growth" not in html_text or "Smart Billing, Smarter Growth" not in portal_js_text:
            errors.append("Canonical tagline 'Smart Billing, Smarter Growth' must appear in docs/index.html and docs/portal.js")
        if "wa.me/919839700750" not in html_text:
            errors.append("docs/index.html must include WhatsApp Demo CTA link (wa.me/919839700750)")
        if "aspect-ratio: 9 / 5" not in portal_css_text or "object-fit: contain" not in portal_css_text:
            errors.append("docs/portal.css must preserve 9:5 object-fit: contain framing for landscape screenshots")
        docs_manifest_text = _read_text(root, "docs/version.json", errors) or ""
        for doc_rel, doc_body in (
            ("docs/index.html", html_text),
            ("docs/portal.js", portal_js_text),
            ("docs/theme-init.js", theme_init_text),
            ("docs/version.json", docs_manifest_text),
        ):
            lowered = doc_body.lower()
            for term in PUBLIC_BANNED_TERMS:
                if term.lower() in lowered:
                    errors.append(f"Forbidden public term {term!r} found in {doc_rel}")

        if app_js_path.exists():
            errors.append("Retired docs/app.js must be deleted from repository")
        if (root / "assets").exists():
            errors.append("Duplicate root assets/ folder must be deleted (use docs/assets/ only)")
    except (ValueError, json.JSONDecodeError) as exc:
        errors.append(f"Could not validate portal fallback metadata: {exc}")
    return len(errors) == before


def _validate_support_policy_in_manifest(manifest: dict[str, object], errors: list[str]) -> None:
    policy = manifest.get("support_policy")
    if isinstance(policy, str) and policy.strip():
        if SUPPORT_POLICY not in policy:
            errors.append("version.json support_policy must state the approved support policy")
        return
    notes = manifest.get("notes")
    if not isinstance(notes, str) or SUPPORT_POLICY not in notes:
        errors.append("version.json must state the approved support policy in notes or support_policy")


def extract_pdf_text(pdf_path: Path) -> str:
    """Pure-stdlib ReportLab & Qt Skia PDF text extractor (ASCII85/Flate + per-font CMap)."""
    raw = pdf_path.read_bytes()

    def _decompress_blob(blob: bytes) -> bytes:
        data: bytes | None = None
        if blob.endswith(b"~>"):
            try:
                data = zlib.decompress(base64.a85decode(blob, adobe=True))
            except Exception:
                data = None
        if data is None:
            try:
                data = zlib.decompress(blob)
            except Exception:
                data = blob
        return data

    def _parse_cmap(stream_bytes: bytes) -> dict[str, str]:
        cm: dict[str, str] = {}
        for blk in re.finditer(rb"beginbfchar(.*?)endbfchar", stream_bytes, re.DOTALL):
            for mm in re.finditer(rb"<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>", blk.group(1)):
                raw_u = bytes.fromhex(mm.group(2).decode("ascii"))
                cm[mm.group(1).decode("ascii").lower()] = raw_u.decode("utf-16-be", errors="ignore")
        for blk in re.finditer(rb"beginbfrange(.*?)endbfrange", stream_bytes, re.DOTALL):
            for line in blk.group(1).splitlines():
                arr = re.match(rb"\s*<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+\[([^\]]+)\]", line)
                if arr:
                    si = int(arr.group(1), 16)
                    w = len(arr.group(1))
                    for off, val_hex in enumerate(re.findall(rb"<([0-9A-Fa-f]+)>", arr.group(3))):
                        raw_u = bytes.fromhex(val_hex.decode("ascii"))
                        cm[f"{si + off:0{w}x}"] = raw_u.decode("utf-16-be", errors="ignore")
                    continue
                rng = re.match(rb"\s*<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>", line)
                if rng:
                    si = int(rng.group(1), 16)
                    ei = int(rng.group(2), 16)
                    cu = int(rng.group(3), 16)
                    w = len(rng.group(1))
                    for code in range(si, ei + 1):
                        cm[f"{code:0{w}x}"] = chr(cu)
                        cu += 1
        return cm

    objs = {int(m.group(1)): m.group(2) for m in re.finditer(rb"(\d+)\s+0\s+obj\b(.*?)endobj", raw, re.DOTALL)}

    def _obj_stream(oid: int) -> bytes:
        sm = re.search(rb"stream\r?\n(.*?)endstream", objs.get(oid, b""), re.DOTALL)
        return _decompress_blob(sm.group(1).strip()) if sm else b""

    font_cmaps: dict[int, dict[str, str]] = {}
    for oid, body in objs.items():
        tu = re.search(rb"/ToUnicode\s+(\d+)\s+0\s+R", body)
        if tu:
            font_cmaps[oid] = _parse_cmap(_obj_stream(int(tu.group(1))))

    if font_cmaps:
        fmap: dict[str, dict[str, str]] = {}
        global_cm: dict[str, str] = {}
        for cm in font_cmaps.values():
            global_cm.update(cm)
        for body in objs.values():
            for fm in re.finditer(rb"/(F\d+)\s+(\d+)\s+0\s+R", body):
                ref = int(fm.group(2))
                if ref in font_cmaps:
                    fmap[fm.group(1).decode("ascii")] = font_cmaps[ref]
        chunks: list[str] = []
        for oid in sorted(objs):
            st = _obj_stream(oid)
            if b"BT" not in st:
                continue
            cur_f: str | None = None
            for tok in re.finditer(rb"/(F\d+)\s+[\d.]+\s+Tf|<([0-9A-Fa-f]+)>|\(((?:\\.|[^\\)])*)\)", st):
                if tok.group(1):
                    cur_f = tok.group(1).decode("ascii")
                elif tok.group(2):
                    hx = tok.group(2).decode("ascii").lower()
                    cm = fmap.get(cur_f or "", global_cm)
                    step = 4 if (cm and len(next(iter(cm))) == 4 and len(hx) % 4 == 0) else 2
                    chunks.append("".join(cm.get(hx[i:i + step], "" if step == 4 else chr(int(hx[i:i + step], 16))) for i in range(0, len(hx), step)))
                elif tok.group(3):
                    txt = tok.group(3).decode("latin1", errors="ignore")
                    txt = txt.replace(r"\(", "(").replace(r"\)", ")").replace(r"\\", "\\")
                    chunks.append(txt)
            chunks.append(" ")
        return re.sub(r"[\t\s]+", " ", "".join(chunks))

    streams = [_decompress_blob(m.group(1).strip()) for m in re.finditer(rb"stream\r?\n(.*?)endstream", raw, re.DOTALL)]
    cmap: dict[str, str] = {}
    for st in streams:
        if b"begincmap" in st:
            cmap.update(_parse_cmap(st))

    def _dec_hex(hex_str: str) -> str:
        out: list[str] = []
        for idx in range(0, len(hex_str), 2):
            b2 = hex_str[idx:idx + 2].lower()
            out.append(cmap.get(b2, chr(int(b2, 16))))
        return "".join(out)

    pieces: list[str] = []
    for st in streams:
        if b"BT" not in st:
            continue
        for token in re.finditer(rb"<([0-9A-Fa-f]+)>|\(((?:\\.|[^\\)])*)\)", st):
            if token.group(1):
                pieces.append(_dec_hex(token.group(1).decode("ascii")))
            elif token.group(2):
                txt = token.group(2).decode("latin1", errors="ignore")
                txt = txt.replace(r"\(", "(").replace(r"\)", ")").replace(r"\\", "\\")
                pieces.append(txt)
    return " ".join(pieces)


def _validate_public_leaks_and_tagline(root: Path, errors: list[str]) -> bool:
    before = len(errors)
    text_surfaces = [
        "README.md",
        "SECURITY.md",
        "Client_QuickStart.md",
        "INSTALL_GUIDE.md",
        "CHANGELOG.md",
        "version.json",
        "releases/version.json",
        "docs/version.json",
        "docs/index.html",
        "docs/portal.js",
        "docs/theme-init.js",
        "docs/portal.css",
        "scripts/build_pdfs.py",
        ".github/ISSUE_TEMPLATE/bug_report.md",
        ".github/ISSUE_TEMPLATE/support_request.md",
    ]
    for rel in text_surfaces:
        content = _read_text(root, rel, errors)
        if content is None:
            continue
        lowered = content.lower()
        for term in PUBLIC_BANNED_TERMS:
            if term.lower() in lowered:
                errors.append(f"Public privacy/branding guard violation ({term!r}) in {rel}")
        if rel in {
            "README.md",
            "SECURITY.md",
            "Client_QuickStart.md",
            "INSTALL_GUIDE.md",
            "docs/index.html",
            "docs/portal.js",
            "scripts/build_pdfs.py",
        } and "Smart Billing, Smarter Growth" not in content:
            errors.append(f"Exact tagline 'Smart Billing, Smarter Growth' missing from {rel}")

    for pdf_rel in EXPECTED_PDFS:
        pdf_path = root / pdf_rel
        if not pdf_path.is_file():
            continue
        extracted = extract_pdf_text(pdf_path)
        lowered_pdf = extracted.lower()
        for term in PUBLIC_BANNED_TERMS:
            if term.lower() in lowered_pdf:
                errors.append(f"Extracted PDF text violation ({term!r}) in {pdf_rel}")
        if "Smart Billing, Smarter Growth" not in extracted:
            errors.append(f"Extracted PDF text missing exact tagline 'Smart Billing, Smarter Growth' in {pdf_rel}")
    return len(errors) == before


def _validate_download_remote(url: str, expected_size: int, expected_sha: str, errors: list[str]) -> bool:
    request = Request(url, headers={"User-Agent": "ArthERP-Release-Integrity-Check/1.0"})
    digest = hashlib.sha256()
    size = 0
    try:
        with urlopen(request, timeout=90) as response:
            if response.status != 200:
                errors.append(f"Pinned download URL returned HTTP {response.status}")
                return False
            for chunk in iter(lambda: response.read(1024 * 1024), b""):
                size += len(chunk)
                digest.update(chunk)
    except (OSError, URLError, TimeoutError) as exc:
        errors.append(f"Could not fetch pinned installer URL: {exc}")
        return False
    remote_sha = digest.hexdigest()
    if size != expected_size:
        errors.append(f"Pinned download size mismatch: remote={size}, manifest={expected_size}")
    if remote_sha != expected_sha:
        errors.append(f"Pinned download SHA-256 mismatch: remote={remote_sha}, manifest={expected_sha}")
    return size == expected_size and remote_sha == expected_sha


def validate_live_pages(page_url: str, root: Path = REPO_ROOT) -> tuple[list[str], list[str]]:
    """Verify the deployed Pages manifest, fallback assets, and linked installer."""
    errors: list[str] = []
    notes: list[str] = []
    parts = urlsplit(page_url)
    owner, repository_name = REPOSITORY.split("/", 1)
    expected_path = f"/{repository_name}"
    if (
        parts.scheme != "https"
        or parts.netloc.lower() != f"{owner.lower()}.github.io"
        or parts.path.rstrip("/") != expected_path
        or parts.query
        or parts.fragment
    ):
        errors.append("Live Pages URL must be the HTTPS GitHub Pages origin/path for this repository")
        return notes, errors

    expected = _load_manifest(root, "version.json", errors)
    if expected is None:
        return notes, errors
    base_url = page_url.rstrip("/") + "/"
    local_html = (root / "docs" / "index.html").read_bytes().replace(b"\r\n", b"\n")
    local_portal_js = (root / "docs" / "portal.js").read_bytes().replace(b"\r\n", b"\n")
    local_theme_js = (root / "docs" / "theme-init.js").read_bytes().replace(b"\r\n", b"\n")
    last_error = "no response"
    live_ready = False
    live_download_url = ""
    # Pages/CDN publication can lag a successful deployment; poll only while
    # observing old or incomplete content, rather than sleeping unconditionally.
    for attempt in range(1, 13):
        try:
            live_manifest_raw = _fetch_remote_bytes(urljoin(base_url, "version.json"))
            live_manifest = strict_json_loads(live_manifest_raw.decode("utf-8"))
            if live_manifest != expected:
                raise ValueError("deployed version.json does not exactly match the validated source manifest")
            live_html = _fetch_remote_bytes(urljoin(base_url, "index.html")).replace(b"\r\n", b"\n")
            if live_html != local_html:
                raise ValueError("deployed index.html differs from the validated source")
            live_portal_js = _fetch_remote_bytes(urljoin(base_url, "portal.js")).replace(b"\r\n", b"\n")
            if live_portal_js != local_portal_js:
                raise ValueError("deployed portal.js differs from the validated source")
            live_theme_js = _fetch_remote_bytes(urljoin(base_url, "theme-init.js")).replace(b"\r\n", b"\n")
            if live_theme_js != local_theme_js:
                raise ValueError("deployed theme-init.js differs from the validated source")
            live_download_url = str(live_manifest.get("download_url") or "")
            if live_download_url != expected.get("download_url"):
                raise ValueError("live manifest download_url differs from the validated manifest")
            live_ready = True
            break
        except (OSError, UnicodeError, ValueError, URLError, TimeoutError) as exc:
            last_error = str(exc)
            if attempt < 12:
                time.sleep(5)
    if not live_ready:
        errors.append(f"Live GitHub Pages did not converge to the validated release after 12 checks: {last_error}")
        return notes, errors

    notes.append("Live Pages manifest, HTML/JavaScript fallbacks, and download button match validated source")
    expected_size = expected.get("size_bytes")
    expected_sha = expected.get("sha256")
    if isinstance(expected_size, int) and not isinstance(expected_size, bool) and isinstance(expected_sha, str):
        if _validate_download_remote(live_download_url, expected_size, expected_sha, errors):
            notes.append("Installer fetched through live Pages download button and hash-verified")
    else:
        errors.append("Validated source manifest has invalid live installer size or SHA-256")
    return notes, errors


def _fetch_remote_bytes(url: str, timeout: int = 30) -> bytes:
    request = Request(
        url,
        headers={
            "User-Agent": "ArthERP-Release-Integrity-Check/1.0",
            "Cache-Control": "no-cache",
        },
    )
    with urlopen(request, timeout=timeout) as response:
        if response.status != 200:
            raise OSError(f"HTTP {response.status} for {url}")
        return response.read()


def validate_release(root: Path = REPO_ROOT, check_remote: bool = False) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    notes: list[str] = []
    manifest_paths = ["version.json", "releases/version.json", "docs/version.json"]
    manifests: list[tuple[str, dict[str, object]]] = []
    for relative in manifest_paths:
        data = _load_manifest(root, relative, errors)
        if data is not None:
            manifests.append((relative, data))
    root_manifest = next((data for name, data in manifests if name == "version.json"), None)
    if root_manifest is None:
        return notes, errors
    if len(manifests) != len(manifest_paths):
        errors.append("Not all three release manifests could be validated")
    else:
        mirror_before = len(errors)
        for relative, data in manifests:
            if data != root_manifest:
                errors.append(f"Manifest {relative} does not exactly match root version.json")
        if len(errors) == mirror_before:
            notes.append(f"All three manifests match strict schema (v{root_manifest['version']})")

    _validate_support_policy_in_manifest(root_manifest, errors)
    history_before = len(errors)
    changelog_text = _read_text(root, "CHANGELOG.md", errors)
    _validate_historical(root, changelog_text, errors)
    if len(errors) == history_before:
        notes.append("Historical checksums and v4.1.0 documentation correction are protected")

    version = str(root_manifest.get("version", ""))
    expected_sha = str(root_manifest.get("sha256", ""))
    expected_size = root_manifest.get("size_bytes")
    if not isinstance(expected_size, int) or isinstance(expected_size, bool):
        expected_size = 0

    release_asset_hosted = str(root_manifest.get("download_url", "")).startswith(
        f"https://github.com/{REPOSITORY}/releases/download/"
    )
    if release_asset_hosted:
        notes.append(f"Release-asset hosted installer declared: {expected_size:,} bytes, SHA-256={expected_sha[:16]}…")
    else:
        installer_ok = True
        for relative in ["releases/ArthERP_Pro_Setup.exe", "ArthERP_Pro_Setup.exe"]:
            path = root / relative
            if not path.is_file():
                errors.append(f"Missing installer binary: {relative}")
                installer_ok = False
                continue
            actual_size = path.stat().st_size
            actual_sha = sha256_file(path)
            if actual_size != expected_size:
                errors.append(f"Installer size mismatch in {relative}: actual={actual_size}, expected={expected_size}")
                installer_ok = False
            if actual_sha != expected_sha:
                errors.append(f"Installer SHA-256 mismatch in {relative}: actual={actual_sha}, expected={expected_sha}")
                installer_ok = False
        if installer_ok:
            notes.append(f"Both installer paths verified: {expected_size:,} bytes, SHA-256={expected_sha[:16]}…")

    sums_path = root / "releases" / "SHA256SUMS.txt"
    try:
        entries = parse_sha256sums(sums_path.read_text(encoding="utf-8"))
        if entries.get("ArthERP_Pro_Setup.exe") != expected_sha:
            errors.append("releases/SHA256SUMS.txt installer entry does not match root version.json")
        else:
            for filename, digest in entries.items():
                target = (root / "releases" / filename).resolve()
                if root.resolve() not in target.parents:
                    errors.append(f"SHA256SUMS path escapes repository: {filename}")
                    continue
                if release_asset_hosted and filename == "ArthERP_Pro_Setup.exe" and not target.exists():
                    continue
                if not target.is_file():
                    errors.append(f"SHA256SUMS target does not exist: {filename}")
                    continue
                if sha256_file(target) != digest:
                    errors.append(f"SHA256SUMS digest mismatch for {filename}")
            if not any("SHA256SUMS" in error for error in errors):
                notes.append(f"SHA256SUMS verified ({len(entries)} entries)")
    except (OSError, UnicodeError, ValueError) as exc:
        errors.append(f"Could not validate releases/SHA256SUMS.txt: {exc}")

    markdown_before = len(errors)
    _validate_markdown_release_metadata(root, root_manifest, errors)
    if len(errors) == markdown_before:
        notes.append("README, CHANGELOG, INSTALL_GUIDE, SECURITY, and support docs match release metadata")

    _validate_portal_fallbacks(root, root_manifest, errors)
    if not any("portal" in error.lower() or "docs/" in error.lower() for error in errors):
        notes.append("Portal HTML/JS verified runtime-only (no hardcoded release literals)")

    # Current updater/release URLs must be immutable-version paths, never raw/main.
    current_url = root_manifest.get("download_url")
    if isinstance(current_url, str) and is_version_pinned_url(current_url, version):
        notes.append("Current download URL is version- or commit-pinned")
    else:
        errors.append("Current download URL is not pinned to a version release or full commit SHA")

    # Preserve cross-document shortcut taxonomy, canonical branding, public-privacy PDF checks.
    for relative in ["README.md", "Client_QuickStart.md"]:
        text = _read_text(root, relative, errors)
        if text is not None and ("Dashboard" not in text or "Billing & POS Counter" not in text):
            errors.append(f"Shortcut taxonomy drift detected in {relative}")
    for relative in [
        "README.md",
        "INSTALL_GUIDE.md",
        "Client_QuickStart.md",
        "SECURITY.md",
        ".github/ISSUE_TEMPLATE/support_request.md",
        "version.json",
    ]:
        text = _read_text(root, relative, errors)
        if text is not None:
            if "ArthERP Info Solutions" in text:
                errors.append(f"Non-canonical branding 'ArthERP Info Solutions' found in {relative}")
            if "Arth Info Solutions" not in text:
                errors.append(f"Canonical branding 'Arth Info Solutions' missing from {relative}")
    for relative in EXPECTED_PDFS:
        path = root / relative
        if not path.is_file():
            errors.append(f"Missing branded PDF: {relative}")
        elif path.read_bytes()[:5] != b"%PDF-":
            errors.append(f"Invalid PDF header in {relative}")
    if not any("branded PDF" in error or "PDF header" in error for error in errors):
        notes.append(f"Verified {len(EXPECTED_PDFS)} branded PDF headers")
    if _validate_public_leaks_and_tagline(root, errors):
        notes.append("Verified zero leaked internal/legacy terms and exact tagline across Markdown, portal & extracted PDFs")

    try:
        git_files = subprocess.check_output(
            ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
            cwd=root,
            text=True,
        ).splitlines()
        violations = find_forbidden_repo_paths(git_files)
        for filename in violations:
            errors.append(f"SECURITY GUARD VIOLATION — forbidden file in public repo: {filename}")
        if not violations:
            notes.append(f"Security guard scanned {len(git_files)} repository files (0 violations)")
    except (OSError, subprocess.CalledProcessError) as exc:
        errors.append(f"Could not run git file security scan: {exc}")

    if check_remote and isinstance(current_url, str) and isinstance(expected_size, int):
        remote_before = len(errors)
        _validate_download_remote(current_url, expected_size, expected_sha, errors)
        if len(errors) == remote_before:
            notes.append("Commit-pinned download URL independently fetched and hash-verified")
    return notes, errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate release metadata, checksums, fallbacks, and repository security.")
    parser.add_argument("--check-remote", action="store_true", help="download the pinned installer URL and verify its hash and size")
    parser.add_argument("--check-live-pages", metavar="URL", help="verify deployed Pages content and the installer linked by the live portal")
    args = parser.parse_args(argv)
    notes, errors = validate_release(check_remote=args.check_remote)
    if args.check_live_pages:
        live_notes, live_errors = validate_live_pages(args.check_live_pages)
        notes.extend(live_notes)
        errors.extend(live_errors)
    print("=== ArthERP Pro Release Verification ===")
    for note in notes:
        print(f"  [PASS] {note}")
    if errors:
        print("\nFAILURES:")
        for error in errors:
            print(f"  [FAIL] {error}")
        return 1
    print("\nALL RELEASE INTEGRITY & SECURITY CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
