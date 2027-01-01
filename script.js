/**
 * Portfolio Interaktif — Wolfhardus Alexander Rabu (E-Commerce Specialist)
 * Pengaturan kontak, CV, foto Hero dinamis, pengalih bahasa (ID | EN),
 * galeri studi kasus, menu Apps Script interaktif, dan lightbox zoom + double-click.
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
  // Kosongkan ('') untuk mode Hero tipografi minimalis tanpa foto.
  // Jika nanti ingin menampilkan foto profil, unggah foto ke folder assets/
  // lalu isi nama filenya di sini, contoh: 'foto-profil.jpg'
  heroPhoto: ''
};

/* ============================================================================
   2. KAMUS BAHASA (ID & EN)
   ============================================================================ */
const TRANSLATIONS = {
  id: {
    nav_role: 'E-Commerce Specialist',
    nav_cases: 'Studi Kasus',
    nav_workflow: 'Otomasi Alur',
    nav_skills: 'Keahlian',
    nav_contact: 'Kontak',
    nav_cv: 'Unduh CV',

    hero_badge: 'E-Commerce Specialist',
    hero_title_1: 'Membangun Sistem Otomasi untuk',
    hero_title_2: 'Skala Pengelolaan Multi-Cabang & Marketplace.',
    hero_subtitle:
      'Saya Wolfhardus Alexander Rabu. Selama 4+ tahun berkarier sebagai E-Commerce Specialist lintas 9 cabang dan 15 toko marketplace, saya merancang sistem audit stok, kontrol harga campaign & margin voucher, serta dashboard actionable insight berbasis Google Apps Script untuk memangkas kerja manual dan mencegah kebocoran margin.',
    hero_cta_cases: 'Jelajahi Studi Kasus',
    hero_cta_cv: 'Unduh CV (PDF)',
    hero_cta_contact: 'Hubungi Saya',

    metric_1_unit: 'Tahun',
    metric_1_label: 'Pengalaman E-Commerce Specialist & Marketing',
    metric_2_unit: 'Cabang',
    metric_2_label: 'Koordinasi Stok, Harga & Laporan Nasional',
    metric_3_unit: 'Marketplace',
    metric_3_label: 'Shopee, TikTok Shop, Blibli & Multi-Channel',
    metric_4_unit: 'In-House',
    metric_4_label: 'Sistem Otomasi Apps Script & Dashboard Audit',

    cases_eyebrow: 'STUDI KASUS SISTEM',
    cases_title: '3 Sistem Utama Pengelolaan E-Commerce',
    cases_desc:
      'Setiap tangkapan layar dilengkapi tombol menu Apps Script interaktif di bagian atas bingkai untuk mendemonstrasikan kontrol 1-klik. Klik gambar mana pun untuk membuka mode zoom layar penuh.',
    guide_menu: 'Klik tombol menu berwarna di toolbar atas gambar untuk mencoba simulasi menu Apps Script.',
    guide_zoom: 'Klik area gambar atau tombol Perbesar untuk membaca detail angka tabel secara penuh.',

    label_problem: 'Masalah Bisnis',
    label_system: 'Sistem yang Dibangun',
    label_impact: 'Dampak Operasional',
    btn_zoom: 'Perbesar',
    menu_demo_badge: 'Demo',
    menu_dropdown_hint: 'Simulasi Menu Apps Script (1-Klik)',
    stage_zoom_hint: 'Klik untuk Perbesar & Baca Detail',

    wf_eyebrow: 'STUDI KASUS 04 • EFISIENSI ALUR KERJA',
    wf_title: 'Otomasi Ekstraksi Data Seller Center (Browser Helper)',
    wf_desc:
      'Menghubungkan antarmuka Seller Center multi-toko langsung ke database Google Sheets melalui skrip pembantu browser, menghilangkan proses ekspor-impor CSV berulang di 9 cabang.',
    wf_before_badge: 'SEBELUM OTOMASI',
    wf_before_title: 'Proses Manual & Rentan Selisih',
    wf_b1_t: 'Ekspor Berulang per Toko',
    wf_b1_d: 'Buka Seller Center satu per satu untuk 9 cabang & 15 toko, unduh file Excel/CSV kampanye, voucher, dan stok secara manual.',
    wf_b2_t: 'Rekonsiliasi & Format Manual',
    wf_b2_d: 'Menyamakan nama kolom berbeda antar marketplace, membersihkan baris duplikat, dan mencocokkan SKU secara manual dengan VLOOKUP.',
    wf_b3_t: 'Lambat Mendeteksi Kebocoran',
    wf_b3_d: 'Kenaikan harga master, voucher bolong, atau selisih ongkir baru ketahuan saat rekap akhir bulan setelah margin tergerus.',
    wf_after_badge: 'SESUDAH OTOMASI',
    wf_after_title: 'Pipeline 1-Klik Terintegrasi',
    wf_a1_t: 'Tarik Data 1-Klik di Browser',
    wf_a1_d: 'Skrip pembantu membaca metrik GMV resmi, status voucher aktif, dan daftar produk promo langsung dari halaman Seller Center.',
    wf_a2_t: 'Sinkronisasi Otomatis ke Master Sheet',
    wf_a2_d: 'Data masuk rapi ke tab arsip & dashboard, langsung dipadankan dengan kamus SKU dan harga modal terbaru via Apps Script.',
    wf_a3_t: 'Peringatan Dini & Aksi Cepat',
    wf_a3_d: 'Dashboard otomatis menyorot SKU wajib nol-kan, promo bentrok harga, hingga prioritas follow-up pelanggan siap eksekusi harian.',

    skills_eyebrow: 'KOMPETENSI & TOOLS',
    skills_title: 'Keahlian Inti E-Commerce & Sistem',
    skill_1_title: 'Marketplace Management',
    skill_1_desc: 'Pengelolaan toko harian lintas 9 cabang & 15 toko di Shopee, TikTok Shop, dan Blibli secara terstruktur.',
    skill_2_title: 'Commercial & Margin Governance',
    skill_2_desc: 'Pengawasan struktur harga campaign, evaluasi dampak voucher terhadap margin, serta audit kebocoran ongkir & potongan platform.',
    skill_3_title: 'Automation & Data Systems',
    skill_3_desc: 'Perancangan sistem kerja internal tanpa biaya software tambahan menggunakan ekosistem Google Workspace dan skrip browser.',

    contact_eyebrow: 'MARI BERDISKUSI',
    contact_title: 'Tertarik Membahas Sistem & Strategi E-Commerce?',
    contact_desc:
      'Terbuka untuk peluang peran E-Commerce Specialist, Marketplace Specialist, atau Commercial Data Specialist. Silakan hubungi melalui email atau LinkedIn, atau unduh CV lengkap saya.',
    contact_email_label: 'Email',
    contact_copy: 'Salin',
    contact_copied: 'Tersalin',
    contact_cv_label: 'Curriculum Vitae',
    contact_cv_action: 'Unduh CV Terbaru (PDF)',

    footer_disclaimer:
      'Catatan Privasi: Seluruh nama toko, kode cabang, nama produk, nomor pesanan, nominal omset, dan identitas pelanggan pada tangkapan layar merupakan data simulasi (dummy) yang disanitasi demi menjaga kerahasiaan data perusahaan.',
    lb_reset: 'Pas Layar',
    lb_hint: 'Klik ganda gambar atau gunakan + / − untuk zoom, geser saat diperbesar, atau tekan Esc untuk menutup.',
    toast_menu_title: 'Simulasi Otomasi 1-Klik',
    toast_menu_prefix: 'Menjalankan perintah',
    toast_menu_suffix: 'Di sistem produksi, aksi ini memproses sinkronisasi & pembaruan tab secara otomatis.',
    toast_copy_title: 'Email Disalin',
    toast_copy_msg: 'Alamat email berhasil disalin ke clipboard.'
  },
  en: {
    nav_role: 'E-Commerce Specialist',
    nav_cases: 'Case Studies',
    nav_workflow: 'Workflow',
    nav_skills: 'Skills',
    nav_contact: 'Contact',
    nav_cv: 'Download CV',

    hero_badge: 'E-Commerce Specialist',
    hero_title_1: 'Building Automation Systems for',
    hero_title_2: 'Multi-Branch & Marketplace Scale.',
    hero_subtitle:
      'I am Wolfhardus Alexander Rabu. With 4+ years as an E-Commerce Specialist managing 9 branches and 15 marketplace stores, I design in-house stock audit systems, campaign & voucher margin controls, and actionable retention dashboards powered by Google Apps Script to cut manual work and protect profitability.',
    hero_cta_cases: 'Explore Case Studies',
    hero_cta_cv: 'Download CV (PDF)',
    hero_cta_contact: 'Get in Touch',

    metric_1_unit: 'Years',
    metric_1_label: 'E-Commerce Specialist & Marketing Experience',
    metric_2_unit: 'Branches',
    metric_2_label: 'National Stock, Pricing & Reporting Coordination',
    metric_3_unit: 'Marketplaces',
    metric_3_label: 'Shopee, TikTok Shop, Blibli & Multi-Channel',
    metric_4_unit: 'In-House',
    metric_4_label: 'Google Apps Script Automation & Audit Dashboards',

    cases_eyebrow: 'SYSTEM CASE STUDIES',
    cases_title: '3 Core E-Commerce Automation Systems',
    cases_desc:
      'Each screenshot features an interactive Apps Script menu button in the top toolbar to demonstrate 1-click controls. Click any image to open fullscreen zoom mode.',
    guide_menu: 'Click the highlighted menu button in the top toolbar of any viewer to preview the Apps Script dropdown.',
    guide_zoom: 'Click any screenshot or the Zoom button to inspect detailed dashboard figures at full clarity.',

    label_problem: 'Business Challenge',
    label_system: 'System Built',
    label_impact: 'Business Impact',
    btn_zoom: 'Zoom',
    menu_demo_badge: 'Demo',
    menu_dropdown_hint: 'Apps Script Menu Preview (1-Click)',
    stage_zoom_hint: 'Click to Zoom & Inspect Details',

    wf_eyebrow: 'CASE STUDY 04 • WORKFLOW EFFICIENCY',
    wf_title: 'Seller Center Data Extraction Automation (Browser Helper)',
    wf_desc:
      'Bridging multi-store Seller Center interfaces directly into Google Sheets databases via browser helper scripts, eliminating repetitive CSV export-import cycles across 9 branches.',
    wf_before_badge: 'BEFORE AUTOMATION',
    wf_before_title: 'Manual & Error-Prone Process',
    wf_b1_t: 'Repetitive Exports per Store',
    wf_b1_d: 'Opening Seller Center one by one across 9 branches & 15 stores to manually download campaign, voucher, and stock spreadsheets.',
    wf_b2_t: 'Manual Formatting & Reconciliation',
    wf_b2_d: 'Standardizing different column headers across platforms, deduplicating rows, and matching SKUs manually via VLOOKUP.',
    wf_b3_t: 'Delayed Leakage Detection',
    wf_b3_d: 'Master price hikes, missing vouchers, or shipping fee discrepancies were only caught during month-end recaps after margin erosion.',
    wf_after_badge: 'AFTER AUTOMATION',
    wf_after_title: 'Integrated 1-Click Pipeline',
    wf_a1_t: '1-Click Browser Capture',
    wf_a1_d: 'Helper scripts read official GMV metrics, active voucher statuses, and campaign product lists directly from Seller Center pages.',
    wf_a2_t: 'Automated Master Sheet Sync',
    wf_a2_d: 'Structured data flows straight into archive & dashboard tabs, automatically cross-checked against SKU dictionaries and updated base prices.',
    wf_a3_t: 'Early Alerts & Daily Action Lists',
    wf_a3_d: 'Dashboards instantly highlight zero-stock SKUs, price-conflict promos, and prioritized customer retention queues ready for daily execution.',

    skills_eyebrow: 'COMPETENCIES & TOOLS',
    skills_title: 'Core E-Commerce & Systems Expertise',
    skill_1_title: 'Marketplace Management',
    skill_1_desc: 'Structured daily store management across 9 branches and 15 stores on Shopee, TikTok Shop, and Blibli.',
    skill_2_title: 'Commercial & Margin Governance',
    skill_2_desc: 'Campaign price supervision, voucher margin impact monitoring, and platform fee / shipping discrepancy auditing.',
    skill_3_title: 'Automation & Data Systems',
    skill_3_desc: 'Designing internal zero-subscription automation pipelines using Google Workspace ecosystems and browser scripting.',

    contact_eyebrow: 'LET’S CONNECT',
    contact_title: 'Interested in Scalable E-Commerce Systems?',
    contact_desc:
      'Open to E-Commerce Specialist, Marketplace Specialist, or Commercial Data Specialist roles. Reach out via email or LinkedIn, or download my latest CV.',
    contact_email_label: 'Email',
    contact_copy: 'Copy',
    contact_copied: 'Copied',
    contact_cv_label: 'Curriculum Vitae',
    contact_cv_action: 'Download Latest CV (PDF)',

    footer_disclaimer:
      'Privacy Notice: All store names, branch codes, product names, order IDs, revenue numbers, and customer details shown in screenshots are anonymized simulation (dummy) data created to protect company confidentiality.',
    lb_reset: 'Fit Screen',
    lb_hint: 'Double-click image or use + / − to zoom, drag to pan while zoomed, or press Esc to close.',
    toast_menu_title: '1-Click Automation Preview',
    toast_menu_prefix: 'Triggered command',
    toast_menu_suffix: 'In production, this action automatically executes cross-sheet synchronization and dashboard updates.',
    toast_copy_title: 'Email Copied',
    toast_copy_msg: 'Email address has been copied to your clipboard.'
  }
};

