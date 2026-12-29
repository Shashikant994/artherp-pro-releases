/* ============================================================================
   ArthERP Pro Release Portal — Editorial Peacock Feather Showcase
   Live version.json hydration · Bilingual EN/HI · Light/Dark Theme
   Interactive Desktop Preview (F1/F2/Dispatch) · Genuine v4.4.0 Demo Gallery
   Accessible Lightbox · F1–F12 Shortcuts Studio · SHA-256 Verification
   ============================================================================ */

const FALLBACK_MANIFEST = {
  "version": "4.6.0",
  "release_date": "2026-12-29",
  "download_url": "https://github.com/Shashikant994/artherp-pro-releases/releases/download/v4.6.0/ArthERP_Pro_Setup.exe",
  "sha256": "40b202bd9d1ebc2c08619248d5b72fae67067124e33b02d46684fc82a649b0de",
  "size_bytes": 29124792,
  "notes": "ArthERP Pro v4.6.0 — Smart Billing Smarter Growth by Arth Info Solutions. Architecture, GST accuracy & clean-tree hardening release featuring Decimal ROUND_HALF_UP GST/line tax precision, canonical core/gstin.py Mod-36 validator, standalone GDriveCredentialsProvider, full retirement of the legacy artherp_core/ tree (-33,906 LOC) with an automated AST legacy-import guard, decoupled Arth License Issuer packaging, and 34px error-banner ergonomics. Made with ♥ for Indian Businesses. • © 2026 Arth Info Solutions | WhatsApp +91-9839700750 | support.arthinfo@gmail.com Support policy: v4.6.x actively supported and recommended; v4.5.x previous supported release; v4.4.x and earlier legacy / unsupported.",
  "changelog": [
    "v4.6.0: Exact Decimal ROUND_HALF_UP GST & invoice-line precision across billing and templates; canonical core/gstin.py Mod-36 validation & standalone core/gdrive.py GDriveCredentialsProvider; full retirement of legacy artherp_core/ (-33,906 LOC) with automated AST import-guard test and clean Arth License Issuer decoupling; MainWindow error-banner controls standardized to 34px.",
    "v4.5.0: Security hardening & RBAC enforcement across core/services; crash-safe AES-256 .arthbak recovery, graceful SQLite WAL shutdown & per-view error boundaries; 22x faster Khata aging & 3.5x faster GSTR-3B via SQLite indexes/batching; non-blocking Undo toast, Ctrl+K Command Palette & POS draft autosave; interactive 4-step Onboarding Tour, actionable Notification Inbox, collapsible F10 Advanced Settings & unified Peacock Feather design tokens.",
    "v4.4.0: POS discount/scheme upgrades with [% / ₹] mode toggle before value and full linear keyboard billing flow; redesigned A4/A5/thermal invoices and CA-grade 2-tier P&L reports with Bank Details & dynamic NPCI UPI QR; statutory IDs, flat discount, informational scheme value, and thermal GST/cess fidelity; Trial Balance & Balance Sheet caller totals/status preservation; additive SQLite migrations v007–v008; legacy embedded gateway removal; dangling SettingsView startup crash fix and 34px dialog buttons.",
    "v4.3.1: A5 print template precision pass — continuous BILLED TO middle vertical divider in PDF output, aligned HSN/SAC outer frame with items-grid, and left/right corner footer split (धन्यवाद! पुनः पधारें! left, This is a Computer-Generated Invoice right).",
    "v4.3.0: Streamlined Indian GST & Business ERP across splash/login branding, F1–F12 navigation, Tax Invoice / Cash Memo / Challan prints, and GSTR-1/3B/2B returns while preserving full SQLite backward compatibility for existing databases.",
    "v4.2.2: Idempotent legacy schema upgrades, single-instance desktop launch, view-only correctly labeled purchase bills, uppercase GSTIN normalization, and Python 3.12 / Qt6Network frozen packaging fix.",
    "v4.2.1: Print polish (closed A5 outer frame border, dynamic GRAND TOTAL unit, clean seller header & registered Cash Memo handling) and business-neutral Bulk / Wholesale & Dispatch labels (MT <-> Bag, Vehicle, Freight/Hamali, optional Godowns)."
  ],
  "min_upgrade_version": "2.0.0"
};
const FOOTER_HEART_HTML = '<span style="color:#DC2626;" aria-label="love">&#9829;</span>';

