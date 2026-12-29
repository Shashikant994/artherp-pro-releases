(() => {
  const $ = (s) => document.querySelector(s);
  const ALLOWED_PREFIX = "https://github.com/Shashikant994/artherp-pro-releases/";
  const ALLOWED_RAW_PREFIX = "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/";
  const SHA256_RE = /^[0-9a-f]{64}$/i;
  const SEMVER_RE = /^\d+\.\d+\.\d+$/;

  let manifest = null;

  const isTrustedDownloadUrl = (url) => {
    const raw = String(url || "").trim();
    return (raw.startsWith(ALLOWED_PREFIX) || raw.startsWith(ALLOWED_RAW_PREFIX)) && !/\s/.test(raw);
  };

  const fmt = (n) => Number(n).toLocaleString("en-IN");
  const fmtMB = (b) => `${(Number(b) / 1_000_000).toFixed(2)} MB`;

  const extractSupportPolicy = (data) => {
    if (typeof data.support_policy === "string" && data.support_policy.trim()) {
      return data.support_policy.trim();
    }
    const notes = String(data.notes || "");
    const idx = notes.indexOf("Support policy:");
    return idx >= 0 ? notes.slice(idx).trim() : "";
  };

  const renderTimeline = (entries) => {
    const list = $("#changelog-list");
    if (!list) return;
    list.replaceChildren();
    if (!Array.isArray(entries) || entries.length === 0) {
      const li = document.createElement("li");
      li.className = "timeline-item";
      const p = document.createElement("p");
      p.className = "timeline-text";
      p.textContent = "Release history is unavailable.";
      li.appendChild(p);
      list.appendChild(li);
      return;
    }

    entries.forEach((raw, idx) => {
      const text = String(raw || "").trim();
      if (!text) return;
      const sep = text.indexOf(":");
      const verLabel = sep > 0 ? text.slice(0, sep).trim() : `Release ${idx + 1}`;
      const bodyText = sep > 0 ? text.slice(sep + 1).trim() : text;

      const li = document.createElement("li");
      li.className = idx === 0 ? "timeline-item is-latest" : "timeline-item";

      const meta = document.createElement("div");
      meta.className = "timeline-meta";

      const ver = document.createElement("span");
      ver.className = "timeline-ver";
      ver.textContent = verLabel;
      meta.appendChild(ver);

      if (idx === 0) {
        const badge = document.createElement("span");
        badge.className = "timeline-badge";
        badge.textContent = "Latest";
        meta.appendChild(badge);
      }

      const p = document.createElement("p");
      p.className = "timeline-text";
      p.textContent = bodyText;

      li.append(meta, p);
      list.appendChild(li);
    });
  };

  const applyUnavailableState = () => {
    manifest = null;
    if ($("#brand-ver")) $("#brand-ver").hidden = true;
    if ($("#hero-chip-label")) $("#hero-chip-label").textContent = "Release metadata unavailable";
    if ($("#hero-cta-label")) $("#hero-cta-label").textContent = "Release unavailable";
    if ($("#release-channel")) $("#release-channel").textContent = "Unavailable";
    if ($("#download-label")) $("#download-label").textContent = "Installer unavailable";
    if ($("#download-note")) {
      $("#download-note").textContent = "Unable to load live release metadata from version.json.";
    }
    const dl = $("#download-btn");
    if (dl) {
      dl.setAttribute("href", "#release");
      dl.setAttribute("aria-disabled", "true");
    }
    if ($("#m-version")) $("#m-version").textContent = "Unavailable";
    if ($("#m-date")) $("#m-date").textContent = "Unavailable";
    if ($("#m-bytes")) $("#m-bytes").textContent = "Unavailable";
    if ($("#m-upgrade")) $("#m-upgrade").textContent = "Unavailable";
    if ($("#sha-block")) $("#sha-block").hidden = true;
    if ($("#manifest-unavailable")) $("#manifest-unavailable").hidden = false;
    if ($("#m-sha256")) $("#m-sha256").textContent = "";
    if ($("#hero-sha-text")) $("#hero-sha-text").textContent = "";
    if ($("#metric-size")) $("#metric-size").textContent = "";
    if ($("#ps-verify-code")) $("#ps-verify-code").textContent = "";
    if ($("#copy-sha")) $("#copy-sha").disabled = true;
    if ($("#copy-ps")) $("#copy-ps").disabled = true;
    const badge = $("#manifest-live");
    if (badge) badge.classList.add("is-unavailable");
    if ($("#manifest-live-label")) $("#manifest-live-label").textContent = "UNAVAILABLE";
    if ($("#support-policy")) $("#support-policy").textContent = "";
    if ($("#manifest-status")) {
      $("#manifest-status").textContent =
        "Release manifest is currently unavailable. Refresh the page or retry shortly.";
    }
    renderTimeline(null);
  };

  const applyManifest = (d) => {
    manifest = d;
    const sizeText = fmtMB(d.size_bytes);
    const shaLower = String(d.sha256).trim().toLowerCase();

    if ($("#brand-ver")) {
      $("#brand-ver").textContent = `v${d.version}`;
      $("#brand-ver").hidden = false;
    }
    if ($("#hero-chip-label")) {
      $("#hero-chip-label").textContent = `Release v${d.version} · ${d.release_date}`;
    }
    if ($("#hero-cta-label")) {
      $("#hero-cta-label").textContent = `Explore v${d.version}`;
    }
    if ($("#release-channel")) {
      $("#release-channel").textContent = `Stable · v${d.version}`;
    }
    const dl = $("#download-btn");
    if (dl) {
      dl.setAttribute("href", String(d.download_url).trim());
      dl.removeAttribute("aria-disabled");
    }
    if ($("#download-label")) {
      $("#download-label").textContent = `Download Windows installer · v${d.version} · ${sizeText}`;
    }
    if ($("#download-note")) {
      $("#download-note").textContent = `Official installer · ${sizeText} · Released ${d.release_date}`;
    }
    if ($("#m-version")) $("#m-version").textContent = `v${d.version}`;
    if ($("#m-date")) $("#m-date").textContent = d.release_date;
    if ($("#m-bytes")) $("#m-bytes").textContent = `${fmt(d.size_bytes)} B`;
    if ($("#m-upgrade")) {
      $("#m-upgrade").textContent = d.min_upgrade_version ? `v${d.min_upgrade_version}+` : "Auto-Migrated";
    }
    if ($("#metric-size")) $("#metric-size").textContent = sizeText;
    if ($("#sha-block")) $("#sha-block").hidden = false;
    if ($("#manifest-unavailable")) $("#manifest-unavailable").hidden = true;
    if ($("#m-sha256")) $("#m-sha256").textContent = shaLower;
    if ($("#hero-sha-text")) $("#hero-sha-text").textContent = shaLower;
    if ($("#ps-verify-code")) $("#ps-verify-code").textContent = shaLower;
    if ($("#copy-sha")) $("#copy-sha").disabled = false;
    if ($("#copy-ps")) $("#copy-ps").disabled = false;
    const badge = $("#manifest-live");
    if (badge) badge.classList.remove("is-unavailable");
    if ($("#manifest-live-label")) $("#manifest-live-label").textContent = "LIVE · VERSION.JSON";
    if ($("#support-policy")) $("#support-policy").textContent = extractSupportPolicy(d);
    if ($("#manifest-status")) {
      $("#manifest-status").textContent =
        "Live manifest loaded successfully. Verify the installer checksum before installation.";
    }
    renderTimeline(d.changelog);
  };

  fetch("./version.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    })
    .then((d) => {
      if (
        !d ||
        typeof d.version !== "string" ||
        !SEMVER_RE.test(d.version.trim()) ||
        typeof d.release_date !== "string" ||
        !d.release_date.trim() ||
        typeof d.size_bytes !== "number" ||
        !Number.isFinite(d.size_bytes) ||
        d.size_bytes <= 0 ||
        typeof d.sha256 !== "string" ||
        !SHA256_RE.test(d.sha256.trim()) ||
        !isTrustedDownloadUrl(d.download_url)
      ) {
        throw new Error("Invalid manifest schema");
      }
      applyManifest(d);
    })
    .catch(() => {
      applyUnavailableState();
    });

  async function copy(text, btn, statusMsg) {
    if (!text) return;
    const old = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.classList.add("is-copied");
    btn.textContent = "Copied ✓";
    const status = $("#manifest-status");
    if (status && statusMsg) status.textContent = statusMsg;
    setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = old;
    }, 1700);
  }

  $("#copy-sha").addEventListener("click", () => {
    if (manifest) {
      copy(
        String(manifest.sha256).trim().toLowerCase(),
        $("#copy-sha"),
        "SHA-256 checksum copied to clipboard."
      );
    }
  });

  $("#copy-ps").addEventListener("click", () => {
    if (manifest) {
      const sha = String(manifest.sha256).trim().toLowerCase();
      const exeName = String(manifest.download_url).trim().split("/").pop() || "setup.exe";
      copy(
        `(Get-FileHash "$env:USERPROFILE\\Downloads\\${exeName}" -Algorithm SHA256).Hash.ToLower() -eq "${sha}"`,
        $("#copy-ps"),
        "PowerShell SHA-256 verification command copied to clipboard."
      );
    }
  });

  const dlBtn = $("#download-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", (e) => {
      if (dlBtn.getAttribute("aria-disabled") === "true" || !manifest) {
        e.preventDefault();
        return;
      }
      const status = $("#manifest-status");
      if (status) {
        status.textContent = `Starting ArthERP Pro v${manifest.version} download from GitHub Releases...`;
      }
    });
  }

  const syncThemeUI = (themeName) => {
    const isDark = themeName === "dark";
    const themeBtn = $("#theme");
    const themeLabel = $("#theme-label");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light" : "Dark";
    }
  };

  syncThemeUI(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    syncThemeUI(next);
    try {
      localStorage.setItem("arth-theme", next);
    } catch {}
  });

  const menuBtn = $("#menu");
  const nav = $("#nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const dlg = $("#lightbox");
  document.querySelectorAll(".screen-open").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("#lightbox-image").src = btn.dataset.image;
      $("#lightbox-image").alt = btn.dataset.title;
      $("#lightbox-title").textContent = btn.dataset.title;
      dlg.showModal();
    })
  );
  $("#lightbox-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
})();
