/* ============================================================================
   ArthERP Pro Release Portal — Live version.json hydration, Bilingual EN/HI,
   Peacock Feather Light/Dark Theme, Interactive F1-F12 Shortcuts & Copy Helpers
   ============================================================================ */

const FALLBACK_MANIFEST = {
  version: "4.1.0",
  release_date: "2026-12-05",
  download_url: "https://github.com/Shashikant994/artherp-pro-releases/raw/main/releases/ArthERP_Pro_Setup.exe",
  sha256: "2139f882db75480f1deb827626755d8875f8889bc40ff93f16307302935b1960",
  size_bytes: 30165751,
  notes: "ArthERP Pro v4.1.0 — Smart Billing Smarter Growth by ArthERP Info Solutions. Clean-slate modular architecture, Peacock Feather Light & Dark WCAG 2.1 AA themes, sub-20ms 50,000+ SKU FTS5 search, unified F1–F12 workflows, CTS-2010 Cheque Kiosk, GSTR-1/3B/2B Reconciliation, Double-Entry Accounting with Auditor Mode ZIP, Smart Soundbox, and Embedded Local UPI Gateway.",
  changelog: [
    "v4.1.0: Clean-slate layered architecture (core/, database/, services/, ui/) with strict zero-SQL UI isolation and SQLite WAL mode",
    "v4.1.0: Peacock Feather Light & Dark flagship themes passing 27/27 WCAG 2.1 AA (>=4.5:1) contrast checks with unified 38px toolbars and 47 crisp Lucide SVG icons",
    "v4.1.0: Complete F1–F12 live workflows: Executive Overview (F1), High-Speed POS Counter (F2), 60 FPS Virtual Inventory Master (F3), Khata & WhatsApp Vasooli (F4)",
    "v4.1.0: GST Statutory Center with GSTR-1 NIC JSON, GSTR-3B, CMP-08, E-Way Bill JSON, GSTR-2B reconciliation & updatable HSN/SAC FTS5 directory (F5)"
  ],
  min_upgrade_version: "2.0.0"
};

