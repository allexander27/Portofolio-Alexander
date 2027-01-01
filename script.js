/**
 * Portfolio Interaktif — Wolfhardus Alexander Rabu (E-Commerce Specialist)
 * Sakelar Cover Pembuka (showCover) + Chapter-by-Chapter Stacked Reveal + Multi-Layer Parallax
 * (Dramatis & Halus), pengalih bahasa (ID | EN), menu Apps Script interaktif, dan lightbox zoom.
 *
 * // @author Alex & Gemini 4 Neon / Deeper Analysis, High
 */

/* ============================================================================
   1. PENGATURAN UTAMA (Cukup ubah di sini jika ada pembaruan di masa depan)
   ============================================================================ */
const SITE_CONFIG = {
  email: 'alexanderrabu27@gmail.com',
  linkedin: 'https://www.linkedin.com/in/wolfhardus-alexander-rabu/',
  assetsFolder: 'assets',
  cvFile: 'CV - Wolfhardus Alexander Rabu.pdf',
  // Sakelar Cover Poster Pembuka:
  // false = langsung masuk ke Bab 00 · Profil (Navbar & Chapter Rail langsung tampil)
  // true  = tampilkan poster pembuka (assets/hero-cover.jpg) penuh satu layar di awal
  // Tip: bisa tetap diuji atau dikirim lewat URL ?cover=on atau ?cover=off tanpa ubah kode!
  showCover: false,
  // Nama file gambar poster pembuka di dalam folder assets/
  coverImage: 'hero-cover.jpg',
  // Kosongkan ('') untuk mode Hero Profil tipografi minimalis tanpa foto tambahan.
  heroPhoto: '',
  // Pilih intensitas efek scroll bawaan:
  // 'dramatic' = Transisi sinematik 3-lapis parallax, sudut tirai melengkung, ruang bernapas antar bab
  // 'subtle'   = Halus & profesional (parallax ringan, tanpa blur, tanpa jarak runway)
  // Tip uji banding: buka URL + ?mode=halus atau ?mode=dramatis di tab sebelah!
  motionMode: 'dramatic'
};

/* ============================================================================
   2. KAMUS BAHASA (ID & EN)
   ============================================================================ */
