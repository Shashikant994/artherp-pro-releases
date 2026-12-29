(() => {
  const $ = (s) => document.querySelector(s);
  const ALLOWED_PREFIX = "https://github.com/Shashikant994/artherp-pro-releases/";
  const ALLOWED_RAW_PREFIX = "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/";
  const SHA256_RE = /^[0-9a-f]{64}$/i;
  const SEMVER_RE = /^\d+\.\d+\.\d+$/;

  let manifest = null;
  let manifestFailed = false;
  let currentLang = document.documentElement.dataset.lang === "hi" ? "hi" : "en";

  const I18N = {
    en: {
      skip: "Skip to content",
      nav_why: "Overview",
      nav_caps: "Capabilities",
      nav_specs: "Specs",
      nav_screens: "Screenshots",
      nav_release: "Download & Verify",
      nav_changelog: "Changelog",
      nav_guides: "Guides",
      nav_cta: "Get installer",
      hero_title: "Offline-first Windows ERP for billing, stock and GST.",
      hero_lead: "ArthERP Pro keeps fast counter billing, multi-godown inventory, GST returns and encrypted backups running locally on your PC — paired with Arth License Issuer for Ed25519 licensing and AMC upgrades.",
      hero_screens: "View product screens",
      meta_os_k: "OS:",
      meta_os_v: "Windows 10 / 11 (64-bit)",
      meta_db_k: "Database:",
      meta_db_v: "Embedded SQLite WAL",
      meta_amc_k: "Suite:",
      meta_amc_v: "ArthERP Pro + Arth License Issuer",
      preview_title: "ARTHERP PRO · BUSINESS OVERVIEW",
      preview_badge: "7-DAY DEMO",
      why_kicker: "WHY ARTHERP PRO",
      why_title: "Practical desktop software for Indian counters.",
      why_lead: "Designed for daily reliability without separate database servers, browser lag or mandatory cloud subscriptions.",
      why1_k: "01 / LOCAL DATA OWNERSHIP",
      why1_t: "Runs locally with SQLite WAL",
      why1_d: "All bills, stock ledgers and GST records stay on your Windows drive with crash-safe SQLite WAL journaling — zero external database server needed.",
      why2_k: "02 / COUNTER ERGONOMICS",
      why2_t: "Built for mouse-free billing",
      why2_d: "Consistent F1–F12 shortcuts, Ctrl+K quick jump, 50,000+ SKU instant FTS5 lookup, non-blocking Undo toasts and unsaved-cart protection.",
      why3_k: "03 / TWO-SOFTWARE AMC SUITE",
      why3_t: "Verified licensing & clean Settings",
      why3_d: "ArthERP Pro pairs cleanly with publisher-side Arth License Issuer for offline Ed25519 keys, backed by a streamlined 5-tab F10 Settings workspace.",
      cap_kicker: "CORE CAPABILITIES",
      cap_title: "Six modules covering everyday operations.",
      cap_lead: "Every workflow shares one local SQLite database and standard Indian DD/MM/YYYY and ₹ grouping formats.",
      c1_k: "01 / FAST POS (F2)",
      c1_t: "POS Billing & Counter Flow",
      c1_d: "Keyboard-first F1–F12 navigation, Ctrl+K Command Palette, Undo toast when removing cart lines, unsaved-cart exit guard, dual discounts and 10+1/5+1 schemes.",
      c1_f: "F2 POS · F12 Quick Print",
      c2_k: "02 / INVENTORY (F3)",
      c2_t: "Inventory & Multi-Godown",
      c2_d: "Virtual table supporting 50,000+ SKUs with sub-20ms FTS5 search, HSN/SAC picker, stock valuation, plus optional Main + up to 2 godowns with transfers.",
      c2_f: "F3 Inventory · FTS5 Lookup",
      c3_k: "03 / GST & ACCOUNTING (F5 / F6)",
      c3_t: "GST Returns & Double-Entry Books",
      c3_d: "Exact Decimal (ROUND_HALF_UP) tax math, canonical GSTIN validation, GSTR-1/GSTR-3B summaries, GSTR-2B reconciliation, Khata aging, Trial Balance, P&L and Balance Sheet.",
      c3_f: "F4 Khata · F5 GST · F6 Reports",
      c4_k: "04 / WHOLESALE & DISPATCH",
      c4_t: "Bulk UOM & Dispatch Billing",
      c4_d: "Dual-UOM conversion (MT to 50kg Bag), Vehicle No. and Delivery Site fields, Freight and Hamali totals on bills, purchase inward FIFO and party credit-limit warnings.",
      c4_f: "F2 Dispatch · F7 Purchases",
      c5_k: "05 / BACKUP & SECURITY (F10)",
      c5_t: "AES-256 Backup & Access Control",
      c5_d: "Encrypted .arthbak snapshots with OneDrive auto-backup, PBKDF2 salted PINs, Owner/Cashier RBAC, Ed25519 license verification and focused 5-tab F10 Settings.",
      c5_f: "F10 5-Tab Settings",
      c6_k: "06 / DOCUMENTS & PRINTING (F8)",
      c6_t: "Invoices, Cheques & UPI QR",
      c6_d: "Tax Invoices, Cash Memos, Challans and CTS-2010 cheques with exact-amount NPCI UPI payment QR codes across 80mm/58mm thermal and A4/A5 laser templates.",
      c6_f: "F8 Reprint · F11 2nd Display",
      spec_kicker: "TECHNICAL SPECIFICATIONS",
      spec_title: "System details and standards.",
      spec_lead: "Engineered for predictable performance on standard retail counter PCs.",
      sp1_k: "Platform & Runtime",
      sp1_v: "Windows 10 / 11 (64-bit), per-user local install, offline-first desktop binary (no external server required)",
      sp2_k: "Database & Capacity",
      sp2_v: "Embedded SQLite WAL with FTS5 full-text search tested across 50,000+ SKUs and additive versioned migrations",
      sp3_k: "Financial & GST Engine",
      sp3_v: "Integer-paise ledgers, Decimal ROUND_HALF_UP GST math, canonical Mod-36 GSTIN validation, Indian DD/MM/YYYY dates & ₹ formatting",
      sp4_k: "Security & Backups",
      sp4_v: "AES-256-GCM .arthbak snapshots (local + OneDrive auto-sync), PBKDF2-SHA256 PINs, Owner/Cashier RBAC & fail-closed SHA-256 updater",
      sp5_k: "Licensing & AMC Model",
      sp5_v: "2-software suite: ArthERP Pro (client installer, public key only) + Arth License Issuer (publisher-side Ed25519 signing)",
      sp6_k: "Printing & Hardware",
      sp6_v: "80mm / 58mm thermal receipts, A4 & A5 Portrait PDF/print templates, CTS-2010 bank cheques, dynamic NPCI UPI QR & F11 2nd display",
      scr_kicker: "PRODUCT SCREENSHOTS",
      scr_title: "Inside the 7-Day Demo build.",
      scr_lead: "Captured directly from ArthERP Pro with synthetic sample shop data. Click any screen to enlarge.",
      sc1_t: "Executive overview",
      sc2_t: "POS billing counter",
      sc3_t: "Inventory & FTS5 items",
      sc4_t: "GST statutory center",
      sc5_t: "Past bills & reprint",
      sc6_t: "AES-256 Backup & Security",
      sc7_t: "Optional multi-godown",
      sc8_t: "Bulk & dispatch POS",
      sc9_t: "A5 Cash Memo & UPI QR",
      rel_kicker: "OFFICIAL DOWNLOAD · RUNTIME MANIFEST",
      rel_title: "Download & verify installer.",
      rel_lead: "All version numbers, byte counts and SHA-256 checksums on this page load live from version.json. Always verify the digest after downloading.",
      rel_plat_k: "Platform",
      rel_plat_v: "Windows 10 / 11 · 64-bit",
      rel_chan_k: "Channel",
      man_kicker: "RELEASE INTEGRITY",
      man_title: "Published Manifest",
      lbl_version: "Version",
      lbl_date: "Release Date",
      lbl_size: "Exact Size",
      lbl_upgrade: "Min Upgrade",
      sha_verified: "PUBLISHED DIGEST",
      ps_prefix: "PowerShell SHA-256:",
      man_unavail: "Release checksum and installer link are currently unavailable.",
      btn_copy_sha: "Copy SHA-256",
      btn_copy_ps: "Copy PowerShell Verify",
      chg_kicker: "RELEASE HISTORY",
      chg_title: "Changelog timeline.",
      chg_lead: "Loaded directly from the live release manifest.",
      chg_loading: "Loading release timeline…",
      gd_kicker: "DOCUMENTATION & PDFs",
      gd_title: "Printable setup & counter guides.",
      gd_lead: "Self-contained PDF manuals for installation, staff training and counter shortcuts.",
      g1_k: "01 / INSTALL",
      g1_t: "Installation Guide",
      g1_d: "Windows requirements, SHA-256 verification and safe in-place upgrades.",
      g2_k: "02 / HANDBOOK",
      g2_t: "Client Quick Start",
      g2_d: "Daily counter workflow, NPCI UPI QR, backup recovery and licensing.",
      g3_k: "03 / COUNTER",
      g3_t: "POS Shortcuts Card",
      g3_d: "One-page F1–F12 reference sheet built for lamination at the billing desk.",
      sup_kicker: "SUPPORT & LICENSING",
      sup_title: "Contact Arth Info Solutions.",
      sup_lead: "For installation help, Ed25519 license activation via Arth License Issuer or AMC inquiries, include your installed version and a brief note.",
      sup_wa: "WhatsApp Support (+91-9839700750)",
      back_top: "Back to top ↑",
      foot_copy: "© 2026 Arth Info Solutions. All rights reserved.",
      foot_note: "Official release portal · Windows desktop ERP",
      dyn_latest_badge: "Latest",
      dyn_timeline_empty: "Release history is unavailable.",
      dyn_hero_chip_loading: "Loading latest release…",
      dyn_hero_chip_unavail: "Release metadata unavailable",
      dyn_hero_cta_unavail: "Release unavailable",
      dyn_channel_unavail: "Unavailable",
      dyn_dl_unavail: "Installer unavailable",
      dyn_dl_note_unavail: "Unable to load live release metadata from version.json.",
      dyn_unavail: "Unavailable",
      dyn_live_ok: "LIVE · VERSION.JSON",
      dyn_live_bad: "UNAVAILABLE",
      dyn_status_ok: "Live manifest loaded successfully. Verify the installer checksum before installation.",
      dyn_status_bad: "Release manifest is currently unavailable. Refresh the page or retry shortly.",
      dyn_copied: "Copied ✓",
      dyn_copied_sha: "SHA-256 checksum copied to clipboard.",
      dyn_copied_ps: "PowerShell SHA-256 verification command copied to clipboard.",
      dyn_theme_dark: "Dark",
      dyn_theme_light: "Light",
      dyn_theme_to_dark: "Switch to dark theme",
      dyn_theme_to_light: "Switch to light theme",
      dyn_close_preview: "Close preview"
    },
    hi: {
      skip: "मुख्य सामग्री पर जाएँ",
      nav_why: "परिचय",
      nav_caps: "क्षमताएँ",
      nav_specs: "तकनीकी विवरण",
      nav_screens: "स्क्रीनशॉट",
      nav_release: "डाउनलोड व सत्यापन",
      nav_changelog: "बदलाव इतिहास",
      nav_guides: "गाइड",
      nav_cta: "इंस्टॉलर डाउनलोड",
      hero_title: "बिलिंग, स्टॉक और GST के लिए ऑफलाइन Windows ERP।",
      hero_lead: "ArthERP Pro आपके कंप्यूटर पर तेज़ काउंटर बिलिंग, मल्टी-गोदाम इन्वेंटरी, GST रिटर्न और एन्क्रिप्टेड बैकअप को स्थानीय रूप से चलाता है — Ed25519 लाइसेंसिंग व AMC अपग्रेड के लिए Arth License Issuer के साथ।",
      hero_screens: "प्रोडक्ट स्क्रीन देखें",
      meta_os_k: "सिस्टम:",
      meta_os_v: "Windows 10 / 11 (64-bit)",
      meta_db_k: "डेटाबेस:",
      meta_db_v: "एम्बेडेड SQLite WAL",
      meta_amc_k: "सूट:",
      meta_amc_v: "ArthERP Pro + Arth License Issuer",
      preview_title: "ARTHERP PRO · बिज़नेस ओवरव्यू",
      preview_badge: "7-दिन डेमो",
      why_kicker: "ARTHERP PRO क्यों चुनें",
      why_title: "भारतीय दुकानों और काउंटरों के लिए विश्वसनीय डेस्कटॉप सॉफ्टवेयर।",
      why_lead: "बिना अलग डेटाबेस सर्वर, ब्राउज़र धीमेपन या अनिवार्य क्लाउड सब्सक्रिप्शन के दैनिक कार्य के लिए निर्मित।",
      why1_k: "01 / डेटा पर आपका नियंत्रण",
      why1_t: "SQLite WAL के साथ ऑफलाइन संचालन",
      why1_d: "सभी बिल, स्टॉक लेजर और GST रिकॉर्ड क्रैश-सुरक्षित SQLite WAL जर्नलिंग के साथ आपके Windows पीसी पर ही सुरक्षित रहते हैं।",
      why2_k: "02 / तेज़ काउंटर उपयोगिता",
      why2_t: "माउस-मुक्त तेज़ बिलिंग के लिए तैयार",
      why2_d: "समान F1–F12 शॉर्टकट्स, Ctrl+K क्विक जंप, 50,000+ SKU पर तुरंत FTS5 खोज, नॉन-ब्लॉकिंग Undo टोस्ट और अधूरा बिल बंद करने से पहले चेतावनी।",
      why3_k: "03 / 2-सॉफ्टवेयर AMC मॉडल",
      why3_t: "सत्यापित लाइसेंसिंग व सरल सेटिंग्स",
      why3_d: "ArthERP Pro पब्लिशर-साइड Arth License Issuer की ऑफलाइन Ed25519 कुंजी के साथ जुड़ता है और स्वच्छ 5-टैब F10 सेटिंग्स देता है।",
      cap_kicker: "मुख्य क्षमताएँ",
      cap_title: "दैनिक व्यापार संचालन के छह प्रमुख मॉड्यूल।",
      cap_lead: "हर कार्यप्रवाह एक ही स्थानीय SQLite डेटाबेस और मानक भारतीय DD/MM/YYYY तथा ₹ प्रारूप का पालन करता है।",
      c1_k: "01 / तेज़ POS (F2)",
      c1_t: "POS बिलिंग व काउंटर फ्लो",
      c1_d: "कीबोर्ड-प्रथम F1–F12 नेविगेशन, Ctrl+K कमांड पैलेट, आइटम हटाने पर Undo टोस्ट, अधूरा बिल सुरक्षा गार्ड, ड्यूल डिस्काउंट और 10+1/5+1 स्कीम।",
      c1_f: "F2 POS · F12 त्वरित प्रिंट",
      c2_k: "02 / इन्वेंटरी (F3)",
      c2_t: "इन्वेंटरी व मल्टी-गोदाम प्रबंधन",
      c2_d: "20ms से कम समय में FTS5 खोज के साथ 50,000+ SKUs के लिए वर्चुअल तालिका, HSN/SAC पिकर, स्टॉक मूल्यांकन और मुख्य + 2 वैकल्पिक गोदाम ट्रांसफर।",
      c2_f: "F3 इन्वेंटरी · FTS5 खोज",
      c3_k: "03 / GST व लेखा (F5 / F6)",
      c3_t: "GST रिटर्न व डबल-एंट्री खाते",
      c3_d: "सटीक Decimal (ROUND_HALF_UP) टैक्स गणना, मानक GSTIN जांच, GSTR-1/GSTR-3B सारांश, GSTR-2B मिलान, खाता एजिंग, ट्रायल बैलेंस, P&L और बैलेंस शीट।",
      c3_f: "F4 खाता · F5 GST · F6 रिपोर्ट्स",
      c4_k: "04 / थोक व डिस्पैच",
      c4_t: "थोक UOM और डिस्पैच बिलिंग",
      c4_d: "ड्यूल-UOM रूपांतरण (MT से 50kg बैग), वाहन नंबर और डिलीवरी स्थल, बिल पर भाड़ा/हमाली, परचेज़ इनवर्ड FIFO और ग्राहक क्रेडिट-लिमिट अलर्ट।",
      c4_f: "F2 डिस्पैच · F7 परचेज़",
      c5_k: "05 / बैकअप व सुरक्षा (F10)",
      c5_t: "AES-256 बैकअप व एक्सेस कंट्रोल",
      c5_d: "OneDrive ऑटो-बैकअप सहित एन्क्रिप्टेड .arthbak स्नैपशॉट, PBKDF2 सॉल्टेड PIN, Owner/Cashier RBAC, Ed25519 लाइसेंस सत्यापन और स्पष्ट 5-टैब F10 सेटिंग्स।",
      c5_f: "F10 5-टैब सेटिंग्स",
      c6_k: "06 / दस्तावेज़ व प्रिंटिंग (F8)",
      c6_t: "इनवॉइस, चेक व UPI QR प्रिंट",
      c6_d: "80mm/58mm थर्मल और A4/A5 लेज़र टेम्प्लेट्स पर टैक्स इनवॉइस, कैश मेमो, चालान, CTS-2010 बैंक चेक तथा सटीक राशि वाला NPCI UPI भुगतान QR।",
      c6_f: "F8 रीप्रिंट · F11 दूसरा डिस्प्ले",
      spec_kicker: "तकनीकी विवरण",
      spec_title: "सिस्टम विनिर्देश और मानक।",
      spec_lead: "सामान्य रिटेल काउंटर कंप्यूटर पर स्थिर और तेज़ कार्यक्षमता के लिए निर्मित।",
      sp1_k: "प्लेटफॉर्म व रनटाइम",
      sp1_v: "Windows 10 / 11 (64-bit), प्रति-यूज़र स्थानीय इंस्टॉल, ऑफलाइन-फर्स्ट डेस्कटॉप सॉफ्टवेयर (कोई अलग सर्वर आवश्यक नहीं)",
      sp2_k: "डेटाबेस व क्षमता",
      sp2_v: "FTS5 फुल-टेक्स्ट सर्च के साथ एम्बेडेड SQLite WAL, 50,000+ SKUs और सुरक्षित माइग्रेशन के लिए परीक्षित",
      sp3_k: "वित्तीय व GST इंजन",
      sp3_v: "पूर्णांक-पैसे लेजर, Decimal ROUND_HALF_UP टैक्स गणना, Mod-36 GSTIN जांच, भारतीय DD/MM/YYYY दिनांक व ₹ प्रारूप",
      sp4_k: "सुरक्षा व रिकवरी",
      sp4_v: "AES-256-GCM .arthbak बैकअप (लोकल + OneDrive ऑटो-सिंक), PBKDF2-SHA256 PIN, Owner/Cashier RBAC व SHA-256 अपडेटर",
      sp5_k: "लाइसेंसिंग व AMC मॉडल",
      sp5_v: "2-सॉफ्टवेयर सूट: ArthERP Pro (क्लाइंट इंस्टॉलर, केवल पब्लिक की) + Arth License Issuer (पब्लिशर-साइड Ed25519 हस्ताक्षर)",
      sp6_k: "प्रिंटिंग व हार्डवेयर",
      sp6_v: "80mm / 58mm थर्मल रसीद, A4 व A5 पोर्ट्रेट PDF/प्रिंट, CTS-2010 चेक प्रिंटिंग, डायनामिक NPCI UPI QR और F11 कस्टमर स्क्रीन",
      scr_kicker: "प्रोडक्ट स्क्रीनशॉट",
      scr_title: "7-दिन डेमो बिल्ड की झलक।",
      scr_lead: "नमूना दुकान डेटा के साथ लाइव ArthERP Pro से लिए गए स्क्रीनशॉट। बड़ा देखने के लिए किसी भी स्क्रीन पर क्लिक करें।",
      sc1_t: "एग्जीक्यूटिव ओवरव्यू",
      sc2_t: "POS बिलिंग काउंटर",
      sc3_t: "इन्वेंटरी व FTS5 आइटम",
      sc4_t: "GST स्टैच्यूटरी सेंटर",
      sc5_t: "पुराने बिल व रीप्रिंट",
      sc6_t: "AES-256 बैकअप व सुरक्षा",
      sc7_t: "वैकल्पिक मल्टी-गोदाम",
      sc8_t: "थोक व डिस्पैच POS",
      sc9_t: "A5 कैश मेमो व UPI QR",
      rel_kicker: "आधिकारिक डाउनलोड · लाइव मैनिफेस्ट",
      rel_title: "इंस्टॉलर डाउनलोड व सत्यापित करें।",
      rel_lead: "इस पृष्ठ पर सभी संस्करण संख्या, फ़ाइल आकार और SHA-256 चेकसम सीधे version.json से लोड होते हैं। इंस्टॉल करने से पहले डाइजेस्ट अवश्य मिलाएँ।",
      rel_plat_k: "प्लेटफॉर्म",
      rel_plat_v: "Windows 10 / 11 · 64-bit",
      rel_chan_k: "चैनल",
      man_kicker: "रिलीज़ अखंडता",
      man_title: "प्रकाशित मैनिफेस्ट",
      lbl_version: "संस्करण",
      lbl_date: "रिलीज़ तिथि",
      lbl_size: "सटीक आकार",
      lbl_upgrade: "न्यूनतम अपग्रेड",
      sha_verified: "प्रकाशित डाइजेस्ट",
      ps_prefix: "PowerShell SHA-256:",
      man_unavail: "रिलीज़ चेकसम और इंस्टॉलर लिंक अभी उपलब्ध नहीं हैं।",
      btn_copy_sha: "SHA-256 कॉपी करें",
      btn_copy_ps: "PowerShell कमांड कॉपी करें",
      chg_kicker: "रिलीज़ इतिहास",
      chg_title: "चेंजलॉग टाइमलाइन।",
      chg_lead: "लाइव रिलीज़ मैनिफेस्ट से सीधे लोड किया गया।",
      chg_loading: "रिलीज़ इतिहास लोड हो रहा है…",
      gd_kicker: "दस्तावेज़ व PDF गाइड",
      gd_title: "प्रिंट करने योग्य सेटअप व काउंटर गाइड।",
      gd_lead: "इंस्टॉलेशन, स्टाफ प्रशिक्षण और काउंटर शॉर्टकट्स के लिए संपूर्ण PDF पुस्तिकाएँ।",
      g1_k: "01 / इंस्टॉल",
      g1_t: "इंस्टॉलेशन गाइड",
      g1_d: "Windows आवश्यकताएँ, SHA-256 जांच और सुरक्षित अपग्रेड चरण।",
      g2_k: "02 / हैंडबुक",
      g2_t: "क्लाइंट क्विक स्टार्ट",
      g2_d: "दैनिक बिलिंग कार्य, NPCI UPI QR, बैकअप रिस्टोर और लाइसेंसिंग।",
      g3_k: "03 / काउंटर",
      g3_t: "POS शॉर्टकट्स कार्ड",
      g3_d: "बिलिंग डेस्क के पास लेमिनेट करके रखने के लिए 1-पृष्ठ F1–F12 चार्ट।",
      sup_kicker: "सहायता व लाइसेंसिंग",
      sup_title: "Arth Info Solutions से संपर्क करें।",
      sup_lead: "इंस्टॉलेशन सहायता, Arth License Issuer द्वारा Ed25519 लाइसेंस सक्रियण या AMC पूछताछ के लिए अपना संस्करण और संक्षिप्त विवरण साझा करें।",
      sup_wa: "WhatsApp सहायता (+91-9839700750)",
      back_top: "ऊपर जाएँ ↑",
      foot_copy: "© 2026 Arth Info Solutions. सर्वाधिकार सुरक्षित।",
      foot_note: "आधिकारिक रिलीज़ पोर्टल · Windows डेस्कटॉप ERP",
      dyn_latest_badge: "नवीनतम",
      dyn_timeline_empty: "रिलीज़ इतिहास उपलब्ध नहीं है।",
      dyn_hero_chip_loading: "नवीनतम रिलीज़ लोड हो रही है…",
      dyn_hero_chip_unavail: "रिलीज़ जानकारी उपलब्ध नहीं है",
      dyn_hero_cta_unavail: "रिलीज़ अनुपलब्ध",
      dyn_channel_unavail: "अनुपलब्ध",
      dyn_dl_unavail: "इंस्टॉलर अनुपलब्ध",
      dyn_dl_note_unavail: "version.json से लाइव रिलीज़ जानकारी लोड नहीं हो सकी।",
      dyn_unavail: "अनुपलब्ध",
      dyn_live_ok: "लाइव · VERSION.JSON",
      dyn_live_bad: "अनुपलब्ध",
      dyn_status_ok: "लाइव मैनिफेस्ट लोड हो गया है। इंस्टॉल करने से पहले चेकसम अवश्य सत्यापित करें।",
      dyn_status_bad: "रिलीज़ मैनिफेस्ट अभी उपलब्ध नहीं है। कृपया पृष्ठ रिफ्रेश करें या कुछ देर बाद प्रयास करें।",
      dyn_copied: "कॉपी हो गया ✓",
      dyn_copied_sha: "SHA-256 चेकसम क्लिपबोर्ड पर कॉपी हो गया।",
      dyn_copied_ps: "PowerShell सत्यापन कमांड क्लिपबोर्ड पर कॉपी हो गया।",
      dyn_theme_dark: "डार्क",
      dyn_theme_light: "लाइट",
      dyn_theme_to_dark: "डार्क थीम चुनें",
      dyn_theme_to_light: "लाइट थीम चुनें",
      dyn_close_preview: "प्रीव्यू बंद करें"
    }
  };

  const t = (key) => {
    const pack = I18N[currentLang] || I18N.en;
    return pack[key] || I18N.en[key] || "";
  };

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
      p.textContent = t("dyn_timeline_empty");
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
        badge.textContent = t("dyn_latest_badge");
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
    manifestFailed = true;
    if ($("#brand-ver")) $("#brand-ver").hidden = true;
    if ($("#hero-chip-label")) $("#hero-chip-label").textContent = t("dyn_hero_chip_unavail");
    if ($("#hero-cta-label")) $("#hero-cta-label").textContent = t("dyn_hero_cta_unavail");
    if ($("#release-channel")) $("#release-channel").textContent = t("dyn_channel_unavail");
    if ($("#download-label")) $("#download-label").textContent = t("dyn_dl_unavail");
    if ($("#download-note")) $("#download-note").textContent = t("dyn_dl_note_unavail");
    const dl = $("#download-btn");
    if (dl) {
      dl.setAttribute("href", "#release");
      dl.setAttribute("aria-disabled", "true");
    }
    if ($("#m-version")) $("#m-version").textContent = t("dyn_unavail");
    if ($("#m-date")) $("#m-date").textContent = t("dyn_unavail");
    if ($("#m-bytes")) $("#m-bytes").textContent = t("dyn_unavail");
    if ($("#m-upgrade")) $("#m-upgrade").textContent = t("dyn_unavail");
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
    if ($("#manifest-live-label")) $("#manifest-live-label").textContent = t("dyn_live_bad");
    if ($("#support-policy")) $("#support-policy").textContent = "";
    if ($("#manifest-status")) $("#manifest-status").textContent = t("dyn_status_bad");
    renderTimeline(null);
  };

  const applyManifest = (d) => {
    manifest = d;
    manifestFailed = false;
    const sizeText = fmtMB(d.size_bytes);
    const shaLower = String(d.sha256).trim().toLowerCase();

    if ($("#brand-ver")) {
      $("#brand-ver").textContent = `v${d.version}`;
      $("#brand-ver").hidden = false;
    }
    if ($("#hero-chip-label")) {
      $("#hero-chip-label").textContent =
        currentLang === "hi"
          ? `संस्करण v${d.version} · ${d.release_date}`
          : `Release v${d.version} · ${d.release_date}`;
    }
    if ($("#hero-cta-label")) {
      $("#hero-cta-label").textContent =
        currentLang === "hi"
          ? `संस्करण v${d.version} डाउनलोड करें`
          : `Download v${d.version}`;
    }
    if ($("#release-channel")) {
      $("#release-channel").textContent =
        currentLang === "hi" ? `स्थिर · v${d.version}` : `Stable · v${d.version}`;
    }
    const dl = $("#download-btn");
    if (dl) {
      dl.setAttribute("href", String(d.download_url).trim());
      dl.removeAttribute("aria-disabled");
    }
    if ($("#download-label")) {
      $("#download-label").textContent =
        currentLang === "hi"
          ? `Windows इंस्टॉलर डाउनलोड करें · v${d.version} · ${sizeText}`
          : `Download Windows installer · v${d.version} · ${sizeText}`;
    }
    if ($("#download-note")) {
      $("#download-note").textContent =
        currentLang === "hi"
          ? `आधिकारिक इंस्टॉलर · ${sizeText} · रिलीज़ तिथि ${d.release_date}`
          : `Official installer · ${sizeText} · Released ${d.release_date}`;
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
    if ($("#manifest-live-label")) $("#manifest-live-label").textContent = t("dyn_live_ok");
    if ($("#support-policy")) $("#support-policy").textContent = extractSupportPolicy(d);
    if ($("#manifest-status")) $("#manifest-status").textContent = t("dyn_status_ok");
    renderTimeline(d.changelog);
  };

  const syncThemeUI = (themeName) => {
    const isDark = themeName === "dark";
    const themeBtn = $("#theme");
    const themeLabel = $("#theme-label");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? t("dyn_theme_to_light") : t("dyn_theme_to_dark"));
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? t("dyn_theme_light") : t("dyn_theme_dark");
    }
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#0B1120" : "#FFFFFF");
    }
  };

  const applyLanguage = (lang) => {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;
    try {
      localStorage.setItem("arth-lang", currentLang);
    } catch {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      const val = t(key);
      if (val) el.setAttribute("data-title", val);
    });

    const lbClose = $("#lightbox-close");
    if (lbClose) lbClose.setAttribute("aria-label", t("dyn_close_preview"));

    const enBtn = $("#lang-en");
    const hiBtn = $("#lang-hi");
    if (enBtn) enBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    if (hiBtn) hiBtn.setAttribute("aria-pressed", String(currentLang === "hi"));

    syncThemeUI(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

    if (manifest) {
      applyManifest(manifest);
    } else if (manifestFailed) {
      applyUnavailableState();
    } else if ($("#hero-chip-label")) {
      $("#hero-chip-label").textContent = t("dyn_hero_chip_loading");
    }
  };

  applyLanguage(currentLang);

  $("#lang-en")?.addEventListener("click", () => applyLanguage("en"));
  $("#lang-hi")?.addEventListener("click", () => applyLanguage("hi"));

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
    btn.textContent = t("dyn_copied");
    const status = $("#manifest-status");
    if (status && statusMsg) status.textContent = statusMsg;
    setTimeout(() => {
      btn.classList.remove("is-copied");
      const i18nKey = btn.getAttribute("data-i18n");
      btn.textContent = i18nKey ? t(i18nKey) : old;
    }, 1700);
  }

  $("#copy-sha")?.addEventListener("click", () => {
    if (manifest) {
      copy(String(manifest.sha256).trim().toLowerCase(), $("#copy-sha"), t("dyn_copied_sha"));
    }
  });

  $("#copy-ps")?.addEventListener("click", () => {
    if (manifest) {
      const sha = String(manifest.sha256).trim().toLowerCase();
      const exeName = String(manifest.download_url).trim().split("/").pop() || "setup.exe";
      copy(
        `(Get-FileHash "$env:USERPROFILE\\Downloads\\${exeName}" -Algorithm SHA256).Hash.ToLower() -eq "${sha}"`,
        $("#copy-ps"),
        t("dyn_copied_ps")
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
        status.textContent =
          currentLang === "hi"
            ? `GitHub Releases से ArthERP Pro v${manifest.version} डाउनलोड प्रारंभ हो रहा है…`
            : `Starting ArthERP Pro v${manifest.version} download from GitHub Releases…`;
      }
    });
  }

  $("#theme")?.addEventListener("click", () => {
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
      $("#lightbox-image").alt = btn.dataset.title || "";
      $("#lightbox-title").textContent = btn.dataset.title || "";
      dlg.showModal();
    })
  );
  $("#lightbox-close")?.addEventListener("click", () => dlg.close());
  dlg?.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
})();