/* ============================================================================
   3. STRUKTUR MENU APPS SCRIPT INTERAKTIF (SOLUSI 1)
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
    number: 'CASE STUDY 01',
    tags: ['Google Apps Script', 'SKU Matching', '9 Branches', 'Cancellation Audit'],
    id_copy: {
      title: 'Sistem Audit Stok Multi-Cabang & Pelacakan Pembatalan Kosong',
      summary:
        'Menghilangkan selisih stok antara gudang fisik (ERP/Accurate) dan 15 etalase marketplace sekaligus merekap pesanan batal akibat stok kosong secara otomatis dengan penjadwalan berkala.',
      problem:
        'Dengan 9 cabang dan ribuan variasi SKU, pengecekan stok kosong secara manual menyebabkan overselling, pembatalan pesanan berulang (terutama instan/sameday), dan penalti performa toko.',
      system:
        'Skrip pencocokan SKU otomatis lintas cabang untuk mendeteksi item wajib NOL-KAN MP dan ISI STOK, dipadukan dengan pelacak Pembatalan Kosong (kategori gudang vs vendor) berstatus anti-reset & jadwal otomatis.',
      impact:
        'Tim langsung menerima daftar aksi harian yang terprioritas (BARU vs BELUM) tanpa cek manual satu per satu, menekan risiko batal ulang dan menjaga skor kesehatan toko.'
    },
    en_copy: {
      title: 'Multi-Branch Stock Audit & Out-of-Stock Cancellation Tracker',
      summary:
        'Eliminating stock mismatches between physical warehouse inventory and 15 marketplace storefronts while automatically logging stockout cancellations on a scheduled trigger.',
      problem:
        'Managing thousands of SKUs across 9 branches manually led to overselling, repeated instant/sameday order cancellations, and marketplace store penalty risks.',
      system:
        'Automated cross-branch SKU matching scripts flagging zero-out (NOL-KAN MP) and restock actions, paired with a scheduled Stockout Cancellation Tracker separating warehouse vs. vendor shortages with anti-reset tracking.',
      impact:
        'Teams receive clear daily prioritized checklists (NEW vs. PENDING) with zero manual cross-checking, preventing repeat cancellations and safeguarding store health.'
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
          'Memisahkan otomatis daftar produk wajib dinolkan di marketplace (stok gudang 0) dan produk siap isi stok, lengkap dengan status pencocokan kamus SKU.',
        caption_en:
          'Automatically separates SKUs requiring immediate marketplace zero-out (warehouse stock 0) from restock opportunities, complete with SKU dictionary matching statuses.'
      },
      {
        file: 'PEMBATALAN KOSONG.png',
        menuKey: 'pembatalan',
        tab_id: 'Rekap Pembatalan Kosong',
        tab_en: 'Stockout Cancellation Log',
        title_id: 'Rekap & Checklist SKU Pembatalan Kosong',
        title_en: 'Stockout Cancellation Summary & Checklist',
        caption_id:
          'Merekap frekuensi pembatalan, kategori penyebab (Kosong Gudang vs Kosong Vendor), deteksi pesanan instan/sameday, dan rekomendasi tindakan otomatis.',
        caption_en:
          'Aggregates cancellation frequency, root cause (Warehouse vs. Vendor shortage), instant/sameday impact, and automated recommended actions.'
      }
    ]
  },
  {
    id: 'case-2',
    number: 'CASE STUDY 02',
    tags: ['Campaign Control', 'Voucher Margin Radar', 'Shipping Audit', 'Auto-Archive'],
    id_copy: {
      title: 'Pusat Kontrol Campaign, Radar Voucher & Audit Selisih Ongkir',
      summary:
        'Ekosistem pengawasan komersial terpadu untuk memantau jadwal campaign 8–9 cabang, mendeteksi harga master naik sebelum merugi, menjaga kuota voucher anti-bolong, dan mengaudit kebocoran ongkir/potongan >20%.',
      problem:
        'Banyaknya campaign berjalan paralel membuat kenaikan harga modal, promo bentrok, voucher kosong di cabang tertentu, dan selisih berat/ongkir kurir sering luput hingga menggerus margin bersih.',
      system:
        'Dashboard kalender campaign lintas cabang dengan validasi harga master otomatis, Radar Anti-Bolong Voucher dengan batas rasio biaya, arsip kunci omset bulanan, dan modul Audit Selisih Ongkir & Potongan >20%.',
      impact:
        'Seluruh anomali harga campaign, status voucher tiap cabang, dan transaksi tekor/bocor ongkir terdeteksi dalam satu layar kontrol sebelum menimbulkan kerugian berulang.'
    },
    en_copy: {
      title: 'Campaign Control Hub, Voucher Margin Radar & Shipping Audit',
      summary:
        'A unified commercial governance suite monitoring parallel campaigns across branches, flagging base price increases before losses occur, guarding voucher coverage, and auditing shipping/fee leakages >20%.',
      problem:
        'Running concurrent marketplace campaigns made base cost hikes, conflicting discounts, unconfigured branch vouchers, and courier weight discrepancies easy to miss—silently eroding net margins.',
      system:
        'Cross-branch campaign calendar dashboard with automated master price validation, Anti-Gap Voucher Radar with cost-ratio guardrails, locked monthly revenue archives, and a Shipping Discrepancy & >20% Fee Auditor.',
      impact:
        'Price conflicts, branch voucher gaps, and negative-margin orders are surfaced proactively in one control hub before causing recurring financial leakage.'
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
          'Memantau status aktif 8 cabang, peringatan SKU Master Naik/Belum Potong, perbandingan Omset DB vs GMV Resmi Seller Center, serta navigasi cepat daftar campaign.',
        caption_en:
          'Monitors active statuses across 8 branches, base-price hike & uncut SKU alerts, DB Revenue vs. Official Seller Center GMV, and quick campaign directory navigation.'
      },
      {
        file: 'LIST CAMPAIGN LIST VOUCHER.png',
        menuKey: 'campaign',
        tab_id: 'Radar Voucher',
        tab_en: 'Voucher Radar',
        title_id: 'Radar Anti-Bolong Voucher & Panduan Margin',
        title_en: 'Anti-Gap Voucher Radar & Margin Guardrails',
        caption_id:
          'Mengawasi ketersediaan voucher dan diskon ongkir lintas cabang beserta persentase biaya promo terhadap GMV agar tidak terjadi voucher kosong atau pembengkakan biaya.',
        caption_en:
          'Tracks active voucher and shipping discount coverage per branch alongside promo cost-to-GMV ratios to prevent coverage gaps or margin overrun.'
      },
      {
        file: 'CEK SELISIH ONGKIR.png',
        menuKey: 'ongkir',
        tab_id: 'Audit Selisih Ongkir',
        tab_en: 'Shipping Loss Audit',
        title_id: 'Sistem Audit Selisih Ongkir, Retur & Potongan > 20%',
        title_en: 'Shipping Discrepancy, Return & >20% Fee Audit',
        caption_id:
          'Mendeteksi otomatis pesanan minus/tekor, selisih ongkir dibayar pembeli vs tagihan kurir, beban retur, dan potongan bersih platform di atas ambang 20%.',
        caption_en:
          'Automatically flags negative-margin orders, buyer vs. courier shipping discrepancies, return shipping burdens, and net platform deductions exceeding 20%.'
      },
      {
        file: 'LIST CAMPAIGN LIST CAMPAIGN.png',
        menuKey: 'campaign',
        tab_id: 'Daftar Campaign',
        tab_en: 'Campaign Directory',
        title_id: 'Monitoring Detail Campaign & Status Potong Harga',
        title_en: 'Detailed Campaign & Price-Cut Status Monitor',
        caption_id:
          'Daftar seluruh campaign aktif per cabang dengan progres SKU sudah/belum dipotong, deteksi perubahan harga master, serta kontribusi omset SKU.',
        caption_en:
          'Full directory of active branch campaigns tracking completed vs. pending price cuts, master price mismatches, and SKU revenue contribution.'
      },
      {
        file: 'LIST CAMPAIGN ARSIP OMSET.png',
        menuKey: 'campaign',
        tab_id: 'Arsip Omset',
        tab_en: 'Locked Revenue Archive',
        title_id: 'Arsip Rekap Omset Campaign Bulanan (Terkunci)',
        title_en: 'Monthly Locked Campaign Revenue Archive',
        caption_id:
          'Snapshot rekap omset total vs estimasi GMV campaign dan rasio kontribusi per cabang yang terkunci otomatis setiap pergantian bulan untuk evaluasi historis.',
        caption_en:
          'Automatically locked month-end snapshots comparing total revenue, estimated campaign GMV, and contribution ratios per branch for historical tracking.'
      },
      {
        file: 'LIST CAMPAIGN GMV RESMI SC.png',
        menuKey: 'campaign',
        tab_id: 'GMV Resmi SC',
        tab_en: 'Official SC GMV',
        title_id: 'Data GMV Resmi Campaign Mega (Seller Center)',
        title_en: 'Official Seller Center Campaign GMV Log',
        caption_id:
          'Konsolidasi atribusi GMV resmi, pesanan, dan unit terjual YTD dari Seller Center seluruh cabang yang terhubung langsung ke panel KPI Dashboard.',
        caption_en:
          'Consolidated YTD official GMV attribution, orders, and units sold synced from Seller Center across branches directly into the main KPI dashboard.'
      }
    ]
  },
  {
    id: 'case-3',
    number: 'CASE STUDY 03',
    tags: ['Actionable Insight', 'Retention System', 'Product Diagnostics', 'CS KPI Tracking'],
    id_copy: {
      title: 'Dashboard Actionable Insight, Diagnostik Produk & Retensi Pelanggan',
      summary:
        'Sistem analitik penjualan yang mengubah riwayat transaksi mentah menjadi daftar prioritas follow-up pelanggan siap pakai bagi tim CS, lengkap dengan diagnosa akar masalah SKU turun dan scorecard hasil closing.',
      problem:
        'Data transaksi historis dan penurunan omset SKU sebelumnya hanya berhenti di laporan pasif—tim CS tidak tahu pelanggan mana yang mulai menjauh, kapan jadwal paling tepat menghubungi, dan produk apa yang harus ditawarkan.',
      system:
        'Mesin skoring prioritas berbasis siklus belanja pribadi pelanggan, pembanding harga Marketplace vs Web otomatis, generator draf follow-up siap kirim dengan aturan anti-spam, diagnostik penyebab penurunan SKU, dan rekap hasil FU per PIC CS.',
      impact:
        'Meningkatkan ketepatan eksekusi retensi pelanggan secara terukur, memetakan akar masalah produk turun (pelanggan berhenti, stok kosong, atau kalah harga), serta memudahkan evaluasi realisasi omset hasil follow-up.'
    },
    en_copy: {
      title: 'Actionable Insight Dashboard, Product Diagnostics & Retention System',
      summary:
        'A sales analytics system converting raw transaction history into prioritized customer follow-up queues for the CS team, paired with SKU drop diagnostics and closing KPI scorecards.',
      problem:
        'Historical sales reports remained passive—teams lacked visibility into which repeat buyers were lapsing, optimal follow-up timing, competitive web pricing hooks, and the true root causes behind declining SKUs.',
      system:
        'Customer priority scoring based on individual repurchase cycles, automated Marketplace vs. Web price comparison, anti-spam follow-up draft generator, SKU decline root-cause diagnostics, and PIC CS closing scorecards.',
      impact:
        'Turns raw order logs into structured daily retention workflows, isolates why specific SKUs drop (churned key buyer, stockout, or price gap), and tracks real recovered revenue transparently.'
    },
    slides: [
      {
        file: 'ACTIONABLE INSIGHT DASHBOARD DIAGNOSTIK.png',
        menuKey: 'analisa',
        tab_id: 'Dashboard Diagnostik',
        tab_en: 'Diagnostic Dashboard',
        title_id: 'Antrean Prioritas Retensi, Harga Web & Draf Follow-Up',
        title_en: 'Retention Priority Queue, Web Pricing & Follow-Up Drafts',
        caption_id:
          'Menghitung rasio keterlambatan dari siklus beli tiap pelanggan, membandingkan selisih hemat Marketplace vs Web, mengatur batas anti-spam, dan menyusun draf pesan WA otomatis.',
        caption_en:
          'Calculates delay ratios against each buyer’s personal purchase cycle, compares Marketplace vs. Web savings, enforces anti-spam caps, and auto-generates tailored outreach drafts.'
      },
      {
        file: 'ACTIONABLE INSIGHT DIAGNOSTIK PRODUK.png',
        menuKey: 'analisa',
        tab_id: 'Diagnostik Produk',
        tab_en: 'Product Diagnostics',
        title_id: 'Diagnostik Penyebab Penurunan & Kenaikan SKU',
        title_en: 'SKU Growth & Decline Root-Cause Diagnostics',
        caption_id:
          'Mengklasifikasikan otomatis penyebab penurunan tiap SKU (Customer Utama Berhenti, Stok Kosong, Kalah Harga/Pindah, atau Musiman) disertai panduan batas diskon berbasis margin.',
        caption_en:
          'Automatically classifies why individual SKUs drop (Key Customer Churned, Stockout, Price Competition, or Seasonal) alongside margin-safe discounting guidelines.'
      },
      {
        file: 'ACTIONABLE INSIGHT REKAP HASIL FU CS.png',
        menuKey: 'analisa',
        tab_id: 'Rekap Hasil FU CS',
        tab_en: 'CS Follow-Up Scorecard',
        title_id: 'Scorecard KPI Follow-Up CS, Rekap per Lapak & Log Closing',
        title_en: 'CS Follow-Up KPI Scorecard, Store Recap & Closing Log',
        caption_id:
          'Memantau Response Rate, Win-Back Rate, progres mingguan, kontribusi per lapak, hingga log rincian omset closing hasil follow-up secara otomatis.',
        caption_en:
          'Tracks Response Rate, Win-Back Rate, weekly outreach progress, channel breakdowns, and auto-closed revenue logs per PIC.'
      }
    ]
  }
];

/* ============================================================================
   5. STATE & INISIALISASI APLIKASI
   ============================================================================ */