const TRANSLATIONS = {
  id: {
    nav_role: 'E-Commerce Specialist',
    nav_profile: 'Profil',
    nav_cases: 'Studi Kasus',
    nav_workflow: 'Alur Kerja',
    nav_skills: 'Keahlian',
    nav_contact: 'Kontak',
    nav_cv: 'Unduh CV',

    cover_explore_sr: 'Lanjut ke Profil & Studi Kasus',

    rail_cover: 'Cover',
    rail_0: '00 · Profil',
    rail_1: '01 · Audit Stok',
    rail_2: '02 · Campaign & Ongkir',
    rail_3: '03 · Actionable Insight',
    rail_4: '04 · Alur Kerja',
    rail_5: '05 · Keahlian',
    rail_6: '06 · Kontak',

    hero_kicker: '00 — E-COMMERCE SPECIALIST · YOGYAKARTA, ID',
    hero_title:
      'Mengelola 15 toko di 9 cabang dengan sistem kerja buatan sendiri di Google Sheets & Apps Script.',
    hero_subtitle:
      'Saya Wolfhardus Alexander Rabu. Selama 4+ tahun menangani Shopee, TikTok Shop, dan Blibli, saya membangun alat bantu internal agar stok gudang tidak selisih dengan etalase, margin promo dan voucher tetap terjaga, dan tim CS punya daftar follow-up pelanggan yang jelas setiap pagi.',
    hero_cta_cases: 'Lihat 3 Sistem Utama',
    hero_cta_cv: 'Unduh CV (PDF)',
    hero_cta_contact: 'Kontak',
    scroll_cue: 'Scroll ke bawah untuk membuka studi kasus',

    metric_1_unit: 'Tahun',
    metric_1_label: 'Pengalaman sebagai E-Commerce Specialist',
    metric_2_unit: 'Cabang',
    metric_2_label: 'Sinkronisasi stok, harga & laporan nasional',
    metric_3_unit: 'Toko',
    metric_3_label: 'Shopee, TikTok Shop, Blibli & multi-channel',
    metric_4_label: 'Dibangun penuh di Google Workspace tanpa biaya SaaS',

    case_1_eyebrow: '01 — STUDI KASUS SISTEM (1/3)',
    case_2_eyebrow: '02 — STUDI KASUS SISTEM (2/3)',
    case_3_eyebrow: '03 — STUDI KASUS SISTEM (3/3)',
    cases_dummy_note: 'Data simulasi (dummy) · Klik menu Apps Script atau klik gambar untuk zoom',

    label_problem: 'Masalah di Lapangan',
    label_system: 'Yang Dibangun',
    label_impact: 'Hasil Kerja',
    label_tech_note: 'Di Balik Sistem',
    btn_zoom: 'Perbesar',
    menu_dropdown_hint: 'Menu Kustom Apps Script (1-Klik)',

    wf_eyebrow: '04 — EFISIENSI ALUR KERJA',
    wf_title: 'Menarik data Seller Center langsung ke Google Sheets',
    wf_desc:
      'Selain Apps Script di dalam spreadsheet, saya memakai skrip pembantu di browser untuk membaca data kampanye, voucher, dan GMV resmi dari 15 toko tanpa ekspor-impor CSV berulang.',
    wf_before_badge: 'SEBELUM',
    wf_before_title: 'Ekspor manual & lambat mendeteksi selisih',
    wf_b1_t: 'Unduh file satu per satu per cabang',
    wf_b1_d: 'Membuka Seller Center di 9 cabang dan 15 toko untuk mengunduh laporan promo, voucher, dan stok harian secara manual.',
    wf_b2_t: 'Merapikan format kolom yang berbeda',
    wf_b2_d: 'Menyamakan header Shopee, TikTok Shop, dan Blibli, menghapus duplikat, lalu mencocokkan kode SKU satu per satu dengan VLOOKUP.',
    wf_b3_t: 'Kebocoran baru terbaca di akhir bulan',
    wf_b3_d: 'Kenaikan harga modal, voucher cabang yang bolong, atau selisih ongkir sering baru ketahuan saat rekap bulanan setelah margin tergerus.',
    wf_after_badge: 'SESUDAH',
    wf_after_title: 'Tarik data 1-klik ke satu master sheet',
    wf_a1_t: 'Pembacaan langsung di halaman Seller Center',
    wf_a1_d: 'Skrip pembantu menangkap GMV resmi campaign, status voucher aktif, dan daftar produk promo tanpa perlu bolak-balik unduh CSV.',
    wf_a2_t: 'Otomatis cocok dengan kamus SKU & harga modal',
    wf_a2_d: 'Data langsung masuk ke tab arsip dan dashboard, lalu divalidasi oleh Apps Script terhadap stok gudang dan perubahan harga master.',
    wf_a3_t: 'Daftar kerja harian langsung siap eksekusi',
    wf_a3_d: 'Anomali stok kosong, harga promo bentrok, dan antrean follow-up pelanggan muncul otomatis setiap pagi sebelum berdampak ke performa toko.',

    skills_eyebrow: '05 — KOMPETENSI & TOOLS',
    skills_title: 'Ruang lingkup kerja dan perangkat utama',
    skill_1_title: 'Marketplace Management',
    skill_1_desc: 'Pengelolaan katalog, ketersediaan stok, dan pencegahan pembatalan lintas 9 cabang & 15 toko di Shopee, TikTok Shop, dan Blibli.',
    skill_2_title: 'Commercial & Margin Governance',
    skill_2_desc: 'Pengawasan struktur harga campaign, evaluasi rasio biaya voucher terhadap GMV, serta audit selisih ongkir dan potongan platform.',
    skill_3_title: 'Automation & Data Systems',
    skill_3_desc: 'Merancang arsitektur spreadsheet, otomasi laporan berkala, dan skrip ekstraksi data yang dipakai langsung oleh tim cabang dan CS.',

    contact_eyebrow: '06 — KONTAK',
    contact_title: 'Terbuka untuk diskusi peran E-Commerce Specialist.',
    contact_desc:
      'Jika tim Anda sedang membutuhkan E-Commerce Specialist, Marketplace Specialist, atau Commercial Data Specialist yang terbiasa merapikan sistem kerja multi-toko, silakan hubungi saya langsung.',
    contact_email_label: 'Email',
    contact_copy: 'Salin',
    contact_copied: 'Tersalin',
    contact_cv_label: 'Curriculum Vitae',
    contact_cv_action: 'Unduh CV Terbaru (PDF)',
    back_top: 'Kembali ke atas ↑',

    footer_disclaimer:
      'Catatan Privasi: Seluruh nama toko, kode cabang, nama produk, nomor pesanan, nominal omset, dan identitas pelanggan pada tangkapan layar merupakan data simulasi (dummy) demi menjaga kerahasiaan data perusahaan.',
    lb_reset: 'Pas Layar',
    lb_hint: 'Klik ganda gambar atau gunakan + / − untuk zoom, geser saat diperbesar, atau tekan Esc untuk menutup.',
    toast_menu_title: 'Pratinjau Perintah Apps Script',
    toast_menu_prefix: 'Memicu perintah',
    toast_menu_suffix: 'Di spreadsheet asli, tombol ini langsung menjalankan sinkronisasi dan pembaruan tab terkait.',
    toast_copy_title: 'Email Disalin',
    toast_copy_msg: 'Alamat email berhasil disalin ke clipboard.'
  },
  en: {
    nav_role: 'E-Commerce Specialist',
    nav_profile: 'Profile',
    nav_cases: 'Case Studies',
    nav_workflow: 'Workflow',
    nav_skills: 'Skills',
    nav_contact: 'Contact',
    nav_cv: 'Download CV',

    cover_explore_sr: 'Continue to Profile & Case Studies',

    rail_cover: 'Cover',
    rail_0: '00 · Profile',
    rail_1: '01 · Stock Audit',
    rail_2: '02 · Campaign & Shipping',
    rail_3: '03 · Actionable Insight',
    rail_4: '04 · Workflow',
    rail_5: '05 · Skills',
    rail_6: '06 · Contact',

    hero_kicker: '00 — E-COMMERCE SPECIALIST · YOGYAKARTA, ID',
    hero_title:
      'Managing 15 stores across 9 branches with in-house tools built in Google Sheets & Apps Script.',
    hero_subtitle:
      'I am Wolfhardus Alexander Rabu. Over 4+ years handling Shopee, TikTok Shop, and Blibli, I built internal tools so warehouse stock stays aligned with storefronts, campaign and voucher margins stay protected, and CS teams get a clear customer follow-up list every morning.',
    hero_cta_cases: 'View 3 Core Systems',
    hero_cta_cv: 'Download CV (PDF)',
    hero_cta_contact: 'Contact',
    scroll_cue: 'Scroll down to open each chapter',

    metric_1_unit: 'Years',
    metric_1_label: 'Hands-on experience as an E-Commerce Specialist',
    metric_2_unit: 'Branches',
    metric_2_label: 'National stock, pricing & reporting coordination',
    metric_3_unit: 'Stores',
    metric_3_label: 'Shopee, TikTok Shop, Blibli & multi-channel',
    metric_4_label: 'Built entirely inside Google Workspace with zero SaaS cost',

    case_1_eyebrow: '01 — SYSTEM CASE STUDY (1/3)',
    case_2_eyebrow: '02 — SYSTEM CASE STUDY (2/3)',
    case_3_eyebrow: '03 — SYSTEM CASE STUDY (3/3)',
    cases_dummy_note: 'Anonymized dummy data · Click the Apps Script menu or click image to zoom',

    label_problem: 'On-the-Ground Issue',
    label_system: 'What I Built',
    label_impact: 'Practical Outcome',
    label_tech_note: 'Under the Hood',
    btn_zoom: 'Zoom',
    menu_dropdown_hint: 'Apps Script Custom Menu (1-Click)',

    wf_eyebrow: '04 — WORKFLOW EFFICIENCY',
    wf_title: 'Pulling Seller Center data straight into Google Sheets',
    wf_desc:
      'Beyond spreadsheet scripts, I use browser helper scripts to capture campaign stats, active vouchers, and official GMV across 15 stores without repetitive CSV downloads.',
    wf_before_badge: 'BEFORE',
    wf_before_title: 'Manual exports & late discrepancy discovery',
    wf_b1_t: 'Downloading files one store at a time',
    wf_b1_d: 'Opening Seller Center across 9 branches and 15 stores to manually export daily promo, voucher, and inventory reports.',
    wf_b2_t: 'Cleaning inconsistent marketplace columns',
    wf_b2_d: 'Aligning different headers from Shopee, TikTok Shop, and Blibli, removing duplicates, and matching SKUs via manual VLOOKUPs.',
    wf_b3_t: 'Margin leaks spotted only at month-end',
    wf_b3_d: 'Base price hikes, missing branch vouchers, or shipping fee gaps were often discovered only during monthly closing.',
    wf_after_badge: 'AFTER',
    wf_after_title: '1-click capture into one master sheet',
    wf_a1_t: 'Direct capture on Seller Center pages',
    wf_a1_d: 'Helper scripts read official campaign GMV, active voucher coverage, and promo SKU lists straight from the browser.',
    wf_a2_t: 'Auto-checked against SKU dictionary & base cost',
    wf_a2_d: 'Data lands cleanly in archive and dashboard tabs, immediately validated by Apps Script against warehouse stock and updated prices.',
    wf_a3_t: 'Daily action list ready every morning',
    wf_a3_d: 'Zero-stock alerts, price-conflict promos, and prioritized customer follow-ups surface automatically before hurting store performance.',

    skills_eyebrow: '05 — SKILLS & TOOLING',
    skills_title: 'Core responsibilities and everyday stack',
    skill_1_title: 'Marketplace Management',
    skill_1_desc: 'Catalog governance, inventory synchronization, and stockout cancellation prevention across 9 branches and 15 stores on Shopee, TikTok Shop, and Blibli.',
    skill_2_title: 'Commercial & Margin Governance',
    skill_2_desc: 'Campaign price supervision, voucher-to-GMV cost ratio guardrails, and shipping discrepancy or excessive platform fee auditing.',
    skill_3_title: 'Automation & Data Systems',
    skill_3_desc: 'Designing spreadsheet architectures, scheduled reporting triggers, and browser data capture scripts used daily by branch and CS teams.',

    contact_eyebrow: '06 — CONTACT',
    contact_title: 'Open to E-Commerce Specialist roles.',
    contact_desc:
      'If your team is looking for an E-Commerce Specialist, Marketplace Specialist, or Commercial Data Specialist who builds clean multi-store workflows, feel free to reach out.',
    contact_email_label: 'Email',
    contact_copy: 'Copy',
    contact_copied: 'Copied',
    contact_cv_label: 'Curriculum Vitae',
    contact_cv_action: 'Download Latest CV (PDF)',
    back_top: 'Back to top ↑',

    footer_disclaimer:
      'Privacy Notice: All store names, branch codes, product names, order IDs, revenue figures, and customer details shown in screenshots are anonymized simulation (dummy) data.',
    lb_reset: 'Fit Screen',
    lb_hint: 'Double-click image or use + / − to zoom, drag to pan while zoomed, or press Esc to close.',
    toast_menu_title: 'Apps Script Command Preview',
    toast_menu_prefix: 'Triggered command',
    toast_menu_suffix: 'In the live sheet, this immediately runs cross-tab synchronization and updates the view.',
    toast_copy_title: 'Email Copied',
    toast_copy_msg: 'Email address has been copied to your clipboard.'
  }
};

/* ============================================================================
   3. STRUKTUR MENU APPS SCRIPT INTERAKTIF
   ============================================================================ */
const BRANCH_SUBMENU = [
  '1. CABANG A', '2. CABANG B', '3. CABANG C', '4. CABANG D',
  '5. CABANG E', '6. CABANG F', '7. CABANG G', '8. CABANG H',
  '9. CABANG I', '10. PUSAT TIMUR', '11. PUSAT BARAT'
];

