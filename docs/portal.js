(() => {
  const $ = (s) => document.querySelector(s);
  const ALLOWED_PREFIX = "https://github.com/Shashikant994/artherp-pro-releases/";
  const ALLOWED_RAW_PREFIX = "https://raw.githubusercontent.com/Shashikant994/artherp-pro-releases/";
  const SHA256_RE = /^[0-9a-f]{64}$/i;
  const SEMVER_RE = /^\d+\.\d+\.\d+$/;

  let manifest = null;
  let manifestFailed = false;
  let currentLang = document.documentElement.dataset.lang === "hi" ? "hi" : "en";
  let currentSpot = "pos";

  const SPOTLIGHT_DATA = {
    pos: {
      img: "./assets/screenshots/02-billing-pos.png",
      alt: "ArthERP Pro POS Billing Counter screen",
      chips: ["F2", "Ctrl+K", "F12"],
      en: {
        title: "Fast counter billing without touching the mouse",
        points: [
          "Keyboard-first F1–F12 navigation and Ctrl+K Command Palette jump directly to any screen.",
          "Sub-20ms FTS5 item lookup, dual discounts, 10+1/5+1 schemes and non-blocking Undo toast on line removal.",
          "Autosaved POS drafts and an unsaved-cart guard on exit protect counter bills during power cuts."
        ]
      },
      hi: {
        title: "बिना माउस छुए तेज़ काउंटर बिलिंग",
        points: [
          "कीबोर्ड-प्रथम F1–F12 नेविगेशन और Ctrl+K कमांड पैलेट सीधे किसी भी स्क्रीन पर ले जाता है।",
          "20ms से कम FTS5 खोज, ड्यूल डिस्काउंट, 10+1/5+1 स्कीम और आइटम हटाने पर नॉन-ब्लॉकिंग Undo टोस्ट।",
          "ऑटोसेव POS ड्राफ्ट और बंद करने से पहले अनसेव्ड-कार्ट चेतावनी बिजली जाने पर भी बिल सुरक्षित रखती है।"
        ]
      }
    },
    inv: {
      img: "./assets/screenshots/03-inventory.png",
      alt: "ArthERP Pro Inventory and 50,000+ SKU catalog screen",
      chips: ["F3", "50,000+ SKUs", "FTS5"],
      en: {
        title: "Real-time catalog clarity across main store and godowns",
        points: [
          "Virtual inventory grid tested on 50,000+ SKUs with instant FTS5 search by name, SKU, barcode or HSN/SAC.",
          "Purchase vs retail vs wholesale valuation alongside MRP and GST slab visibility on every item row.",
          "Optional Main Shop plus up to 2 godowns with controlled inter-godown stock transfers and dual-UOM dispatch."
        ]
      },
      hi: {
        title: "मुख्य स्टोर और गोदामों में स्टॉक का स्पष्ट नियंत्रण",
        points: [
          "50,000+ SKUs के लिए परीक्षित वर्चुअल तालिका — नाम, SKU, बारकोड या HSN/SAC द्वारा तुरंत FTS5 खोज।",
          "प्रत्येक आइटम पंक्ति पर खरीद मूल्य, रिटेल/थोक दर, MRP और GST स्लैब का सीधा दृश्य।",
          "वैकल्पिक मुख्य दुकान + 2 गोदामों के बीच स्टॉक ट्रांसफर और ड्यूल-UOM थोक डिस्पैच।"
        ]
      }
    },
    gst: {
      img: "./assets/screenshots/04-gst-center.png",
      alt: "ArthERP Pro GST Statutory Center screen",
      chips: ["F5 / F6", "Decimal", "GSTR-1/3B"],
      en: {
        title: "Exact Decimal GST returns and balanced accounting books",
        points: [
          "Integer-paise ledgers and Decimal (ROUND_HALF_UP) math eliminate rounding drift across invoices and returns.",
          "Canonical GSTIN validation, GSTR-1 and GSTR-3B summaries, plus automated GSTR-2B purchase reconciliation.",
          "Live Khata aging (>15 / >30 days), Daybook, Trial Balance, P&L and Balance Sheet from one local database."
        ]
      },
      hi: {
        title: "सटीक Decimal GST रिटर्न और संतुलित लेखा पुस्तकें",
        points: [
          "पूर्णांक-पैसे लेजर और Decimal (ROUND_HALF_UP) गणना बिल व रिटर्न के बीच राउंडिंग अंतर समाप्त करती है।",
          "मानक GSTIN सत्यापन, GSTR-1 व GSTR-3B सारांश और स्वचालित GSTR-2B खरीद मिलान।",
          "एक ही स्थानीय डेटाबेस से खाता एजिंग (>15 / >30 दिन), डेबुक, ट्रायल बैलेंस, P&L और बैलेंस शीट।"
        ]
      }
    },
    bak: {
      img: "./assets/screenshots/07-onedrive-backup.png",
      alt: "ArthERP Pro AES-256 Backup and 5-tab Settings screen",
      chips: ["F10", "AES-256", "5 Tabs"],
      en: {
        title: "Crash-safe SQLite WAL, encrypted backups & clean 5-tab Settings",
        points: [
          "Automated AES-256 .arthbak backups locally and to OneDrive with scheduled intervals and exit backup guard.",
          "PBKDF2 salted PINs, Owner/Cashier RBAC permissions and clean 5-tab F10 Settings without clutter.",
          "Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions."
        ]
      },
      hi: {
        title: "क्रैश-सुरक्षित SQLite WAL, एन्क्रिप्टेड बैकअप व 5-टैब सेटिंग्स",
        points: [
          "निर्धारित अंतराल और एग्जिट बैकअप सुरक्षा के साथ लोकल व OneDrive पर स्वचालित AES-256 .arthbak बैकअप।",
          "PBKDF2 सॉल्टेड PIN, Owner/Cashier भूमिका नियंत्रण और सरल 5-टैब F10 सेटिंग्स कार्यक्षेत्र।",
          "प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC नवीनीकरण व अपग्रेड।"
        ]
      }
    }
  };

  const I18N = {
    en: {
      skip: "Skip to content",
      nav_spotlight: "Tour",
      nav_caps: "Capabilities",
      nav_specs: "Specs",
      nav_screens: "Screenshots",
      nav_release: "Download",
      nav_changelog: "Changelog",
      nav_guides: "Guides",
      nav_cta: "Download",
      hero_tagline: "ArthERP Pro — Smart Billing, Smarter Growth",
      hero_title: "Offline-first Windows ERP for billing, stock and GST.",
      hero_lead: "Fast counter billing, multi-godown inventory, Decimal GST returns and encrypted .arthbak backups on your Windows PC — with an offline signed license key per PC and annual AMC renewals and upgrades by Arth Info Solutions.",
      hero_screens: "Interactive product tour",
      preview_title: "ARTHERP PRO · EXECUTIVE OVERVIEW",
      preview_badge: "LIVE DEMO",
      pf_skus: "50,000+ SKUs",
      pf_sqlite: "Offline SQLite",
      pf_gst: "Decimal GST",
      pf_backup: "AES-256 Backup",
      pf_sha: "SHA-256 Verified",
      sp_kicker: "INTERACTIVE PRODUCT TOUR",
      sp_title: "Explore core modules in action.",
      sp_lead: "Select any workflow below to inspect the live interface, counter shortcuts and key operational guarantees.",
      tab_pos: "POS Counter",
      tab_inv: "Inventory & Godown",
      tab_gst: "GST & Reports",
      tab_bak: "Backup & Security",
      spot_all_screens: "Inspect all 9 screens below →",
      cap_kicker: "CORE CAPABILITIES",
      cap_title: "Built for daily retail & wholesale operations.",
      cap_lead: "Every module runs from one local SQLite WAL file using standard Indian DD/MM/YYYY dates and ₹ grouping.",
      c1_k: "01 / FAST POS (F2)",
      c1_t: "POS Billing & Counter Flow",
      c1_d: "Keyboard-first F1–F12 shortcuts, Ctrl+K Command Palette, Undo toast on line removal, unsaved-cart exit guard, dual discounts and 10+1/5+1 schemes.",
      c1_f: "F2 POS · Ctrl+K · F12 Quick Print",
      c2_k: "02 / INVENTORY (F3)",
      c2_t: "Inventory & Multi-Godown",
      c2_d: "Virtual catalog tested across 50,000+ SKUs with sub-20ms FTS5 search, HSN/SAC picker, stock valuation and optional Main + 2 godown transfers.",
      c2_f: "F3 Inventory · FTS5 Search",
      c3_k: "03 / GST & LEDGERS (F5 / F6)",
      c3_t: "Decimal GST & Double-Entry",
      c3_d: "Exact Decimal (ROUND_HALF_UP) tax calculation, canonical GSTIN checks, GSTR-1/3B summaries, GSTR-2B import, Khata aging, Trial Balance, P&L and Balance Sheet.",
      c3_f: "F4 Khata · F5 GST · F6 Reports",
      c4_k: "04 / WHOLESALE (F2 / F7)",
      c4_t: "Bulk UOM & Dispatch Billing",
      c4_d: "Dual-UOM conversion (MT to 50kg Bag), vehicle and delivery site fields, freight and hamali totals, purchase inward FIFO and credit-limit warnings.",
      c4_f: "Dual-UOM · F7 Purchases",
      c5_k: "05 / SECURITY (F10)",
      c5_t: "Encrypted Backup & RBAC",
      c5_d: "SQLite WAL durability, AES-256 .arthbak snapshots with OneDrive auto-sync, PBKDF2 PINs, Owner/Cashier access control, offline signed license key per PC and clean 5-tab Settings.",
      c5_f: "F10 5-Tab Settings",
      c6_k: "06 / PRINTING (F8)",
      c6_t: "Documents, Cheques & UPI QR",
      c6_d: "Tax Invoices, Cash Memos, Challans and CTS-2010 cheques with exact-amount NPCI UPI payment QR codes across 80mm/58mm thermal and A4/A5 laser prints.",
      c6_f: "F8 Reprint · F11 2nd Display",
      spec_kicker: "TECHNICAL SPECIFICATIONS",
      spec_title: "Architecture & runtime standards.",
      spec_lead: "Predictable desktop performance on standard Windows counter hardware.",
      sp1_k: "Platform & Install",
      sp1_v: "Windows 10 / 11 (64-bit), offline-first local install, zero external database servers",
      sp2_k: "Database Engine",
      sp2_v: "Embedded SQLite WAL with FTS5 instant search tested at 50,000+ SKUs and safe versioned migrations",
      sp3_k: "Financial & GST Math",
      sp3_v: "Integer-paise ledgers, Decimal ROUND_HALF_UP GST calculations, canonical GSTIN validation, Indian DD/MM/YYYY dates & ₹ formatting",
      sp4_k: "Backup & Access",
      sp4_v: "AES-256 .arthbak archives (local + OneDrive auto-backup), PBKDF2 salted PINs, Owner/Cashier RBAC & SHA-256 verified updates",
      sp5_k: "Licensing & AMC",
      sp5_v: "Offline signed license key per PC; annual AMC renewals & upgrades by Arth Info Solutions",
      sp6_k: "Settings & Printing",
      sp6_v: "Streamlined 5-tab F10 Settings; 80mm/58mm thermal receipts, A4 & A5 Portrait PDFs, CTS-2010 cheques, NPCI UPI QR & F11 2nd display",
      scr_kicker: "PRODUCT SCREENSHOTS",
      scr_title: "Verified 7-Day Demo captures.",
      scr_lead: "Real screens from the built-in 7-Day Demo environment. Select any screen to inspect full-size.",
      sc1_t: "Executive overview",
      sc2_t: "POS billing counter",
      sc3_t: "Inventory & FTS5 items",
      sc4_t: "GST statutory center",
      sc5_t: "Past bills & reprint",
      sc6_t: "AES-256 Backup & Security",
      sc7_t: "Optional multi-godown",
      sc8_t: "Bulk & dispatch POS",
      sc9_t: "A5 Cash Memo & UPI QR",
      st_1: "1. Download",
      st_2: "2. Verify SHA-256",
      st_3: "3. Install",
      rel_kicker: "OFFICIAL DOWNLOAD · RUNTIME MANIFEST",
      rel_title: "Download & verify installer.",
      rel_lead: "Version numbers, exact byte sizes and SHA-256 digests are fetched live from version.json. Always verify the digest after downloading.",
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
      gd_lead: "Self-contained PDF manuals for installation, counter workflows and keyboard shortcuts.",
      g1_k: "01 / INSTALL",
      g1_t: "Installation Guide",
      g1_d: "Windows requirements, SHA-256 verification and safe in-place upgrades.",
      g2_k: "02 / HANDBOOK",
      g2_t: "Client Quick Start",
      g2_d: "Daily counter workflow, NPCI UPI QR, backup recovery and offline signed keys.",
      g3_k: "03 / COUNTER",
      g3_t: "POS Shortcuts Card",
      g3_d: "One-page F1–F12 reference sheet formatted for lamination at the billing desk.",
      sup_kicker: "SUPPORT & AMC RENEWALS",
      sup_title: "Contact Arth Info Solutions.",
      sup_lead: "For installation help, offline signed license keys per PC, or annual AMC renewals and upgrades by Arth Info Solutions, include your installed version and a short note.",
      sup_wa: "WhatsApp Support (+91-9839700750)",
      foot_brand: "ArthERP Pro — Smart Billing, Smarter Growth · Arth Info Solutions",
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
      dyn_copied: "Copied",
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
      nav_spotlight: "टूर",
      nav_caps: "क्षमताएँ",
      nav_specs: "तकनीकी विवरण",
      nav_screens: "स्क्रीनशॉट",
      nav_release: "डाउनलोड",
      nav_changelog: "चेंजलॉग",
      nav_guides: "गाइड",
      nav_cta: "डाउनलोड",
      hero_tagline: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ",
      hero_title: "बिलिंग, स्टॉक और GST के लिए ऑफलाइन Windows ERP।",
      hero_lead: "आपके Windows पीसी पर तेज़ काउंटर बिलिंग, मल्टी-गोदाम इन्वेंटरी, Decimal GST रिटर्न और एन्क्रिप्टेड .arthbak बैकअप — प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी और Arth Info Solutions द्वारा वार्षिक AMC नवीनीकरण व अपग्रेड के साथ।",
      hero_screens: "इंटरैक्टिव प्रोडक्ट टूर",
      preview_title: "ARTHERP PRO · एग्जीक्यूटिव ओवरव्यू",
      preview_badge: "लाइव डेमो",
      pf_skus: "50,000+ SKUs",
      pf_sqlite: "ऑफलाइन SQLite",
      pf_gst: "Decimal GST",
      pf_backup: "AES-256 बैकअप",
      pf_sha: "SHA-256 सत्यापित",
      sp_kicker: "इंटरैक्टिव प्रोडक्ट टूर",
      sp_title: "प्रमुख मॉड्यूल लाइव देखें।",
      sp_lead: "इंटरफ़ेस, कीबोर्ड शॉर्टकट और मुख्य परिचालन सुविधाएँ देखने के लिए नीचे कोई भी टैब चुनें।",
      tab_pos: "POS काउंटर",
      tab_inv: "इन्वेंटरी व गोदाम",
      tab_gst: "GST व रिपोर्ट्स",
      tab_bak: "बैकअप व सुरक्षा",
      spot_all_screens: "नीचे सभी 9 स्क्रीन देखें →",
      cap_kicker: "मुख्य क्षमताएँ",
      cap_title: "दैनिक रिटेल और थोक व्यापार के लिए निर्मित।",
      cap_lead: "हर मॉड्यूल एक ही स्थानीय SQLite WAL फ़ाइल पर मानक भारतीय DD/MM/YYYY दिनांक और ₹ प्रारूप में कार्य करता है।",
      c1_k: "01 / तेज़ POS (F2)",
      c1_t: "POS बिलिंग व काउंटर फ्लो",
      c1_d: "कीबोर्ड-प्रथम F1–F12 शॉर्टकट्स, Ctrl+K कमांड पैलेट, आइटम हटाने पर Undo टोस्ट, अनसेव्ड-कार्ट सुरक्षा गार्ड, ड्यूल डिस्काउंट और 10+1/5+1 स्कीम।",
      c1_f: "F2 POS · Ctrl+K · F12 त्वरित प्रिंट",
      c2_k: "02 / इन्वेंटरी (F3)",
      c2_t: "इन्वेंटरी व मल्टी-गोदाम",
      c2_d: "20ms से कम FTS5 खोज के साथ 50,000+ SKUs पर परीक्षित कैटलॉग, HSN/SAC पिकर, स्टॉक मूल्यांकन और मुख्य + 2 वैकल्पिक गोदाम ट्रांसफर।",
      c2_f: "F3 इन्वेंटरी · FTS5 खोज",
      c3_k: "03 / GST व लेखा (F5 / F6)",
      c3_t: "Decimal GST व डबल-एंट्री खाते",
      c3_d: "सटीक Decimal (ROUND_HALF_UP) कर गणना, मानक GSTIN जांच, GSTR-1/3B सारांश, GSTR-2B आयात, खाता एजिंग, ट्रायल बैलेंस, P&L और बैलेंस शीट।",
      c3_f: "F4 खाता · F5 GST · F6 रिपोर्ट्स",
      c4_k: "04 / थोक व्यापार (F2 / F7)",
      c4_t: "थोक UOM और डिस्पैच बिलिंग",
      c4_d: "ड्यूल-UOM रूपांतरण (MT से 50kg बैग), वाहन व डिलीवरी स्थल, बिल पर भाड़ा/हमाली, परचेज़ इनवर्ड FIFO और क्रेडिट-लिमिट चेतावनी।",
      c4_f: "ड्यूल-UOM · F7 परचेज़",
      c5_k: "05 / सुरक्षा (F10)",
      c5_t: "एन्क्रिप्टेड बैकअप व भूमिका नियंत्रण",
      c5_d: "SQLite WAL सुरक्षा, OneDrive ऑटो-सिंक सहित AES-256 .arthbak स्नैपशॉट, PBKDF2 PIN, Owner/Cashier एक्सेस, प्रति पीसी ऑफलाइन लाइसेंस कुंजी और 5-टैब सेटिंग्स।",
      c5_f: "F10 5-टैब सेटिंग्स",
      c6_k: "06 / प्रिंटिंग (F8)",
      c6_t: "दस्तावेज़, चेक व UPI QR",
      c6_d: "80mm/58mm थर्मल और A4/A5 लेज़र पर टैक्स इनवॉइस, कैश मेमो, चालान, CTS-2010 बैंक चेक तथा सटीक राशि वाला NPCI UPI भुगतान QR।",
      c6_f: "F8 रीप्रिंट · F11 कस्टमर स्क्रीन",
      spec_kicker: "तकनीकी विवरण",
      spec_title: "आर्किटेक्चर और रनटाइम मानक।",
      spec_lead: "सामान्य Windows काउंटर कंप्यूटर पर स्थिर और विश्वसनीय गति के लिए डिज़ाइन किया गया।",
      sp1_k: "प्लेटफॉर्म व इंस्टॉल",
      sp1_v: "Windows 10 / 11 (64-bit), ऑफलाइन-फर्स्ट स्थानीय इंस्टॉल, कोई बाहरी डेटाबेस सर्वर आवश्यक नहीं",
      sp2_k: "डेटाबेस इंजन",
      sp2_v: "50,000+ SKUs और सुरक्षित माइग्रेशन के लिए परीक्षित FTS5 त्वरित खोज युक्त एम्बेडेड SQLite WAL",
      sp3_k: "वित्तीय व GST गणित",
      sp3_v: "पूर्णांक-पैसे लेजर, Decimal ROUND_HALF_UP टैक्स गणना, मानक GSTIN सत्यापन, भारतीय DD/MM/YYYY दिनांक व ₹ प्रारूप",
      sp4_k: "बैकअप व सुरक्षा",
      sp4_v: "AES-256 .arthbak बैकअप (लोकल + OneDrive ऑटो-सिंक), PBKDF2 सॉल्टेड PIN, Owner/Cashier RBAC व SHA-256 सत्यापित अपडेट",
      sp5_k: "लाइसेंस व AMC",
      sp5_v: "प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी; Arth Info Solutions द्वारा वार्षिक AMC नवीनीकरण व अपग्रेड",
      sp6_k: "सेटिंग्स व प्रिंटिंग",
      sp6_v: "सरल 5-टैब F10 सेटिंग्स; 80mm/58mm थर्मल, A4 व A5 पोर्ट्रेट PDF, CTS-2010 चेक, NPCI UPI QR और F11 दूसरा डिस्प्ले",
      scr_kicker: "प्रोडक्ट स्क्रीनशॉट",
      scr_title: "सत्यापित 7-दिन डेमो स्क्रीन।",
      scr_lead: "अंतर्निर्मित 7-दिन डेमो वातावरण से लिए गए वास्तविक स्क्रीनशॉट। बड़ा देखने के लिए किसी भी स्क्रीन पर क्लिक करें।",
      sc1_t: "एग्जीक्यूटिव ओवरव्यू",
      sc2_t: "POS बिलिंग काउंटर",
      sc3_t: "इन्वेंटरी व FTS5 आइटम",
      sc4_t: "GST स्टैच्यूटरी सेंटर",
      sc5_t: "पुराने बिल व रीप्रिंट",
      sc6_t: "AES-256 बैकअप व सुरक्षा",
      sc7_t: "वैकल्पिक मल्टी-गोदाम",
      sc8_t: "थोक व डिस्पैच POS",
      sc9_t: "A5 कैश मेमो व UPI QR",
      st_1: "1. डाउनलोड करें",
      st_2: "2. SHA-256 सत्यापित करें",
      st_3: "3. इंस्टॉल करें",
      rel_kicker: "आधिकारिक डाउनलोड · लाइव मैनिफेस्ट",
      rel_title: "इंस्टॉलर डाउनलोड व सत्यापित करें।",
      rel_lead: "संस्करण संख्या, सटीक फ़ाइल आकार और SHA-256 डाइजेस्ट सीधे version.json से लाइव लोड होते हैं। डाउनलोड के बाद डाइजेस्ट अवश्य मिलाएँ।",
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
      g2_d: "दैनिक काउंटर कार्य, NPCI UPI QR, बैकअप रिकवरी और ऑफलाइन लाइसेंस कुंजी।",
      g3_k: "03 / काउंटर",
      g3_t: "POS शॉर्टकट्स कार्ड",
      g3_d: "बिलिंग डेस्क के पास लेमिनेट करके रखने के लिए 1-पृष्ठ F1–F12 चार्ट।",
      sup_kicker: "सहायता व AMC नवीनीकरण",
      sup_title: "Arth Info Solutions से संपर्क करें।",
      sup_lead: "इंस्टॉलेशन सहायता, प्रति पीसी ऑफलाइन हस्ताक्षरित लाइसेंस कुंजी या Arth Info Solutions द्वारा वार्षिक AMC नवीनीकरण व अपग्रेड के लिए अपना संस्करण और संक्षिप्त विवरण भेजें।",
      sup_wa: "WhatsApp सहायता (+91-9839700750)",
      foot_brand: "ArthERP Pro — स्मार्ट बिलिंग, स्मार्टर ग्रोथ · Arth Info Solutions",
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
      dyn_copied: "कॉपी हो गया",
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

  const renderSpotlight = (spotKey) => {
    const key = SPOTLIGHT_DATA[spotKey] ? spotKey : "pos";
    currentSpot = key;
    const item = SPOTLIGHT_DATA[key];
    const copy = item[currentLang] || item.en;

    document.querySelectorAll(".spotlight-tab").forEach((tab) => {
      const active = tab.dataset.spot === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const img = $("#spotlight-img");
    if (img && img.getAttribute("src") !== item.img) {
      img.classList.add("is-swapping");
      img.setAttribute("src", item.img);
      img.setAttribute("alt", item.alt);
      setTimeout(() => img.classList.remove("is-swapping"), 140);
    }

    item.chips.forEach((chipText, idx) => {
      const el = $(`#spot-chip-${idx + 1}`);
      if (el) el.textContent = chipText;
    });

    if ($("#spotlight-title")) $("#spotlight-title").textContent = copy.title;
    copy.points.forEach((ptText, idx) => {
      const el = $(`#spot-pt-${idx + 1}`);
      if (el) el.textContent = ptText;
    });
  };

  document.querySelectorAll(".spotlight-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderSpotlight(tab.dataset.spot));
  });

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

    renderSpotlight(currentSpot);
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

  async function copyText(text, btn, labelEl, origKey, statusMsg) {
    if (!text) return;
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
    if (labelEl) labelEl.textContent = t("dyn_copied");
    const status = $("#manifest-status");
    if (status && statusMsg) status.textContent = statusMsg;
    setTimeout(() => {
      btn.classList.remove("is-copied");
      if (labelEl) labelEl.textContent = t(origKey);
    }, 1700);
  }

  $("#copy-sha")?.addEventListener("click", () => {
    if (manifest) {
      copyText(
        String(manifest.sha256).trim().toLowerCase(),
        $("#copy-sha"),
        $("#copy-sha-label"),
        "btn_copy_sha",
        t("dyn_copied_sha")
      );
    }
  });

  $("#copy-ps")?.addEventListener("click", () => {
    if (manifest) {
      const sha = String(manifest.sha256).trim().toLowerCase();
      const exeName = String(manifest.download_url).trim().split("/").pop() || "setup.exe";
      copyText(
        `(Get-FileHash "$env:USERPROFILE\\Downloads\\${exeName}" -Algorithm SHA256).Hash.ToLower() -eq "${sha}"`,
        $("#copy-ps"),
        $("#copy-ps-label"),
        "btn_copy_ps",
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

  const header = $("#site-header");
  const navLinks = Array.from(document.querySelectorAll('#nav a[href^="#"]'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const updateScrollUI = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    let activeId = "";
    const offset = window.scrollY + 120;
    for (const sec of observedSections) {
      if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === activeId);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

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