let currentLang = localStorage.getItem('portfolio_lang') || 'id';
if (!TRANSLATIONS[currentLang]) currentLang = 'id';

const activeSlideIndex = {};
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

function assetPath(filename) {
  return `${SITE_CONFIG.assetsFolder}/${encodeURIComponent(filename)}`;
}

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.id[key] || key;
}

/* ============================================================================
   6. RENDER KONFIGURASI KONTAK, CV & FOTO HERO DINAMIS
   ============================================================================ */
function applySiteConfig() {
  const cvUrl = assetPath(SITE_CONFIG.cvFile);
  document.querySelectorAll('.js-cv-link').forEach(el => {
    el.setAttribute('href', cvUrl);
  });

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
   7. RENDER STUDI KASUS & MENU APPS SCRIPT INTERAKTIF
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
            <span class="submenu-arrow">▶</span>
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
        <span class="menu-demo-tag">${escapeHtml(t('menu_demo_badge'))}</span>
        <span class="caret">▼</span>
      </button>
      <div class="apps-dropdown" role="menu">
        <div class="apps-dropdown-header">${escapeHtml(t('menu_dropdown_hint'))}</div>
        ${itemsHTML}
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCaseStudies() {
  const container = document.getElementById('caseStudiesContainer');
  if (!container) return;

  container.innerHTML = CASE_STUDIES.map(cs => {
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

    return `
      <article class="case-card" data-case-card="${cs.id}">
        <div class="case-top">
          <div class="case-meta-row">
            <span class="case-number">${escapeHtml(cs.number)}</span>
            <div class="case-tags">${tagsHTML}</div>
          </div>
          <h3 class="case-title">${escapeHtml(copy.title)}</h3>
          <p class="case-summary">${escapeHtml(copy.summary)}</p>

          <div class="psi-grid">
            <div class="psi-box">
              <div class="psi-label problem">● ${escapeHtml(t('label_problem'))}</div>
              <p>${escapeHtml(copy.problem)}</p>
            </div>
            <div class="psi-box">
              <div class="psi-label system">● ${escapeHtml(t('label_system'))}</div>
              <p>${escapeHtml(copy.system)}</p>
            </div>
            <div class="psi-box">
              <div class="psi-label impact">● ${escapeHtml(t('label_impact'))}</div>
              <p>${escapeHtml(copy.impact)}</p>
            </div>
          </div>
        </div>

        <div class="case-viewer">
          <div class="slide-tabs" role="tablist">${tabsHTML}</div>

          <div class="sheet-window">
            <div class="sheet-toolbar">
              <div class="toolbar-left">
                <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <span class="sheet-file-pill">PORTOFOLIO_ALEXANDER</span>
                ${buildMenuDropdownHTML(slide.menuKey)}
              </div>

              <div class="toolbar-right">
                <button type="button" class="toolbar-icon-btn js-open-lightbox" data-case="${cs.id}" data-slide="${idx}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                  <span>${escapeHtml(t('btn_zoom'))}</span>
                </button>
              </div>
            </div>

            <div class="sheet-stage js-open-lightbox" data-case="${cs.id}" data-slide="${idx}">
              <img src="${assetPath(slide.file)}" alt="${escapeHtml(slideTitle)}" loading="lazy" />
              <div class="stage-zoom-pill">
                <span>🔍</span>
                <span>${escapeHtml(t('stage_zoom_hint'))}</span>
              </div>
            </div>
          </div>

          <div class="slide-caption-bar">
            <p class="slide-caption-text">
              <strong>${escapeHtml(slideTitle)}:</strong>
              ${escapeHtml(slideCaption)}
            </p>
            <div class="slide-arrows">
              <button type="button" class="arrow-btn js-slide-step" data-case="${cs.id}" data-dir="-1" aria-label="Previous">‹</button>
              <span class="slide-counter">${idx + 1} / ${cs.slides.length}</span>
              <button type="button" class="arrow-btn js-slide-step" data-case="${cs.id}" data-dir="1" aria-label="Next">›</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ============================================================================
   8. PENGALIH BAHASA (ID | EN)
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

  renderCaseStudies();

  if (lbState.open) {
    updateLightboxContent();
  }
}

/* ============================================================================
   9. LIGHTBOX FULLSCREEN + ZOOM, DOUBLE-CLICK & PAN (ANTI-NULL)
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

  if (lbCaseBadge) lbCaseBadge.textContent = `${cs.number} • ${lbState.slideIdx + 1}/${cs.slides.length}`;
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
  renderCaseStudies();
  updateLightboxContent();
}

/* ============================================================================
   10. TOAST NOTIFICATION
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
   11. EVENT LISTENERS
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
  // Language switcher
  const langBtn = e.target.closest('.lang-btn');
  if (langBtn) {
    applyLanguage(langBtn.dataset.lang);
    return;
  }

  // Slide tab click
  const slideTab = e.target.closest('.slide-tab');
  if (slideTab) {
    const caseId = slideTab.dataset.case;
    const slideIdx = parseInt(slideTab.dataset.slide, 10);
    activeSlideIndex[caseId] = slideIdx;
    renderCaseStudies();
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
      renderCaseStudies();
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

  // Submenu toggle (mobile & touch friendly)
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

  // Open Lightbox (works for both Perbesar button and clicking image area)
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
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Copy Email button (cleanly separated from mailto link)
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

// Lightbox controls (null-safe bindings)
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

// Double-click image in lightbox to toggle Fit Screen (100%) <-> Zoom (180%)
if (lbCanvas) {
  lbCanvas.addEventListener('dblclick', e => {
    if (e.target && e.target.id === 'lbImage') {
      applyLightboxZoom(lbState.zoom > 1 ? 1 : 1.8);
    }
  });
}

// Click backdrop to close lightbox (only when not zoomed/dragging)
if (lbStage) {
  lbStage.addEventListener('click', e => {
    if (e.target === lbStage && lbState.zoom === 1) {
      closeLightbox();
    }
  });

  // Drag-to-pan inside zoomed lightbox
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

// Keyboard shortcuts for lightbox
document.addEventListener('keydown', e => {
  if (!lbState.open) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') stepLightbox(-1);
  else if (e.key === 'ArrowRight') stepLightbox(1);
  else if (e.key === '+' || e.key === '=') applyLightboxZoom(lbState.zoom + 0.4);
  else if (e.key === '-') applyLightboxZoom(lbState.zoom - 0.4);
  else if (e.key === '0') applyLightboxZoom(1);
});

// Init
applySiteConfig();
applyLanguage(currentLang);