const APPS_MENUS = {
  restock: {
    label: '🚀 GENERATE RESTOCK',
    items: [
      { label: '📦 Cek Stok MARKETPLACE A', children: BRANCH_SUBMENU },
      { label: '📦 Cek Stok MARKETPLACE A SATUAN', children: BRANCH_SUBMENU },
      { sep: true },
      { label: '📦 Cek Stok MARKETPLACE B', children: BRANCH_SUBMENU },
      { label: '📦 Cek Stok MARKETPLACE C', children: BRANCH_SUBMENU },
      { label: '📦 Cek Stok MARKETPLACE B SATUAN', children: BRANCH_SUBMENU },
      { sep: true },
      {
        label: '🔍 AUDIT BELUM UPLOAD',
        children: ['Audit MARKETPLACE A', 'Audit MARKETPLACE B', 'Rekap Semua Cabang']
      },
      {
        label: '⚙️ PENGATURAN KAMUS',
        children: ['Sinkronisasi Kamus SKU Master', 'Cek SKU Belum Terdaftar']
      },
      { sep: true },
      { label: '↔️ Tutup / Buka Tabel Nol-kan MP (A–H)' }
    ]
  },
  pembatalan: {
    label: '📦 Pembatalan Kosong Cabang A',
    items: [
      { label: '🔄 Sinkron Semua Bulan + Rekap (2026)' },
      { label: '📅 Sinkron Sheet Bulan Aktif + Rekap' },
      { label: '📊 Perbarui Tab Rekap & Checklist Saja' },
      { sep: true },
      {
        label: '⏰ Jadwal Otomatis',
        children: [
          '⚡ Aktifkan: Setiap 4 Jam',
          '🌙 Aktifkan: Harian (Jam 18:00)',
          '🛑 Matikan Jadwal Otomatis'
        ]
      }
    ]
  },
  ongkir: {
    label: '📦 Audit Ongkir MP',
    items: [
      { label: '1. Siapkan / Update Template (Marketplace A + B)' },
      { sep: true },
      { label: '2. Jalankan Audit Manual' }
    ]
  },
  campaign: {
    label: 'MENU OPERASIONAL',
    items: [
      { label: '⚡ Sync Semua (Master + Omset + List + Dashboard)' },
      { label: '💰 Tarik Omset Penjualan (9 Cabang)' },
      { label: '🔄 Generate Ulang LIST CAMPAIGN (+ Cek Master)' },
      { label: '🏷️ Cek Harga Master Semua Cabang Saja' },
      { sep: true },
      {
        label: '📅 Navigasi Kalender',
        children: [
          '⬅️ Bulan Sebelumnya',
          '📆 Bulan Berjalan (Desember 2026)',
          '➡️ Bulan Berikutnya'
        ]
      },
      { sep: true },
      { label: '📊 Refresh Panel PR & Detail Campaign (DASHBOARD)' },
      { label: '🔒 Kunci Rekap Omset Bulan Ini (ARSIP OMSET)' },
      { label: '📥 Siapkan / Refresh Tab GMV RESMI SC' },
      { label: '🎟️ Siapkan / Refresh Tab LIST VOUCHER' },
      { sep: true },
      { label: '⚙️ Aktifkan Auto-Update Harian' }
    ]
  },
  analisa: {
    label: 'SISTEM ANALISA CABANG',
    items: [
      { label: '🔄 1. Update SEMUA Dashboard' },
      { sep: true },
      { label: '🛒 2. Update Kinerja Marketplace' },
      { label: '📦 3. Update Data Produk' },
      { label: '🌍 4. Update Demografi' },
      { label: '📈 5. Update Omset Bulanan' },
      { label: '🚨 6. Analisa Diagnostik' }
    ]
  }
};

/* ============================================================================
   4. DATA 3 STUDI KASUS & 11 FILE GAMBAR DI FOLDER assets/
   ============================================================================ */