const I18N = {
  en: {
    nav_features: "Features",
    nav_shortcuts: "Shortcuts (F1–F12)",
    nav_verify: "Verify SHA-256",
    nav_guides: "PDF Guides",
    nav_changelog: "Changelog",
    nav_faq: "FAQ",
    nav_support: "Support",
    hero_chip: "ArthERP Info Solutions · Release v{ver} · {date} · Windows 10/11",
    hero_title: 'Smart Billing, <span class="accent">Smarter Growth</span> — Indian GST &amp; Soundbox ERP',
    hero_lead: "Offline-first, sub-20ms retail POS with Double-Entry Accounting, Updatable HSN/SAC FTS5 Directory, CTS-2010 Cheque Kiosk, 0% UPI Smart Soundbox, and AES-256 5-second Disaster Recovery.",
    btn_download: "Download Installer ({size})",
    btn_shortcuts_pdf: "1-Page POS Shortcuts PDF",
    btn_verify: "Verify SHA-256",
    metric_installer: "Slim NSIS LZMA",
    metric_speed: "<20ms FTS5 Search",
    metric_offline: "Offline-First SQLite",
    metric_crypto: "Ed25519 + Backups",
    manifest_title: "Official Release Manifest",
    lbl_version: "Version",
    lbl_date: "Release Date",
    lbl_size: "Exact Size",
    lbl_upgrade: "Min Upgrade From",
    btn_copy_sha: "Copy SHA-256",
    btn_copy_ps: "Copy PowerShell Verify",
    feat_eyebrow: "Built for Busy Indian Retail Counters",
    feat_title: "Everything You Need in One Self-Contained ERP",
    feat_sub: "Zero external database server required. Designed for general retail, supermarkets, pharmacies, hardware, apparel, electricals, and distributors.",
    sc_eyebrow: "100% Mouse-Free Billing",
    sc_title: "Interactive POS Keyboard Shortcuts (F1–F12)",
    sc_sub: "Filter shortcuts by counter workflow or print our 1-page laminated reference card for your cash desk.",
    filter_all: "All (12)",
    filter_pos: "POS & Billing",
    filter_gst: "GST & Accounts",
    filter_setup: "Hardware & Setup",
    btn_print_card: "Download 1-Page Printable Card (PDF)",
    ver_eyebrow: "Cryptographic Trust & Disaster Recovery",
    ver_title: "Verify Your Installer & Protect Your Books",
    ver_sub: "Every official binary is checksum-verified in CI before publication, and every upgrade creates an automatic AES-256 pre-migration snapshot.",
    ver_ps_title: "Windows PowerShell SHA-256 Check",
    ver_ps_desc: "Run this one-liner in PowerShell inside your Downloads folder. It prints True if your installer is 100% authentic:",
    btn_security_doc: "Read SECURITY.md",
    rec_title: "Crucial: Save Your 32-Char AES-256 Recovery Key",
    rec_body: "Automated daily backups are stored encrypted at %LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak. Right after installing, open Settings (F10) → Backups & Security and write down your 32-character Disaster Recovery Key. If your PC fails, restore 100% of bills, Khata & stock on a new PC in under 5 seconds.",
    rec_upgrade: "Upgrading from v2.0.0+? Close ArthERP Pro, run the new installer — zero data loss with auto Pre-Migration Backup.",
    docs_eyebrow: "Print-Ready Manuals & Guides",
    docs_title: "Branded PDF Handbooks & Official Documentation",
    docs_sub: "Download crisp Peacock Feather PDFs for staff onboarding, technician installation, and counter lamination.",
    pdf1_title: "POS Counter Shortcuts Card",
    pdf1_desc: "Print and laminate beside your billing monitor. Includes all F1–F12 keys, POS checkout tips, Smart Soundbox flow & backup reminder.",
    pdf2_title: "Client Quick Start Handbook",
    pdf2_desc: "Complete counter handbook covering 1-click setup, F1–F12 shortcuts, Ed25519 licensing, AES-256 recovery key, Soundbox UPI & printers.",
    pdf3_title: "Installation & Troubleshooting Guide",
    pdf3_desc: "System requirements, SHA-256 PowerShell verification, SmartScreen steps, Try Demo Shop, safe upgrades & Windows troubleshooting paths.",
    btn_open_pdf: "Open / Download PDF",
    md_bar_label: "Repository Markdown & Manifests:",
    cl_eyebrow: "Release History",
    cl_title: "What's New in ArthERP Pro",
    cl_sub: "Continuous stability, WCAG AA accessibility, double-entry accounting & GST statutory upgrades.",
    req_eyebrow: "Hardware Readiness",
    req_title: "System Requirements",
    th_comp: "Component",
    th_min: "Minimum",
    th_rec: "Recommended",
    faq_eyebrow: "Quick Answers",
    faq_title: "Setup & Troubleshooting FAQ",
    sup_eyebrow: "Official Support & License Activation",
    sup_title: "ArthERP Info Solutions — Smart Billing Smarter Growth",
    sup_desc: "Need license PIN activation, hardware transfer, thermal printer guidance, or demo assistance? Send your Machine ID (Settings F10 → Licensing & Updates) directly via WhatsApp or Email.",
    btn_whatsapp: "WhatsApp: +91-9839700750",
    footer_note: "Made with ❤️ for Indian Businesses. • © 2026 ArthERP Info Solutions",
    toast_sha: "SHA-256 checksum copied to clipboard!",
    toast_ps: "PowerShell verification command copied!"
  },
  hi: {
    nav_features: "फीचर्स",
    nav_shortcuts: "शॉर्टकट्स (F1–F12)",
    nav_verify: "SHA-256 जांच",
    nav_guides: "PDF गाइड्स",
    nav_changelog: "रिलीज़ नोट्स",
    nav_faq: "सवाल-जवाब",
    nav_support: "सपोर्ट",
    hero_chip: "ArthERP Info Solutions · रिलीज़ v{ver} · {date} · Windows 10/11",
    hero_title: 'स्मार्ट बिलिंग, <span class="accent">स्मार्टर ग्रोथ</span> — इंडियन GST और साउंडबॉक्स ERP',
    hero_lead: "ऑफलाइन-फर्स्ट, 20ms से तेज़ POS बिलिंग — डबल-एंट्री अकाउंटिंग, अपडेटेबल HSN/SAC FTS5 डायरेक्टरी, CTS-2010 चेक प्रिंटिंग, 0% UPI स्मार्ट साउंडबॉक्स और AES-256 5-सेकंड बैकअप रिकवरी के साथ।",
    btn_download: "इंस्टॉलर डाउनलोड करें ({size})",
    btn_shortcuts_pdf: "1-पेज POS शॉर्टकट PDF",
    btn_verify: "SHA-256 जांचें",
    metric_installer: "स्लिम NSIS LZMA",
    metric_speed: "<20ms FTS5 सर्च",
    metric_offline: "100% ऑफलाइन SQLite",
    metric_crypto: "Ed25519 + बैकअप",
    manifest_title: "आधिकारिक रिलीज़ मैनिफ़ेस्ट",
    lbl_version: "वर्ज़न",
    lbl_date: "रिलीज़ तारीख",
    lbl_size: "फ़ाइल साइज़",
    lbl_upgrade: "न्यूनतम अपग्रेड वर्ज़न",
    btn_copy_sha: "SHA-256 कॉपी करें",
    btn_copy_ps: "PowerShell कमांड कॉपी करें",
    feat_eyebrow: "व्यस्त भारतीय रिटेल काउंटर के लिए",
    feat_title: "एक ही सॉफ्टवेयर में हर ज़रूरी सुविधा",
    feat_sub: "किसी अलग सर्वर या इंटरनेट की ज़रूरत नहीं। किराना, सुपरमार्केट, फार्मेसी, हार्डवेयर, गारमेंट्स, इलेक्ट्रिकल और डिस्ट्रीब्यूटर्स के लिए आदर्श।",
    sc_eyebrow: "100% माउस-फ्री काउंटर बिलिंग",
    sc_title: "इंटरएक्टिव POS कीबोर्ड शॉर्टकट्स (F1–F12)",
    sc_sub: "अपनी ज़रूरत के अनुसार फ़िल्टर करें या काउंटर मॉनिटर के पास लगाने के लिए 1-पेज प्रिंटेबल PDF डाउनलोड करें।",
    filter_all: "सभी (12)",
    filter_pos: "POS और बिलिंग",
    filter_gst: "GST और खाते",
    filter_setup: "हार्डवेयर और सेटअप",
    btn_print_card: "1-पेज प्रिंटेबल कार्ड डाउनलोड करें (PDF)",
    ver_eyebrow: "क्रिप्टोग्राफ़िक सुरक्षा और बैकअप",
    ver_title: "इंस्टॉलर वेरिफाई करें और डेटा सुरक्षित रखें",
    ver_sub: "हर ऑफिशियल इंस्टॉलर SHA-256 चेकसम से प्रमाणित है और हर अपग्रेड से पहले ऑटोमैटिक AES-256 बैकअप बनता है।",
    ver_ps_title: "Windows PowerShell SHA-256 वेरिफिकेशन",
    ver_ps_desc: "अपने Downloads फ़ोल्डर में PowerShell खोलकर यह कमांड चलाएँ। यदि फ़ाइल असली है तो True दिखेगा:",
    btn_security_doc: "SECURITY.md पढ़ें",
    rec_title: "ज़रूरी: 32-अक्षर की AES-256 रिकवरी की सुरक्षित लिखें",
    rec_body: "रोज़ाना ऑटोमैटिक एन्क्रिप्टेड बैकअप %LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak में सेव होते हैं। इंस्टॉल के तुरंत बाद Settings (F10) → Backups & Security से अपनी 32-अक्षर की Recovery Key डायरी में लिख लें — नए PC पर 5 सेकंड में 100% बिल, खाता और स्टॉक वापस आ जाएगा।",
    rec_upgrade: "v2.0.0+ से अपग्रेड कर रहे हैं? ऐप बंद करके नया इंस्टॉलर चलाएँ — ऑटो Pre-Migration Backup के साथ डेटा 100% सुरक्षित रहेगा।",
    docs_eyebrow: "प्रिंट-रेडी मैनुअल और गाइड्स",
    docs_title: "ब्रांडेड PDF हैंडबुक और आधिकारिक डॉक्यूमेंटेशन",
    docs_sub: "स्टाफ ट्रेनिंग, इंस्टॉलेशन और काउंटर लैमिनेशन के लिए Peacock Feather PDF गाइड्स डाउनलोड करें।",
    pdf1_title: "POS काउंटर शॉर्टकट्स कार्ड",
    pdf1_desc: "अपने बिलिंग मॉनिटर के पास प्रिंट और लैमिनेट करें। सभी F1–F12 शॉर्टकट, POS टिप्स, साउंडबॉक्स और बैकअप रिमाइंडर।",
    pdf2_title: "क्लाइंट क्विक स्टार्ट हैंडबुक",
    pdf2_desc: "1-क्लिक इंस्टॉलेशन, F1–F12, Ed25519 लाइसेंस एक्टिवेशन, AES-256 रिकवरी की, साउंडबॉक्स UPI और प्रिंटर सेटअप।",
    pdf3_title: "इंस्टॉलेशन और ट्रबलशूटिंग गाइड",
    pdf3_desc: "सिस्टम ज़रूरतें, SHA-256 जांच, SmartScreen समाधान, Demo Shop, सुरक्षित अपग्रेड और तकनीकी समाधान।",
    btn_open_pdf: "PDF खोलें / डाउनलोड करें",
    md_bar_label: "रिपॉजिटरी Markdown और मैनिफ़ेस्ट:",
    cl_eyebrow: "रिलीज़ इतिहास",
    cl_title: "ArthERP Pro में क्या नया है",
    cl_sub: "लगातार बेहतर परफॉर्मेंस, WCAG AA कॉन्ट्रास्ट, डबल-एंट्री अकाउंटिंग और GST अपडेट्स।",
    req_eyebrow: "हार्डवेयर तैयारी",
    req_title: "सिस्टम आवश्यकताएँ",
    th_comp: "घटक",
    th_min: "न्यूनतम",
    th_rec: "अनुशंसित (व्यस्त काउंटर)",
    faq_eyebrow: "तुरंत समाधान",
    faq_title: "सेटअप और ट्रबलशूटिंग FAQ",
    sup_eyebrow: "आधिकारिक सपोर्ट और लाइसेंस एक्टिवेशन",
    sup_title: "ArthERP Info Solutions — Smart Billing Smarter Growth",
    sup_desc: "लाइसेंस PIN एक्टिवेशन, हार्डवेयर ट्रांसफर, थर्मल प्रिंटर सेटअप या डेमो सहायता के लिए अपनी Machine ID (Settings F10 → Licensing & Updates) सीधे WhatsApp या Email पर भेजें।",
    btn_whatsapp: "WhatsApp: +91-9839700750",
    footer_note: "Made with ❤️ for Indian Businesses. • © 2026 ArthERP Info Solutions",
    toast_sha: "SHA-256 चेकसम कॉपी हो गया!",
    toast_ps: "PowerShell वेरिफिकेशन कमांड कॉपी हो गया!"
  }
};

