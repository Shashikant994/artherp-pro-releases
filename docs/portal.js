(() => {
  const $ = (sel) => document.querySelector(sel);
  const TRUSTED_BASES = [
    "https://github.com/Shashikant994/artherp-pro-releases/",
    "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/",
  ];
  const SHA256_RE = /^[0-9a-f]{64}$/i;
  const SEMVER_RE = /^\d+\.\d+\.\d+$/;

  // Optional 60-90s walkthrough video slot (set a local MP4 path or YouTube URL once recorded)
  const DEMO_WALKTHROUGH_VIDEO_URL = "";

  let manifest = null;
  let manifestFailed = false;
  let currentLang = document.documentElement.dataset.lang === "hi" ? "hi" : "en";
  let currentSpot = "pos";

  const ZOOM_CAPTIONS = {
    "01": {
      en: "Today's Summary Dashboard: Daily bikri, cash/UPI split & 7-day trend",
      hi: "आज का हिसाब (डैशबोर्ड): रोज़ की बिक्री, गल्ला व UPI और 7-दिन का ट्रेंड",
    },
    "02": {
      en: "Fast POS Counter (F2): Barcode search, 10+1 schemes & Undo on deletions",
      hi: "तेज़ POS काउंटर (F2): बारकोड खोज, 10+1 स्कीम और आइटम हटने पर Undo",
    },
    "03": {
      en: "Inventory & Godowns (F3): 50,000+ items, MRP/GST & godown stock",
      hi: "इन्वेंट्री और गोदाम (F3): 50,000+ आइटम, रेट/GST और गोदाम स्टॉक",
    },
    "04": {
      en: "GST & E-Way Bill Center (F5): GSTR-1/3B/2B & Jan 2027 EWB exports",
      hi: "GST और ई-वे बिल केंद्र (F5): GSTR-1/3B/2B और जन 2027 EWB निर्यात",
    },
    "07": {
      en: "Backup & Security (F10): AES-256 .arthbak snapshots & OneDrive sync",
      hi: "बैकअप और सुरक्षा (F10): AES-256 .arthbak बैकअप और OneDrive सिंक",
    },
    "09": {
      en: "Wholesale & Bulk Dispatch: MT/Bag conversion, Vehicle No., Freight & E-Way Bill",
      hi: "थोक व बल्क डिस्पैच: MT/बैग रूपांतरण, गाड़ी नंबर, भाड़ा और E-Way Bill",
    },
    "10": {
      en: "A5 Cash Memo Print: Dynamic NPCI UPI QR, transport details & clean borders",
      hi: "A5 पर्चा (कैश मेमो) प्रिंट: डायनामिक NPCI UPI QR, ट्रांसपोर्ट और साफ बॉर्डर",
    },
  };

  const SPOTLIGHTS = {
    pos: {
      zoomId: "02",
      img: "./assets/screenshots/02-billing-pos.png",
      barTitle: { en: "POS BILLING COUNTER (F2)", hi: "POS बिलिंग काउंटर (F2)" },
      chips: ["F2", "Ctrl+K", "F12"],
      en: {
        title: "Fast counter billing without reaching for the mouse",
        points: [
          "Keyboard-driven F1-F12 shortcuts and Ctrl+K quick jump take you straight to any screen.",
          "Sub-20ms FTS5 item search, dual discounts, 10+1 free schemes and instant Undo if a line is removed.",
          "Active POS bills autosave continuously so sudden power cuts never wipe an unfinished cart.",
        ],
      },
      hi: {
        title: "बिना माउस पकड़े काउंटर पर फटाफट बिल बनाएँ",
        points: [
          "F1-F12 शॉर्टकट और Ctrl+K से बिना रुके किसी भी स्क्रीन पर सीधे जाएँ।",
          "तुरंत बारकोड/नाम खोज, ड्यूल डिस्काउंट, 10+1 स्कीम और गलती से लाइन कटने पर Undo बटन।",
          "बिजली कटने या अचानक बंद होने पर भी चल रहा बिल ऑटोसेव में सुरक्षित रहता है।",
        ],
      },
    },
    inv: {
      zoomId: "03",
      img: "./assets/screenshots/03-inventory.png",
      barTitle: { en: "INVENTORY MASTER (F3)", hi: "इन्वेंट्री और स्टॉक (F3)" },
      chips: ["F3", "50,000+ SKUs", "FTS5"],
      en: {
        title: "Keep shop and godown stock straight across thousands of items",
        points: [
          "Smooth virtual table tested with 50,000+ items by name, barcode or HSN/SAC code.",
          "See purchase cost, retail and wholesale prices, MRP and GST slab clearly on every row.",
          "Track your main shop plus optional godowns with transfer logs and low-stock alerts.",
        ],
      },
      hi: {
        title: "दुकान और गोदाम दोनों के माल का पूरा हिसाब",
        points: [
          "50,000+ आइटम पर भी बिना अटके चलती तालिका: नाम, बारकोड या HSN से तुरंत खोजें।",
          "हर आइटम का खरीद भाव, रिटेल/थोक रेट, MRP और GST दर सामने दिखती है।",
          "मुख्य दुकान के साथ अलग गोदामों का स्टॉक ट्रांसफर और कम-माल अलर्ट पाएँ।",
        ],
      },
    },
    gst: {
      zoomId: "04",
      img: "./assets/screenshots/04-gst-center.png",
      barTitle: { en: "GST STATUTORY & E-WAY BILL CENTER (F5)", hi: "GST केंद्र और ई-वे बिल (F5)" },
      chips: ["F5 / F6", "Decimal GST", "14-Digit EWB"],
      en: {
        title: "Exact GST figures and Jan 2027 E-Way Bill readiness",
        points: [
          "Integer-paise ledgers and Decimal (ROUND_HALF_UP) math match bills and returns down to the paisa.",
          "Strict TEXT storage and Excel formatting for 12/14-digit Individual & 10/11-digit Consolidated EWB.",
          "One-click GSTR-1 JSON, GSTR-3B summary, GSTR-2B purchase matching and CA Auditor ZIP.",
        ],
      },
      hi: {
        title: "बिल्कुल सही GST हिसाब और जन 2027 ई-वे बिल तैयारी",
        points: [
          "सटीक Decimal (ROUND_HALF_UP) गणना से बिल, रजिस्टर और रिटर्न एक-एक पैसे तक मिलते हैं।",
          "12/14-अंक और 10/11-अंक ई-वे बिल सुरक्षित TEXT फॉर्मेट में सेव व Excel में निर्यात होते हैं।",
          "एक क्लिक में GSTR-1 JSON, GSTR-3B, GSTR-2B मिलान, उधारी एजिंग और बैलेंस शीट पाएँ।",
        ],
      },
    },
    bulk: {
      zoomId: "09",
      img: "./assets/screenshots/09-pos-cement-transport.png",
      barTitle: { en: "WHOLESALE & BULK DISPATCH", hi: "थोक और बल्क डिस्पैच" },
      chips: ["MT <-> Bag", "Freight/Hamali", "EWB TEXT"],
      en: {
        title: "Practical dispatch fields for cement, hardware and distributors",
        points: [
          "Automatic dual-unit conversion (1 MT = 20 Bags) across purchases, godowns and billing.",
          "Print Vehicle No., Delivery Site, Freight, Hamali, 14-digit E-Way Bill and 11-digit Consol. EWB.",
          "Live credit-limit alerts warn your billing staff before wholesale udhari crosses limits.",
        ],
      },
      hi: {
        title: "सीमेंट, हार्डवेयर और थोक विक्रेताओं के काम के फीचर्स",
        points: [
          "खरीद, गोदाम और बिलिंग में अपने-आप टन से बैग (1 MT = 20 बैग) रूपांतरण।",
          "बिल पर गाड़ी नंबर, माल उतरने की जगह, भाड़ा, हमाली और 14-अंक ई-वे बिल दर्ज करें।",
          "तय उधारी सीमा पार होने पर बिल बनाते वक्त ही तुरंत चेतावनी दिखती है।",
        ],
      },
    },
    bak: {
      zoomId: "07",
      img: "./assets/screenshots/07-onedrive-backup.png",
      barTitle: { en: "AES-256 BACKUP & 5-TAB SETTINGS (F10)", hi: "AES-256 बैकअप और सेटिंग्स (F10)" },
      chips: ["F10", "AES-256", "OneDrive"],
      en: {
        title: "Safe offline SQLite storage with encrypted backup recovery",
        points: [
          "Automatic AES-256 .arthbak snapshots locally and to OneDrive on schedule and app close.",
          "Salted PBKDF2 PINs, Owner/Cashier access control and a clean 5-tab F10 Settings screen.",
          "Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions.",
        ],
      },
      hi: {
        title: "सुरक्षित ऑफलाइन डेटा और आसान रिकवरी बैकअप",
        points: [
          "तय समय और बंद करते वक्त अपने-आप AES-256 .arthbak बैकअप और OneDrive सिंक।",
          "सॉल्टेड PIN सुरक्षा, मालिक/कैशियर अधिकार और साफ-सुथरी 5-टैब सेटिंग्स (F10)।",
          "प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC सेवा।",
        ],
      },
    },
  };

  const I18N = {
    en: {
      title: "ArthERP Pro — Smart Billing, Smarter Growth | Official Release Portal",
      skip: "Skip to content",
      nav_showcase: "Screens",
      nav_print: "Sample Bill",
      nav_benefits: "Why It Fits",
      nav_specs: "Specs",
      nav_release: "Download",
      nav_guides: "Guides",
      nav_demo: "Book Free Demo",
      hero_tagline: "ArthERP Pro: Smart Billing, Smarter Growth",
      hero_title: "Billing, GST and Khata software built for busy Indian shops and wholesalers.",
      hero_lead: "Cut bills in seconds without touching the mouse, search 50,000+ items offline, prepare accurate GSTR-1/3B and Jan 2027 E-Way Bills, and track daily galla, udhari and wasooli safely on your own Windows PC.",
      cta_demo: "Book Free Demo on WhatsApp",
      cta_download_installer: "Download Installer",
      hero_note: "7-Day Interactive Demo Shop built right into the installer · WhatsApp +91-9839700750",
      preview_title: "ARTHERP PRO · TODAY'S SUMMARY DASHBOARD",
      preview_badge: "7-DAY DEMO INSIDE",
      pf_skus: "50,000+ Items Offline",
      pf_sqlite: "Runs Without Internet",
      pf_gst: "Exact GST & 14-Digit E-Way Bill",
      pf_aes: "AES-256 + OneDrive Backup",
      pf_sha: "SHA-256 Verified Setup",
      sc_eyebrow: "Real Desktop Screens",
      sc_title: "See the actual billing screens before installing",
      sc_sub: "Real captures from the 7-Day Demo desktop build. Switch workflows below or click any image to zoom in.",
      tab_pos: "Fast POS (F2)",
      tab_inv: "Inventory (F3)",
      tab_gst: "GST & E-Way Bill (F5)",
      tab_bulk: "Bulk Dispatch (F2/F3)",
      tab_bak: "Backup & Settings (F10)",
      cta_schedule: "Schedule Live Demo",
      btn_zoom: "View Full Screen",
      cap_02_t: "Fast POS Counter (F2)",
      cap_02_d: "Quick barcode search, 10+1 schemes and Undo on accidental edits.",
      cap_03_t: "Inventory & Godowns (F3)",
      cap_03_d: "Handles 50,000+ items with HSN/SAC, MRP and shop/godown stock.",
      cap_04_t: "GST & E-Way Bill (F5)",
      cap_04_d: "Clean GSTR-1/3B, GSTR-2B matching and 14/11-digit EWB exports.",
      cap_09_t: "Wholesale & Bulk Dispatch",
      cap_09_d: "MT/Bag conversion, Vehicle No., site address, freight and hamali.",
      demo_tag: "90-Second Counter Walkthrough",
      demo_title: "See a 90-Second Bill Demo on your own screen",
      demo_desc: "Prefer seeing barcode billing, 10+1 free schemes, and an A5 GST printout live before downloading? Message us on WhatsApp for a quick 2-minute live screen-share.",
      demo_cta: "Ask for a Live 2-Min Demo on WhatsApp",
      pr_eyebrow: "Print Formats & UPI QR",
      pr_title: "Clear bills customers trust on Thermal, A4 and A5 paper",
      pr_lead: "Print Tax Invoices, Cash Memos and Delivery Challans in Full Color or Black & White with exact-amount dynamic NPCI UPI QR codes, Indian Rupee words, Freight/Hamali, and full 14-digit E-Way Bill numbers without any clipping.",
      pr_p1: "80mm & 58mm Thermal (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta) with cash drawer trigger",
      pr_p2: "A4 Classic Grid, A4 Modern Minimalist & A5 Smart Portrait templates",
      pr_p3: "F11 Customer 2nd Display shows live scanned items, savings & dynamic UPI QR",
      pr_p4: "Built-in CTS-2010 bank cheque printing kiosk with millimeter X/Y alignment",
      pr_sample_pdf: "Download Sample Bill (PDF)",
      why_eyebrow: "Why Shopkeepers Switch",
      why_title: "Bills keep running even without internet. Your data stays on your own PC.",
      why_sub: "Built for busy retail, hardware, cement and wholesale counters where power cuts, rush hours and GST accuracy matter every single day.",
      c1_t: "Mouse-Free Counter Speed",
      c1_d: "F1-F12 shortcuts, Ctrl+K quick jump, fast barcode search, dual discounts, Undo toast on deletions, and automatic draft recovery.",
      c2_t: "Exact GST & Jan 2027 E-Way Bills",
      c2_d: "Exact Decimal (ROUND_HALF_UP) tax math, GSTIN validation, GSTR-1/3B/2B, plus TEXT-safe 12/14-digit Individual & 10/11-digit Consolidated EWB exports.",
      c3_t: "Daily Galla, Khata & Wasooli",
      c3_d: "Overdue udhari aging (>15 / >30 days), one-click WhatsApp wasooli reminders, FIFO COGS, Trial Balance, P&L, Balance Sheet and CA Auditor exports.",
      c4_t: "AES-256 Backups You Control",
      c4_d: "Your ledger stays locally in SQLite WAL. Automated AES-256 .arthbak backups and OneDrive sync let you restore a new PC cleanly with your 32-char Recovery Key.",
      sp_eyebrow: "Technical Specifications",
      sp_title: "Built to run smoothly on regular Windows PCs",
      sp_c1: "Category",
      sp_c2: "Specification",
      sp_k1: "Platform & Install",
      sp_v1: "Windows 10 / 11 (64-bit) · Slim NSIS desktop installer · 100% offline-first SQLite WAL database",
      sp_k2: "Catalog & Speed",
      sp_v2: "Tested at 50,000+ SKUs with sub-20ms debounced FTS5 search, fast virtual tables & godown tracking",
      sp_k3: "GST & E-Way Bill",
      sp_v3: "Decimal ROUND_HALF_UP tax math · GSTR-1/3B/2B · 12/14-digit Individual & 10/11-digit Consolidated EWB (TEXT-safe Excel/CSV/JSON)",
      sp_k4: "Locale & Display",
      sp_v4: "Indian DD/MM/YYYY dates · ₹ Lakh/Crore grouping · 1366×768 to 1920×1080 + optional F11 Customer 2nd Display",
      sp_k5: "Security & Licensing",
      sp_v5: "Salted PBKDF2 PINs, Owner/Cashier access control, AES-256 .arthbak + OneDrive backup · Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions",
      sp_k6: "Control Workspace",
      sp_v6: "Clean 5-tab F10 Settings (Business Profile, Invoice Series, Godowns, AES-256 Backup & Security, License & Support)",
      rel_eyebrow: "Download & Verify Integrity",
      rel_title: "Install in 3 simple steps",
      st1_t: "Download the Windows installer",
      st2_t: "Verify the SHA-256 checksum below",
      st3_t: "Install and open 7-Day Demo Shop",
      rel_kicker: "CURRENT OFFICIAL RELEASE",
      rel_loading: "Fetching live manifest...",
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
      btn_dl_wait: "Loading installer link...",
      btn_all_releases: "View All GitHub Releases",
      cl_eyebrow: "Release Timeline",
      cl_title: "What changed across versions",
      cl_sub: "Loaded directly from version.json with zero hardcoded release strings.",
      gd_eyebrow: "Printable Guides & Sample Bill (PDF)",
      gd_title: "Handbooks for shop owners and billing staff",
      gd_open: "Open PDF",
      g1_t: "Installation & Upgrade Guide",
      g1_d: "SHA-256 verification, SmartScreen tips, v2.0+ safe upgrades & troubleshooting.",
      g2_t: "Client Quick Start Handbook",
      g2_d: "Counter billing, Dynamic UPI QR, HSN search, CTS-2010 cheques & AES-256 restore.",
      g3_t: "1-Page POS Shortcuts Card",
      g3_d: "Print & laminate beside your counter monitor for instant F1-F12 recall.",
      g4_t: "Sample GST Invoice Print (PDF)",
      g4_d: "1-page A5 Tax Invoice generated from Demo Shop with HSN breakdown and NPCI UPI QR.",
      cta_eyebrow: "Free 15-Minute Live Counter Demo",
      cta_title: "See ArthERP Pro running with your shop's items and bills",
      cta_sub: "Direct WhatsApp onboarding, license activation & annual AMC support from Arth Info Solutions.",
      cta_wa_btn: "WhatsApp +91-9839700750",
      org_title: "About Arth Info Solutions (Unnao, Uttar Pradesh)",
      org_body: "We build reliable, straightforward billing and GST accounting software for Indian retail, hardware, cement and wholesale counters. Need help setting up a printer or migrating from an old register? Reach us directly on WhatsApp +91-9839700750 or email support.arthinfo@gmail.com. Support hours: Mon–Sat, 10:00 AM – 7:00 PM IST.",
      ft_brand: "ArthERP Pro: Smart Billing, Smarter Growth · Arth Info Solutions",
      ft_sub: "Built in Unnao, UP for Indian Businesses · © 2026 Arth Info Solutions · WhatsApp +91-9839700750 · support.arthinfo@gmail.com",
      ft_sec: "Security Policy",
      ft_chg: "Changelog",
      ft_sup: "Support Issue",
    },
    hi: {
      title: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ | आधिकारिक रिलीज़ पोर्टल",
      skip: "मुख्य सामग्री पर जाएँ",
      nav_showcase: "स्क्रीनशॉट्स",
      nav_print: "सैंपल बिल",
      nav_benefits: "विशेषताएँ",
      nav_specs: "विवरण",
      nav_release: "डाउनलोड",
      nav_guides: "गाइड PDF",
      nav_demo: "मुफ़्त डेमो बुक करें",
      hero_tagline: "ArthERP Pro: स्मार्ट बिलिंग, स्मार्टर ग्रोथ",
      hero_title: "भारतीय दुकानों और थोक व्यापारियों के लिए सरल बिलिंग, GST और खाता सॉफ्टवेयर।",
      hero_lead: "बिना माउस पकड़े सेकंडों में पर्चा (बिल) काटें, 50,000+ आइटम ऑफलाइन खोजें, सटीक GSTR-1/3B व जन 2027 ई-वे बिल तैयार करें, और रोज़ की बिक्री, गल्ला, उधारी व वसूली का हिसाब अपने Windows PC पर सुरक्षित रखें।",
      cta_demo: "WhatsApp पर मुफ़्त डेमो बुक करें",
      cta_download_installer: "इंस्टॉलर डाउनलोड करें",
      hero_note: "इंस्टॉलर में 7-दिन का सैंपल डेमो शॉप शामिल है · WhatsApp +91-9839700750",
      preview_title: "ARTHERP PRO · आज का हिसाब (डैशबोर्ड)",
      preview_badge: "7-दिन डेमो शामिल",
      pf_skus: "50,000+ आइटम ऑफलाइन",
      pf_sqlite: "बिना इंटरनेट भी चलता है",
      pf_gst: "सटीक GST और 14-अंक E-Way Bill",
      pf_aes: "AES-256 + OneDrive बैकअप",
      pf_sha: "SHA-256 सत्यापित सेटअप",
      sc_eyebrow: "असली डेस्कटॉप स्क्रीन",
      sc_title: "इंस्टॉल करने से पहले काउंटर की असली स्क्रीन देखें",
      sc_sub: "7-दिन डेमो बिल्ड से लिए गए असली स्क्रीनशॉट। नीचे टैब बदलें या बड़ा देखने के लिए चित्र पर क्लिक करें।",
      tab_pos: "तेज़ POS (F2)",
      tab_inv: "स्टॉक व गोदाम (F3)",
      tab_gst: "GST व ई-वे बिल (F5)",
      tab_bulk: "थोक डिस्पैच (F2/F3)",
      tab_bak: "बैकअप व सेटिंग्स (F10)",
      cta_schedule: "लाइव डेमो देखें",
      btn_zoom: "पूरा स्क्रीन देखें",
      cap_02_t: "तेज़ बिलिंग काउंटर (F2)",
      cap_02_d: "तुरंत बारकोड खोज, 10+1 स्कीम और गलती से लाइन कटने पर Undo।",
      cap_03_t: "स्टॉक व गोदाम (F3)",
      cap_03_d: "50,000+ आइटम तक HSN/SAC, रेट और दुकान/गोदाम का माल संभालें।",
      cap_04_t: "GST व ई-वे बिल (F5)",
      cap_04_d: "GSTR-1/3B, GSTR-2B मिलान और जन 2027 14/11-अंक EWB निर्यात।",
      cap_09_t: "थोक व गाड़ी डिस्पैच",
      cap_09_d: "टन/बैग रूपांतरण, गाड़ी नं., साइट पता, भाड़ा और हमाली।",
      demo_tag: "90 सेकंड का बिल डेमो",
      demo_title: "अपनी स्क्रीन पर 90 सेकंड का लाइव बिल डेमो देखें",
      demo_desc: "डाउनलोड से पहले बारकोड स्कैन, 10+1 स्कीम और A5 GST बिल प्रिंट लाइव देखना चाहते हैं? WhatsApp करें, हम 2 मिनट में आपकी स्क्रीन पर दिखा देंगे।",
      demo_cta: "WhatsApp पर 2-मिनट का लाइव डेमो माँगें",
      pr_eyebrow: "प्रिंट फॉर्मेट और UPI QR",
      pr_title: "साफ-सुथरा बिल जिस पर ग्राहक भरोसा करें: थर्मल, A4 और A5",
      pr_lead: "फुल कलर या ब्लैक एंड व्हाइट में टैक्स इनवॉइस, कैश मेमो और चालान प्रिंट करें, सही राशि वाले डायनामिक NPCI UPI QR, शब्दों में राशि, भाड़ा-हमाली और बिना कटे 14-अंक ई-वे बिल नंबर के साथ।",
      pr_p1: "80mm व 58mm थर्मल प्रिंटर (TVS, Epson, Posiflex, NGX, Retsol, Everycom, Rongta) और कैश ड्रॉअर सपोर्ट",
      pr_p2: "A4 क्लासिक ग्रिड, A4 मॉडर्न मिनिमलिस्ट और A5 स्मार्ट पोर्ट्रेट प्रिंट",
      pr_p3: "F11 ग्राहक सेकंड स्क्रीन पर आइटम, कुल बचत और स्कैन करने वाला UPI QR",
      pr_p4: "मिलीमीटर X/Y सेटिंग के साथ CTS-2010 बैंक चेक प्रिंटिंग सुविधा",
      pr_sample_pdf: "सैंपल बिल डाउनलोड करें (PDF)",
      why_eyebrow: "दुकानदार इसे क्यों पसंद करते हैं",
      why_title: "इंटरनेट बंद हो तब भी बिल बनेगा। आपका पूरा डेटा सिर्फ आपके PC पर रहता है।",
      why_sub: "भीड़-भाड़ वाले रिटेल, हार्डवेयर, सीमेंट और थोक काउंटरों की असली ज़रूरतों के लिए बना, जहाँ बिजली कटौती और सही GST हिसाब हर रोज़ मायने रखता है।",
      c1_t: "बिना माउस के तेज़ बिलिंग",
      c1_d: "F1-F12 शॉर्टकट, Ctrl+K क्विक जंप, तेज़ बारकोड खोज, ड्यूल छूट, आइटम हटने पर Undo और ऑटोसेव ड्राफ्ट सुरक्षा।",
      c2_t: "सटीक GST और जन 2027 ई-वे बिल",
      c2_d: "Decimal (ROUND_HALF_UP) हिसाब, GSTIN जाँच, GSTR-1/3B/2B व TEXT-सुरक्षित 12/14-अंक और 10/11-अंक EWB निर्यात।",
      c3_t: "रोज़ का गल्ला, उधारी और वसूली",
      c3_d: "बकाया उधारी एजिंग (>15 / >30 दिन), एक क्लिक WhatsApp वसूली तगादा, FIFO लागत, ट्रायल बैलेंस, P&L और बैलेंस शीट।",
      c4_t: "AES-256 बैकअप आपके नियंत्रण में",
      c4_d: "पूरा बही-खाता आपके PC पर SQLite WAL में रहता है। स्वचालित AES-256 बैकअप और OneDrive सिंक से नए PC पर तुरंत रिकवरी।",
      sp_eyebrow: "तकनीकी विवरण",
      sp_title: "सामान्य Windows PC पर तेज़ और भरोसेमंद प्रदर्शन",
      sp_c1: "श्रेणी",
      sp_c2: "विवरण",
      sp_k1: "प्लेटफॉर्म व इंस्टॉल",
      sp_v1: "Windows 10 / 11 (64-बिट) · हल्का NSIS डेस्कटॉप इंस्टॉलर · 100% ऑफलाइन SQLite WAL डेटाबेस",
      sp_k2: "कैटलॉग व गति",
      sp_v2: "50,000+ SKUs पर परीक्षित <20ms FTS5 खोज, तेज़ वर्चुअल तालिका और गोदाम ट्रैकिंग",
      sp_k3: "GST और ई-वे बिल",
      sp_v3: "Decimal ROUND_HALF_UP कर गणना · GSTR-1/3B/2B · 12/14-अंक व 10/11-अंक EWB (TEXT-सुरक्षित Excel/CSV/JSON)",
      sp_k4: "लोकेल व डिस्प्ले",
      sp_v4: "भारतीय DD/MM/YYYY तिथि · ₹ लाख/करोड़ समूह · 1366×768 से 1920×1080 + वैकल्पिक F11 ग्राहक स्क्रीन",
      sp_k5: "सुरक्षा और लाइसेंसिंग",
      sp_v5: "PBKDF2 सॉल्टेड PIN, मालिक/कैशियर नियंत्रण, AES-256 .arthbak + OneDrive बैकअप · प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC सेवा",
      sp_k6: "नियंत्रण कार्यक्षेत्र",
      sp_v6: "सरल 5-टैब F10 सेटिंग्स (व्यवसाय प्रोफाइल, इनवॉइस सीरीज़, गोदाम, AES-256 बैकअप व सुरक्षा, लाइसेंस व सहायता)",
      rel_eyebrow: "डाउनलोड और सुरक्षा सत्यापन",
      rel_title: "3 आसान चरणों में इंस्टॉल करें",
      st1_t: "Windows इंस्टॉलर डाउनलोड करें",
      st2_t: "नीचे दिए SHA-256 हैश से फ़ाइल जाँचें",
      st3_t: "इंस्टॉल करें और 7-दिन डेमो शॉप चलाएँ",
      rel_kicker: "वर्तमान आधिकारिक रिलीज़",
      rel_loading: "लाइव मैनिफ़ेस्ट लोड हो रहा है...",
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
      btn_dl_wait: "डाउनलोड लिंक लोड हो रहा है...",
      btn_all_releases: "सभी GitHub रिलीज़ देखें",
      cl_eyebrow: "बदलाव इतिहास",
      cl_title: "संस्करणों में हुए प्रमुख सुधार",
      cl_sub: "बिना किसी हार्डकोड डेटा के सीधे version.json से प्रदर्शित।",
      gd_eyebrow: "प्रिंट करने योग्य गाइड व सैंपल बिल (PDF)",
      gd_title: "दुकान मालिक और बिलिंग स्टाफ के लिए हैंडबुक",
      gd_open: "PDF खोलें",
      g1_t: "इंस्टॉलेशन व अपग्रेड गाइड",
      g1_d: "SHA-256 जाँच, SmartScreen टिप्स, v2.0+ सुरक्षित अपग्रेड व समाधान।",
      g2_t: "क्लाइंट क्विक स्टार्ट हैंडबुक",
      g2_d: "काउंटर बिलिंग, डायनामिक UPI QR, HSN खोज, CTS-2010 चेक और AES-256 रिकवरी।",
      g3_t: "1-पेज POS शॉर्टकट कार्ड",
      g3_d: "तेज़ F1-F12 उपयोग के लिए प्रिंट कर अपने काउंटर मॉनिटर के पास रखें।",
      g4_t: "सैंपल GST इनवॉइस प्रिंट (PDF)",
      g4_d: "डेमो शॉप से तैयार 1-पेज A5 टैक्स इनवॉइस, HSN विवरण व NPCI UPI QR सहित।",
      cta_eyebrow: "15-मिनट मुफ़्त लाइव काउंटर डेमो",
      cta_title: "अपनी दुकान के आइटम और बिलों पर ArthERP Pro लाइव देखें",
      cta_sub: "सीधे Arth Info Solutions से WhatsApp ऑनबोर्डिंग, लाइसेंस सक्रियण और वार्षिक AMC सहायता पाएँ।",
      cta_wa_btn: "WhatsApp +91-9839700750",
      org_title: "Arth Info Solutions के बारे में (उन्नाव, उत्तर प्रदेश)",
      org_body: "हम भारतीय किराना, हार्डवेयर, सीमेंट और थोक दुकानदारों के लिए सरल, भरोसेमंद बिलिंग और GST सॉफ्टवेयर बनाते हैं। प्रिंटर सेटअप या पुराने रजिस्टर से डेटा शिफ्ट करने के लिए सीधे WhatsApp +91-9839700750 या ईमेल support.arthinfo@gmail.com पर संपर्क करें। सहायता समय: सोम–शनि, सुबह 10:00 – शाम 7:00 बजे IST।",
      ft_brand: "ArthERP Pro: स्मार्ट बिलिंग, स्मार्टर ग्रोथ · Arth Info Solutions",
      ft_sub: "उन्नाव, उत्तर प्रदेश से भारतीय व्यवसायों के लिए निर्मित · © 2026 Arth Info Solutions · WhatsApp +91-9839700750 · support.arthinfo@gmail.com",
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

  function initDemoWalkthroughSlot() {
    const host = $("#demo-video-frame");
    if (!host) return;
    host.replaceChildren();
    const raw = String(DEMO_WALKTHROUGH_VIDEO_URL || "").trim();
    if (!raw) {
      host.hidden = true;
      return;
    }
    if (/\.mp4($|\?)/i.test(raw) && raw.startsWith("./")) {
      const vid = document.createElement("video");
      vid.controls = true;
      vid.preload = "metadata";
      vid.src = raw;
      host.appendChild(vid);
      host.hidden = false;
    }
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
    $("#m-ver").textContent = "-";
    $("#m-date").textContent = "-";
    $("#m-size").textContent = "-";
    $("#m-upgrade").textContent = "-";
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

    initDemoWalkthroughSlot();
    applyLanguage(currentLang);
    loadManifest();
  }

  init();
})();