const CASE_STUDIES = [
  {
    id: 'case-1',
    indexNum: '01',
    number: 'CASE 01',
    tags: ['Apps Script', 'SKU Matching', '9 Branches', 'Auto-Trigger'],
    id_copy: {
      title: 'Audit Stok Multi-Cabang & Pelacakan Pembatalan Kosong',
      summary:
        'Menyamakan stok gudang fisik (Accurate) dengan 15 toko marketplace secara cepat, sekaligus merekap pesanan yang batal karena stok kosong agar tidak terulang.',
      techNote:
        'Kamus SKU lintas channel dengan aturan fallback gudang pusat, penanda status BARU/BELUM anti-reset, serta deteksi otomatis batal ulang dan pesanan instan/sameday.',
      problem:
        'Pengecekan manual ribuan SKU di 9 cabang memicu overselling, pembatalan berulang pada pesanan instan/sameday, dan penurunan skor kesehatan toko.',
      system:
        'Skrip pencocokan SKU otomatis untuk daftar NOL-KAN MP dan ISI STOK, ditambah pelacak Pembatalan Kosong (Kosong Gudang vs Vendor) dengan jadwal sinkron 4 jam / harian.',
      impact:
        'Tim cabang langsung menerima daftar aksi yang sudah terpilah tiap hari tanpa cek satu per satu, menekan batal ulang dan menjaga performa etalase.'
    },
    en_copy: {
      title: 'Multi-Branch Stock Audit & Out-of-Stock Cancellation Tracker',
      summary:
        'Keeping warehouse inventory (Accurate ERP) aligned with 15 marketplace storefronts while automatically logging stockout cancellations before they repeat.',
      techNote:
        'Cross-channel SKU dictionary with central-warehouse fallback rules, anti-reset NEW/PENDING status retention, and instant/sameday repeat-cancellation alerts.',
      problem:
        'Checking thousands of SKUs manually across 9 branches caused overselling, repeat instant/sameday cancellations, and marketplace store penalty risks.',
      system:
        'Automated SKU matcher splitting zero-out (NOL-KAN MP) and restock actions, paired with a scheduled Stockout Cancellation Tracker separating warehouse vs. vendor shortages.',
      impact:
        'Branch teams work off a clean, prioritized daily checklist with zero manual VLOOKUPs—cutting repeat stockout cancellations and protecting store health.'
    },
    slides: [
      {
        file: 'CEK STOK AKUN NASIONAL & CABANG.png',
        menuKey: 'restock',
        tab_id: 'Audit Stok & SKU',
        tab_en: 'Stock & SKU Audit',
        title_id: 'Cek Stok Akun Nasional & Cabang',
        title_en: 'National & Branch Stock Audit',
        caption_id:
          'Memisahkan daftar produk wajib dinolkan di marketplace (stok gudang 0) dan produk siap isi stok, lengkap dengan status pencocokan kamus SKU.',
        caption_en:
          'Separates SKUs requiring immediate marketplace zero-out (warehouse stock 0) from restock items, complete with SKU dictionary matching statuses.'
      },
      {
        file: 'PEMBATALAN KOSONG.png',
        menuKey: 'pembatalan',
        tab_id: 'Pembatalan Kosong',
        tab_en: 'Stockout Cancellations',
        title_id: 'Rekap & Checklist SKU Pembatalan Kosong',
        title_en: 'Stockout Cancellation Summary & Checklist',
        caption_id:
          'Merekap frekuensi batal, penyebab (Kosong Gudang vs Kosong Vendor), dampak pesanan instan/sameday, dan rekomendasi tindakan otomatis.',
        caption_en:
          'Logs cancellation frequency, root cause (Warehouse vs. Vendor shortage), instant/sameday impact, and automated action recommendations.'
      }
    ]
  },
  {
    id: 'case-2',
    indexNum: '02',
    number: 'CASE 02',
    tags: ['Campaign Control', 'Voucher Radar', 'Shipping Audit', 'Auto-Archive'],
    id_copy: {
      title: 'Kontrol Campaign, Radar Voucher & Audit Selisih Ongkir',
      summary:
        'Satu pusat kendali untuk mengawasi jadwal campaign antar cabang, mendeteksi kenaikan harga modal sebelum promo merugi, menjaga kuota voucher, dan menyaring transaksi bocor ongkir/potongan >20%.',
      techNote:
        'Validasi harga master harian, perbandingan Omset DB vs GMV Resmi Seller Center, penguncian arsip omset otomatis tiap tanggal 1, dan alarm potongan bersih >20%.',
      problem:
        'Campaign paralel di banyak cabang membuat kenaikan harga modal, promo bentrok, voucher kosong, dan selisih ongkir kurir sering luput hingga menggerus margin.',
      system:
        'Dashboard kalender campaign lintas cabang, Radar Anti-Bolong Voucher dengan panduan rasio biaya, arsip omset terkunci bulanan, dan modul Audit Selisih Ongkir.',
      impact:
        'Anomali harga campaign, cabang tanpa voucher aktif, dan order minus/tekor langsung muncul di satu layar sebelum menimbulkan kerugian berulang.'
    },
    en_copy: {
      title: 'Campaign Control Hub, Voucher Radar & Shipping Audit',
      summary:
        'One control center to monitor branch campaigns, flag base cost increases before promos lose money, prevent voucher coverage gaps, and catch shipping or >20% fee leakages.',
      techNote:
        'Daily master price checks, DB Revenue vs. Official Seller Center GMV comparison, automated 1st-of-month archive locking, and >20% net deduction flags.',
      problem:
        'Running concurrent branch campaigns made base price hikes, conflicting promos, missing store vouchers, and courier weight gaps easy to miss.',
      system:
        'Cross-branch campaign calendar dashboard, Anti-Gap Voucher Radar with cost-ratio guardrails, locked monthly revenue archives, and a Shipping Discrepancy Auditor.',
      impact:
        'Price conflicts, uncovered branches, and negative-margin orders surface proactively in one hub before turning into recurring financial loss.'
    },
    slides: [
      {
        file: 'LIST CAMPAIGN DASHBOARD.png',
        menuKey: 'campaign',
        tab_id: 'Dashboard Campaign',
        tab_en: 'Campaign Dashboard',
        title_id: 'Kalender & Ringkasan Campaign Multi-Cabang',
        title_en: 'Multi-Branch Campaign Calendar & Summary',
        caption_id:
          'Memantau 8 cabang aktif, peringatan SKU Master Naik/Belum Potong, perbandingan Omset DB vs GMV Resmi Seller Center, serta navigasi daftar campaign.',
        caption_en:
          'Tracks 8 active branches, master price hike & uncut SKU alerts, DB Revenue vs. Official Seller Center GMV, and quick campaign directory links.'
      },
      {
        file: 'LIST CAMPAIGN LIST VOUCHER.png',
        menuKey: 'campaign',
        tab_id: 'Radar Voucher',
        tab_en: 'Voucher Radar',
        title_id: 'Radar Anti-Bolong Voucher & Panduan Margin',
        title_en: 'Anti-Gap Voucher Radar & Margin Guardrails',
        caption_id:
          'Mengawasi ketersediaan voucher dan diskon ongkir tiap cabang beserta rasio biaya promo terhadap GMV agar tidak bolong atau membengkak.',
        caption_en:
          'Tracks active voucher and shipping discount coverage per branch alongside promo cost-to-GMV ratios to avoid coverage gaps or margin overrun.'
      },
      {
        file: 'CEK SELISIH ONGKIR.png',
        menuKey: 'ongkir',
        tab_id: 'Audit Ongkir',
        tab_en: 'Shipping Audit',
        title_id: 'Sistem Audit Selisih Ongkir, Retur & Potongan > 20%',
        title_en: 'Shipping Discrepancy, Return & >20% Fee Audit',
        caption_id:
          'Menandai otomatis pesanan minus/tekor, selisih ongkir pembeli vs tagihan kurir, beban retur, dan potongan bersih platform di atas 20%.',
        caption_en:
          'Flags negative-margin orders, buyer vs. courier shipping gaps, return shipping costs, and net platform deductions above 20%.'
      },
      {
        file: 'LIST CAMPAIGN LIST CAMPAIGN.png',
        menuKey: 'campaign',
        tab_id: 'Daftar Campaign',
        tab_en: 'Campaign List',
        title_id: 'Monitoring Detail Campaign & Status Potong Harga',
        title_en: 'Detailed Campaign & Price-Cut Monitor',
        caption_id:
          'Daftar seluruh campaign aktif per cabang dengan progres SKU sudah/belum dipotong, deteksi perubahan harga master, dan omset SKU.',
        caption_en:
          'Full list of active branch campaigns tracking completed vs. pending price cuts, master price changes, and SKU revenue.'
      },
      {
        file: 'LIST CAMPAIGN ARSIP OMSET.png',
        menuKey: 'campaign',
        tab_id: 'Arsip Omset',
        tab_en: 'Revenue Archive',
        title_id: 'Arsip Rekap Omset Campaign Bulanan (Terkunci)',
        title_en: 'Monthly Locked Campaign Revenue Archive',
        caption_id:
          'Snapshot omset total vs estimasi GMV campaign dan rasio kontribusi per cabang yang terkunci otomatis setiap ganti bulan.',
        caption_en:
          'Month-end locked snapshots comparing total revenue, estimated campaign GMV, and contribution ratios per branch.'
      },
      {
        file: 'LIST CAMPAIGN GMV RESMI SC.png',
        menuKey: 'campaign',
        tab_id: 'GMV Resmi SC',
        tab_en: 'Official GMV',
        title_id: 'Data GMV Resmi Campaign Mega (Seller Center)',
        title_en: 'Official Seller Center Campaign GMV Log',
        caption_id:
          'Konsolidasi GMV resmi, jumlah pesanan, dan unit terjual YTD dari Seller Center seluruh cabang yang langsung tersambung ke Dashboard.',
        caption_en:
          'Consolidated YTD official GMV, order counts, and units sold from Seller Center across branches, wired directly into the KPI panel.'
      }
    ]
  },
  {
    id: 'case-3',
    indexNum: '03',
    number: 'CASE 03',
    tags: ['Actionable Insight', 'Retention Queue', 'SKU Diagnostics', 'CS Scorecard'],
    id_copy: {
      title: 'Actionable Insight, Diagnostik Produk & Retensi Pelanggan',
      summary:
        'Mengubah riwayat transaksi mentah menjadi daftar prioritas follow-up pelanggan siap pakai untuk tim CS, lengkap dengan diagnosa penyebab SKU turun dan rekap omset hasil closing.',
      techNote:
        'Skor prioritas dari rasio keterlambatan siklus beli pribadi, perbandingan harga Marketplace vs Web otomatis, batas anti-spam follow-up, dan auto-closing log.',
      problem:
        'Laporan penjualan bulanan sebelumnya hanya pasif—tim tidak tahu pelanggan repeat mana yang mulai berhenti beli, kapan harus disapa, atau kenapa omset SKU tertentu turun.',
      system:
        'Mesin antrean prioritas retensi beserta draf pesan WA dan selisih harga Web, klasifikasi akar masalah SKU turun, serta scorecard KPI follow-up per PIC CS.',
      impact:
        'Tim CS bekerja berdasarkan daftar prioritas yang terukur setiap hari, penyebab penurunan SKU langsung terpetakan, dan omset hasil win-back tercatat otomatis.'
    },
    en_copy: {
      title: 'Actionable Insight, Product Diagnostics & Customer Retention',
      summary:
        'Turning raw order logs into a daily prioritized follow-up queue for CS teams, paired with SKU decline root-cause diagnostics and automated closing scorecards.',
      techNote:
        'Priority scoring from each buyer’s personal repurchase cycle, automated Marketplace vs. Web savings comparison, anti-spam outreach caps, and auto-closing logs.',
      problem:
        'Monthly sales sheets stayed passive—teams lacked clarity on which repeat buyers were lapsing, when to reach out, or why specific SKUs dropped.',
      system:
        'Retention priority engine with tailored WhatsApp drafts and Web price hooks, automated SKU decline classification, and per-PIC CS follow-up KPI scorecards.',
      impact:
        'CS teams follow a structured daily queue instead of guesswork, SKU drop causes are isolated immediately, and recovered win-back revenue is tracked automatically.'
    },
    slides: [
      {
        file: 'ACTIONABLE INSIGHT DASHBOARD DIAGNOSTIK.png',
        menuKey: 'analisa',
        tab_id: 'Dashboard Diagnostik',
        tab_en: 'Diagnostic Dashboard',
        title_id: 'Antrean Prioritas Retensi, Harga Web & Draf Follow-Up',
        title_en: 'Retention Priority Queue, Web Pricing & Outreach Drafts',
        caption_id:
          'Menghitung keterlambatan dari siklus beli tiap pelanggan, membandingkan hemat Marketplace vs Web, mengatur batas anti-spam, dan membuat draf WA otomatis.',
        caption_en:
          'Measures delay against each customer’s repurchase cycle, compares Marketplace vs. Web savings, enforces anti-spam caps, and builds tailored outreach drafts.'
      },
      {
        file: 'ACTIONABLE INSIGHT DIAGNOSTIK PRODUK.png',
        menuKey: 'analisa',
        tab_id: 'Diagnostik Produk',
        tab_en: 'Product Diagnostics',
        title_id: 'Diagnostik Penyebab Penurunan & Kenaikan SKU',
        title_en: 'SKU Growth & Decline Root-Cause Diagnostics',
        caption_id:
          'Mengelompokkan otomatis penyebab penurunan tiap SKU (Customer Utama Berhenti, Stok Kosong, Kalah Harga, atau Musiman) lengkap dengan batas diskon aman margin.',
        caption_en:
          'Classifies why individual SKUs drop (Key Customer Churned, Stockout, Price Gap, or Seasonal) alongside margin-safe discount limits.'
      },
      {
        file: 'ACTIONABLE INSIGHT REKAP HASIL FU CS.png',
        menuKey: 'analisa',
        tab_id: 'Rekap Hasil FU CS',
        tab_en: 'CS Scorecard',
        title_id: 'Scorecard KPI Follow-Up CS, Rekap per Lapak & Log Closing',
        title_en: 'CS Follow-Up KPI Scorecard, Channel Recap & Closing Log',
        caption_id:
          'Memantau Response Rate, Win-Back Rate, progres mingguan, kontribusi per lapak, hingga log rincian omset closing hasil follow-up secara otomatis.',
        caption_en:
          'Tracks Response Rate, Win-Back Rate, weekly outreach progress, channel breakdowns, and auto-closed revenue logs per PIC.'
      }
    ]
  }
];