const FEATURES = [
  {
    icon: "zap",
    accent: "peacock",
    en: { title: "Sub-20ms POS Billing (F2)", desc: "Instant FTS5 search across 50,000+ SKUs, barcode scanning, inline +/- steppers, dual discounts, 10+1 / 5+1 / 2+1 schemes & weighing scale support." },
    hi: { title: "20ms से तेज़ POS बिलिंग (F2)", desc: "50,000+ आइटम में तुरंत सर्च, बारकोड स्कैन, +/- क्वांटिटी स्टेपर, डबल डिस्काउंट, 10+1 / 5+1 / 2+1 स्कीम और वेइंग स्केल सपोर्ट।" }
  },
  {
    icon: "volume",
    accent: "sapphire",
    en: { title: "Smart Soundbox & 0% UPI", desc: "Built-in ArthPay UPI daemon (127.0.0.1:8088) with dynamic QR, automatic Hindi/English voice alerts, offline Windows SAPI fallback & custom shop greetings." },
    hi: { title: "स्मार्ट साउंडबॉक्स और 0% UPI", desc: "इन-बिल्ट ArthPay UPI गेटवे, डायनामिक QR, ऑटोमैटिक हिंदी/इंग्लिश वॉइस अनाउंसमेंट, ऑफलाइन Windows SAPI फॉलबैक और कस्टम दुकान ग्रीटिंग।" }
  },
  {
    icon: "file-check",
    accent: "peacock",
    en: { title: "Updatable HSN/SAC & GST (F5)", desc: "GSTR-1, GSTR-3B summaries, GSTR-2B purchase reconciliation, and an updatable HSN/SAC FTS5 directory with JSON sync & CSV/JSON import." },
    hi: { title: "अपडेटेबल HSN/SAC और GST (F5)", desc: "GSTR-1, GSTR-3B समरी, GSTR-2B परचेज़ मिलान, और आधिकारिक JSON सिंक व CSV/JSON इम्पोर्ट के साथ अपडेटेबल HSN/SAC डायरेक्टरी।" }
  },
  {
    icon: "book",
    accent: "sapphire",
    en: { title: "Double-Entry Accounting (F6)", desc: "Schema v3 Chart of Accounts, balanced Journal Entries, Trial Balance, P&L, Balance Sheet, 5-check Reconciliation Dashboard & CA Auditor Mode CSV." },
    hi: { title: "डबल-एंट्री अकाउंटिंग (F6)", desc: "चार्ट ऑफ अकाउंट्स, जर्नल एंट्री, ट्रायल बैलेंस, प्रॉफिट एंड लॉस, बैलेंस शीट, 5-चेक रीकंसिलिएशन और CA के लिए 1-क्लिक ऑडिटर CSV।" }
  },
  {
    icon: "credit-card",
    accent: "peacock",
    en: { title: "CTS-2010 Cheque Kiosk", desc: "Calibrated bank cheque printing with X/Y mm offsets, automatic Indian Rupee words, Khata auto-deduction & 1-click Bounced/Cancelled reversal." },
    hi: { title: "CTS-2010 चेक प्रिंटिंग कियोस्क", desc: "मिलीमीटर X/Y कैलिब्रेशन के साथ बैंक चेक प्रिंटिंग, ऑटोमैटिक रुपये शब्दों में, खाता ऑटो-डिडक्शन और 1-क्लिक बाउंस/कैंसिल रिवर्सल।" }
  },
  {
    icon: "users",
    accent: "sapphire",
    en: { title: "Khata & WhatsApp Vasooli (F4)", desc: "Track customer & supplier ledgers, overdue aging buckets (>15 / >30 days), WhatsApp payment reminders & fast voucher collection via F9." },
    hi: { title: "खाता और व्हाट्सऐप वसूली (F4)", desc: "ग्राहक और सप्लायर लेजर, >15 / >30 दिन बकाया एजिंग एनालिसिस, व्हाट्सऐप रिमाइंडर और F9 से तुरंत पेमेंट एंट्री।" }
  },
  {
    icon: "monitor",
    accent: "peacock",
    en: { title: "2nd Screen (F11) & Multi-Print", desc: "Customer-facing dual monitor live cart & UPI QR, plus 80mm/58mm thermal receipts, A4 Classic/Modern & A5 Smart Adaptive laser templates." },
    hi: { title: "कस्टमर 2nd स्क्रीन (F11) और प्रिंट", desc: "ग्राहक के लिए लाइव कार्ट व QR डिस्प्ले, साथ ही 80mm/58mm थर्मल रसीद, A4 और A5 स्मार्ट अडेप्टिव लेज़र टेम्पलेट्स।" }
  },
  {
    icon: "shield",
    accent: "sapphire",
    en: { title: "7-Day Demo & AES-256 Safety", desc: "Practice safely with Try Demo Shop (artherp_demo.db), hardware-bound Ed25519 licensing & automated daily AES-256 backups (*.arthbak)." },
    hi: { title: "7-दिन डेमो शॉप और AES-256 सुरक्षा", desc: "असली खाते छुए बिना Try Demo Shop में प्रैक्टिस करें, साथ में Ed25519 ऑफलाइन लाइसेंस और रोज़ाना AES-256 एन्क्रिप्टेड बैकअप।" }
  }
];