const I18N = {
  en: {
    nav_screens: "Product tour",
    nav_features: "Features",
    nav_shortcuts: "Shortcuts (F1–F12)",
    nav_verify: "Verify SHA-256",
    nav_guides: "PDF Guides",
    nav_changelog: "Changelog",
    nav_faq: "FAQ",
    nav_support: "Support",
    os_badge: "Windows 10 / 11 (64-bit)",
    hero_chip: "Arth Info Solutions · Release v{ver} · {date}",
    hero_title: 'Smart Billing. <span class="accent">Smarter Growth.</span> <span class="hero-h1-sub">Built for Indian Retail, Wholesale &amp; Distribution.</span>',
    hero_lead: "Offline-first desktop ERP engineered for speed: sub-20ms 50,000+ SKU FTS5 billing, Bulk & Multi-Godown Dispatch, OneDrive AES-256 Auto-Backup, Peacock Feather WCAG 2.1 AA UI, GST & Double-Entry Accounting, CTS-2010 Cheque Kiosk, and Smart Soundbox UPI.",
    btn_download: "Download ArthERP Pro v{ver} Windows installer ({size})",
    first_use_note: "New installation? Follow the <a class=\"hero-first-use-link\" href=\"./pdf/ArthERP_Pro_Install_Guide.pdf\" target=\"_blank\" rel=\"noopener\">Installation Guide</a>. For license activation, see the <a class=\"hero-first-use-link\" href=\"#support\">3-step PIN setup</a>.",
    btn_shortcuts_pdf: "1-Page POS Shortcuts PDF",
    btn_verify: "Verify SHA-256",
    pill_copy: "Copy",
    pill_copied: "Copied",
    metric_installer: "Slim NSIS LZMA",
    metric_speed: "50K+ SKU FTS5",
    metric_offline: "Offline SQLite WAL",
    metric_crypto: "Ed25519 + Backups",
    manifest_title: "Official Release Manifest",
    lbl_version: "Version",
    lbl_date: "Release Date",
    lbl_size: "Exact Size",
    lbl_upgrade: "Upgrade Path",
    btn_copy_sha: "Copy SHA-256",
    btn_copy_ps: "Copy PowerShell Verify",
    capCounter: "Counter & POS",
    capCounterSub: "F1–F12 workflows",
    capGST: "GST & accounts",
    capGSTSub: "Statutory and ledgers",
    capDispatch: "Bulk & multi-godown",
    capDispatchSub: "MT-to-Bag & dispatch",
    capOffline: "Offline-first",
    capOfflineSub: "Windows desktop ERP",
    tourEyebrow: "Inside the software",
    tourTitle: "The everyday work, on screen.",
    tourLead: "Explore real ArthERP Pro screens captured in the built-in 7-Day Demo environment. These are v4.4.0 demo captures; the current available release download is shown in the release details below.",
    tourProofLabel: "Real product screens",
    tourBuild: "Captured from the v4.4.0 demo build",
    tourCurrentPrefix: "Current portal release",
    tourDemoData: "Built-in 7-Day Demo · synthetic sample shop data",
    tourZoom: "View full-size",
    shotDashboardKicker: "01 / OVERVIEW · v4.4.0 DEMO",
    shotDashboardTitle: "Executive overview",
    shotDashboardCopy: "Sales, cashflow, inventory value and daily priorities in one view.",
    shotPosKicker: "02 / COUNTER · v4.4.0 DEMO",
    shotPosTitle: "POS billing",
    shotPosCopy: "Sample cart, GST breakup, payment modes and checkout controls.",
    shotInventoryKicker: "03 / INVENTORY · v4.4.0 DEMO",
    shotInventoryTitle: "Stock and items",
    shotInventoryCopy: "SKU catalogue, stock valuation, search and stock indicators.",
    shotGstKicker: "04 / COMPLIANCE · v4.4.0 DEMO",
    shotGstTitle: "GST center",
    shotGstCopy: "Return summaries, invoice records and HSN/SAC breakdown.",
    shotBillsKicker: "05 / RECORDS · v4.4.0 DEMO",
    shotBillsTitle: "Past bills and invoices",
    shotBillsCopy: "Invoice history, tax-invoice preview, PDF reprint and E-Way JSON controls.",
    shotOnedriveKicker: "06 / CLOUD SYNC · v4.4.0 DEMO",
    shotOnedriveTitle: "OneDrive AES-256 auto-backup",
    shotOnedriveCopy: "Scheduled, manual & exit-sync encrypted .arthbak snapshots in F10 Settings.",
    shotGodownsKicker: "07 / MULTI-GODOWN · v4.4.0 DEMO",
    shotGodownsTitle: "Optional 2-godown stock",
    shotGodownsCopy: "Main Shop plus up to 2 configurable godowns with F3 inter-godown transfers.",
    shotCementPosKicker: "08 / DISPATCH POS · v4.4.0 DEMO",
    shotCementPosTitle: "Bulk / Wholesale & Dispatch POS",
    shotCementPosCopy: "1 MT = 20 Bags dual-UOM toggle, Godown selector, Vehicle No., Delivery Site & Freight/Hamali.",
    shotPrintKicker: "09 / PRINT ENGINE · v4.4.0 DEMO",
    shotPrintTitle: "Upgraded Cash Memo print",
    shotPrintCopy: "Continuous table borders, Royal Morpankh (#0F4C5C) palette, UPI SCAN & PAY QR & corner-split footer.",
    screenDialogEyebrow: "Real product UI · v4.4.0 built-in 7-Day Demo",
    strip_label: "F1–F12 Keyboard Workflows",
    strip_view_all: "Explore all →",
    feat_eyebrow: "Flagship v{ver} Capabilities",
    feat_title: "Everything You Need in One Self-Contained ERP",
    feat_sub: "Zero external database server required. Built for Indian retail counters, wholesale distributors, hardware, apparel, books & bulk supply businesses.",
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
    ver_sub: "Compare the installer's SHA-256 with the digest published here. A match means the file matches that published digest; it does not independently verify publisher identity. Every upgrade also creates an automatic AES-256-GCM pre-migration snapshot.",
    ver_ps_title: "Windows PowerShell SHA-256 Check",
    ver_ps_desc: "Run this command in PowerShell inside your Downloads folder. True means the file's SHA-256 matches the digest published on this page; it does not independently verify who published the file.",
    btn_security_doc: "Read SECURITY.md",
    rec_title: "Crucial: Save Your 32-Char AES-256 Recovery Key",
    rec_body: "Automated daily backups are stored encrypted at %LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak. Right after installing, open Settings (F10) → Backups & Security and write down your 32-character AES-256 Recovery Key. If your PC fails, restore 100% of bills, Khata & stock on a new PC in under 5 seconds.",
    rec_upgrade: "Upgrading an existing ArthERP installation? Close the app and run the v{ver} installer — zero data loss with automatic Pre-Migration Backup.",
    docs_eyebrow: "Print-Ready Manuals & Guides",
    docs_title: "Branded PDF Handbooks & Official Documentation",
    docs_sub: "Download crisp Peacock Feather v{ver} PDFs for staff onboarding, technician installation, and counter lamination.",
    pdf1_title: "POS Counter Shortcuts Card",
    pdf1_desc: "Print and laminate beside your billing monitor. Includes all F1–F12 keys, POS checkout tips, Smart Soundbox flow & backup reminder.",
    pdf2_title: "Client Quick Start Handbook",
    pdf2_desc: "Complete counter handbook covering 1-click setup, Bulk & Multi-Godown Dispatch, Brand Assets, F1–F12 shortcuts, Ed25519 licensing, AES-256 Recovery Key & printers.",
    pdf3_title: "Installation & Troubleshooting Guide",
    pdf3_desc: "System requirements, SHA-256 PowerShell verification, SmartScreen steps, Try Demo Shop, safe upgrades & Windows troubleshooting paths.",
    btn_open_pdf: "Open / Download PDF",
    md_bar_label: "Repository Markdown & Manifests:",
    cl_eyebrow: "Release Notes",
    cl_title: "What's New in ArthERP Pro v{ver}",
    cl_sub: "Dynamically hydrated from the official release manifest — bringing OneDrive AES-256 Auto-Backup, Bulk & Multi-Godown Dispatch, Peacock Feather WCAG 2.1 AA theming, and drag-and-drop brand assets.",
    req_eyebrow: "Hardware Readiness",
    req_title: "System Requirements",
    th_comp: "Component",
    th_min: "Minimum",
    th_rec: "Recommended",
    faq_eyebrow: "Quick Answers",
    faq_title: "Setup & Troubleshooting FAQ",
    sup_eyebrow: "Official Support & License Activation",
    sup_title: "Arth Info Solutions — Smart Billing Smarter Growth",
    sup_desc: "For license PIN activation, hardware transfer, or technical support, open Settings (F10) → Licensing & Updates and choose Copy Machine ID. Paste the copied ID into your WhatsApp or email message before sending.",
    sup_c1_badge: "FAST-TRACK ACTIVATION",
    sup_c1_title: "3-Step License PIN Setup",
    step1_title: "Open Licensing & Updates",
    step1_desc: "Launch ArthERP Pro v{ver} and press <kbd>F10</kbd> (Settings) &rarr; Licensing &amp; Updates.",
    step2_title: "Copy Your Machine ID",
    step2_desc: "Click <em>Copy Machine ID</em> (format: <code>ARTH-...</code> or <code>MCH-...</code>), then paste the copied value into your WhatsApp or email message before sending.",
    step3_title: "Request a License PIN",
    step3_desc: "Send the copied Machine ID via WhatsApp or email to request a License PIN.",
    sup_c2_badge: "DIRECT ENGINEER DESK · IST",
    sup_c2_title: "Instant WhatsApp & Email Help",
    sup_c2_copy: "Direct technical assistance for PC migration, 80mm/58mm thermal & CTS-2010 cheque printer calibration, GSTR-1/2B filing, and Multi-Godown / Bulk Dispatch setup. Support policy: v4.5.x actively supported and recommended; v4.4.x previous supported release; v4.3.x and earlier legacy / unsupported.",
    sup_meta_hours: "Mon–Sat · 10:00 AM – 8:00 PM IST",
    sup_meta_transfer: "Zero-Data-Loss PC Transfer",
    btn_whatsapp: "WhatsApp: +91-9839700750",
    copy_phone: "Copy Number",
    copy_email: "Copy Email",
    sup_c3_badge: "SELF-SERVICE & VERIFICATION",
    sup_c3_title: "Handbooks & Release Assets",
    sup_c3_copy: "Print laminated counter guides or verify the official v{ver} installer digest before deploying across shop terminals.",
    ss_pdf1_link: "1-Page POS Shortcuts Card (PDF)",
    ss_pdf2_link: "Client Quick Start Handbook (PDF)",
    ss_pdf3_link: "Installation & Recovery Guide (PDF)",
    ss_json_link: "Live Auto-Updater Manifest (version.json)",
    ss_sums_link: "Official Checksums (SHA256SUMS.txt)",
    support_policy: "Support policy: v4.5.x actively supported and recommended; v4.4.x previous supported release; v4.3.x and earlier legacy / unsupported.",
    closing_title: "A confident next step for your business.",
    closing_download: "Download installer",
    mob_whatsapp: "WhatsApp Support",
    mob_download: "Download v{ver}",
    footer_note: `Made with ${FOOTER_HEART_HTML} for Indian Businesses. &bull; &copy; 2026 Arth Info Solutions`,
    toast_sha: "SHA-256 checksum copied to clipboard!",
    toast_ps: "PowerShell verification command copied!",
    toast_phone: "WhatsApp number (+91-9839700750) copied!",
    toast_email: "Support email copied to clipboard!"
  },
  hi: {
    nav_screens: "सॉफ़्टवेयर",
    nav_features: "फीचर्स",
    nav_shortcuts: "शॉर्टकट्स (F1–F12)",
    nav_verify: "SHA-256 जांच",
    nav_guides: "PDF गाइड्स",
    nav_changelog: "रिलीज़ नोट्स",
    nav_faq: "सवाल-जवाब",
    nav_support: "सपोर्ट",
    os_badge: "Windows 10 / 11 (64-bit)",
    hero_chip: "Arth Info Solutions · रिलीज़ v{ver} · {date}",
    hero_title: 'स्मार्ट बिलिंग। <span class="accent">स्मार्टर ग्रोथ।</span> <span class="hero-h1-sub">भारतीय रिटेल, होलसेल और डिस्ट्रीब्यूशन के लिए।</span>',
    hero_lead: "ऑफलाइन-फर्स्ट डेस्कटॉप ERP: 20ms से तेज़ 50,000+ SKU FTS5 बिलिंग, थोक व मल्टी-गोदाम डिस्पैच, OneDrive AES-256 ऑटो-बैकअप, Peacock Feather WCAG 2.1 AA UI, GST व डबल-एंट्री अकाउंटिंग, CTS-2010 चेक कियोस्क और स्मार्ट साउंडबॉक्स UPI।",
    btn_download: "ArthERP Pro v{ver} Windows इंस्टॉलर डाउनलोड करें ({size})",
    first_use_note: "पहली बार इंस्टॉल कर रहे हैं? <a class=\"hero-first-use-link\" href=\"./pdf/ArthERP_Pro_Install_Guide.pdf\" target=\"_blank\" rel=\"noopener\">Installation Guide</a> देखें। लाइसेंस एक्टिवेशन के लिए <a class=\"hero-first-use-link\" href=\"#support\">3-स्टेप PIN सेटअप</a> देखें।",
    btn_shortcuts_pdf: "1-पेज POS शॉर्टकट PDF",
    btn_verify: "SHA-256 जांचें",
    pill_copy: "कॉपी",
    pill_copied: "कॉपी हुआ",
    metric_installer: "स्लिम NSIS LZMA",
    metric_speed: "50K+ SKU FTS5",
    metric_offline: "ऑफलाइन SQLite WAL",
    metric_crypto: "Ed25519 + बैकअप",
    manifest_title: "आधिकारिक रिलीज़ मैनिफ़ेस्ट",
    lbl_version: "वर्ज़न",
    lbl_date: "रिलीज़ तारीख",
    lbl_size: "सटीक साइज़",
    lbl_upgrade: "अपग्रेड पथ",
    btn_copy_sha: "SHA-256 कॉपी करें",
    btn_copy_ps: "PowerShell कमांड कॉपी करें",
    capCounter: "काउंटर और POS",
    capCounterSub: "F1–F12 वर्कफ़्लो",
    capGST: "GST और खाते",
    capGSTSub: "रिटर्न और लेज़र",
    capDispatch: "थोक और मल्टी-गोदाम",
    capDispatchSub: "MT-बोरी और डिस्पैच",
    capOffline: "ऑफ़लाइन-फर्स्ट",
    capOfflineSub: "Windows desktop ERP",
    tourEyebrow: "सॉफ़्टवेयर के अंदर",
    tourTitle: "रोज़ का काम, स्क्रीन पर।",
    tourLead: "बिल्ट-इन 7-Day Demo में कैप्चर किए गए ArthERP Pro के असली स्क्रीन देखें। ये v4.4.0 के demo captures हैं; मौजूदा उपलब्ध रिलीज़ डाउनलोड नीचे release विवरण में है।",
    tourProofLabel: "असली सॉफ़्टवेयर स्क्रीन",
    tourBuild: "v4.4.0 demo build से कैप्चर",
    tourCurrentPrefix: "मौजूदा portal release",
    tourDemoData: "बिल्ट-इन 7-Day Demo · काल्पनिक दुकान का डेटा",
    tourZoom: "पूरा स्क्रीन देखें",
    shotDashboardKicker: "01 / अवलोकन · v4.4.0 डेमो",
    shotDashboardTitle: "कार्यकारी अवलोकन",
    shotDashboardCopy: "बिक्री, कैशफ़्लो, स्टॉक मूल्य और रोज़ की प्राथमिकताएँ—एक स्क्रीन पर।",
    shotPosKicker: "02 / काउंटर · v4.4.0 डेमो",
    shotPosTitle: "POS बिलिंग",
    shotPosCopy: "नमूना कार्ट, GST विभाजन, भुगतान तरीके और चेकआउट विकल्प।",
    shotInventoryKicker: "03 / इन्वेंटरी · v4.4.0 डेमो",
    shotInventoryTitle: "स्टॉक और आइटम",
    shotInventoryCopy: "SKU कैटलॉग, स्टॉक मूल्य, खोज और स्टॉक संकेत।",
    shotGstKicker: "04 / अनुपालन · v4.4.0 डेमो",
    shotGstTitle: "GST केंद्र",
    shotGstCopy: "रिटर्न सारांश, इनवॉइस रिकॉर्ड और HSN/SAC विवरण।",
    shotBillsKicker: "05 / रिकॉर्ड · v4.4.0 डेमो",
    shotBillsTitle: "पुराने बिल और इनवॉइस",
    shotBillsCopy: "इनवॉइस इतिहास, टैक्स इनवॉइस प्रीव्यू, PDF रीप्रिंट और E-Way JSON विकल्प।",
    shotOnedriveKicker: "06 / क्लाउड सिंक · v4.4.0 डेमो",
    shotOnedriveTitle: "OneDrive AES-256 ऑटो-बैकअप",
    shotOnedriveCopy: "F10 सेटिंग्स में शेड्यूल, मैनुअल और ऐप बंद करते समय एन्क्रिप्टेड .arthbak बैकअप।",
    shotGodownsKicker: "07 / मल्टी-गोदाम · v4.4.0 डेमो",
    shotGodownsTitle: "वैकल्पिक 2-गोदाम स्टॉक",
    shotGodownsCopy: "मुख्य दुकान के साथ अधिकतम 2 वैकल्पिक गोदाम और F3 स्टॉक ट्रांसफर।",
    shotCementPosKicker: "08 / थोक और डिस्पैच POS · v4.4.0 डेमो",
    shotCementPosTitle: "थोक व डिस्पैच (MT/बोरी, वाहन व भाड़ा)",
    shotCementPosCopy: "1 MT = 20 बोरी रूपांतरण, गोदाम चयन, वाहन नंबर, डिलीवरी साइट व भाड़ा/हमाली।",
    shotPrintKicker: "09 / प्रिंट इंजन · v4.4.0 डेमो",
    shotPrintTitle: "अपग्रेडेड कैश मेमो प्रिंट",
    shotPrintCopy: "संपूर्ण टेबल बॉर्डर, रॉयल मोरपंख (#0F4C5C) रंग, UPI SCAN & PAY QR व साफ़ फ़ुटर।",
    screenDialogEyebrow: "असली सॉफ़्टवेयर UI · v4.4.0 बिल्ट-इन 7-Day Demo",
    strip_label: "F1–F12 कीबोर्ड वर्कफ़्लो",
    strip_view_all: "सभी देखें →",
    feat_eyebrow: "फ्लैगशिप v{ver} सुविधाएँ",
    feat_title: "एक ही सॉफ्टवेयर में हर ज़रूरी मॉड्यूल",
    feat_sub: "किसी अलग डेटाबेस सर्वर या इंटरनेट की ज़रूरत नहीं। भारतीय रिटेल, होलसेल, हार्डवेयर, गारमेंट्स, किताबों और थोक सप्लाई बिज़नेस के लिए तैयार।",
    sc_eyebrow: "100% माउस-फ्री काउंटर बिलिंग",
    sc_title: "इंटरएक्टिव POS कीबोर्ड शॉर्टकट्स (F1–F12)",
    sc_sub: "वर्कफ़्लो के अनुसार फ़िल्टर करें या काउंटर मॉनिटर के पास लैमिनेट करने के लिए 1-पेज PDF डाउनलोड करें।",
    filter_all: "सभी (12)",
    filter_pos: "POS और बिलिंग",
    filter_gst: "GST और खाते",
    filter_setup: "हार्डवेयर और सेटअप",
    btn_print_card: "1-पेज प्रिंटेबल कार्ड डाउनलोड करें (PDF)",
    ver_eyebrow: "क्रिप्टोग्राफ़िक सुरक्षा और रिकवरी",
    ver_title: "इंस्टॉलर वेरिफाई करें और डेटा सुरक्षित रखें",
    ver_sub: "इंस्टॉलर के SHA-256 को यहाँ प्रकाशित digest से मिलाएँ। मेल का अर्थ है कि फ़ाइल उस digest से मेल खाती है; इससे publisher की पहचान स्वतंत्र रूप से प्रमाणित नहीं होती। हर अपग्रेड से पहले automatic AES-256-GCM pre-migration snapshot भी बनता है।",
    ver_ps_title: "Windows PowerShell SHA-256 वेरिफिकेशन",
    ver_ps_desc: "Downloads फ़ोल्डर में PowerShell से यह कमांड चलाएँ। True का अर्थ है कि फ़ाइल का SHA-256 इस पेज पर दिए digest से मेल खाता है; इससे publisher की पहचान स्वतंत्र रूप से प्रमाणित नहीं होती।",
    btn_security_doc: "SECURITY.md पढ़ें",
    rec_title: "ज़रूरी: 32-अक्षर की AES-256 रिकवरी की सुरक्षित लिखें",
    rec_body: "रोज़ाना ऑटोमैटिक एन्क्रिप्टेड बैकअप %LOCALAPPDATA%\\ArthERP\\backups\\*.arthbak में सेव होते हैं। इंस्टॉल के तुरंत बाद Settings (F10) → Backups & Security से अपनी 32-अक्षर की Recovery Key लिख लें — नए PC पर 5 सेकंड में 100% बिल, खाता और स्टॉक वापस आ जाएगा।",
    rec_upgrade: "पहले से इंस्टॉल ArthERP अपग्रेड कर रहे हैं? ऐप बंद कर नया v{ver} इंस्टॉलर चलाएँ — ऑटो Pre-Migration Backup के साथ डेटा 100% सुरक्षित रहेगा।",
    docs_eyebrow: "प्रिंट-रेडी मैनुअल और गाइड्स",
    docs_title: "ब्रांडेड PDF हैंडबुक और आधिकारिक डॉक्यूमेंटेशन",
    docs_sub: "स्टाफ ट्रेनिंग, इंस्टॉलेशन और काउंटर लैमिनेशन के लिए Peacock Feather v{ver} PDF गाइड्स डाउनलोड करें।",
    pdf1_title: "POS काउंटर शॉर्टकट्स कार्ड",
    pdf1_desc: "अपने बिलिंग मॉनिटर के पास प्रिंट और लैमिनेट करें। सभी F1–F12 शॉर्टकट, POS टिप्स, साउंडबॉक्स और बैकअप रिमाइंडर।",
    pdf2_title: "क्लाइंट क्विक स्टार्ट हैंडबुक",
    pdf2_desc: "1-क्लिक सेटअप, थोक व गोदाम डिस्पैच, ब्रांड एसेट्स, F1–F12, Ed25519 लाइसेंस, AES-256 रिकवरी की और प्रिंटर सेटअप।",
    pdf3_title: "इंस्टॉलेशन और ट्रबलशूटिंग गाइड",
    pdf3_desc: "सिस्टम ज़रूरतें, SHA-256 जांच, SmartScreen समाधान, Demo Shop, सुरक्षित अपग्रेड और तकनीकी समाधान।",
    btn_open_pdf: "PDF खोलें / डाउनलोड करें",
    md_bar_label: "रिपॉजिटरी Markdown और मैनिफ़ेस्ट:",
    cl_eyebrow: "रिलीज़ नोट्स",
    cl_title: "ArthERP Pro v{ver} में क्या नया है",
    cl_sub: "आधिकारिक रिलीज़ मैनिफ़ेस्ट से लाइव अपडेट — OneDrive AES-256 ऑटो-बैकअप, थोक व मल्टी-गोदाम डिस्पैच, Peacock Feather WCAG 2.1 AA थीम और ब्रांड एसेट्स।",
    req_eyebrow: "हार्डवेयर तैयारी",
    req_title: "सिस्टम आवश्यकताएँ",
    th_comp: "घटक",
    th_min: "न्यूनतम",
    th_rec: "अनुशंसित",
    faq_eyebrow: "तुरंत समाधान",
    faq_title: "सेटअप और ट्रबलशूटिंग FAQ",
    sup_eyebrow: "आधिकारिक सपोर्ट और लाइसेंस एक्टिवेशन",
    sup_title: "Arth Info Solutions — Smart Billing Smarter Growth",
    sup_desc: "लाइसेंस PIN एक्टिवेशन, हार्डवेयर ट्रांसफर या तकनीकी सहायता के लिए Settings (F10) → Licensing & Updates खोलें और Copy Machine ID चुनें। भेजने से पहले कॉपी की गई ID WhatsApp या Email संदेश में पेस्ट करें।",
    sup_c1_badge: "फास्ट-ट्रैक एक्टिवेशन",
    sup_c1_title: "3-स्टेप लाइसेंस PIN सेटअप",
    step1_title: "Licensing & Updates खोलें",
    step1_desc: "ArthERP Pro v{ver} चलाएँ, <kbd>F10</kbd> (Settings) दबाएँ और <strong>Licensing &amp; Updates</strong> खोलें।",
    step2_title: "अपनी Machine ID कॉपी करें",
    step2_desc: "<em>Copy Machine ID</em> पर क्लिक करें (ARTH-... या MCH-... प्रारूप), फिर भेजने से पहले ID WhatsApp या Email संदेश में पेस्ट करें।",
    step3_title: "License PIN का अनुरोध करें",
    step3_desc: "License PIN का अनुरोध करने के लिए कॉपी की गई Machine ID WhatsApp या Email पर भेजें।",
    sup_c2_badge: "डायरेक्ट इंजीनियर डेस्क · IST",
    sup_c2_title: "तुरंत WhatsApp और Email सहायता",
    sup_c2_copy: "PC माइग्रेशन, 80mm/58mm थर्मल व CTS-2010 चेक प्रिंटर कैलिब्रेशन, GSTR-1/2B फाइलिंग और मल्टी-गोदाम / थोक डिस्पैच सेटअप के लिए सीधी तकनीकी सहायता। सपोर्ट नीति: v4.4.x सक्रिय रूप से समर्थित और अनुशंसित; v4.3.x पिछली समर्थित रिलीज़; v4.2.x और इससे पुराने संस्करण legacy / unsupported.",
    sup_meta_hours: "सोम–शनि · सुबह 10:00 – रात 8:00 IST",
    sup_meta_transfer: "ज़ीरो-डेटा-लॉस PC ट्रांसफर",
    btn_whatsapp: "WhatsApp: +91-9839700750",
    copy_phone: "नंबर कॉपी करें",
    copy_email: "ईमेल कॉपी करें",
    sup_c3_badge: "सेल्फ-सर्विस और वेरिफिकेशन",
    sup_c3_title: "हैंडबुक और रिलीज़ एसेट्स",
    sup_c3_copy: "शॉप टर्मिनलों पर इंस्टॉल करने से पहले लैमिनेशन गाइड प्रिंट करें या आधिकारिक v{ver} डाइजेस्ट वेरिफाई करें।",
    ss_pdf1_link: "1-पेज POS शॉर्टकट्स कार्ड (PDF)",
    ss_pdf2_link: "क्लाइंट क्विक स्टार्ट हैंडबुक (PDF)",
    ss_pdf3_link: "इंस्टॉलेशन और रिकवरी गाइड (PDF)",
    ss_json_link: "लाइव ऑटो-अपडेटर मैनिफ़ेस्ट (version.json)",
    ss_sums_link: "आधिकारिक चेकसम (SHA256SUMS.txt)",
    support_policy: "सपोर्ट नीति: v4.5.x सक्रिय रूप से समर्थित और अनुशंसित; v4.4.x पिछली समर्थित रिलीज़; v4.3.x और इससे पुराने संस्करण legacy / unsupported.",
    closing_title: "अपने व्यवसाय के लिए अगला कदम।",
    closing_download: "इंस्टॉलर डाउनलोड करें",
    mob_whatsapp: "WhatsApp सपोर्ट",
    mob_download: "v{ver} डाउनलोड करें",
    footer_note: `Made with ${FOOTER_HEART_HTML} for Indian Businesses. &bull; &copy; 2026 Arth Info Solutions`,
    toast_sha: "SHA-256 चेकसम कॉपी हो गया!",
    toast_ps: "PowerShell वेरिफिकेशन कमांड कॉपी हो गया!",
    toast_phone: "WhatsApp नंबर (+91-9839700750) कॉपी हो गया!",
    toast_email: "सपोर्ट ईमेल कॉपी हो गया!"
  }
};