/* ============================================================================
   5. STATE, DETEKSI COVER & MODE (DRAMATIS vs HALUS), HELPERS
   ============================================================================ */
let currentLang = localStorage.getItem('portfolio_lang') || 'id';
if (!TRANSLATIONS[currentLang]) currentLang = 'id';

function resolveMotionMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramMode = (params.get('mode') || '').toLowerCase();
    if (paramMode === 'halus' || paramMode === 'subtle') return 'subtle';
    if (paramMode === 'dramatis' || paramMode === 'dramatic') return 'dramatic';
  } catch (_) {}
  return SITE_CONFIG.motionMode === 'subtle' ? 'subtle' : 'dramatic';
}

function resolveShowCover() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramCover = (params.get('cover') || '').toLowerCase();
    if (paramCover === 'on' || paramCover === 'true' || paramCover === '1') return true;
    if (paramCover === 'off' || paramCover === 'false' || paramCover === '0') return false;
  } catch (_) {}
  return Boolean(SITE_CONFIG.showCover);
}

const ACTIVE_MOTION_MODE = resolveMotionMode();
const SHOW_COVER = resolveShowCover();

document.body.classList.toggle('mode-dramatic', ACTIVE_MOTION_MODE === 'dramatic');
document.body.classList.toggle('mode-subtle', ACTIVE_MOTION_MODE === 'subtle');
document.body.classList.toggle('no-cover', !SHOW_COVER);
document.body.classList.toggle('is-on-cover', SHOW_COVER);

const MOTION_PRESETS = {
  subtle: {
    recedeScale: 0.032,
    recedeShiftY: 18,
    recedeBlur: 0,
    veilMax: 0.44,
    bgParallax: 28,
    midParallax: 0,
    frontParallax: 0,
    curtainRadiusMax: 0
  },
  dramatic: {
    recedeScale: 0.10,
    recedeShiftY: 44,
    recedeBlur: 3.0,
    veilMax: 0.78,
    bgParallax: 95,
    midParallax: 34,
    frontParallax: 66,
    curtainRadiusMax: 28
  }
};

const activeSlideIndex = {};
const revealedCaseIds = new Set();
CASE_STUDIES.forEach(c => { activeSlideIndex[c.id] = 0; });

let lbState = {
  open: false,
  caseId: null,
  slideIdx: 0,
  zoom: 1,
  dragging: false,
  startX: 0,
  startY: 0,
  scrollLeft: 0,
  scrollTop: 0
};

let toastTimer = null;
let revealObserver = null;

function assetPath(filename) {
  return `${SITE_CONFIG.assetsFolder}/${encodeURIComponent(filename)}`;
}

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.id[key] || key;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================================
   6. KONFIGURASI KONTAK, CV, COVER & FOTO HERO DINAMIS
   ============================================================================ */
function applySiteConfig() {
  const cvUrl = assetPath(SITE_CONFIG.cvFile);
  document.querySelectorAll('.js-cv-link').forEach(el => {
    el.setAttribute('href', cvUrl);
  });

  // Top-jump links (Brand logo & Back to top) point to #cover when cover is ON, or #hero when OFF
  const topTarget = SHOW_COVER ? 'cover' : 'hero';
  document.querySelectorAll('.js-top-link').forEach(el => {
    el.setAttribute('href', `#${topTarget}`);
    el.dataset.target = topTarget;
  });

  const coverImg = document.querySelector('.cover-art');
  if (coverImg && SITE_CONFIG.coverImage) {
    coverImg.src = assetPath(SITE_CONFIG.coverImage);
    coverImg.loading = SHOW_COVER ? 'eager' : 'lazy';
  }

  document.querySelectorAll('.js-email-link').forEach(el => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });
  document.querySelectorAll('.js-email-text').forEach(el => {
    el.textContent = SITE_CONFIG.email;
  });

  document.querySelectorAll('.js-linkedin-link').forEach(el => {
    el.setAttribute('href', SITE_CONFIG.linkedin);
  });

  const heroLayout = document.getElementById('heroLayout');
  const heroPhotoWrap = document.getElementById('heroPhotoWrap');
  const heroPhotoCard = document.getElementById('heroPhotoCard');
  if (heroLayout && heroPhotoWrap && heroPhotoCard) {
    if (SITE_CONFIG.heroPhoto && SITE_CONFIG.heroPhoto.trim() !== '') {
      heroPhotoCard.innerHTML = '';
      const img = document.createElement('img');
      img.id = 'heroPhotoImg';
      img.src = assetPath(SITE_CONFIG.heroPhoto.trim());
      img.alt = 'Wolfhardus Alexander Rabu';
      heroPhotoCard.appendChild(img);
      heroPhotoWrap.classList.remove('hidden');
      heroLayout.classList.add('has-photo');
    } else {
      heroPhotoCard.innerHTML = '';
      heroPhotoWrap.classList.add('hidden');
      heroLayout.classList.remove('has-photo');
    }
  }

  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = Math.max(2027, new Date().getFullYear());
  }
}

/* ============================================================================
   7. RENDER STUDI KASUS PER BAB (ISOLATED MOUNT) & MENU APPS SCRIPT
   ============================================================================ */
function buildMenuDropdownHTML(menuKey) {
  const menu = APPS_MENUS[menuKey];
  if (!menu) return '';

  const itemsHTML = menu.items.map(item => {
    if (item.sep) {
      return '<div class="apps-menu-sep"></div>';
    }
    if (item.children && item.children.length > 0) {
      const subItems = item.children.map(child =>
        `<button type="button" class="apps-menu-item js-demo-action" data-action="${escapeHtml(item.label + ' → ' + child)}">
          <span>${escapeHtml(child)}</span>
        </button>`
      ).join('');

      return `
        <div class="apps-submenu-wrap">
          <button type="button" class="apps-menu-item js-submenu-toggle">
            <span>${escapeHtml(item.label)}</span>
            <span class="submenu-arrow">&#9656;</span>
          </button>
          <div class="apps-submenu-panel">${subItems}</div>
        </div>
      `;
    }
    return `
      <button type="button" class="apps-menu-item js-demo-action" data-action="${escapeHtml(item.label)}">
        <span>${escapeHtml(item.label)}</span>
      </button>
    `;
  }).join('');

  return `
    <div class="apps-menu-wrapper">
      <button type="button" class="apps-menu-trigger js-menu-toggle" aria-expanded="false">
        <span>${escapeHtml(menu.label)}</span>
        <span class="caret">&#9662;</span>
      </button>
      <div class="apps-dropdown" role="menu">
        <div class="apps-dropdown-header">${escapeHtml(t('menu_dropdown_hint'))}</div>
        ${itemsHTML}
      </div>
    </div>
  `;
}