const SHORTCUTS_DATA = [
  { key: "F1", cat: "gst", style: "", en: ["Executive Overview", "Live daily KPIs, Today / 7D / 30D trend sparklines & cashflow health."], hi: ["एग्जीक्यूटिव ओवरव्यू", "दैनिक बिक्री KPI, Today / 7D / 30D चार्ट और कैशफ्लो स्थिति।"] },
  { key: "F2", cat: "pos", style: "pos", en: ["Billing & POS Counter", "Barcode scan, <20ms lookup, dual discounts, schemes (10+1/5+1/2+1) & checkout."], hi: ["बिलिंग और POS काउंटर", "बारकोड स्कैन, <20ms सर्च, डिस्काउंट, स्कीम (10+1/5+1/2+1) और तेज़ चेकआउट।"] },
  { key: "F3", cat: "pos", style: "", en: ["Inventory Master", "60 FPS 50K+ SKU table, MRP, GST, HSN/SAC picker & barcode printing."], hi: ["इन्वेंटरी मास्टर", "50K+ आइटम लिस्ट, MRP, GST, HSN/SAC पिकर और बारकोड लेबल प्रिंटिंग।"] },
  { key: "F4", cat: "gst", style: "", en: ["Khata & Party Ledger", "Customer/supplier accounts, >15/>30d overdue aging & WhatsApp Vasooli queue."], hi: ["खाता और पार्टी लेजर", "ग्राहक/सप्लायर हिसाब, >15/>30 दिन बकाया और व्हाट्सऐप वसूली।"] },
  { key: "F5", cat: "gst", style: "highlight", en: ["GST Statutory Center", "GSTR-1, GSTR-3B summary, GSTR-2B import & updatable HSN/SAC FTS5 directory."], hi: ["GST स्टैच्यूटरी सेंटर", "GSTR-1, GSTR-3B, GSTR-2B इम्पोर्ट और अपडेटेबल HSN/SAC डायरेक्टरी।"] },
  { key: "F6", cat: "gst", style: "", en: ["Reports & Financial P&L", "Daybook, Trial Balance, P&L, Balance Sheet, Dead Stock & Auditor Mode CSV."], hi: ["रिपोर्ट्स और फाइनेंशियल P&L", "डेबुक, ट्रायल बैलेंस, P&L, बैलेंस शीट, डेड स्टॉक और ऑडिटर CSV।"] },
  { key: "F7", cat: "pos", style: "", en: ["Purchases & Inward", "Supplier purchase bill entry, FIFO COGS & automatic GSTR-2B reconciliation."], hi: ["परचेज़ और इनवर्ड", "सप्लायर बिल एंट्री, FIFO COGS और ऑटोमैटिक GSTR-2B मिलान।"] },
  { key: "F8", cat: "pos", style: "", en: ["Reprint & Bill History", "Instant Thermal (80mm/58mm) or Laser (A4/A5) invoice reprint studio."], hi: ["रीप्रिंट और बिल हिस्ट्री", "पुराने बिल की तुरंत थर्मल (80mm/58mm) या लेज़र (A4/A5) रीप्रिंट।"] },
  { key: "F9", cat: "gst", style: "", en: ["Receive Payment / Vasooli", "Collect customer credit balances, record vouchers & manage bank cheques."], hi: ["पेमेंट वसूली / वाउचर", "ग्राहक बकाया जमा करें, वाउचर और चेक एंट्री दर्ज करें।"] },
  { key: "F10", cat: "setup", style: "", en: ["Settings & Integrations", "Firm profile, GSTIN, UPI ID, Printers, Smart Soundbox, Backups & Licensing."], hi: ["सेटिंग्स और इंटीग्रेशन", "दुकान प्रोफ़ाइल, GSTIN, UPI ID, प्रिंटर, साउंडबॉक्स, बैकअप और लाइसेंस।"] },
  { key: "F11", cat: "setup", style: "highlight", en: ["Customer 2nd Display", "Toggle dual-monitor customer-facing live cart, savings & dynamic UPI QR."], hi: ["कस्टमर 2nd डिस्प्ले", "दूसरे मॉनिटर पर ग्राहक के लिए लाइव कार्ट, बचत और डायनामिक UPI QR।"] },
  { key: "F12", cat: "pos", style: "pos", en: ["Save & Silent Print", "Complete POS checkout, print receipt silently & open cash drawer."], hi: ["सेव और साइलेंट प्रिंट", "बिल सेव करें, तुरंत रसीद प्रिंट करें और कैश ड्रॉअर खोलें।"] }
];