/* 6 Flagship Bento Cards (3-column grid) */
const FEATURES = [
  {
    icon: "globe",
    accent: "gold",
    badge: "NEW · v4.6.0",
    isNew: true,
    en: {
      title: "Bulk & Multi-Godown Dispatch Suite",
      desc: "Dual-UOM MT ↔ 50kg Bag conversion (1 MT = 20 Bags), optional Main + 2 Godown stock tracking, Vehicle No., Delivery Site, Freight/Hamali prints & POS Credit Guard.",
      tags: ["MT ↔ 50kg Bag", "Optional 2-Godown", "OneDrive AES-256"]
    },
    hi: {
      title: "थोक डिस्पैच और वैकल्पिक 2-गोदाम सूट",
      desc: "1 MT = 20 बोरी रूपांतरण, वैकल्पिक मुख्य + 2 गोदाम स्टॉक ट्रैकिंग, वाहन नंबर, डिलीवरी साइट, भाड़ा/हमाली प्रिंट और POS क्रेडिट लिमिट चेतावनी।",
      tags: ["MT ↔ 50kg बोरी", "वैकल्पिक 2-गोदाम", "OneDrive AES-256"]
    }
  },
  {
    icon: "palette",
    accent: "teal",
    badge: "WCAG 2.1 AA",
    isNew: false,
    en: {
      title: "Peacock Feather Light & Dark UI",
      desc: "WCAG 2.1 AA high-contrast workspace built for all-day billing comfort with 38px unified toolbars, tabular figures, zero-clip layouts, and crisp Lucide iconography.",
      tags: ["Light & Dark", "38px Toolbars", "Crisp SVG Icons"]
    },
    hi: {
      title: "Peacock Feather लाइट और डार्क UI",
      desc: "पूरे दिन की बिलिंग के लिए WCAG 2.1 AA हाई-कॉन्ट्रास्ट वर्कस्पेस — 38px यूनिफ़ाइड टूलबार, टैबुलर नंबर, ज़ीरो-क्लिप लेआउट और शार्प Lucide आइकन।",
      tags: ["लाइट व डार्क", "38px टूलबार", "SVG आइकन"]
    }
  },
  {
    icon: "image",
    accent: "emerald",
    badge: "BRANDING",
    isNew: true,
    en: {
      title: "Drag-and-Drop Brand Assets",
      desc: "Instant Company Logo and Authorized Signature drag-and-drop uploaders with live preview and automatic base64 embedding across Tax Invoice, Cash Memo & Challan PDFs.",
      tags: ["Company Logo", "Auth. Signature", "Live PDF Preview"]
    },
    hi: {
      title: "ड्रैग-एंड-ड्रॉप ब्रांड एसेट्स मैनेजर",
      desc: "कंपनी लोगो और अधिकृत हस्ताक्षर के लिए तुरंत ड्रैग-एंड-ड्रॉप अपलोडर, लाइव प्रीव्यू और टैक्स इनवॉइस, कैश मेमो व चालान PDF पर ऑटोमैटिक प्रिंटिंग।",
      tags: ["कंपनी लोगो", "डिजिटल साइन", "लाइव प्रीव्यू"]
    }
  },
  {
    icon: "zap",
    accent: "emerald",
    badge: "F2 · F12",
    isNew: false,
    en: {
      title: "Sub-20ms POS & F1–F12 Workflows",
      desc: "50,000+ SKU FTS5 instant search, barcode scanning, 10+1 / 5+1 / 2+1 scheme quantities, cascading discounts, weighing scale integration & keyboard-first billing.",
      tags: ["50K+ SKUs", "10+1 Schemes", "Weighing Scale"]
    },
    hi: {
      title: "20ms से तेज़ POS और F1–F12 वर्कफ़्लो",
      desc: "50,000+ SKU में तुरंत FTS5 सर्च, बारकोड स्कैन, 10+1 / 5+1 / 2+1 स्कीम, डबल डिस्काउंट, वेइंग स्केल सपोर्ट और कीबोर्ड-फर्स्ट बिलिंग।",
      tags: ["50K+ SKUs", "10+1 स्कीम", "वेइंग स्केल"]
    }
  },
  {
    icon: "book",
    accent: "teal",
    badge: "F5 · F6",
    isNew: false,
    en: {
      title: "GST Statutory & Double-Entry Accounting",
      desc: "GSTR-1, GSTR-3B & GSTR-2B reconciliation, E-Way Bill JSON, updatable HSN/SAC FTS5 directory, Daybook, Trial Balance, P&L, Balance Sheet & Auditor Mode ZIP.",
      tags: ["GSTR-1/3B/2B", "E-Way JSON", "Auditor ZIP"]
    },
    hi: {
      title: "GST स्टैच्यूटरी और डबल-एंट्री अकाउंटिंग",
      desc: "GSTR-1, GSTR-3B व GSTR-2B मिलान, ई-वे बिल JSON, अपडेटेबल HSN/SAC डायरेक्टरी, डेबुक, ट्रायल बैलेंस, P&L, बैलेंस शीट और ऑडिटर मोड ZIP।",
      tags: ["GSTR-1/3B/2B", "E-Way JSON", "ऑडिटर ZIP"]
    }
  },
  {
    icon: "credit-card",
    accent: "gold",
    badge: "DYNAMIC UPI QR",
    isNew: false,
    en: {
      title: "CTS-2010 Cheque Kiosk & Dynamic UPI QR",
      desc: "Calibrated 203×92mm bank cheque printing for 6 Indian banks with automatic rupee words & reversal, plus Smart Soundbox voice alerts & dynamic NPCI UPI QR.",
      tags: ["6 Indian Banks", "203×92mm CTS", "Smart Soundbox"]
    },
    hi: {
      title: "CTS-2010 चेक कियोस्क और डायनामिक UPI QR",
      desc: "6 भारतीय बैंकों के लिए 203×92mm कैलिब्रेटेड चेक प्रिंटिंग (रुपये शब्दों में व रिवर्सल सहित), स्मार्ट साउंडबॉक्स और डायनामिक NPCI UPI QR।",
      tags: ["6 भारतीय बैंक", "203×92mm CTS", "स्मार्ट साउंडबॉक्स"]
    }
  }
];