function buildCaseStudyHTML(cs, skipRevealAnim) {
  const copy = currentLang === 'en' ? cs.en_copy : cs.id_copy;
  const idx = activeSlideIndex[cs.id] || 0;
  const slide = cs.slides[idx];
  const slideTitle = currentLang === 'en' ? slide.title_en : slide.title_id;
  const slideCaption = currentLang === 'en' ? slide.caption_en : slide.caption_id;

  const tagsHTML = cs.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('');
  const tabsHTML = cs.slides.map((s, sIdx) => {
    const label = currentLang === 'en' ? s.tab_en : s.tab_id;
    return `<button type="button" class="slide-tab ${sIdx === idx ? 'active' : ''}" data-case="${cs.id}" data-slide="${sIdx}">${escapeHtml(label)}</button>`;
  }).join('');

  const visClass = skipRevealAnim ? ' is-visible' : '';

  return `
    <article class="case-entry" data-case-card="${cs.id}">
      <div class="case-header-grid parallax-layer reveal-item reveal-delay-2${visClass}" data-parallax="mid">
        <div class="case-aside-col">
          <div class="case-index-line">
            <span class="case-idx-num">${escapeHtml(cs.indexNum)}</span>
            <span class="case-idx-label">${escapeHtml(cs.number)}</span>
          </div>
          <div class="case-tags">${tagsHTML}</div>
          <div class="tech-note">
            <span class="tech-note-label">${escapeHtml(t('label_tech_note'))}</span>
            <p>${escapeHtml(copy.techNote)}</p>
          </div>
        </div>

        <div class="case-main-col">
          <h2 class="case-title">${escapeHtml(copy.title)}</h2>
          <p class="case-summary">${escapeHtml(copy.summary)}</p>

          <div class="case-facts">
            <div class="case-fact-item">
              <span class="case-fact-label">${escapeHtml(t('label_problem'))}</span>
              <p>${escapeHtml(copy.problem)}</p>
            </div>
            <div class="case-fact-item">
              <span class="case-fact-label">${escapeHtml(t('label_system'))}</span>
              <p>${escapeHtml(copy.system)}</p>
            </div>
            <div class="case-fact-item is-impact">
              <span class="case-fact-label">${escapeHtml(t('label_impact'))}</span>
              <p>${escapeHtml(copy.impact)}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="case-viewer parallax-layer reveal-item reveal-delay-3${visClass}" data-parallax="front">
        <div class="viewer-top-strip">
          <div class="slide-tabs" role="tablist">${tabsHTML}</div>
          <div class="slide-arrows">
            <button type="button" class="arrow-btn js-slide-step" data-case="${cs.id}" data-dir="-1" aria-label="Previous">&lsaquo;</button>
            <span class="slide-counter">${idx + 1} / ${cs.slides.length}</span>
            <button type="button" class="arrow-btn js-slide-step" data-case="${cs.id}" data-dir="1" aria-label="Next">&rsaquo;</button>
          </div>
        </div>

        <div class="sheet-window">
          <div class="sheet-toolbar">
            <div class="toolbar-left">
              <span class="sheet-doc-label">PORTOFOLIO_ALEXANDER</span>
              ${buildMenuDropdownHTML(slide.menuKey)}
            </div>

            <div class="toolbar-right">
              <button type="button" class="toolbar-icon-btn js-open-lightbox" data-case="${cs.id}" data-slide="${idx}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                <span>${escapeHtml(t('btn_zoom'))}</span>
              </button>
            </div>
          </div>

          <div class="sheet-stage js-open-lightbox" data-case="${cs.id}" data-slide="${idx}">
            <img src="${assetPath(slide.file)}" alt="${escapeHtml(slideTitle)}" loading="eager" />
          </div>
        </div>

        <div class="slide-caption-bar">
          <p class="slide-caption-text">
            <strong>${escapeHtml(slideTitle)}</strong>
            ${escapeHtml(slideCaption)}
          </p>
        </div>
      </div>
    </article>
  `;
}

function renderSingleCaseStudy(caseId, forceVisible = false) {
  const cs = CASE_STUDIES.find(c => c.id === caseId);
  const mount = document.getElementById(`mount-${caseId}`);
  if (!cs || !mount) return;

  const alreadyRevealed = forceVisible || revealedCaseIds.has(caseId);
  mount.innerHTML = buildCaseStudyHTML(cs, alreadyRevealed);

  if (!alreadyRevealed && revealObserver) {
    mount.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));
  } else if (alreadyRevealed) {
    revealedCaseIds.add(caseId);
  }

  const img = mount.querySelector('.sheet-stage img');
  if (img) {
    img.addEventListener('load', scheduleStickyRecalc, { once: true });
  }
  scheduleStickyRecalc();
}

function renderAllCaseStudies(forceVisible = false) {
  CASE_STUDIES.forEach(cs => renderSingleCaseStudy(cs.id, forceVisible));
}

/* ============================================================================
   8. MESIN COVER + CHAPTER STACKED REVEAL + 3-LAYER PARALLAX (60FPS)
   ============================================================================ */
const allChapterPanels = Array.from(document.querySelectorAll('.chapter-panel'));
const chapterPanels = SHOW_COVER
  ? allChapterPanels
  : allChapterPanels.filter(p => p.dataset.anchor !== 'cover');

const allRailItems = Array.from(document.querySelectorAll('.rail-item'));
const railItems = SHOW_COVER
  ? allRailItems
  : allRailItems.filter(item => item.dataset.target !== 'cover');

const navGroupLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav-group]'));
const scrollProgressBar = document.getElementById('scrollProgressBar');
const scrollCue = document.getElementById('scrollCue');
const heroAnchorEl = document.getElementById('hero');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scrollTicking = false;
let recalcTimer = null;

function isStackedModeActive() {
  return window.innerWidth > 900 && !prefersReducedMotion.matches;
}

function resetPanelEffects(panel) {
  panel.style.top = '';
  panel.style.borderTopLeftRadius = '';
  panel.style.borderTopRightRadius = '';
  const inner = panel.querySelector('.chapter-inner');
  const veil = panel.querySelector('.chapter-veil');
  const bg = panel.querySelector('.chapter-bg');
  if (inner) {
    inner.style.transform = '';
    inner.style.filter = '';
  }
  if (veil) veil.style.opacity = '0';
  if (bg) bg.style.transform = '';
  panel.querySelectorAll('.parallax-layer').forEach(layer => {
    layer.style.transform = '';
  });
}

function updateStickyOffsets() {
  if (!isStackedModeActive()) {
    chapterPanels.forEach(resetPanelEffects);
    updateScrollEffects();
    return;
  }

  const vh = window.innerHeight;
  chapterPanels.forEach(panel => {
    const panelH = panel.offsetHeight;
    const stickyTop = panelH > vh ? Math.round(vh - panelH) : 0;
    panel.style.top = `${stickyTop}px`;
  });

  updateScrollEffects();
}

function scheduleStickyRecalc() {
  clearTimeout(recalcTimer);
  recalcTimer = setTimeout(() => {
    requestAnimationFrame(updateStickyOffsets);
  }, 40);
}

/**
 * Mesin Efek Scroll 60fps:
 * - Jika SHOW_COVER = true: Navbar & Chapter Rail tersembunyi bersih saat di Cover,
 *   lalu meluncur muncul saat mulai menuju Profil (#hero).
 * - Jika SHOW_COVER = false: Navbar & Chapter Rail langsung aktif sejak awal di #hero.
 * - Preset 'dramatic':
 *     1) 3-layer parallax (bg ±95px, mid +34px->0, front +66px->0 saat tirai naik)
 *     2) Bab yang mulai tertutup mundur (scale 0.90), veil 0.78, depth blur 3px
 *     3) Sudut atas bab baru melengkung 28px lalu melurus mulus ke 0px saat terkunci
 * - Preset 'subtle' (?mode=halus):
 *     1) Parallax ringan pada bg (±28px)
 *     2) Bab tertinggal mundur tipis (scale 0.968), veil 0.44, tanpa blur
 * - Ketika bab aktif & diam dibaca, transform & filter = '' (100% tajam).
 */
