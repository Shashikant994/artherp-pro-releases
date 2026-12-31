(() => {
  const $ = (sel) => document.querySelector(sel);
  const TRUSTED_BASES = [
    "https://github.com/Shashikant994/artherp-pro-releases/",
    "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/",
  ];
  const SHA256_RE = /^[0-9a-f]{64}$/i;
  const SEMVER_RE = /^\d+\.\d+\.\d+$/;

  let manifest = null;
  let manifestFailed = false;
  let currentLang = document.documentElement.dataset.lang === "hi" ? "hi" : "en";
  let currentSpot = "pos";

  const ZOOM_CAPTIONS = {
    "01": {
      en: "Executive Overview — Daily KPIs, sales trend sparklines & cashflow snapshot",
      hi: "एग्जीक्यूटिव ओवरव्यू — दैनिक KPI, बिक्री ट्रेंड और कैशफ्लो सारांश",
    },
    "02": {
      en: "Fast POS Counter (F2) — FTS5 search, shortcuts, 10+1 schemes & Undo toast",
      hi: "तेज़ POS काउंटर (F2) — FTS5 खोज, शॉर्टकट्स, 10+1 स्कीम और Undo टोस्ट",
    },
    "03": {
      en: "Inventory Master (F3) — 50,000+ SKU table, MRP/GST & multi-godown tracking",
      hi: "इन्वेंट्री मास्टर (F3) — 50,000+ SKU तालिका, MRP/GST और मल्टी-गोदाम प्रबंधन",
    },
    "04": {
      en: "GST Center & E-Way Bill (F5) — GSTR-1/3B/2B & Jan 2027 EWB exports",
      hi: "GST केंद्र और ई-वे बिल (F5) — GSTR-1/3B/2B और जन 2027 EWB निर्यात",
    },
    "07": {
      en: "Backup & Security (F10) — Automated AES-256 .arthbak & OneDrive sync",
      hi: "बैकअप और सुरक्षा (F10) — स्वचालित AES-256 .arthbak और OneDrive सिंक",
    },
    "09": {
      en: "Wholesale & Bulk Dispatch — MT/Bag dual-UOM, Vehicle No., Freight & 14-digit EWB",
      hi: "थोक व बल्क डिस्पैच — MT/Bag ड्यूल-UOM, वाहन नं., भाड़ा और 14-अंक EWB",
    },
    "10": {
      en: "A5 Cash Memo Print — Dynamic NPCI UPI QR, transport fields & clean borders",
      hi: "A5 कैश मेमो प्रिंट — डायनामिक NPCI UPI QR, ट्रांसपोर्ट विवरण और स्पष्ट बॉर्डर",
    },
  };

  const SPOTLIGHTS = {
    pos: {
      zoomId: "02",
      img: "./assets/screenshots/02-billing-pos.png",
      barTitle: { en: "POS BILLING COUNTER (F2)", hi: "POS बिलिंग काउंटर (F2)" },
      chips: ["F2", "Ctrl+K", "F12"],
      en: {
        title: "Fast counter billing without touching the mouse",
        points: [
          "Keyboard-first F1–F12 navigation and Ctrl+K Command Palette jump directly to any module.",
          "Sub-20ms FTS5 item search, dual discounts, 10+1 schemes and non-blocking Undo toast on line removal.",
          "Autosaved POS cart drafts and unsaved-edit exit guard protect active bills during power cuts.",
        ],
      },
      hi: {
        title: "बिना माउस छुए तेज़ काउंटर बिलिंग",
        points: [
          "कीबोर्ड-प्रथम F1–F12 नेविगेशन और Ctrl+K कमांड पैलेट सीधे किसी भी मॉड्यूल पर ले जाता है।",
          "20ms से कम FTS5 खोज, ड्यूल डिस्काउंट, 10+1 स्कीम और आइटम हटाने पर Undo टोस्ट।",
          "ऑटोसेव POS ड्राफ्ट और एग्जिट सुरक्षा बिजली कटने पर भी चल रहे बिल को सुरक्षित रखती है।",
        ],
      },
    },
    inv: {
      zoomId: "03",
      img: "./assets/screenshots/03-inventory.png",
      barTitle: { en: "INVENTORY MASTER (F3)", hi: "इन्वेंट्री मास्टर (F3)" },
      chips: ["F3", "50,000+ SKUs", "FTS5"],
      en: {
        title: "Real-time catalog clarity across shop & godowns",
        points: [
          "Virtual 60 FPS inventory grid tested on 50,000+ SKUs by item name, barcode or HSN/SAC.",
          "Live purchase, retail, wholesale pricing, MRP and GST slab visibility on every row.",
          "Main shop plus optional godowns with clean inter-godown transfer logs and low-stock alerts.",
        ],
      },
      hi: {
        title: "दुकान और गोदामों में स्टॉक का स्पष्ट नियंत्रण",
        points: [
          "50,000+ SKUs पर परीक्षित 60 FPS तालिका — नाम, बारकोड या HSN/SAC द्वारा तुरंत खोज।",
          "हर पंक्ति पर खरीद मूल्य, रिटेल/थोक दर, MRP और GST स्लैब का स्पष्ट दृश्य।",
          "मुख्य दुकान और वैकल्पिक गोदामों के बीच स्टॉक ट्रांसफर व कम-स्टॉक अलर्ट।",
        ],
      },
    },
    gst: {
      zoomId: "04",
      img: "./assets/screenshots/04-gst-center.png",
      barTitle: { en: "GST STATUTORY & E-WAY BILL CENTER (F5)", hi: "GST केंद्र और ई-वे बिल (F5)" },
      chips: ["F5 / F6", "Decimal GST", "14-Digit EWB"],
      en: {
        title: "Decimal-exact GST returns & Jan 2027 E-Way Bill readiness",
        points: [
          "Integer-paise ledgers and Decimal (ROUND_HALF_UP) tax math match printed bills and returns 100%.",
          "Full TEXT storage & Excel text-formatted export for 12/14-digit Individual and 10/11-digit Consolidated E-Way Bills.",
          "One-click GSTR-1, GSTR-3B, GSTR-2B reconciliation, Khata aging and Balance Sheet.",
        ],
      },
      hi: {
        title: "सटीक Decimal GST रिटर्न और जन 2027 ई-वे बिल तैयारी",
        points: [
          "पूर्णांक-पैसे लेजर और Decimal (ROUND_HALF_UP) गणना बिल व रिटर्न का 100% मिलान रखती है।",
          "12/14-अंक व्यक्तिगत व 10/11-अंक समेकित ई-वे बिल के लिए सुरक्षित TEXT भंडारण और Excel निर्यात।",
          "एक क्लिक में GSTR-1, GSTR-3B, GSTR-2B मिलान, खाता एजिंग और बैलेंस शीट।",
        ],
      },
    },
    bulk: {
      zoomId: "09",
      img: "./assets/screenshots/09-pos-cement-transport.png",
      barTitle: { en: "WHOLESALE & BULK DISPATCH", hi: "थोक और बल्क डिस्पैच" },
      chips: ["MT ↔ Bag", "Freight/Hamali", "EWB TEXT"],
      en: {
        title: "Built for distributors, hardware & building-material counters",
        points: [
          "Automatic dual-UOM conversion (1 MT = 20 Bags) across purchases, godowns and billing.",
          "Capture Vehicle No., Delivery Site, Freight, Hamali, 14-digit E-Way Bill & 11-digit Consol. EWB.",
          "Live credit-limit alerts keep high-value wholesale Khata under strict control.",
        ],
      },
      hi: {
        title: "डिस्ट्रीब्यूटर, हार्डवेयर और बिल्डिंग-मटेरियल काउंटर के लिए उपयुक्त",
        points: [
          "खरीद, गोदाम और बिलिंग में स्वचालित ड्यूल-UOM रूपांतरण (1 MT = 20 बैग)।",
          "वाहन नंबर, डिलीवरी साइट, भाड़ा, हमाली, 14-अंक EWB व 11-अंक समेकित EWB दर्ज करें।",
          "बिक्री के समय लाइव क्रेडिट-सीमा चेतावनी से थोक उधार नियंत्रण में रहता है।",
        ],
      },
    },
    bak: {
      zoomId: "07",
      img: "./assets/screenshots/07-onedrive-backup.png",
      barTitle: { en: "AES-256 BACKUP & 5-TAB SETTINGS (F10)", hi: "AES-256 बैकअप और 5-टैब सेटिंग्स (F10)" },
      chips: ["F10", "AES-256", "OneDrive"],
      en: {
        title: "Crash-safe SQLite WAL, encrypted backups & clean 5-tab Settings",
        points: [
          "Automated AES-256 .arthbak snapshots locally and to OneDrive on schedule and app exit.",
          "Salted PBKDF2 PINs, Owner/Cashier RBAC and uncluttered 5-tab F10 Settings.",
          "Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions.",
        ],
      },
      hi: {
        title: "क्रैश-सुरक्षित SQLite WAL, एन्क्रिप्टेड बैकअप और सरल सेटिंग्स",
        points: [
          "निर्धारित समय और बंद करते वक्त स्वचालित AES-256 .arthbak बैकअप और OneDrive सिंक।",
          "सॉल्टेड PBKDF2 PIN, Owner/Cashier नियंत्रण और व्यवस्थित 5-टैब F10 सेटिंग्स।",
          "प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC सेवा।",
        ],
      },
    },
  };

  const I18N = {
    en: {
      title: "ArthERP Pro — Smart Billing, Smarter Growth | Official Release Portal",
      skip: "Skip to content",
      nav_showcase: "Showcase",
      nav_benefits: "Why Switch",
      nav_specs: "Specs",
      nav_release: "Download",
      nav_changelog: "Changelog",
      nav_guides: "Guides",
      nav_demo: "Book Free Demo",
      hero_tagline: "ArthERP Pro — Smart Billing, Smarter Growth",
      hero_title: "Offline-first Windows ERP built for fast Indian retail & wholesale counters.",
      hero_lead: "Bill in seconds without mouse clicks, manage 50,000+ SKUs across godowns, file Decimal-exact GST & Jan 2027 14/11-digit E-Way Bills, and safeguard books with AES-256 backups — 100% locally on your Windows PC.",
      cta_demo: "Book Free Demo on WhatsApp",
      cta_download_installer: "Download Installer",
      hero_note: "Includes a 7-Day Interactive Demo Shop inside the installer · WhatsApp +91-9839700750",
      preview_title: "ARTHERP PRO · EXECUTIVE OVERVIEW",
      preview_badge: "7-DAY DEMO INSIDE",
      pf_skus: "50,000+ SKUs",
      pf_sqlite: "Offline SQLite WAL",
      pf_gst: "Decimal GST & EWB",
      pf_aes: "AES-256 + OneDrive",
      pf_sha: "SHA-256 Verified",
      sc_eyebrow: "Curated Product Screens",
      sc_title: "See every real counter workflow before you install",
      sc_sub: "Uncropped live screenshots from the 7-Day Demo desktop build — click any card to view full size.",
      tab_pos: "Fast POS (F2)",
      tab_inv: "Inventory (F3)",
      tab_gst: "GST & E-Way Bill (F5)",
      tab_bulk: "Bulk Dispatch (F2/F3)",
      tab_bak: "Backup & Settings (F10)",
      cta_schedule: "Schedule Live Demo",
      btn_zoom: "View Full Screen",
      cap_02_t: "Fast POS Counter (F2)",
      cap_02_d: "FTS5 barcode search, 10+1 schemes, Undo toast & draft recovery.",
      cap_03_t: "Inventory & Multi-Godown (F3)",
      cap_03_d: "60 FPS virtual table for 50,000+ SKUs, HSN/SAC & batch valuation.",
      cap_04_t: "GST Center & E-Way Bill (F5)",
      cap_04_d: "Decimal GSTR-1/3B, GSTR-2B match & Jan 2027 14/11-digit EWB export.",
      cap_09_t: "Wholesale & Bulk Dispatch",
      cap_09_d: "MT/Bag dual-UOM, Vehicle No., Delivery Site, Freight & 14-digit EWB.",
      pr_eyebrow: "Print Studio & Dynamic UPI QR",
      pr_title: "Clean bills customers trust — Thermal, A4 & A5 Smart Portrait",
      pr_lead: "Print crisp Tax Invoices, Cash Memos, and Delivery Challans in Full Color or Laser-Safe Pure Black & White with exact-amount dynamic NPCI UPI QR codes, Indian Rupee words, Freight/Hamali, and full 14-digit E-Way Bill numbers without clipping.",
      pr_p1: "80mm & 58mm Thermal (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta) + silent drawer kick",
      pr_p2: "A4 Classic Corporate Grid, A4 Modern Minimalist & A5 Adaptive Portrait",
      pr_p3: "F11 Customer 2nd Display shows live scanned items, savings & dynamic UPI payment QR",
      pr_p4: "Built-in CTS-2010 bank cheque printing kiosk with millimeter X/Y alignment",
      why_eyebrow: "Why Business Owners Switch",
      why_title: "Speed at the counter. Zero cloud lock-in in the back office.",
      why_sub: "Purpose-built for real Indian retail & distribution counters where power cuts, busy rushes, and GST accuracy matter every day.",
      c1_t: "Mouse-Free Counter Speed",
      c1_d: "F1–F12 shortcuts, Ctrl+K Command Palette, sub-20ms FTS5 item search, dual discounts, Undo toast on deletions, and crash-safe cart autosave.",
      c2_t: "Exact GST & Jan 2027 E-Way Bills",
      c2_d: "Decimal (ROUND_HALF_UP) tax fidelity, canonical GSTIN check, GSTR-1/3B/2B, plus TEXT-safe 12/14-digit Individual & 10/11-digit Consolidated EWB export.",
      c3_t: "Double-Entry Khata & Accounting",
      c3_d: "Overdue Khata aging (>15 / >30 days), WhatsApp Vasooli queue, FIFO COGS, Trial Balance, P&L, Balance Sheet, and CA Auditor CSV exports.",
      c4_t: "AES-256 Backups & Offline Ownership",
      c4_d: "All books stay local in SQLite WAL. Automated AES-256 .arthbak snapshots + OneDrive sync restore a new PC cleanly with your 32-char Recovery Key.",
      sp_eyebrow: "Technical Specifications",
      sp_title: "Verified desktop platform architecture",
      sp_c1: "Category",
      sp_c2: "Specification",
      sp_k1: "Platform & Install",
      sp_v1: "Windows 10 / 11 (64-bit) · Slim NSIS desktop installer · 100% offline-first SQLite WAL engine",
      sp_k2: "Catalog & Speed",
      sp_v2: "Tested at 50,000+ SKUs with sub-20ms debounced FTS5 lookup, virtual tables & multi-godown tracking",
      sp_k3: "GST & E-Way Bill",
      sp_v3: "Decimal ROUND_HALF_UP tax math · GSTR-1/3B/2B · 12/14-digit Individual & 10/11-digit Consolidated EWB (TEXT-safe Excel/CSV/JSON)",
      sp_k4: "Locale & Display",
      sp_v4: "Indian DD/MM/YYYY dates · ₹ Lakh/Crore grouping · 1366×768 to 1920×1080 + optional F11 Customer 2nd Display",
      sp_k5: "Security & Licensing",
      sp_v5: "Salted PBKDF2 PINs, Owner/Cashier RBAC, AES-256 .arthbak + OneDrive backup · Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions",
      sp_k6: "Control Workspace",
      sp_v6: "Clean 5-tab F10 Settings (Business Profile, Invoice Series, Godowns, AES-256 Backup & Security, License & Support)",
      rel_eyebrow: "Download & Verify Integrity",
      rel_title: "Install in 3 verified steps",
      st1_t: "Download Installer",
      st1_d: "Fetch the official NSIS Windows package hosted directly under GitHub Releases.",
      st2_t: "Verify SHA-256",
      st2_d: "Compare your downloaded file hash against the live manifest digest below.",
      st3_t: "Install & Try Demo",
      st3_d: "Launch ArthERP Pro and click Try Demo Shop for instant 7-day sample billing.",
      rel_kicker: "CURRENT OFFICIAL RELEASE",
      rel_loading: "Fetching live manifest…",
      rel_verified: "SHA-256 & Source Verified",
      rel_error_badge: "Manifest Unavailable",
      rel_unavailable: "Release metadata is temporarily unavailable. Check your network connection and retry, or verify checksums inside releases/SHA256SUMS.txt before installing.",
      m_lbl_ver: "Version",
      m_lbl_date: "Release Date",
      m_lbl_size: "Installer Size",
      m_lbl_upgrade: "Min Upgrade From",
      hash_lbl: "Official SHA-256 Digest",
      ps_lbl: "Windows PowerShell Verification",
      btn_copy_sha: "Copy SHA-256",
      btn_copy_ps: "Copy Command",
      btn_copied: "Copied",
      btn_dl_wait: "Loading installer link…",
      btn_all_releases: "View All GitHub Releases",
      cl_eyebrow: "Release Timeline",
      cl_title: "What changed across versions",
      cl_sub: "Populated directly from version.json with zero hardcoded release strings.",
      gd_eyebrow: "Printable Guides (PDF)",
      gd_title: "Handbooks for owners & billing staff",
      g1_t: "Installation & Upgrade Guide",
      g1_d: "SHA-256 verification, SmartScreen tips, v2.0+ safe upgrades & troubleshooting.",
      g2_t: "Client Quick Start Handbook",
      g2_d: "Counter billing, Dynamic UPI QR, HSN FTS5, CTS-2010 cheques & AES-256 restore.",
      g3_t: "1-Page POS Shortcuts Card",
      g3_d: "Print & laminate beside your counter monitor for instant F1–F12 recall.",
      cta_eyebrow: "Free 15-Minute Live Counter Demo",
      cta_title: "See ArthERP Pro running with your shop's products & bills",
      cta_sub: "Direct WhatsApp onboarding, license activation & annual AMC support directly from Arth Info Solutions.",
      cta_wa_btn: "WhatsApp +91-9839700750",
      ft_brand: "ArthERP Pro — Smart Billing, Smarter Growth · Arth Info Solutions",
      ft_sub: "Made for Indian Businesses · © 2026 Arth Info Solutions · WhatsApp +91-9839700750 · support.arthinfo@gmail.com",
      ft_sec: "Security Policy",
      ft_chg: "Changelog",
      ft_sup: "Support Issue",
    },
    hi: {
      title: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ | आधिकारिक रिलीज़ पोर्टल",
      skip: "मुख्य सामग्री पर जाएँ",
      nav_showcase: "स्क्रीनशॉट्स",
      nav_benefits: "विशेषताएँ",
      nav_specs: "विवरण",
      nav_release: "डाउनलोड",
      nav_changelog: "बदलाव इतिहास",
      nav_guides: "गाइड PDF",
      nav_demo: "मुफ़्त डेमो बुक करें",
      hero_tagline: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ",
      hero_title: "भारतीय रिटेल और थोक काउंटरों के लिए तेज़ ऑफलाइन Windows ERP।",
      hero_lead: "बिना माउस छुए सेकंडों में बिल बनाएँ, 50,000+ SKUs और गोदाम संभालें, Decimal GST और जन 2027 14/11-अंक ई-वे बिल तैयार करें और AES-256 बैकअप से डेटा सुरक्षित रखें — पूरी तरह आपके Windows PC पर।",
      cta_demo: "WhatsApp पर मुफ़्त डेमो बुक करें",
      cta_download_installer: "इंस्टॉलर डाउनलोड करें",
      hero_note: "इंस्टॉलर में 7-दिन का इंटरैक्टिव डेमो शॉप शामिल है · WhatsApp +91-9839700750",
      preview_title: "ARTHERP PRO · एग्जीक्यूटिव ओवरव्यू",
      preview_badge: "7-दिन डेमो शामिल",
      pf_skus: "50,000+ SKUs",
      pf_sqlite: "ऑफलाइन SQLite WAL",
      pf_gst: "Decimal GST व EWB",
      pf_aes: "AES-256 + OneDrive",
      pf_sha: "SHA-256 सत्यापित",
      sc_eyebrow: "प्रमुख उत्पाद स्क्रीन",
      sc_title: "इंस्टॉल करने से पहले हर असली काउंटर स्क्रीन देखें",
      sc_sub: "7-दिन डेमो डेस्कटॉप बिल्ड से बिना क्रॉप किए लाइव स्क्रीनशॉट्स — बड़ा देखने के लिए क्लिक करें।",
      tab_pos: "तेज़ POS (F2)",
      tab_inv: "इन्वेंट्री (F3)",
      tab_gst: "GST व ई-वे बिल (F5)",
      tab_bulk: "थोक डिस्पैच (F2/F3)",
      tab_bak: "बैकअप व सेटिंग्स (F10)",
      cta_schedule: "लाइव डेमो बुक करें",
      btn_zoom: "पूरा स्क्रीन देखें",
      cap_02_t: "तेज़ POS काउंटर (F2)",
      cap_02_d: "FTS5 बारकोड खोज, 10+1 स्कीम, Undo टोस्ट और ड्राफ्ट रिकवरी।",
      cap_03_t: "इन्वेंट्री व मल्टी-गोदाम (F3)",
      cap_03_d: "50,000+ SKUs के लिए 60 FPS तालिका, HSN/SAC और बैच मूल्यांकन।",
      cap_04_t: "GST केंद्र व ई-वे बिल (F5)",
      cap_04_d: "Decimal GSTR-1/3B, GSTR-2B मिलान और जन 2027 14/11-अंक EWB निर्यात।",
      cap_09_t: "थोक व बल्क डिस्पैच",
      cap_09_d: "MT/बैग ड्यूल-UOM, वाहन नं., डिलीवरी साइट, भाड़ा और 14-अंक EWB।",
      pr_eyebrow: "प्रिंट स्टूडियो और डायनामिक UPI QR",
      pr_title: "स्पष्ट और भरोसेमंद बिल — थर्मल, A4 और A5 स्मार्ट पोर्ट्रेट",
      pr_lead: "फुल कलर या लेज़र-सेफ ब्लैक एंड व्हाइट में टैक्स इनवॉइस, कैश मेमो और चालान प्रिंट करें — डायनामिक NPCI UPI QR, शब्दों में राशि, भाड़ा/हमाली और बिना कटे 14-अंक ई-वे बिल नंबर के साथ।",
      pr_p1: "80mm व 58mm थर्मल प्रिंटर (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta) + कैश ड्रॉअर",
      pr_p2: "A4 क्लासिक कॉर्पोरेट ग्रिड, A4 मॉडर्न मिनिमलिस्ट और A5 स्मार्ट पोर्ट्रेट",
      pr_p3: "F11 ग्राहक सेकंड स्क्रीन पर लाइव आइटम, कुल बचत और डायनामिक UPI QR",
      pr_p4: "मिलीमीटर X/Y संरेखण के साथ CTS-2010 बैंक चेक प्रिंटिंग कियोस्क",
      why_eyebrow: "व्यापारी ArthERP Pro क्यों चुनते हैं",
      why_title: "काउंटर पर बिजली जैसी गति, बैक-ऑफिस में पूर्ण नियंत्रण।",
      why_sub: "भारतीय दुकानों और डिस्ट्रीब्यूटर काउंटरों की असली ज़रूरतों के अनुसार निर्मित — जहाँ भीड़, बिजली कटौती और GST सटीकता हर दिन मायने रखती है।",
      c1_t: "बिना माउस के तेज़ बिलिंग",
      c1_d: "F1–F12 शॉर्टकट्स, Ctrl+K कमांड पैलेट, <20ms FTS5 खोज, ड्यूल डिस्काउंट, Undo टोस्ट और ऑटोसेव कार्ट सुरक्षा।",
      c2_t: "सटीक GST और जन 2027 ई-वे बिल",
      c2_d: "Decimal (ROUND_HALF_UP) कर गणना, GSTIN सत्यापन, GSTR-1/3B/2B व TEXT-सुरक्षित 12/14-अंक और 10/11-अंक EWB निर्यात।",
      c3_t: "डबल-एंट्री खाता व एकाउंटिंग",
      c3_d: "बकाया खाता एजिंग (>15 / >30 दिन), WhatsApp वसूली सूची, FIFO COGS, ट्रायल बैलेंस, P&L और बैलेंस शीट।",
      c4_t: "AES-256 बैकअप व ऑफलाइन स्वामित्व",
      c4_d: "पूरा डेटा SQLite WAL में सुरक्षित रहता है। स्वचालित AES-256 .arthbak व OneDrive बैकअप से नए PC पर तुरंत रिकवरी।",
      sp_eyebrow: "तकनीकी विवरण",
      sp_title: "सत्यापित डेस्कटॉप आर्किटेक्चर",
      sp_c1: "श्रेणी",
      sp_c2: "विवरण",
      sp_k1: "प्लेटफॉर्म व इंस्टॉल",
      sp_v1: "Windows 10 / 11 (64-बिट) · हल्का NSIS डेस्कटॉप इंस्टॉलर · 100% ऑफलाइन SQLite WAL इंजन",
      sp_k2: "कैटलॉग व गति",
      sp_v2: "50,000+ SKUs पर परीक्षित <20ms FTS5 खोज, वर्चुअल तालिका और मल्टी-गोदाम ट्रैकिंग",
      sp_k3: "GST और ई-वे बिल",
      sp_v3: "Decimal ROUND_HALF_UP कर गणना · GSTR-1/3B/2B · 12/14-अंक व 10/11-अंक EWB (TEXT-सुरक्षित Excel/CSV/JSON)",
      sp_k4: "लोकेल व डिस्प्ले",
      sp_v4: "भारतीय DD/MM/YYYY तिथि · ₹ लाख/करोड़ समूह · 1366×768 से 1920×1080 + वैकल्पिक F11 ग्राहक स्क्रीन",
      sp_k5: "सुरक्षा और लाइसेंसिंग",
      sp_v5: "PBKDF2 सॉल्टेड PIN, Owner/Cashier RBAC, AES-256 .arthbak + OneDrive बैकअप · प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC सेवा",
      sp_k6: "नियंत्रण कार्यक्षेत्र",
      sp_v6: "सरल 5-टैब F10 सेटिंग्स (व्यवसाय प्रोफाइल, इनवॉइस सीरीज़, गोदाम, AES-256 बैकअप व सुरक्षा, लाइसेंस व सहायता)",
      rel_eyebrow: "डाउनलोड और सुरक्षा सत्यापन",
      rel_title: "3 सत्यापित चरणों में इंस्टॉल करें",
      st1_t: "इंस्टॉलर डाउनलोड करें",
      st1_d: "सीधे आधिकारिक GitHub Releases से सुरक्षित Windows पैकेज प्राप्त करें।",
      st2_t: "SHA-256 जाँचें",
      st2_d: "डाउनलोड की गई फ़ाइल के हैश को नीचे दिए लाइव मैनिफ़ेस्ट डाइजेस्ट से मिलाएँ।",
      st3_t: "इंस्टॉल व डेमो चलाएँ",
      st3_d: "ArthERP Pro खोलें और 7-दिन सैंपल बिलिंग के लिए Try Demo Shop चुनें।",
      rel_kicker: "वर्तमान आधिकारिक रिलीज़",
      rel_loading: "लाइव मैनिफ़ेस्ट लोड हो रहा है…",
      rel_verified: "SHA-256 व स्रोत सत्यापित",
      rel_error_badge: "मैनिफ़ेस्ट अनुपलब्ध",
      rel_unavailable: "रिलीज़ जानकारी अस्थायी रूप से अनुपलब्ध है। इंटरनेट जाँचकर पुनः प्रयास करें या इंस्टॉल करने से पहले releases/SHA256SUMS.txt देखें।",
      m_lbl_ver: "संस्करण",
      m_lbl_date: "रिलीज़ तिथि",
      m_lbl_size: "इंस्टॉलर आकार",
      m_lbl_upgrade: "न्यूनतम अपग्रेड",
      hash_lbl: "आधिकारिक SHA-256 डाइजेस्ट",
      ps_lbl: "Windows PowerShell सत्यापन कमांड",
      btn_copy_sha: "SHA-256 कॉपी करें",
      btn_copy_ps: "कमांड कॉपी करें",
      btn_copied: "कॉपी हो गया",
      btn_dl_wait: "डाउनलोड लिंक लोड हो रहा है…",
      btn_all_releases: "सभी GitHub रिलीज़ देखें",
      cl_eyebrow: "बदलाव इतिहास",
      cl_title: "संस्करणों में हुए प्रमुख सुधार",
      cl_sub: "बिना किसी हार्डकोड रिलीज़ डेटा के सीधे version.json से प्रदर्शित।",
      gd_eyebrow: "प्रिंट करने योग्य गाइड (PDF)",
      gd_title: "दुकान मालिक और बिलिंग स्टाफ के लिए हैंडबुक",
      g1_t: "इंस्टॉलेशन व अपग्रेड गाइड",
      g1_d: "SHA-256 जाँच, SmartScreen टिप्स, v2.0+ सुरक्षित अपग्रेड व समाधान।",
      g2_t: "क्लाइंट क्विक स्टार्ट हैंडबुक",
      g2_d: "काउंटर बिलिंग, डायनामिक UPI QR, HSN FTS5, CTS-2010 चेक और AES-256 रिकवरी।",
      g3_t: "1-पेज POS शॉर्टकट कार्ड",
      g3_d: "तेज़ F1–F12 उपयोग के लिए प्रिंट कर अपने काउंटर मॉनिटर के पास रखें।",
      cta_eyebrow: "15-मिनट मुफ़्त लाइव काउंटर डेमो",
      cta_title: "अपनी दुकान के आइटम्स और बिलों पर ArthERP Pro लाइव देखें",
      cta_sub: "सीधे Arth Info Solutions से WhatsApp ऑनबोर्डिंग, लाइसेंस सक्रियण और वार्षिक AMC सहायता पाएँ।",
      cta_wa_btn: "WhatsApp +91-9839700750",
      ft_brand: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ · Arth Info Solutions",
      ft_sub: "भारतीय व्यवसायों के लिए निर्मित · © 2026 Arth Info Solutions · WhatsApp +91-9839700750 · support.arthinfo@gmail.com",
      ft_sec: "सुरक्षा नीति",
      ft_chg: "बदलाव इतिहास",
      ft_sup: "सहायता अनुरोध",
    },
  };

  function formatMB(bytes) {
    return `${(bytes / 1_000_000).toFixed(2)} MB`;
  }

  function isTrustedDownloadUrl(url, version) {
    if (typeof url !== "string" || !SEMVER_RE.test(version || "")) return false;
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      return false;
    }
    if (parsed.protocol !== "https:" || parsed.search || parsed.hash) return false;
    const baseOk = TRUSTED_BASES.some((prefix) => url.startsWith(prefix));
    if (!baseOk) return false;
    return (
      parsed.pathname.endsWith(".exe") &&
      (parsed.pathname.includes(`/releases/download/v${version}/`) || /^\/Shashikant994\/artherp-pro-releases\/[0-9a-f]{40}\/releases\//i.test(parsed.pathname))
    );
  }

  function syncThemeUI(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0B1120" : "#FFFFFF");
    const themeBtn = $("#theme");
    const themeLabel = $("#theme-label");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        currentLang === "hi"
          ? isDark ? "लाइट थीम पर जाएँ" : "डार्क थीम पर जाएँ"
          : isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (themeLabel) {
      themeLabel.textContent = currentLang === "hi"
        ? isDark ? "लाइट" : "डार्क"
        : isDark ? "Light" : "Dark";
    }
  }

  function renderSpotlight(key) {
    currentSpot = SPOTLIGHTS[key] ? key : "pos";
    const data = SPOTLIGHTS[currentSpot];
    const copy = data[currentLang];
    document.querySelectorAll(".tab-pill").forEach((btn) => {
      const active = btn.dataset.spot === currentSpot;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const bar = $("#spot-bar-title");
    if (bar) bar.textContent = data.barTitle[currentLang];
    const img = $("#spot-img");
    if (img) {
      img.src = data.img;
      img.alt = copy.title;
    }
    const chipsEl = $("#spot-chips");
    if (chipsEl) {
      chipsEl.replaceChildren();
      data.chips.forEach((txt) => {
        const span = document.createElement("span");
        span.className = "chip tabular";
        span.textContent = txt;
        chipsEl.appendChild(span);
      });
    }
    const titleEl = $("#spot-title");
    if (titleEl) titleEl.textContent = copy.title;
    const ptsEl = $("#spot-points");
    if (ptsEl) {
      ptsEl.replaceChildren();
      copy.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ptsEl.appendChild(li);
      });
    }
  }

  function renderChangelog(items) {
    const list = $("#changelog-list");
    if (!list) return;
    list.replaceChildren();
    if (!Array.isArray(items) || items.length === 0) {
      const li = document.createElement("li");
      li.className = "timeline-item";
      const p = document.createElement("p");
      p.className = "timeline-body";
      p.textContent = I18N[currentLang].rel_unavailable;
      li.appendChild(p);
      list.appendChild(li);
      return;
    }
    items.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = "timeline-item";
      const parts = String(entry).split(/:\s(.+)/s);
      const head = document.createElement("div");
      head.className = "timeline-head";
      const ver = document.createElement("span");
      ver.className = "timeline-ver tabular";
      ver.textContent = parts.length >= 2 ? parts[0].trim() : `Entry ${idx + 1}`;
      head.appendChild(ver);
      if (idx === 0) {
        const badge = document.createElement("span");
        badge.className = "timeline-badge";
        badge.textContent = currentLang === "hi" ? "नवीनतम" : "Latest";
        head.appendChild(badge);
      }
      const body = document.createElement("p");
      body.className = "timeline-body";
      body.textContent = parts.length >= 2 ? parts[1].trim() : String(entry);
      li.appendChild(head);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function applyManifestUI(data) {
    manifest = data;
    manifestFailed = false;
    const brandVer = $("#brand-ver");
    if (brandVer) {
      brandVer.textContent = `v${data.version}`;
      brandVer.hidden = false;
    }
    const chip = $("#hero-chip-label");
    if (chip) {
      chip.textContent = currentLang === "hi"
        ? `आधिकारिक रिलीज़ v${data.version} · ${data.release_date}`
        : `Official Release v${data.version} · ${data.release_date}`;
    }
    const heroDl = $("#hero-dl-label");
    if (heroDl) {
      heroDl.textContent = currentLang === "hi"
        ? `इंस्टॉलर डाउनलोड (v${data.version})`
        : `Download Installer (v${data.version})`;
    }
    const heading = $("#rel-heading");
    if (heading) heading.textContent = `ArthERP Pro v${data.version}`;
    const status = $("#rel-status");
    if (status) {
      status.className = "status-badge is-ok";
      status.textContent = I18N[currentLang].rel_verified;
    }
    const unavail = $("#rel-unavailable");
    if (unavail) unavail.hidden = true;
    const hashPanel = $("#hash-panel");
    if (hashPanel) hashPanel.hidden = false;
    $("#m-ver").textContent = `v${data.version}`;
    $("#m-date").textContent = data.release_date;
    $("#m-size").textContent = `${formatMB(data.size_bytes)} (${Number(data.size_bytes).toLocaleString("en-IN")} bytes)`;
    $("#m-upgrade").textContent = `v${data.min_upgrade_version}+`;
    $("#m-sha256").textContent = data.sha256;
    const exeName = new URL(data.download_url).pathname.split("/").pop() || "installer.exe";
    $("#ps-verify-code").textContent = `(Get-FileHash .\\${exeName} -Algorithm SHA256).Hash.ToLower() -eq "${data.sha256}"`;

    const notesEl = $("#rel-notes");
    if (notesEl) {
      notesEl.textContent = data.notes || "";
      notesEl.hidden = !data.notes;
    }

    const dlBtn = $("#download-btn");
    const dlLbl = $("#download-btn-label");
    if (dlBtn && dlLbl) {
      dlBtn.href = data.download_url;
      dlBtn.classList.remove("is-disabled");
      dlBtn.setAttribute("aria-disabled", "false");
      dlBtn.setAttribute("target", "_blank");
      dlBtn.setAttribute("rel", "noopener noreferrer");
      dlLbl.textContent = currentLang === "hi"
        ? `Windows इंस्टॉलर डाउनलोड (v${data.version} · ${formatMB(data.size_bytes)})`
        : `Download Windows Installer (v${data.version} · ${formatMB(data.size_bytes)})`;
    }
    $("#copy-sha").disabled = false;
    $("#copy-ps").disabled = false;
    renderChangelog(data.changelog);
  }

  function applyUnavailableState() {
    manifest = null;
    manifestFailed = true;
    const brandVer = $("#brand-ver");
    if (brandVer) {
      brandVer.textContent = "";
      brandVer.hidden = true;
    }
    const chip = $("#hero-chip-label");
    if (chip) chip.textContent = I18N[currentLang].rel_error_badge;
    const heroDl = $("#hero-dl-label");
    if (heroDl) heroDl.textContent = I18N[currentLang].cta_download_installer;
    const heading = $("#rel-heading");
    if (heading) heading.textContent = I18N[currentLang].rel_error_badge;
    const status = $("#rel-status");
    if (status) {
      status.className = "status-badge is-err";
      status.textContent = I18N[currentLang].rel_error_badge;
    }
    const unavail = $("#rel-unavailable");
    if (unavail) unavail.hidden = false;
    const hashPanel = $("#hash-panel");
    if (hashPanel) hashPanel.hidden = true;
    $("#m-ver").textContent = "—";
    $("#m-date").textContent = "—";
    $("#m-size").textContent = "—";
    $("#m-upgrade").textContent = "—";
    $("#m-sha256").textContent = "";
    $("#ps-verify-code").textContent = "";
    const notesEl = $("#rel-notes");
    if (notesEl) {
      notesEl.textContent = "";
      notesEl.hidden = true;
    }
    const dlBtn = $("#download-btn");
    const dlLbl = $("#download-btn-label");
    if (dlBtn && dlLbl) {
      dlBtn.href = "#release";
      dlBtn.classList.add("is-disabled");
      dlBtn.setAttribute("aria-disabled", "true");
      dlLbl.textContent = I18N[currentLang].rel_error_badge;
    }
    $("#copy-sha").disabled = true;
    $("#copy-ps").disabled = true;
    renderChangelog([]);
  }

  function applyLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;
    try { localStorage.setItem("arth-lang", currentLang); } catch {}
    const dict = I18N[currentLang];
    document.title = dict.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && Object.prototype.hasOwnProperty.call(dict, k)) {
        el.textContent = dict[k];
      }
    });
    const enBtn = $("#lang-en");
    const hiBtn = $("#lang-hi");
    if (enBtn) enBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    if (hiBtn) hiBtn.setAttribute("aria-pressed", String(currentLang === "hi"));
    syncThemeUI(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    renderSpotlight(currentSpot);
    if (manifest) applyManifestUI(manifest);
    else if (manifestFailed) applyUnavailableState();
  }

  async function loadManifest() {
    try {
      const res = await fetch("./version.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (
        !data ||
        !SEMVER_RE.test(String(data.version || "")) ||
        !SHA256_RE.test(String(data.sha256 || "")) ||
        typeof data.size_bytes !== "number" ||
        data.size_bytes <= 0 ||
        !isTrustedDownloadUrl(data.download_url, data.version)
      ) {
        throw new Error("Invalid release manifest payload");
      }
      applyManifestUI(data);
    } catch {
      applyUnavailableState();
    }
  }

  function bindCopy(btnSelector, sourceSelector, defaultKey) {
    const btn = $(btnSelector);
    const src = $(sourceSelector);
    if (!btn || !src) return;
    btn.addEventListener("click", async () => {
      const val = src.textContent.trim();
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = `✓ ${I18N[currentLang].btn_copied}`;
        setTimeout(() => {
          btn.textContent = I18N[currentLang][defaultKey];
        }, 1600);
      } catch {}
    });
  }

  function openLightbox(src, capKey) {
    const lb = $("#lightbox");
    const lbImg = $("#lb-img");
    const lbCap = $("#lb-caption");
    if (!lb || !lbImg || !lbCap) return;
    lbImg.src = src;
    const capObj = ZOOM_CAPTIONS[capKey];
    lbCap.textContent = capObj ? capObj[currentLang] : "";
    lbImg.alt = lbCap.textContent || "ArthERP Pro screenshot";
    lb.hidden = false;
  }

  function init() {
    const langEn = $("#lang-en");
    const langHi = $("#lang-hi");
    if (langEn) langEn.addEventListener("click", () => applyLanguage("en"));
    if (langHi) langHi.addEventListener("click", () => applyLanguage("hi"));

    const themeBtn = $("#theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        try { localStorage.setItem("arth-theme", next); } catch {}
        syncThemeUI(next);
      });
    }

    const menuBtn = $("#menu");
    const navEl = $("#nav");
    if (menuBtn && navEl) {
      menuBtn.addEventListener("click", () => {
        const open = navEl.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navEl.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navEl.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".tab-pill").forEach((btn) => {
      btn.addEventListener("click", () => renderSpotlight(btn.dataset.spot));
    });

    document.querySelectorAll(".screen-zoom-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.id === "spot-zoom-btn") {
          const d = SPOTLIGHTS[currentSpot];
          openLightbox(d.img, d.zoomId);
          return;
        }
        openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomCap);
      });
    });

    const spotExpand = $("#spot-expand-btn");
    if (spotExpand) {
      spotExpand.addEventListener("click", () => {
        const d = SPOTLIGHTS[currentSpot];
        openLightbox(d.img, d.zoomId);
      });
    }

    const lbClose = $("#lb-close");
    const lb = $("#lightbox");
    if (lbClose && lb) {
      lbClose.addEventListener("click", () => { lb.hidden = true; });
      lb.addEventListener("click", (e) => {
        if (e.target === lb) lb.hidden = true;
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !lb.hidden) lb.hidden = true;
      });
    }

    bindCopy("#copy-sha", "#m-sha256", "btn_copy_sha");
    bindCopy("#copy-ps", "#ps-verify-code", "btn_copy_ps");

    applyLanguage(currentLang);
    loadManifest();
  }

  init();
})();