/* Unified F1–F12 Keyboard Shortcuts (exact verify_release.py strings preserved) */
const SHORTCUTS_DATA = [
  { key: "F1", short: "Overview", cat: "gst", style: "", en: ["Executive Overview", "Live daily KPIs, Today / 7D / 30D trend sparklines & cashflow health."], hi: ["एग्जीक्यूटिव ओवरव्यू", "दैनिक बिक्री KPI, Today / 7D / 30D चार्ट और कैशफ्लो स्थिति।"] },
  { key: "F2", short: "POS Bill", cat: "pos", style: "pos", en: ["Billing & POS Counter", "Barcode scan, <20ms lookup, dual discounts, schemes (10+1/5+1/2+1) & checkout."], hi: ["बिलिंग और POS काउंटर", "बारकोड स्कैन, <20ms सर्च, डिस्काउंट, स्कीम (10+1/5+1/2+1) और तेज़ चेकआउट।"] },
  { key: "F3", short: "Inventory", cat: "pos", style: "", en: ["Inventory Master", "60 FPS 50K+ SKU table, MRP, GST, HSN/SAC picker & barcode label printing."], hi: ["इन्वेंटरी मास्टर", "50K+ आइटम लिस्ट, MRP, GST, HSN/SAC पिकर और बारकोड लेबल प्रिंटिंग।"] },
  { key: "F4", short: "Khata", cat: "gst", style: "", en: ["Khata & Party Ledger", "Customer/supplier accounts, >15/>30d overdue aging & WhatsApp Vasooli queue."], hi: ["खाता और पार्टी लेजर", "ग्राहक/सप्लायर हिसाब, >15/>30 दिन बकाया और व्हाट्सऐप वसूली।"] },
  { key: "F5", short: "GST", cat: "gst", style: "highlight", en: ["GST Statutory Center", "GSTR-1/3B/2B reconciliation, E-Way Bill JSON & updatable HSN/SAC FTS5 directory."], hi: ["GST स्टैच्यूटरी सेंटर", "GSTR-1/3B/2B मिलान, ई-वे बिल JSON और अपडेटेबल HSN/SAC डायरेक्टरी।"] },
  { key: "F6", short: "Reports", cat: "gst", style: "", en: ["Reports & Financial P&L", "Daybook, Trial Balance, P&L, Balance Sheet, Dead Stock & Auditor Mode ZIP."], hi: ["रिपोर्ट्स और फाइनेंशियल P&L", "डेबुक, ट्रायल बैलेंस, P&L, बैलेंस शीट, डेड स्टॉक और ऑडिटर मोड ZIP।"] },
  { key: "F7", short: "Purchases", cat: "pos", style: "", en: ["Purchases & Inward", "Supplier purchase bill entry, FIFO COGS & automatic GSTR-2B reconciliation."], hi: ["परचेज़ और इनवर्ड", "सप्लायर बिल एंट्री, FIFO COGS और ऑटोमैटिक GSTR-2B मिलान।"] },
  { key: "F8", short: "History", cat: "pos", style: "", en: ["Reprint & Bill History", "Instant Thermal (80mm/58mm) or Laser (A4/A5) invoice reprint studio."], hi: ["रीप्रिंट और बिल हिस्ट्री", "पुराने बिल की तुरंत थर्मल (80mm/58mm) या लेज़र (A4/A5) रीप्रिंट।"] },
  { key: "F9", short: "Vasooli", cat: "gst", style: "", en: ["Receive Payment / Vasooli", "Collect customer credit balances, record vouchers & manage CTS-2010 cheques."], hi: ["पेमेंट वसूली / वाउचर", "ग्राहक बकाया जमा करें, वाउचर और CTS-2010 चेक दर्ज करें।"] },
  { key: "F10", short: "Settings", cat: "setup", style: "", en: ["Settings & Integrations", "Firm profile, Brand Assets, GSTIN, UPI ID, Printers, Soundbox, Backups & Licensing."], hi: ["सेटिंग्स और इंटीग्रेशन", "दुकान प्रोफ़ाइल, ब्रांड एसेट्स, GSTIN, UPI, प्रिंटर, साउंडबॉक्स, बैकअप और लाइसेंस।"] },
  { key: "F11", short: "2nd Screen", cat: "setup", style: "highlight", en: ["Customer 2nd Display", "Toggle dual-monitor customer-facing live cart, savings & dynamic UPI QR."], hi: ["कस्टमर 2nd डिस्प्ले", "दूसरे मॉनिटर पर ग्राहक के लिए लाइव कार्ट, बचत और डायनामिक UPI QR।"] },
  { key: "F12", short: "Save/Print", cat: "pos", style: "pos", en: ["Save & Silent Print", "Complete POS checkout, print receipt silently & open cash drawer."], hi: ["सेव और साइलेंट प्रिंट", "बिल सेव करें, तुरंत रसीद प्रिंट करें और कैश ड्रॉअर खोलें।"] }
];