function updateScrollEffects() {
  scrollTicking = false;
  const scrollY = window.scrollY;
  const vh = window.innerHeight;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const preset = MOTION_PRESETS[ACTIVE_MOTION_MODE] || MOTION_PRESETS.dramatic;

  if (SHOW_COVER) {
    const heroTriggerY = heroAnchorEl ? Math.max(120, heroAnchorEl.offsetTop - vh * 0.42) : vh * 0.55;
    document.body.classList.toggle('is-on-cover', scrollY < heroTriggerY);
  } else {
    document.body.classList.remove('is-on-cover');
  }

  if (scrollCue) {
    const heroTop = heroAnchorEl ? heroAnchorEl.offsetTop : 0;
    scrollCue.classList.toggle('is-hidden', scrollY > heroTop + 90);
  }

  if (scrollProgressBar) {
    const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
    scrollProgressBar.style.width = `${pct.toFixed(2)}%`;
  }

  // Active chapter indicator from visible non-sticky anchors
  let activeIdx = 0;
  const probeY = scrollY + vh * 0.35;
  chapterPanels.forEach((panel, idx) => {
    const anchorId = panel.dataset.anchor;
    const anchorEl = anchorId ? document.getElementById(anchorId) : panel;
    const topPos = anchorEl ? anchorEl.offsetTop : panel.offsetTop;
    if (topPos <= probeY) {
      activeIdx = idx;
    }
  });

  railItems.forEach((item, idx) => {
    item.classList.toggle('active', idx === activeIdx);
  });

  const activeNavGroup = chapterPanels[activeIdx] ? chapterPanels[activeIdx].dataset.nav : '';
  navGroupLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.navGroup === activeNavGroup);
  });

  if (!isStackedModeActive()) return;

  chapterPanels.forEach((panel, idx) => {
    const inner = panel.querySelector('.chapter-inner');
    const veil = panel.querySelector('.chapter-veil');
    const bg = panel.querySelector('.chapter-bg');
    const nextPanel = chapterPanels[idx + 1];
    const rect = panel.getBoundingClientRect();

    // 1. Dynamic curved curtain corners on incoming chapters (dramatic mode, never on first visible chapter)
    if (idx > 0 && preset.curtainRadiusMax > 0) {
      if (rect.top > 2 && rect.top < vh) {
        const enterRatio = Math.min(1, Math.max(0, rect.top / vh));
        const radius = Math.round(enterRatio * preset.curtainRadiusMax);
        panel.style.borderTopLeftRadius = `${radius}px`;
        panel.style.borderTopRightRadius = `${radius}px`;
      } else {
        panel.style.borderTopLeftRadius = '';
        panel.style.borderTopRightRadius = '';
      }
    }

    // 2. Receding depth effect on current chapter as next chapter slides over
    if (nextPanel && inner && veil) {
      const nextTop = nextPanel.getBoundingClientRect().top;
      if (nextTop < vh) {
        const progress = Math.min(1, Math.max(0, (vh - nextTop) / vh));
        const eased = progress * progress * (3 - 2 * progress); // smoothstep
        const scale = 1 - eased * preset.recedeScale;
        const isCoverPanel = panel.dataset.anchor === 'cover';
        const shiftY = isCoverPanel ? -eased * (preset.recedeShiftY * 0.5) : -eased * preset.recedeShiftY;
        inner.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        veil.style.opacity = (eased * preset.veilMax).toFixed(3);

        if (preset.recedeBlur > 0 && eased > 0.03) {
          inner.style.filter = `blur(${(eased * preset.recedeBlur).toFixed(2)}px)`;
        } else {
          inner.style.filter = '';
        }
      } else {
        inner.style.transform = '';
        inner.style.filter = '';
        veil.style.opacity = '0';
      }
    }

    // 3. Multi-layer parallax (bg slow, mid medium, front fast — all settle to 0 when pinned)
    if (rect.bottom > 0 && rect.top < vh) {
      const ratio = rect.top / vh;
      const clamped = Math.max(-1, Math.min(1, ratio));

      if (bg) {
        const bgOffset = clamped * -preset.bgParallax;
        bg.style.transform = `translate3d(0, ${bgOffset.toFixed(2)}px, 0)`;
      }

      if (preset.midParallax > 0 || preset.frontParallax > 0) {
        const enterProgress = rect.top > 1 ? Math.min(1, rect.top / vh) : 0;
        const layers = panel.querySelectorAll('.parallax-layer');
        layers.forEach(layer => {
          if (enterProgress > 0.005) {
            const kind = layer.dataset.parallax;
            const travel = kind === 'front' ? preset.frontParallax : preset.midParallax;
            const offsetY = enterProgress * travel;
            layer.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
          } else {
            layer.style.transform = '';
          }
        });
      }
    }
  });
}

function requestScrollUpdate() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollEffects);
  }
}

function scrollToChapter(targetId) {
  const safeId = !SHOW_COVER && targetId === 'cover' ? 'hero' : targetId;
  const anchorEl = document.getElementById(safeId);
  if (!anchorEl) return;
  const targetY = Math.max(0, anchorEl.offsetTop);
  window.scrollTo({
    top: targetY,
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
  });
}

/* IntersectionObserver for staggered entrance glide */
function setupRevealObserver() {
  if (prefersReducedMotion.matches || typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('is-visible'));
    CASE_STUDIES.forEach(c => revealedCaseIds.add(c.id));
    return;
  }

  document.documentElement.classList.add('js-motion-ready');
  revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          const caseCard = entry.target.closest('[data-case-card]');
          if (caseCard) {
            revealedCaseIds.add(caseCard.dataset.caseCard);
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -3% 0px' }
  );

  document.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));
}

/* ============================================================================
   9. PENGALIH BAHASA (ID | EN)
   ============================================================================ */
function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'id';
  localStorage.setItem('portfolio_lang', currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[currentLang][key]) {
      el.textContent = TRANSLATIONS[currentLang][key];
    }
  });

  renderAllCaseStudies(false);

  if (lbState.open) {
    updateLightboxContent();
  }
}

/* ============================================================================
   10. LIGHTBOX FULLSCREEN + ZOOM, DOUBLE-CLICK & PAN (ANTI-NULL)
   ============================================================================ */
const lbEl = document.getElementById('lightbox');
const lbStage = document.getElementById('lbStage');
const lbCanvas = document.getElementById('lbCanvas');
const lbCaseBadge = document.getElementById('lbCaseBadge');
const lbTitle = document.getElementById('lbTitle');
const lbCaption = document.getElementById('lbCaption');
const lbZoomLevel = document.getElementById('lbZoomLevel');

function getOrCreateLightboxImage() {
  if (!lbCanvas) return null;
  let img = document.getElementById('lbImage');
  if (!img) {
    img = document.createElement('img');
    img.id = 'lbImage';
    img.draggable = false;
    img.addEventListener('load', () => {
      if (lbState.open && lbState.zoom > 1) {
        applyLightboxZoom(lbState.zoom);
      }
    });
    lbCanvas.appendChild(img);
  }
  return img;
}

function openLightbox(caseId, slideIdx) {
  if (!lbEl || !lbStage || !lbCanvas) return;
  lbState.open = true;
  lbState.caseId = caseId;
  lbState.slideIdx = Number.isNaN(slideIdx) ? 0 : slideIdx;
  lbState.zoom = 1;
  updateLightboxContent();
  lbEl.classList.add('open');
  lbEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lbEl) return;
  lbState.open = false;
  lbEl.classList.remove('open');
  lbEl.setAttribute('aria-hidden', 'true');
  if (lbCanvas) lbCanvas.innerHTML = '';
  document.body.style.overflow = '';
}

function updateLightboxContent() {
  const cs = CASE_STUDIES.find(c => c.id === lbState.caseId);
  if (!cs) return;
  const slide = cs.slides[lbState.slideIdx] || cs.slides[0];
  const title = currentLang === 'en' ? slide.title_en : slide.title_id;
  const caption = currentLang === 'en' ? slide.caption_en : slide.caption_id;

  if (lbCaseBadge) lbCaseBadge.textContent = `${cs.number} · ${lbState.slideIdx + 1}/${cs.slides.length}`;
  if (lbTitle) lbTitle.textContent = title;
  if (lbCaption) lbCaption.textContent = caption;

  const img = getOrCreateLightboxImage();
  if (img) {
    img.src = assetPath(slide.file);
    img.alt = title;
  }
  applyLightboxZoom(1);
}