const RELEASES = [
  {
    ver: "v4.1.0",
    date: "2026-12-05",
    latest: true,
    items: [
      "Clean-slate layered architecture (core/, database/, services/, ui/) with strict zero-SQL UI isolation and SQLite WAL mode.",
      "Peacock Feather Light & Dark flagship themes passing 27/27 WCAG 2.1 AA (>=4.5:1) contrast checks with unified 38px toolbars and 47 crisp Lucide SVG icons.",
      "Complete F1–F12 live workflows, CTS-2010 Cheque Kiosk, GSTR-1/3B/2B Reconciliation, Double-Entry Accounting with Auditor Mode ZIP, Smart Soundbox & Embedded UPI Gateway.",
      "Slim 28.8 MB (30,165,751 bytes) NSIS Solid LZMA installer with 100% backward-compatible additive database migration."
    ]
  },
  {
    ver: "v3.1.0",
    date: "2026-12-05",
    latest: false,
    items: [
      "Slim NSIS Solid LZMA installer with zero legacy 2.4.0 strings.",
      "WCAG AA >=4.5:1 contrast enforced across all 8 theme palettes via ensure_contrast(), crisp Lucide 1.75px Ghost buttons & fixed Segmented Pill Light/Dark contrast.",
      "Bundled Updatable HSN/SAC FTS5 Directory (official JSON sync, CSV/JSON import, Item Master searchable picker).",
      "Verified Purchases dialog NameError fix, Soundbox offline Windows SAPI fallback, 7-day Demo Mode dataset & 760×480 Peacock Feather Split Login Card."
    ]
  },
  {
    ver: "v3.0.1 — v3.0.2",
    date: "2026-12-03",
    latest: false,
    items: [
      "Peacock Feather 3.0 shell overhaul (14px cards, 1px hairline borders, 38px inputs, animated PillToggleSwitch, 42px tabular rows).",
      "Inline +/- POS cart quantity stepper (fractional safe), synced 80mm | 58mm | A4 | A5 format pills, and Overview Today | 7D | 30D trend charts.",
      "Introduced HSN/SAC FTS5 Directory, upgraded Try Demo Shop (artherp_demo.db) & 680px Full Party Master dialog."
    ]
  },
  {
    ver: "v3.0.0",
    date: "2026-12-03",
    latest: false,
    items: [
      "Double-Entry Accounting Engine (Schema v3) with Chart of Accounts, Journal Entries, Trial Balance, Balance Sheet, 5-check Reconciliation & Auditor Mode CSV.",
      "CTS-2010 Bank Cheque Printing Kiosk with X/Y mm calibration, Indian Rupee words, Khata auto-deduction & 1-click Bounced/Cancelled reversal.",
      "Automated Pre-Migration AES-256 backups & Dual-Key Ed25519 licensing."
    ]
  },
  {
    ver: "v2.4.0 — v2.4.2",
    date: "2026-11-26",
    latest: false,
    items: [
      "ArthPay Laravel 12 UPI Gateway with midnight rollover, 1-year zero-friction cookie & mobile deep-links (GPay, PhonePe, Paytm, BHIM).",
      "A5 Portrait Smart Adaptive invoice template, Dual Color / Pure B&W print modes, FIFO COGS, FY Closing wizard & 46/46 passing unit tests."
    ]
  }
];