const RELEASE_PILLARS = {
  en: [
    { kicker: "CLOUD & DISPATCH", title: "OneDrive Sync & 2-Godown", body: "Auto-detected AES-256 OneDrive .arthbak backups, MT ↔ 50kg Bag UOM conversion, and Main + 2 configurable godowns." },
    { kicker: "ARCHITECTURE", title: "Modular Layered Core", body: "Zero-SQL UI separation across core, database, services & ui layers backed by offline SQLite WAL transactions." },
    { kicker: "SECURITY & TRUST", title: "AES-256 & Ed25519", body: "Encrypted daily .arthbak snapshots, 5-second new-PC restore with 32-char AES-256 Recovery Key, and hardware-bound offline licensing." }
  ],
  hi: [
    { kicker: "क्लाउड और डिस्पैच", title: "OneDrive सिंक और 2-गोदाम", body: "ऑटो-डिटेक्ट AES-256 OneDrive .arthbak बैकअप, MT ↔ 50kg बोरी रूपांतरण और मुख्य + 2 वैकल्पिक गोदाम सपोर्ट।" },
    { kicker: "आर्किटेक्चर", title: "मॉड्यूलर लेयर्ड कोर", body: "ऑफलाइन SQLite WAL ट्रांज़ैक्शन और तेज़ FTS5 इंडेक्सिंग के साथ उच्च-स्थिरता वाला डेस्कटॉप आर्किटेक्चर।" },
    { kicker: "सुरक्षा और भरोसा", title: "AES-256 और Ed25519", body: "रोज़ाना एन्क्रिप्टेड .arthbak बैकअप, 32-अक्षर की रिकवरी की से 5 सेकंड में रिस्टोर और ऑफलाइन Ed25519 लाइसेंस।" }
  ]
};

