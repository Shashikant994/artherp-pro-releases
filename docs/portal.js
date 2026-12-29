(() => {
  const $ = (s) => document.querySelector(s);
  const SAFE_URL_RE = /^https:\/\/(github\.com|raw\.githubusercontent\.com)\/Shashikant994\/artherp-pro-releases\//;
  let m = {
    version: "4.6.0",
    release_date: "2026-12-29",
    size_bytes: 29124792,
    sha256: "40b202bd9d1ebc2c08619248d5b72fae67067124e33b02d46684fc82a649b0de",
    download_url: "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.6.0/ArthERP_Pro_Setup.exe",
  };

  const fmt = (n) => Number(n).toLocaleString("en-IN");
  const fmtMB = (b) => `${(Number(b) / 1_000_000).toFixed(2)} MB`;

  fetch("./version.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error();
      return r.json();
    })
    .then((d) => {
      if (!d.version || !d.sha256 || !d.download_url || !SAFE_URL_RE.test(String(d.download_url).trim())) {
        throw new Error();
      }
      m = { ...m, ...d };
      $("#m-version").textContent = `v${m.version}`;
      $("#m-date").textContent = m.release_date;
      $("#m-bytes").textContent = `${fmt(m.size_bytes)} B`;
      $("#metric-size").textContent = fmtMB(m.size_bytes);
      $("#download-label").textContent = `Download Windows installer · v${m.version} · ${fmtMB(m.size_bytes)}`;
      $("#m-sha256").textContent = m.sha256;
      $("#hero-sha-text").textContent = m.sha256;
      $("#ps-verify-code").textContent = m.sha256;
      $("#download-btn").href = m.download_url.trim();
      $("#manifest-status").textContent = "Live manifest loaded successfully. Verify the installer checksum before installation.";
    })
    .catch(() => {
      $("#manifest-status").textContent = "Showing the stable-release fallback. Live manifest could not be refreshed.";
    });

  async function copy(text, btn, statusMsg) {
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

  $("#copy-sha").addEventListener("click", () =>
    copy(m.sha256, $("#copy-sha"), "SHA-256 checksum copied to clipboard.")
  );
  $("#copy-ps").addEventListener("click", () =>
    copy(
      `(Get-FileHash "$env:USERPROFILE\\Downloads\\ArthERP_Pro_Setup.exe" -Algorithm SHA256).Hash.ToLower() -eq "${m.sha256}"`,
      $("#copy-ps"),
      "PowerShell SHA-256 verification command copied to clipboard."
    )
  );

  const dlBtn = $("#download-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const status = $("#manifest-status");
      if (status) status.textContent = `Starting ArthERP Pro v${m.version} download from GitHub Releases...`;
    });
  }

  const syncThemeAria = (themeName) => {
    const themeBtn = $("#theme");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(themeName === "dark"));
  };

  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    syncThemeAria(next);
    try {
      localStorage.setItem("arth-theme", next);
    } catch {}
  });

  try {
    const saved = localStorage.getItem("arth-theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.dataset.theme = saved;
      syncThemeAria(saved);
    }
  } catch {}

  $("#menu").addEventListener("click", () => {
    const nav = $("#nav");
    const open = nav.classList.toggle("open");
    $("#menu").setAttribute("aria-expanded", String(open));
  });
  $("#nav").querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      $("#nav").classList.remove("open");
      $("#menu").setAttribute("aria-expanded", "false");
    })
  );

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
