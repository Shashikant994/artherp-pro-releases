"""Regression tests for release-manifest and fallback integrity checks."""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import verify_release  # noqa: E402
from verify_release import (  # noqa: E402
    HISTORICAL_RELEASES,
    REPOSITORY,
    SUPPORT_POLICY,
    _validate_historical,
    _validate_portal_fallbacks,
    _validate_support_policy_in_manifest,
    extract_js_fallback,
    find_forbidden_repo_paths,
    format_decimal_mb,
    html_download_href,
    html_element_text,
    is_version_pinned_url,
    parse_sha256sums,
    validate_live_pages,
    validate_release,
)

CURRENT_URL = (
    "https://github.com/Shashikant994/artherp-pro-releases/releases/download/"
    "v4.8.0/ArthERP_Pro_Setup.exe"
)
CURRENT_SHA = "bb0c8076a8d025469bdb1c358587671d78b7aa93311aeab66ed28b74f986f620"
V41_SHA = HISTORICAL_RELEASES["4.1.0"]["sha256"]


class ReleaseIntegrityTests(unittest.TestCase):
    def test_current_repository_release_passes_local_validation(self) -> None:
        notes, errors = validate_release(REPO_ROOT)
        self.assertEqual(errors, [], "\n".join(errors))
        self.assertTrue(any("SHA256SUMS verified" in note for note in notes))
        self.assertTrue(any("Portal HTML/JS verified runtime-only" in note for note in notes))

    def test_commit_pinned_url_is_accepted(self) -> None:
        pinned = (
            f"https://raw.githubusercontent.com/{REPOSITORY}/"
            "5cca467700d95527ccf41e72d41c1f2b003eb23b/releases/ArthERP_Pro_Setup.exe"
        )
        self.assertTrue(is_version_pinned_url(pinned, "4.3.1"))
        self.assertTrue(is_version_pinned_url(CURRENT_URL, "4.8.0"))

    def test_mutable_branch_and_foreign_repository_urls_are_rejected(self) -> None:
        self.assertFalse(
            is_version_pinned_url(
                "https://github.com/Shashikant994/artherp-pro-releases/raw/main/"
                "releases/ArthERP_Pro_Setup.exe",
                "4.2.1",
            )
        )
        self.assertFalse(
            is_version_pinned_url(
                "https://github.com/other/repository/releases/download/v4.2.1/"
                "ArthERP_Pro_Setup.exe",
                "4.2.1",
            )
        )

    def test_live_pages_check_rejects_noncanonical_origin_without_network_io(self) -> None:
        notes, errors = validate_live_pages("https://example.invalid/artherp-pro-releases/")
        self.assertEqual(notes, [])
        self.assertTrue(any("GitHub Pages origin/path" in error for error in errors))

    def test_live_pages_smoke_check_matches_source_and_hashes_linked_installer(self) -> None:
        source = {
            "version.json": (REPO_ROOT / "docs/version.json").read_bytes(),
            "index.html": (REPO_ROOT / "docs/index.html").read_bytes(),
            "portal.js": (REPO_ROOT / "docs/portal.js").read_bytes(),
            "theme-init.js": (REPO_ROOT / "docs/theme-init.js").read_bytes(),
        }

        def fetch_source(url: str, timeout: int = 30) -> bytes:
            return source[url.rsplit("/", 1)[-1]]

        with (
            patch("verify_release._fetch_remote_bytes", side_effect=fetch_source),
            patch("verify_release._validate_download_remote", return_value=True) as hash_check,
        ):
            notes, errors = validate_live_pages("https://shashikant994.github.io/artherp-pro-releases/")
        self.assertEqual(errors, [])
        self.assertTrue(any("Live Pages manifest" in note for note in notes))
        self.assertTrue(any("Installer fetched through live Pages" in note for note in notes))
        hash_check.assert_called_once()

    def test_live_pages_smoke_check_rejects_stale_manifest(self) -> None:
        with (
            patch("verify_release._fetch_remote_bytes", return_value=b"{}") as fetch,
            patch("verify_release.time.sleep") as sleep,
        ):
            notes, errors = validate_live_pages("https://shashikant994.github.io/artherp-pro-releases/")
        self.assertEqual(notes, [])
        self.assertTrue(any("after 12 checks" in error for error in errors))
        self.assertEqual(fetch.call_count, 12)
        self.assertEqual(sleep.call_count, 11)

    def test_versioned_release_asset_url_is_accepted(self) -> None:
        self.assertTrue(
            is_version_pinned_url(
                f"https://github.com/{REPOSITORY}/releases/download/v4.2.1/"
                "ArthERP_Pro_Setup.exe",
                "4.2.1",
            )
        )

    def test_sha256sum_parser_rejects_duplicate_and_unsafe_paths(self) -> None:
        valid = f"{CURRENT_SHA}  ArthERP_Pro_Setup.exe\n"
        self.assertEqual(parse_sha256sums(valid), {"ArthERP_Pro_Setup.exe": CURRENT_SHA})
        with self.assertRaisesRegex(ValueError, "duplicate"):
            parse_sha256sums(valid + valid)
        with self.assertRaisesRegex(ValueError, "unsafe"):
            parse_sha256sums(f"{CURRENT_SHA}  ../ArthERP_Pro_Setup.exe\n")

    def test_js_fallback_is_parsed_as_strict_json(self) -> None:
        source = '''const FALLBACK_MANIFEST = {
  "version": "4.2.1",
  "release_date": "2026-12-07",
  "download_url": "https://example.invalid/setup.exe",
  "sha256": "379819f80f8194ab02008ddcf528724955954df394a2f707277c1a3b9ad15d85",
  "size_bytes": 30374194,
  "notes": "test",
  "changelog": ["v4.2.1: test"],
  "min_upgrade_version": "2.0.0"
};'''
        parsed = extract_js_fallback(source)
        self.assertEqual(parsed["version"], "4.2.1")
        self.assertEqual(parsed["size_bytes"], 30374194)

    def test_html_fallback_extracts_text_and_download_target(self) -> None:
        document = '''<a id="download-btn" href="https://example.invalid/setup.exe">
          <span id="download-label">Download v4.2.1 (30.37 MB)</span>
        </a><strong id="m-date">2026-12-07</strong>'''
        self.assertEqual(html_download_href(document), "https://example.invalid/setup.exe")
        self.assertEqual(html_element_text(document, "m-date"), "2026-12-07")
        self.assertEqual(html_element_text(document, "download-label"), "Download v4.2.1 (30.37 MB)")

    def test_decimal_mb_uses_base_ten(self) -> None:
        self.assertEqual(format_decimal_mb(30374194), "30.37 MB")

    def _portal_errors(
        self,
        html_mutation=None,
        portal_js_mutation=None,
        portal_css_mutation=None,
    ) -> list[str]:
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            docs = root / "docs"
            docs.mkdir()
            html_text = (REPO_ROOT / "docs/index.html").read_text(encoding="utf-8")
            portal_js_text = (REPO_ROOT / "docs/portal.js").read_text(encoding="utf-8")
            theme_js_text = (REPO_ROOT / "docs/theme-init.js").read_text(encoding="utf-8")
            css_text = (REPO_ROOT / "docs/portal.css").read_text(encoding="utf-8")
            if html_mutation is not None:
                html_text = html_mutation(html_text)
            if portal_js_mutation is not None:
                portal_js_text = portal_js_mutation(portal_js_text)
            if portal_css_mutation is not None:
                css_text = portal_css_mutation(css_text)
            (docs / "index.html").write_text(html_text, encoding="utf-8")
            (docs / "portal.js").write_text(portal_js_text, encoding="utf-8")
            (docs / "theme-init.js").write_text(theme_js_text, encoding="utf-8")
            (docs / "portal.css").write_text(css_text, encoding="utf-8")
            (docs / "version.json").write_text((REPO_ROOT / "docs/version.json").read_text(encoding="utf-8"), encoding="utf-8")
            manifest = json.loads((REPO_ROOT / "version.json").read_text(encoding="utf-8"))
            errors: list[str] = []
            _validate_portal_fallbacks(root, manifest, errors)
            return errors

    def test_hardcoded_release_literals_in_html_and_portal_js_are_rejected(self) -> None:
        manifest = json.loads((REPO_ROOT / "version.json").read_text(encoding="utf-8"))
        html_errors = self._portal_errors(
            html_mutation=lambda text: text.replace(
                '<strong class="tabular" id="m-ver">—</strong>',
                f'<strong class="tabular" id="m-ver">v{manifest["version"]}</strong>',
                1,
            ).replace(
                '<code class="mono hash-code" id="m-sha256"></code>',
                f'<code class="mono hash-code" id="m-sha256">{CURRENT_SHA}</code>',
                1,
            ).replace(
                'href="#release"', f'href="{CURRENT_URL}"', 1
            )
        )
        self.assertTrue(any("hardcoded" in error for error in html_errors), "\n".join(html_errors))

        pjs_errors = self._portal_errors(
            portal_js_mutation=lambda text: text + f'\nconst FALLBACK = "{CURRENT_SHA}";\n'
        )
        self.assertTrue(any("docs/portal.js" in error for error in pjs_errors), "\n".join(pjs_errors))

    def test_screenshot_aspect_ratio_guard(self) -> None:
        errors = self._portal_errors(
            portal_css_mutation=lambda text: text.replace("aspect-ratio: 9 / 5", "aspect-ratio: 16 / 9")
        )
        self.assertTrue(any("9:5" in error for error in errors), "\n".join(errors))

    def test_support_policy_presence_in_manifest_is_enforced(self) -> None:
        manifest = json.loads((REPO_ROOT / "version.json").read_text(encoding="utf-8"))
        errors: list[str] = []
        _validate_support_policy_in_manifest(manifest, errors)
        self.assertEqual(errors, [])

        bad = dict(manifest)
        bad["notes"] = str(bad["notes"]).replace(SUPPORT_POLICY, "unsupported text")
        bad_errors: list[str] = []
        _validate_support_policy_in_manifest(bad, bad_errors)
        self.assertTrue(any("support policy" in e for e in bad_errors))

    def test_historical_checksum_is_protected(self) -> None:
        changelog = (REPO_ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
        errors: list[str] = []
        self.assertTrue(_validate_historical(REPO_ROOT, changelog, errors), "\n".join(errors))
        self.assertEqual(errors, [])

    def test_changing_v41_digest_to_current_digest_fails(self) -> None:
        changelog = (REPO_ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
        self.assertIn(V41_SHA, changelog)
        tampered = changelog.replace(V41_SHA, CURRENT_SHA, 1)
        errors: list[str] = []
        self.assertFalse(_validate_historical(REPO_ROOT, tampered, errors))
        self.assertTrue(any("historical SHA-256" in error for error in errors))

    def test_internal_audit_or_security_docs_in_docs_are_rejected(self) -> None:
        violations = find_forbidden_repo_paths(
            [
                "docs/SOFTWARE_AUDIT_REPORT.md",
                "docs/internal_security_notes.md",
                "docs/index.html",
                "SECURITY.md",
            ]
        )
        self.assertEqual(
            violations,
            ["docs/SOFTWARE_AUDIT_REPORT.md", "docs/internal_security_notes.md"],
        )

    def test_portal_security_and_branding_guards(self) -> None:
        no_csp_errors = self._portal_errors(
            html_mutation=lambda text: text.replace(
                '<meta http-equiv="Content-Security-Policy"',
                '<meta name="removed-csp"',
                1,
            )
        )
        self.assertTrue(any("Content-Security-Policy" in e for e in no_csp_errors), no_csp_errors)

        inline_err = self._portal_errors(
            html_mutation=lambda text: text.replace("<img ", '<img onerror="alert(1)" ', 1)
        )
        self.assertTrue(any("onerror=" in e for e in inline_err), inline_err)

        bad_brand = self._portal_errors(
            html_mutation=lambda text: text.replace("Arth Info Solutions", "ArthERP Info Solutions", 1)
        )
        self.assertTrue(any("non-canonical branding" in e for e in bad_brand), bad_brand)

        missing_tagline = self._portal_errors(
            html_mutation=lambda text: text.replace("Smart Billing, Smarter Growth", "Generic Billing")
        )
        self.assertTrue(any("Smart Billing, Smarter Growth" in e for e in missing_tagline), missing_tagline)

        missing_comma_tagline = self._portal_errors(
            html_mutation=lambda text: text.replace("Smart Billing, Smarter Growth", "Smart Billing Smarter Growth")
        )
        self.assertTrue(any("smart billing smarter growth" in e.lower() for e in missing_comma_tagline), missing_comma_tagline)

        leaked_issuer = self._portal_errors(
            portal_js_mutation=lambda text: text.replace(
                "Offline signed license key per PC", "Arth License Issuer via Ed25519", 1
            )
        )
        self.assertTrue(any("Forbidden public term" in e for e in leaked_issuer), leaked_issuer)


if __name__ == "__main__":
    unittest.main()