const FAQS = [
  {
    en: ["Windows SmartScreen says 'Windows protected your PC' — is it safe?", "Compare the file's SHA-256 with the digest published on this page. A match only means the file matches that digest; it does not verify publisher identity or guarantee safety. If the hashes differ, do not run the file. Even when they match, proceed only if you trust the source; in SmartScreen, choose More info → Run anyway if you decide to continue. ArthERP Pro installs per-user into %LOCALAPPDATA%\\Programs\\ArthERP_Pro."],
    hi: ["Windows SmartScreen चेतावनी दिखाता है — क्या यह सुरक्षित है?", "फ़ाइल के SHA-256 को इस पेज पर दिए digest से मिलाएँ। मेल का अर्थ केवल इतना है कि फ़ाइल उस digest से मेल खाती है; यह publisher की पहचान सत्यापित नहीं करता और न ही सुरक्षा की गारंटी देता है। यदि hash मेल न खाए, फ़ाइल न चलाएँ। मेल खाने पर भी तभी आगे बढ़ें जब आप स्रोत पर भरोसा करते हों; जारी रखने पर SmartScreen में More info → Run anyway चुनें।"]
  },
  {
    en: ["Can I try ArthERP Pro v4.6.0 before entering my real GST data?", "Yes! Click 'Try Demo Shop' on the Peacock Feather Split Login screen to launch an isolated 7-day sample retail dataset (artherp_demo.db) with sample items, parties, GST invoices, purchases, expenses, and cheques."],
    hi: ["क्या मैं अपनी असली दुकान का डेटा डालने से पहले डेमो देख सकता हूँ?", "हाँ! लॉगिन स्क्रीन पर 'Try Demo Shop' क्लिक करें — इसमें आइटम, पार्टी, GST बिल, परचेज़ और चेक का पूरा सैंपल डेटा पहले से मिलता है।"]
  },
  {
    en: ["How do I add my Company Logo and Authorized Signature to invoices?", "Open Settings (F10) → Firm Profile & Brand Assets. Drag and drop your PNG/JPG logo and signature into the upload boxes — they preview live and embed automatically into Tax Invoice, Cash Memo & Challan PDFs."],
    hi: ["इनवॉइस पर कंपनी लोगो और हस्ताक्षर कैसे लगाएँ?", "Settings (F10) → Firm Profile & Brand Assets खोलें। अपना PNG/JPG लोगो व साइन ड्रैग-एंड-ड्रॉप करें — लाइव प्रीव्यू दिखेगा और हर टैक्स इनवॉइस, कैश मेमो व चालान PDF पर प्रिंट होगा।"]
  },
  {
    en: ["What if my Soundbox Voice Test has no audio?", "Ensure your counter speaker or Bluetooth box is connected and unmuted in Windows. ArthERP Pro v4.6.0 automatically falls back to offline Windows SAPI speech if internet TTS is unavailable. Test anytime in Settings (F10) → Smart Soundbox."],
    hi: ["यदि स्मार्ट साउंडबॉक्स में आवाज़ न आए तो क्या करें?", "Windows स्पीकर/ब्लूटूथ वॉल्यूम जांचें। इंटरनेट न होने पर ArthERP Pro v4.6.0 ऑटोमैटिक ऑफलाइन Windows SAPI वॉइस फॉलबैक उपयोग करता है — Settings (F10) → Smart Soundbox में टेस्ट करें।"]
  },
  {
    en: ["Will upgrading delete my existing bills, Khata, or license?", "No. Close ArthERP Pro completely and run the v4.6.0 installer. Your live database, Ed25519 license, and backups remain untouched, and the app automatically creates an encrypted AES-256 Pre-Migration Backup before any schema update."],
    hi: ["क्या अपग्रेड करने पर पुराने बिल, खाता या लाइसेंस डिलीट होंगे?", "नहीं। ArthERP Pro बंद करके v4.6.0 इंस्टॉलर चलाएँ। आपका डेटाबेस और लाइसेंस सुरक्षित रहता है और अपग्रेड से पहले ऑटोमैटिक एन्क्रिप्टेड बैकअप बनता है।"]
  },
  {
    en: ["How do I recover everything if my shop computer breaks?", "Install ArthERP Pro v4.6.0 on your new PC, click 'Restore from Backup', choose your latest *.arthbak file (from OneDrive or USB copy of %LOCALAPPDATA%\\ArthERP\\backups), and enter your 32-character AES-256 Recovery Key to restore 100% of records in under 5 seconds."],
    hi: ["अगर दुकान का कंप्यूटर खराब हो जाए तो डेटा वापस कैसे मिलेगा?", "नए PC पर ArthERP Pro v4.6.0 इंस्टॉल करें, 'Restore from Backup' चुनें, अपनी *.arthbak फ़ाइल सेलेक्ट करें और 32-अक्षर की AES-256 Recovery Key डालें — 5 सेकंड में पूरा डेटा वापस आ जाएगा।"]
  }
];

function svgIcon(name) {
  const icons = {
    globe: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
    palette: '<circle cx="13.5" cy="6.5" r=".9" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".9" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".9" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".9" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"></path>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
    "credit-card": '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>'
  };
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}

const INITIAL_URL_LANG = new URLSearchParams(window.location.search).get("lang");
const state = {
  lang: INITIAL_URL_LANG === "hi" || INITIAL_URL_LANG === "en"
    ? INITIAL_URL_LANG
    : (localStorage.getItem("artherp_lang") || "en"),
  theme: localStorage.getItem("artherp_theme") || "light",
  cat: "all",
  activeStripKey: "F2",
  manifest: { ...FALLBACK_MANIFEST }
};

function formatMB(bytes) { return `${(bytes / 1_000_000).toFixed(2)} MB`; }

const ALLOWED_RELEASE_URL_RE = /^https:\/\/(github\.com|raw\.githubusercontent\.com)\/Shashikant994\/artherp-pro-releases\//;