function applyLightboxZoom(newZoom) {
  const img = document.getElementById('lbImage');
  const clamped = Math.min(3.0, Math.max(1, Math.round(newZoom * 100) / 100));
  lbState.zoom = clamped;
  if (lbZoomLevel) lbZoomLevel.textContent = `${Math.round(clamped * 100)}%`;

  if (!img || !lbStage) return;
  if (clamped > 1) {
    lbStage.classList.add('is-zoomed');
    const baseWidth = Math.max(img.naturalWidth || 1366, lbStage.clientWidth - 80);
    img.style.width = `${Math.round(baseWidth * (clamped / 1.4))}px`;
  } else {
    lbStage.classList.remove('is-zoomed');
    img.style.width = '';
    lbStage.scrollTo({ left: 0, top: 0 });
  }
}

function stepLightbox(dir) {
  const cs = CASE_STUDIES.find(c => c.id === lbState.caseId);
  if (!cs) return;
  lbState.slideIdx = (lbState.slideIdx + dir + cs.slides.length) % cs.slides.length;
  activeSlideIndex[cs.id] = lbState.slideIdx;
  renderSingleCaseStudy(cs.id, true);
  updateLightboxContent();
}

/* ============================================================================
   11. TOAST NOTIFICATION
   ============================================================================ */
function showToast(title, message) {
  const toastEl = document.getElementById('toast');
  const titleEl = document.getElementById('toastTitle');
  const msgEl = document.getElementById('toastMessage');
  if (!toastEl || !titleEl || !msgEl) return;

  titleEl.textContent = title;
  msgEl.textContent = message;
  toastEl.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 4200);
}

/* ============================================================================
   12. EVENT LISTENERS
   ============================================================================ */
function closeAllMenus(exceptWrapper = null) {
  document.querySelectorAll('.apps-menu-wrapper.open').forEach(w => {
    if (w !== exceptWrapper) {
      w.classList.remove('open');
      const btn = w.querySelector('.js-menu-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

document.addEventListener('click', e => {
  // Smooth chapter jump
  const chapterLink = e.target.closest('.js-chapter-link');
  if (chapterLink) {
    const targetId = chapterLink.dataset.target;
    if (targetId && document.getElementById(targetId)) {
      e.preventDefault();
      scrollToChapter(targetId);
      const navLinksEl = document.getElementById('navLinks');
      const mobileBtn = document.getElementById('mobileMenuBtn');
      if (navLinksEl) navLinksEl.classList.remove('open');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
      return;
    }
  }

  // Language switcher
  const langBtn = e.target.closest('.lang-btn');
  if (langBtn) {
    applyLanguage(langBtn.dataset.lang);
    return;
  }

  // Slide tab click (instant switch without re-animating chapter)
  const slideTab = e.target.closest('.slide-tab');
  if (slideTab) {
    const caseId = slideTab.dataset.case;
    const slideIdx = parseInt(slideTab.dataset.slide, 10);
    activeSlideIndex[caseId] = slideIdx;
    renderSingleCaseStudy(caseId, true);
    return;
  }

  // Slide prev/next button
  const stepBtn = e.target.closest('.js-slide-step');
  if (stepBtn) {
    const caseId = stepBtn.dataset.case;
    const dir = parseInt(stepBtn.dataset.dir, 10);
    const cs = CASE_STUDIES.find(c => c.id === caseId);
    if (cs) {
      activeSlideIndex[caseId] = (activeSlideIndex[caseId] + dir + cs.slides.length) % cs.slides.length;
      renderSingleCaseStudy(caseId, true);
    }
    return;
  }

  // Interactive Apps Script menu toggle
  const menuToggle = e.target.closest('.js-menu-toggle');
  if (menuToggle) {
    e.stopPropagation();
    const wrapper = menuToggle.closest('.apps-menu-wrapper');
    const willOpen = !wrapper.classList.contains('open');
    closeAllMenus(wrapper);
    wrapper.classList.toggle('open', willOpen);
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    return;
  }

  // Submenu toggle (touch & mobile friendly)
  const subToggle = e.target.closest('.js-submenu-toggle');
  if (subToggle) {
    e.stopPropagation();
    const wrap = subToggle.closest('.apps-submenu-wrap');
    const siblings = wrap.parentElement.querySelectorAll('.apps-submenu-wrap.sub-open');
    siblings.forEach(s => { if (s !== wrap) s.classList.remove('sub-open'); });
    wrap.classList.toggle('sub-open');
    return;
  }

  // Demo action clicked inside Apps Script dropdown
  const demoAction = e.target.closest('.js-demo-action');
  if (demoAction) {
    e.stopPropagation();
    const actionName = demoAction.dataset.action;
    closeAllMenus();
    showToast(
      t('toast_menu_title'),
      `${t('toast_menu_prefix')} "${actionName}". ${t('toast_menu_suffix')}`
    );
    return;
  }

  // Open Lightbox
  const openLbBtn = e.target.closest('.js-open-lightbox');
  if (openLbBtn) {
    e.stopPropagation();
    closeAllMenus();
    openLightbox(openLbBtn.dataset.case, parseInt(openLbBtn.dataset.slide, 10));
    return;
  }

  // Close open dropdown menus on outside click
  if (!e.target.closest('.apps-menu-wrapper')) {
    closeAllMenus();
  }
});

// Mobile navigation toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

// Copy Email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      copyEmailBtn.textContent = t('contact_copied');
      showToast(t('toast_copy_title'), t('toast_copy_msg'));
      setTimeout(() => {
        copyEmailBtn.textContent = t('contact_copy');
      }, 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  });
}

// Lightbox controls (null-safe)
const lbCloseBtn = document.getElementById('lbClose');
const lbZoomInBtn = document.getElementById('lbZoomIn');
const lbZoomOutBtn = document.getElementById('lbZoomOut');
const lbZoomResetBtn = document.getElementById('lbZoomReset');
const lbPrevBtn = document.getElementById('lbPrev');
const lbNextBtn = document.getElementById('lbNext');

if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
if (lbZoomInBtn) lbZoomInBtn.addEventListener('click', () => applyLightboxZoom(lbState.zoom + 0.4));
if (lbZoomOutBtn) lbZoomOutBtn.addEventListener('click', () => applyLightboxZoom(lbState.zoom - 0.4));
if (lbZoomResetBtn) lbZoomResetBtn.addEventListener('click', () => applyLightboxZoom(1));
if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepLightbox(1));

if (lbCanvas) {
  lbCanvas.addEventListener('dblclick', e => {
    if (e.target && e.target.id === 'lbImage') {
      applyLightboxZoom(lbState.zoom > 1 ? 1 : 1.8);
    }
  });
}

if (lbStage) {
  lbStage.addEventListener('click', e => {
    if (e.target === lbStage && lbState.zoom === 1) {
      closeLightbox();
    }
  });

  lbStage.addEventListener('mousedown', e => {
    if (lbState.zoom <= 1) return;
    lbState.dragging = true;
    lbStage.classList.add('dragging');
    lbState.startX = e.pageX - lbStage.offsetLeft;
    lbState.startY = e.pageY - lbStage.offsetTop;
    lbState.scrollLeft = lbStage.scrollLeft;
    lbState.scrollTop = lbStage.scrollTop;
  });

  lbStage.addEventListener('mousemove', e => {
    if (!lbState.dragging) return;
    e.preventDefault();
    const x = e.pageX - lbStage.offsetLeft;
    const y = e.pageY - lbStage.offsetTop;
    lbStage.scrollLeft = lbState.scrollLeft - (x - lbState.startX);
    lbStage.scrollTop = lbState.scrollTop - (y - lbState.startY);
  });
}

window.addEventListener('mouseup', () => {
  lbState.dragging = false;
  if (lbStage) lbStage.classList.remove('dragging');
});

document.addEventListener('keydown', e => {
  if (!lbState.open) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') stepLightbox(-1);
  else if (e.key === 'ArrowRight') stepLightbox(1);
  else if (e.key === '+' || e.key === '=') applyLightboxZoom(lbState.zoom + 0.4);
  else if (e.key === '-') applyLightboxZoom(lbState.zoom - 0.4);
  else if (e.key === '0') applyLightboxZoom(1);
});

// Scroll & resize bindings for Cover + Chapter Stacked Reveal & Multi-Layer Parallax
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleStickyRecalc, { passive: true });
window.addEventListener('load', updateStickyOffsets);

// Init
applySiteConfig();
setupRevealObserver();
applyLanguage(currentLang);
updateStickyOffsets();