const FAQS = [
  {
    en: ["Windows SmartScreen says 'Windows protected your PC' — is it safe?", "First verify the SHA-256 checksum matches the official manifest on this page. Once confirmed True, click More info → Run anyway. ArthERP Pro installs cleanly per-user into %LOCALAPPDATA%\\Programs\\ArthERP_Pro."],
    hi: ["Windows SmartScreen चेतावनी दिखाता है — क्या यह सुरक्षित है?", "पहले ऊपर दिए गए PowerShell कमांड से SHA-256 चेकसम वेरिफाई करें। True आने के बाद More info → Run anyway पर क्लिक करें।"]
  },
  {
    en: ["Can I try ArthERP Pro before entering my shop's real GST data?", "Yes! Click 'Try Demo Shop' on the Peacock Feather Split Login screen to launch an isolated 7-day sample retail dataset (artherp_demo.db) with 10 items, 5 parties, 7 GST bills, purchases, expenses, and cheques."],
    hi: ["क्या मैं अपनी असली दुकान का डेटा डालने से पहले ट्रायल देख सकता हूँ?", "हाँ! लॉगिन स्क्रीन पर 'Try Demo Shop' क्लिक करें — इसमें 7 दिन का सैंपल डेटा (आइटम, पार्टी, GST बिल, चेक) पहले से तैयार मिलता है।"]
  },
  {
    en: ["What if my Soundbox Voice Test has no audio?", "Ensure your counter speaker or Bluetooth box is connected and unmuted in Windows. In v3.1.0, ArthERP Pro automatically falls back to offline Windows SAPI speech if internet TTS is unavailable. Test it in Settings (F10) → Smart Soundbox."],
    hi: ["यदि स्मार्ट साउंडबॉक्स में आवाज़ न आए तो क्या करें?", "Windows स्पीकर/ब्लूटूथ वॉल्यूम जांचें। v3.1.0 में इंटरनेट न होने पर ऑटोमैटिक ऑफलाइन Windows SAPI वॉइस फॉलबैक चलता है — Settings (F10) → Smart Soundbox में टेस्ट करें।"]
  },
  {
    en: ["Will upgrading from v2.x or v3.0.x delete my existing bills or Khata?", "No. Close ArthERP Pro completely and run the v3.1.0 installer. Your live database, license, and backups remain untouched, and ArthERP Pro automatically creates an encrypted Pre-Migration Backup before applying schema updates."],
    hi: ["क्या v2.x या v3.0.x से अपग्रेड करने पर पुराना डेटा डिलीट होगा?", "नहीं। ArthERP Pro बंद करके नया v3.1.0 इंस्टॉलर चलाएँ। आपका डेटाबेस और लाइसेंस सुरक्षित रहता है और अपग्रेड से पहले ऑटोमैटिक एन्क्रिप्टेड बैकअप बनता है।"]
  },
  {
    en: ["How do I recover everything if my shop computer breaks?", "Install ArthERP Pro on your new PC, click 'Restore from Backup', select your latest *.arthbak file (from USB/cloud copy of %LOCALAPPDATA%\\ArthERP\\backups), and enter your saved 32-character AES-256 Recovery Key to restore 100% of records in under 5 seconds."],
    hi: ["अगर दुकान का कंप्यूटर खराब हो जाए तो डेटा वापस कैसे मिलेगा?", "नए PC पर ArthERP Pro इंस्टॉल करें, 'Restore from Backup' चुनें, अपनी *.arthbak फ़ाइल सेलेक्ट करें और 32-अक्षर की AES-256 Recovery Key डालें — 5 सेकंड में पूरा डेटा वापस आ जाएगा।"]
  }
];