function isSafeReleaseUrl(url) {
  return typeof url === "string" && ALLOWED_RELEASE_URL_RE.test(url.trim());
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeManifestLine(line) {
  return String(line)
    .replace(/^v[\d.]+:\s*/i, "")
    .replace(/\s+\?\s+/g, " — ")
    .replace(/F1\?F12/g, "F1–F12")
    .trim();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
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
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const dict = I18N[state.lang] || I18N.en;
  showToast(dict[toastKey] || toastKey);
}

function flashHeroShaPill() {
  const pill = document.getElementById("hero-sha-pill");
  const label = pill ? pill.querySelector("[data-i18n='pill_copy']") : null;
  if (!pill) return;
  pill.classList.add("copied");
  if (label) label.textContent = (I18N[state.lang] || I18N.en).pill_copied;
  clearTimeout(flashHeroShaPill._t);
  flashHeroShaPill._t = setTimeout(() => {
    pill.classList.remove("copied");
    if (label) label.textContent = (I18N[state.lang] || I18N.en).pill_copy;
  }, 2000);
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("artherp_theme", state.theme);
  const moon = document.getElementById("theme-icon-moon");
  const sun = document.getElementById("theme-icon-sun");
  if (moon) moon.style.display = state.theme === "dark" ? "none" : "block";
  if (sun) sun.style.display = state.theme === "dark" ? "block" : "none";
}

function applyManifest() {
  const m = state.manifest;
  const mb = formatMB(m.size_bytes);
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("nav-version", `v${m.version}`);
  setText("showcase-ver", `v${m.version}`);
  setText("tour-current-version", `v${m.version}`);
  setText("closing-kicker", `ArthERP Pro · v${m.version}`);
  setText("footer-ver", `v${m.version}`);
  setText("m-version", `v${m.version}`);
  setText("m-date", m.release_date);
  setText("m-bytes", `${Number(m.size_bytes).toLocaleString("en-US")} B`);
  setText("m-min-upgrade", state.lang === "hi" ? "ऑटो-माइग्रेशन" : "Auto-Migrated");
  setText("m-sha256", m.sha256);
  setText("hero-sha-text", m.sha256);
  setText("metric-size", mb);
  setText("header-download-label", state.lang === "hi" ? `v${m.version} डाउनलोड` : `Download v${m.version}`);

  ["download-btn", "header-download", "closing-download", "mobile-download-cta"].forEach((id) => {
    const link = document.getElementById(id);
    if (link && isSafeReleaseUrl(m.download_url)) link.href = m.download_url.trim();
  });
  const headerDl = document.getElementById("header-download");
  if (headerDl) {
    headerDl.setAttribute(
      "aria-label",
      state.lang === "hi" ? `ArthERP Pro v${m.version} डाउनलोड करें` : `Download ArthERP Pro v${m.version}`
    );
  }

  setText(
    "ps-verify-code",
    `(Get-FileHash .\\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "${m.sha256}"`
  );
}

function renderFeatures() {
  const grid = document.getElementById("features-grid");
  if (!grid) return;
  grid.innerHTML = FEATURES.map((f, idx) => {
    const t = f[state.lang] || f.en;
    const accentCls = f.accent === "teal" ? "" : `accent-${f.accent}`;
    const iconCls = f.accent === "teal" ? "" : f.accent;
    const num = String(idx + 1).padStart(2, "0");
    return `
      <article class="feature-card ${accentCls}">
        <div class="feature-card-top">
          <div class="feature-icon ${iconCls}">${svgIcon(f.icon)}</div>
          <span class="feature-badge ${f.isNew ? "is-new" : ""}">${escapeHtml(num)} · ${escapeHtml(f.badge)}</span>
        </div>
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.desc)}</p>
        <div class="feature-tags">
          ${t.tags.map((tag) => `<span class="f-tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderShortcutStrip() {
  const bar = document.getElementById("shortcut-strip-bar");
  if (!bar) return;
  const previousScrollLeft = bar.scrollLeft;
  bar.innerHTML = SHORTCUTS_DATA.map((s) => {
    const isActive = s.key === state.activeStripKey;
    return `
      <button
        type="button"
        class="strip-key-pill ${isActive ? "active" : ""}"
        data-key="${s.key}"
        role="option"
        aria-selected="${isActive ? "true" : "false"}"
        tabindex="${isActive ? "0" : "-1"}"
      >
        <strong>${s.key}</strong>
        <span>${escapeHtml(s.short)}</span>
      </button>
    `;
  }).join("");
  bar.scrollLeft = previousScrollLeft;

  const revealStripPill = (pill) => {
    if (!pill || !pill.isConnected) return;
    const barRect = bar.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    const safeInset = 8;
    const visibleLeft = barRect.left + bar.clientLeft + safeInset;
    const visibleRight = barRect.left + bar.clientLeft + bar.clientWidth - safeInset;
    if (pillRect.left < visibleLeft) {
      bar.scrollLeft -= visibleLeft - pillRect.left;
    } else if (pillRect.right > visibleRight) {
      bar.scrollLeft += pillRect.right - visibleRight;
    }
  };

  const activateStripKey = (key) => {
    state.activeStripKey = key;
    renderShortcutStrip();
    const selected = Array.from(bar.querySelectorAll(".strip-key-pill"))
      .find((pill) => pill.getAttribute("data-key") === key);
    if (selected) {
      selected.focus();
      window.requestAnimationFrame(() => revealStripPill(selected));
    }
    const grid = document.getElementById("shortcuts-grid");
    if (grid) {
      grid.querySelectorAll(".shortcut-card").forEach((c) => {
        const isSel = c.getAttribute("data-key") === key;
        c.classList.toggle("is-selected", isSel);
        c.setAttribute("aria-pressed", String(isSel));
      });
    }
  };

  const stripPills = Array.from(bar.querySelectorAll(".strip-key-pill"));
  stripPills.forEach((btn, index) => {
    btn.addEventListener("focus", () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => revealStripPill(btn));
      });
    });
    btn.addEventListener("click", () => activateStripKey(btn.getAttribute("data-key")));
    btn.addEventListener("keydown", (e) => {
      let nextIndex;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % stripPills.length;
      else if (e.key === "ArrowLeft") nextIndex = (index - 1 + stripPills.length) % stripPills.length;
      else return;
      e.preventDefault();
      activateStripKey(stripPills[nextIndex].getAttribute("data-key"));
    });
  });

  const active = SHORTCUTS_DATA.find((s) => s.key === state.activeStripKey) || SHORTCUTS_DATA[1];
  const [title, desc] = active[state.lang] || active.en;
  const kEl = document.getElementById("strip-active-key");
  const tEl = document.getElementById("strip-active-title");
  const dEl = document.getElementById("strip-active-desc");
  if (kEl) kEl.textContent = active.key;
  if (tEl) tEl.textContent = title;
  if (dEl) dEl.textContent = desc;
}

function renderShortcuts() {
  const grid = document.getElementById("shortcuts-grid");
  if (!grid) return;
  const filtered = state.cat === "all"
    ? SHORTCUTS_DATA
    : SHORTCUTS_DATA.filter((s) => s.cat === state.cat);

  grid.innerHTML = filtered.map((s) => {
    const [title, desc] = s[state.lang] || s.en;
    const isSel = s.key === state.activeStripKey;
    return `
      <div
        class="shortcut-card ${isSel ? "is-selected" : ""}"
        data-key="${s.key}"
        role="button"
        aria-pressed="${isSel ? "true" : "false"}"
        tabindex="0"
      >
        <div class="keycap ${s.style}">${s.key}</div>
        <div class="shortcut-info">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".shortcut-card").forEach((card) => {
    const select = () => {
      state.activeStripKey = card.getAttribute("data-key");
      renderShortcutStrip();
      grid.querySelectorAll(".shortcut-card").forEach((c) => {
        const selected = c === card;
        c.classList.toggle("is-selected", selected);
        c.setAttribute("aria-pressed", String(selected));
      });
    };
    card.addEventListener("click", select);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select();
      }
    });
  });
}

function renderChangelog() {
  const container = document.getElementById("changelog-timeline");
  if (!container) return;
  const rawItems = (Array.isArray(state.manifest.changelog) && state.manifest.changelog.length)
    ? state.manifest.changelog
    : FALLBACK_MANIFEST.changelog;
  const items = rawItems.map(sanitizeManifestLine).filter(Boolean);
  const pillars = RELEASE_PILLARS[state.lang] || RELEASE_PILLARS.en;

  container.innerHTML = `
    <article class="release-item latest">
      <div class="release-top">
        <div class="release-ver">
          <h3 class="release-version">v${escapeHtml(state.manifest.version)}</h3>
          <span class="live-badge release-badge-light">FLAGSHIP RELEASE</span>
        </div>
        <span class="release-date">${escapeHtml(state.manifest.release_date)} &middot; ${formatMB(state.manifest.size_bytes)}</span>
      </div>
      <ul class="release-list">
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
    <div class="release-pillars">
      ${pillars.map((p) => `
        <div class="pillar-card">
          <span class="pillar-kicker">${escapeHtml(p.kicker)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.body)}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderFaq() {
  const container = document.getElementById("faq-list");
  if (!container) return;
  container.innerHTML = FAQS.map((f, idx) => {
    const [q, a] = f[state.lang] || f.en;
    return `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${escapeHtml(q)}</summary>
        <p>${escapeHtml(a)}</p>
      </details>
    `;
  }).join("");
}

function applyLanguage(lang) {
  state.lang = lang === "hi" ? "hi" : "en";
  localStorage.setItem("artherp_lang", state.lang);
  document.documentElement.lang = state.lang;

  const btnEn = document.getElementById("lang-en");
  const btnHi = document.getElementById("lang-hi");
  if (btnEn) {
    btnEn.classList.toggle("active", state.lang === "en");
    btnEn.setAttribute("aria-pressed", String(state.lang === "en"));
  }
  if (btnHi) {
    btnHi.classList.toggle("active", state.lang === "hi");
    btnHi.setAttribute("aria-pressed", String(state.lang === "hi"));
  }

  const dict = I18N[state.lang];
  const m = state.manifest;
  const rawVars = { ver: String(m.version ?? ""), date: String(m.release_date ?? ""), size: formatMB(m.size_bytes) };
  const htmlVars = { ver: escapeHtml(rawVars.ver), date: escapeHtml(rawVars.date), size: escapeHtml(rawVars.size) };
  const interpolateText = (str) =>
    str.replace(/\{(\w+)\}/g, (_, k) => (rawVars[k] !== undefined ? rawVars[k] : `{${k}}`));
  const interpolateHtml = (str) =>
    str.replace(/\{(\w+)\}/g, (_, k) => (htmlVars[k] !== undefined ? htmlVars[k] : `{${k}}`));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.hasAttribute("data-i18n-html")) return;
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = interpolateText(dict[key]);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = interpolateHtml(dict[key]);
  });

  document.querySelectorAll("[data-alt-en]").forEach((element) => {
    const alt = element.dataset[state.lang === "en" ? "altEn" : "altHi"];
    if (alt) element.alt = alt;
  });

  document.querySelectorAll("[data-aria-en]").forEach((element) => {
    const label = element.dataset[state.lang === "en" ? "ariaEn" : "ariaHi"];
    if (label) element.setAttribute("aria-label", label);
  });

  applyManifest();
  renderFeatures();
  renderShortcutStrip();
  renderShortcuts();
  renderChangelog();
  renderFaq();
}

function initShowcase() {
  const tabs = document.querySelectorAll(".showcase-tabs .sc-tab");
  const screens = document.querySelectorAll(".app-screen");
  const railItems = document.querySelectorAll(".app-rail .rail-item[data-rail]");

  const switchScreen = (name) => {
    tabs.forEach((t) => {
      const active = t.getAttribute("data-screen") === name;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
      t.setAttribute("tabindex", active ? "0" : "-1");
    });
    screens.forEach((sc) => {
      sc.classList.toggle("active", sc.id === `screen-${name}`);
    });
    railItems.forEach((r) => {
      r.classList.toggle("active", r.getAttribute("data-rail") === name);
    });
  };

  const tabList = Array.from(tabs);
  tabList.forEach((tab, index) => {
    tab.setAttribute("tabindex", tab.getAttribute("aria-selected") === "true" ? "0" : "-1");
    tab.addEventListener("click", () => switchScreen(tab.getAttribute("data-screen")));
    tab.addEventListener("keydown", (e) => {
      let nextIndex;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % tabList.length;
      else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabList.length) % tabList.length;
      else return;
      e.preventDefault();
      const nextTab = tabList[nextIndex];
      switchScreen(nextTab.getAttribute("data-screen"));
      nextTab.focus();
    });
  });
  railItems.forEach((r) => {
    r.addEventListener("click", () => switchScreen(r.getAttribute("data-rail")));
  });

  const input = document.getElementById("demo-fts-input");
  const latency = document.getElementById("demo-fts-latency");
  const rows = document.querySelectorAll("#demo-pos-rows .mini-row[data-sku]");
  if (input && rows.length) {
    input.addEventListener("input", () => {
      const t0 = performance.now();
      const q = input.value.trim().toLowerCase();
      rows.forEach((row) => {
        const hay = row.getAttribute("data-sku") || "";
        row.classList.toggle("is-hidden", Boolean(q) && !hay.includes(q));
      });
      const dt = Math.max(1.4, Math.min(11.9, (performance.now() - t0) + 2.6 + (q.length % 4) * 0.4));
      if (latency) latency.textContent = `${dt.toFixed(1)} ms`;
    });
  }
}

function initScreenshotGallery() {
  const screenDialog = document.getElementById("screen-dialog");
  const screenDialogImage = document.getElementById("screen-dialog-image");
  const screenDialogTitle = document.getElementById("screen-dialog-title");
  const screenDialogDescription = document.getElementById("screen-dialog-description");
  const screenDialogClose = document.getElementById("screen-dialog-close");
  if (!screenDialog || !screenDialogImage || !screenDialogTitle || !screenDialogDescription || !screenDialogClose) return;

  let lastScreenTrigger = null;
  document.querySelectorAll(".tour-screen-button").forEach((button) => {
    button.addEventListener("click", () => {
      const suffix = state.lang === "en" ? "En" : "Hi";
      const image = button.querySelector("img");
      lastScreenTrigger = button;
      screenDialogTitle.textContent = button.dataset[`title${suffix}`] || "";
      screenDialogDescription.textContent = button.dataset[`description${suffix}`] || "";
      if (image) {
        screenDialogImage.src = image.currentSrc || image.getAttribute("src") || "";
        screenDialogImage.alt = image.alt || "";
      }
      if (typeof screenDialog.showModal === "function") {
        screenDialog.showModal();
      } else {
        screenDialog.setAttribute("open", "");
      }
      screenDialogClose.focus();
    });
  });

  const closeDialog = () => {
    if (typeof screenDialog.close === "function") {
      screenDialog.close();
    } else {
      screenDialog.removeAttribute("open");
      if (lastScreenTrigger) lastScreenTrigger.focus();
    }
  };

  screenDialogClose.addEventListener("click", closeDialog);
  screenDialog.addEventListener("click", (event) => {
    const bounds = screenDialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      closeDialog();
    }
  });
  screenDialog.addEventListener("close", () => {
    if (lastScreenTrigger) lastScreenTrigger.focus();
  });
}

function initMobileNavAndScrollSpy() {
  const toggle = document.getElementById("nav-menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && nav.classList.contains("open")) {
        const firstLink = nav.querySelector("a[href]");
        if (!e.shiftKey && document.activeElement === toggle && firstLink) {
          e.preventDefault();
          firstLink.focus();
        } else if (e.shiftKey && document.activeElement === firstLink) {
          e.preventDefault();
          toggle.focus();
        }
      }
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initMobileQuickBar() {
  const bar = document.getElementById("mobile-quick-bar");
  const supportEl = document.getElementById("support");
  if (!bar || !supportEl) return;

  const focusableActions = Array.from(
    bar.querySelectorAll("a, button, input, select, textarea, [tabindex]")
  );
  const originalTabIndexes = new Map(
    focusableActions.map((action) => [action, action.getAttribute("tabindex")])
  );

  const setHidden = (hidden) => {
    const shouldHide = hidden && !bar.contains(document.activeElement);
    bar.classList.toggle("is-hidden", shouldHide);
    bar.setAttribute("aria-hidden", String(shouldHide));

    if (shouldHide) {
      bar.setAttribute("inert", "");
      focusableActions.forEach((action) => action.setAttribute("tabindex", "-1"));
    } else {
      bar.removeAttribute("inert");
      focusableActions.forEach((action) => {
        const originalTabIndex = originalTabIndexes.get(action);
        if (originalTabIndex === null) action.removeAttribute("tabindex");
        else action.setAttribute("tabindex", originalTabIndex);
      });
    }

    document.body.classList.toggle("has-quick-bar", !shouldHide);
  };

  const checkVisible = () => {
    const rect = supportEl.getBoundingClientRect();
    const inView = rect.top < window.innerHeight - 40 && rect.bottom > 40;
    setHidden(inView);
  };

  bar.addEventListener("focusout", () => window.requestAnimationFrame(checkVisible));
  checkVisible();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        setHidden(anyVisible);
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    io.observe(supportEl);
  } else {
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("resize", checkVisible, { passive: true });
  }
}

async function hydrateManifest() {
  for (const url of ["./version.json", "../version.json"]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.version && data.sha256 && isSafeReleaseUrl(data.download_url)) {
          state.manifest = { ...FALLBACK_MANIFEST, ...data };
          const statusEl = document.getElementById("manifest-status");
          if (statusEl) statusEl.textContent = "LIVE · version.json";
          break;
        }
      }
    } catch {
      // Clean fallback to embedded v4.4.0 manifest
    }
  }
  applyManifest();
  applyLanguage(state.lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const brandLogoImg = document.getElementById("brand-logo-img");
  if (brandLogoImg) {
    const showFallback = () => {
      brandLogoImg.style.display = "none";
      const fallbackEl = brandLogoImg.nextElementSibling;
      if (fallbackEl) fallbackEl.style.display = "inline-flex";
    };
    brandLogoImg.addEventListener("error", showFallback);
    if (brandLogoImg.complete && brandLogoImg.naturalWidth === 0) {
      showFallback();
    }
  }
  applyTheme(state.theme);
  applyManifest();
  applyLanguage(state.lang);
  initShowcase();
  initScreenshotGallery();
  initMobileNavAndScrollSpy();
  initMobileQuickBar();
  hydrateManifest();

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });
  }

  const langEn = document.getElementById("lang-en");
  const langHi = document.getElementById("lang-hi");
  if (langEn) langEn.addEventListener("click", () => applyLanguage("en"));
  if (langHi) langHi.addEventListener("click", () => applyLanguage("hi"));

  const filterTabs = Array.from(document.querySelectorAll("#shortcut-filters .filter-pill"));
  const activateFilter = (selectedTab) => {
    filterTabs.forEach((tab) => {
      const active = tab === selectedTab;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });
    state.cat = selectedTab.getAttribute("data-cat");
    renderShortcuts();
  };

  filterTabs.forEach((tab, index) => {
    tab.setAttribute("tabindex", tab.getAttribute("aria-selected") === "true" ? "0" : "-1");
    tab.addEventListener("click", () => activateFilter(tab));
    tab.addEventListener("keydown", (e) => {
      let nextIndex;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % filterTabs.length;
      else if (e.key === "ArrowLeft") nextIndex = (index - 1 + filterTabs.length) % filterTabs.length;
      else return;
      e.preventDefault();
      const nextTab = filterTabs[nextIndex];
      activateFilter(nextTab);
      nextTab.focus();
    });
  });

  const copySha = () => {
    copyText(state.manifest.sha256, "toast_sha");
    flashHeroShaPill();
  };

  const copyShaBtn = document.getElementById("copy-sha-btn");
  const heroShaPill = document.getElementById("hero-sha-pill");
  const manifestHashBox = document.getElementById("manifest-hash-box");
  if (copyShaBtn) copyShaBtn.addEventListener("click", copySha);
  if (heroShaPill) heroShaPill.addEventListener("click", copySha);
  if (manifestHashBox) {
    manifestHashBox.addEventListener("click", copySha);
    manifestHashBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        copySha();
      }
    });
  }

  const copyPs = () => {
    const cmd = `(Get-FileHash .\\ArthERP_Pro_Setup.exe -Algorithm SHA256).Hash.ToLower() -eq "${state.manifest.sha256}"`;
    copyText(cmd, "toast_ps");
  };
  const copyPs1 = document.getElementById("copy-ps-btn");
  const copyPs2 = document.getElementById("copy-ps-btn-2");
  if (copyPs1) copyPs1.addEventListener("click", copyPs);
  if (copyPs2) copyPs2.addEventListener("click", copyPs);

  const copyPhone = document.getElementById("copy-phone-btn");
  const copyEmail = document.getElementById("copy-email-btn");
  if (copyPhone) copyPhone.addEventListener("click", () => copyText("+91-9839700750", "toast_phone"));
  if (copyEmail) copyEmail.addEventListener("click", () => copyText("support.arthinfo@gmail.com", "toast_email"));
});