function svgIcon(name) {
  const icons = {
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>',
    "file-check": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="m9 15 2 2 4-4"></path>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
    "credit-card": '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'
  };
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ""}</svg>`;
}

let state = {
  lang: localStorage.getItem("artherp_lang") || "en",
  theme: localStorage.getItem("artherp_theme") || "light",
  cat: "all",
  manifest: { ...FALLBACK_MANIFEST }
};

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

async function copyText(text, toastKey) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(I18N[state.lang][toastKey]);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("artherp_theme", theme);
  document.getElementById("theme-icon-moon").style.display = theme === "dark" ? "none" : "block";
  document.getElementById("theme-icon-sun").style.display = theme === "dark" ? "block" : "none";
}

function applyManifest() {
  const m = state.manifest;
  const mb = formatMB(m.size_bytes);
  document.getElementById("nav-version").textContent = `v${m.version}`;
  document.getElementById("footer-ver").textContent = `v${m.version}`;
  document.getElementById("m-version").textContent = `v${m.version}`;
  document.getElementById("m-date").textContent = m.release_date;
  document.getElementById("m-bytes").textContent = `${m.size_bytes.toLocaleString("en-US")} B`;
  document.getElementById("m-min-upgrade").textContent = `v${m.min_upgrade_version}+`;
  document.getElementById("m-sha256").textContent = m.sha256;
  document.getElementById("metric-size").textContent = mb;
  document.getElementById("download-btn").href = m.download_url;
  document.getElementById("ps-verify-code").textContent =
    `(Get-FileHash .\\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "${m.sha256}"`;
}

function renderFeatures() {
  const grid = document.getElementById("features-grid");
  grid.innerHTML = FEATURES.map((f) => {
    const t = f[state.lang];
    return `
      <article class="feature-card">
        <div class="feature-icon ${f.accent === "sapphire" ? "sapphire" : ""}">${svgIcon(f.icon)}</div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </article>
    `;
  }).join("");
}

function renderShortcuts() {
  const grid = document.getElementById("shortcuts-grid");
  const filtered = state.cat === "all"
    ? SHORTCUTS_DATA
    : SHORTCUTS_DATA.filter((s) => s.cat === state.cat);

  grid.innerHTML = filtered.map((s) => {
    const [title, desc] = s[state.lang];
    return `
      <div class="shortcut-card" tabindex="0">
        <div class="keycap ${s.style}">${s.key}</div>
        <div class="shortcut-info">
          <h4>${title}</h4>
          <p>${desc}</p>
        </div>
      </div>
    `;
  }).join("");
}

function renderChangelog() {
  const container = document.getElementById("changelog-timeline");
  const liveLatest = {
    ver: `v${state.manifest.version}`,
    date: state.manifest.release_date,
    latest: true,
    items: (state.manifest.changelog && state.manifest.changelog.length)
      ? state.manifest.changelog.map((c) => c.replace(/^v[\d.]+:\s*/i, ""))
      : RELEASES[0].items
  };
  const list = [liveLatest, ...RELEASES.slice(1)];
  container.innerHTML = list.map((r) => `
    <article class="release-item ${r.latest ? "latest" : ""}">
      <div class="release-top">
        <div class="release-ver">
          <strong>${r.ver}</strong>
          ${r.latest ? '<span class="live-badge" style="color:var(--peacock-ink);background:var(--peacock-soft);border-color:var(--peacock);">LATEST</span>' : ""}
        </div>
        <span class="release-date">${r.date}</span>
      </div>
      <ul class="release-list">
        ${r.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderFaq() {
  const container = document.getElementById("faq-list");
  container.innerHTML = FAQS.map((f, idx) => {
    const [q, a] = f[state.lang];
    return `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${q}</summary>
        <p>${a}</p>
      </details>
    `;
  }).join("");
}

function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("artherp_lang", lang);
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  document.getElementById("lang-hi").classList.toggle("active", lang === "hi");

  const dict = I18N[lang];
  const m = state.manifest;
  const vars = { ver: m.version, date: m.release_date, size: formatMB(m.size_bytes) };

  const interpolate = (str) =>
    str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = interpolate(dict[key]);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = interpolate(dict[key]);
  });

  renderFeatures();
  renderShortcuts();
  renderFaq();
}

async function hydrateManifest() {
  for (const url of ["./version.json", "../version.json"]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.version && data.sha256) {
          state.manifest = { ...FALLBACK_MANIFEST, ...data };
          document.getElementById("manifest-status").textContent = "LIVE · version.json";
          break;
        }
      }
    } catch {
      // Fallback to embedded manifest cleanly
    }
  }
  applyManifest();
  applyLanguage(state.lang);
  renderChangelog();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  applyManifest();
  applyLanguage(state.lang);
  renderChangelog();
  hydrateManifest();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

  document.getElementById("lang-en").addEventListener("click", () => applyLanguage("en"));
  document.getElementById("lang-hi").addEventListener("click", () => applyLanguage("hi"));

  document.querySelectorAll("#shortcut-filters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#shortcut-filters .filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.cat = btn.getAttribute("data-cat");
      renderShortcuts();
    });
  });

  document.getElementById("copy-sha-btn").addEventListener("click", () => {
    copyText(state.manifest.sha256, "toast_sha");
  });

  const copyPs = () => {
    const cmd = `(Get-FileHash .\\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "${state.manifest.sha256}"`;
    copyText(cmd, "toast_ps");
  };
  document.getElementById("copy-ps-btn").addEventListener("click", copyPs);
  document.getElementById("copy-ps-btn-2").addEventListener("click", copyPs);
});
