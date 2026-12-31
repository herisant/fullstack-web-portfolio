export type ProjectCategory = 'Semua' | 'Fullstack' | 'Frontend' | 'Backend & API';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  role: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  diagramType?: 'gateway' | 'realtime';
  featured?: boolean;
  demoUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const DEVELOPER_PROFILE = {
  name: 'Winda Heri Santoso',
  role: 'Fullstack Web Developer',
  location: 'Bantul, Indonesia',
  email: 'windaheris@gmail.com',
  githubUrl: 'https://github.com/herisant',
  linkedinUrl: 'https://www.linkedin.com/in/winda-heri-santoso-a93309113',
  heroImage: '/src/assets/images/hero_developer_workspace_1798673988274.jpg',
  heroImageAlt: 'Meja kerja minimalis pengembang web fullstack dengan monitor, laptop, dan pencahayaan alami',
  portraitImage: '/src/assets/images/about_developer_portrait_1798673989223.jpg',
  portraitImageAlt: 'Potret studio Winda Heri Santoso, Fullstack Web Developer berbasis di Bantul',
  availability: 'Terbuka untuk proyek freelance & kolaborasi tim — Kuartal 1 2027',
};

export const KEY_METRICS = [
  { value: '12+ Tahun', label: 'Pengalaman Fullstack' },
  { value: '24+ Proyek', label: 'Aplikasi Web & API Dirilis' },
  { value: '99.9%', label: 'Rata-rata Uptime Produksi' },
  { value: '12 Klien', label: 'Startup & Korporasi' },
];

export const PRINCIPLES = [
  {
    index: '01.',
    title: 'Arsitektur yang mudah dirawat',
    description:
      'Struktur kode modular, skema database terukur, dan kontrak API yang jelas agar tim Anda mudah mengembangkan fitur baru.',
  },
  {
    index: '02.',
    title: 'Antarmuka cepat dan intuitif',
    description:
      'Fokus pada waktu muat singkat, responsivitas lintas perangkat, dan alur pengguna yang langsung mudah dipahami.',
  },
  {
    index: '03.',
    title: 'Siap produksi sejak hari pertama',
    description:
      'Pengujian otomatis, validasi keamanan berlapis, dan pemantauan performa yang stabil saat trafik bertumbuh.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    title: 'Frontend & Antarmuka',
    description: 'Membangun UI responsif, aksesibel, dan interaktif dengan sistem desain yang konsisten.',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'State Management', 'Web Accessibility'],
  },
  {
    index: '02.',
    title: 'Backend & Database',
    description: 'Merancang API andal, autentikasi aman, serta pemodelan data relasional maupun dokumen.',
    items: ['Node.js', 'Express', 'Go', 'PostgreSQL', 'Redis', 'Prisma ORM', 'REST & GraphQL'],
  },
  {
    index: '03.',
    title: 'Infrastruktur & Alur Kerja',
    description: 'Menjaga konsistensi deployment, keandalan server, dan kolaborasi lintas disiplin.',
    items: ['Docker', 'CI/CD GitHub Actions', 'Google Cloud', 'Nginx', 'Vitest & Playwright', 'Git'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'finansa-analytics',
    title: 'Finansa Hub',
    subtitle: 'Dashboard Analitik Keuangan UMKM',
    category: 'Fullstack',
    year: '2026',
    role: 'Lead Fullstack Developer',
    client: 'PT Finansa Digital Nusantara',
    summary:
      'Platform pelaporan arus kas, proyeksi pendapatan, dan rekonsiliasi transaksi otomatis untuk lebih dari 1.800 bisnis ritel.',
    challenge:
      'Tim keuangan klien sebelumnya menggabungkan data dari tiga marketplace berbeda secara manual lewat spreadsheet setiap akhir minggu, memakan waktu lebih dari 10 jam.',
    solution:
      'Membangun dashboard React dan TypeScript yang terhubung ke layanan agregasi Node.js, antrean sinkronisasi Redis, serta database PostgreSQL dengan partisi tabel per bulan.',
    outcome: 'Waktu penyusunan laporan bulanan turun 78% dan kueri grafik tetap di bawah 180ms untuk rentang data 2 tahun.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
    image: '/src/assets/images/project_fintech_dashboard_1798673989276.jpg',
    imageAlt: 'Tampilan aplikasi analitik keuangan Finansa Hub pada layar laptop',
    featured: true,
    demoUrl: 'https://finansa-demo.herisant.dev',
    repoUrl: 'https://github.com/herisant/finansa-hub',
  },
  {
    id: 'tanah-karya',
    title: 'Tanah Karya',
    subtitle: 'E-Commerce Keramik & Kriya Lokal',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Architect',
    client: 'Studio Tanah Karya, Bandung',
    summary:
      'Toko daring modern dengan katalog interaktif, kurasi koleksi, dan alur checkout ringkas untuk produk kerajinan tangan.',
    challenge:
      'Situs sebelumnya lambat di perangkat seluler karena ukuran gambar katalog besar dan alur checkout memaksa pengguna berpindah lima halaman berbeda.',
    solution:
      'Merancang ulang antarmuka berbasis Next.js dengan optimasi gambar adaptif, pencarian cepat di sisi klien, dan drawer keranjang belanja satu layar.',
    outcome: 'Skor performa mobile naik ke 97/100 dan tingkat penyelesaian transaksi meningkat 34% dalam 3 bulan pertama.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Stripe API'],
    image: '/src/assets/images/project_commerce_platform_1798673990036.jpg',
    imageAlt: 'Tampilan toko daring Tanah Karya pada monitor studio minimalis',
    demoUrl: 'https://tanahkarya-demo.herisant.dev',
    repoUrl: 'https://github.com/herisant/tanah-karya',
  },
  {
    id: 'ruang-kirim',
    title: 'Ruang Kirim',
    subtitle: 'Sistem Manajemen Armada & Gudang',
    category: 'Fullstack',
    year: '2025',
    role: 'Fullstack Engineer',
    client: 'Lintas Logistik Mandiri',
    summary:
      'Aplikasi web operasional untuk pemantauan status pengiriman, manajemen stok gudang, dan penjadwalan rute kurir harian.',
    challenge:
      'Koordinator gudang kesulitan melacak selisih stok real-time dan lokasi armada karena catatan surat jalan masih terpisah di masing-masing cabang.',
    solution:
      'Mengembangkan aplikasi web terpadu dengan pembaruan status via WebSocket, hak akses berbasis peran (RBAC), dan modul ekspor manifes otomatis ke PDF/CSV.',
    outcome: 'Mengurangi selisih pencatatan stok sebesar 62% di 6 gudang regional selama kuartal pertama adopsi.',
    stack: ['React', 'Express', 'PostgreSQL', 'Socket.IO', 'Docker'],
    image: '/src/assets/images/project_logistics_app_1798673989752.jpg',
    imageAlt: 'Tampilan sistem logistik Ruang Kirim pada laptop dan tablet',
    demoUrl: 'https://ruangkirim-demo.herisant.dev',
    repoUrl: 'https://github.com/herisant/ruang-kirim',
  },
  {
    id: 'aksara-kelas',
    title: 'Aksara Kelas',
    subtitle: 'Platform Pembelajaran Desain & Kode',
    category: 'Frontend',
    year: '2025',
    role: 'Product Engineer',
    client: 'Komunitas Aksara Digital',
    summary:
      'LMS minimalis dengan pembaca materi terstruktur, pelacakan progres belajar per modul, dan sertifikat digital otomatis.',
    challenge:
      'Peserta kursus sering kehilangan fokus akibat antarmuka yang penuh distraksi serta tidak adanya penyimpanan progres belajar yang sinkron di berbagai perangkat.',
    solution:
      'Membangun pengalaman baca bebas distraksi dengan navigasi keyboard cepat, penyimpanan progres otomatis, serta komponen kuis interaktif.',
    outcome: 'Tingkat penyelesaian kelas meningkat dari 41% menjadi 69% pada lebih dari 3.200 peserta aktif.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'PostgreSQL'],
    image: '/src/assets/images/project_edtech_lms_1798673990421.jpg',
    imageAlt: 'Tampilan platform belajar daring Aksara Kelas pada layar laptop',
    demoUrl: 'https://aksarakelas-demo.herisant.dev',
    repoUrl: 'https://github.com/herisant/aksara-kelas',
  },
  {
    id: 'aruskas-gateway',
    title: 'ArusKas API',
    subtitle: 'Gateway Webhook & Rekonsiliasi Pembayaran',
    category: 'Backend & API',
    year: '2024',
    role: 'Backend Lead',
    client: 'Inisiatif Produk Internal',
    summary:
      'Layanan middleware tahan banting untuk memvalidasi, mencatat, dan mengulang pengiriman webhook dari berbagai penyedia pembayaran.',
    challenge:
      'Saat terjadi lonjakan transaksi atau gangguan jaringan singkat, callback pembayaran kerap gagal terkirim ulang tanpa jejak audit yang jelas.',
    solution:
      'Merancang pipeline idempotent berbasis Go, PostgreSQL, dan Redis Queue dengan mekanisme retry exponential backoff serta tanda tangan HMAC-SHA256.',
    outcome: 'Memproses 140.000+ webhook per minggu dengan tingkat keberhasilan pengiriman akhir 99,98%.',
    stack: ['Go', 'PostgreSQL', 'Redis', 'Docker', 'OpenAPI'],
    diagramType: 'gateway',
    demoUrl: 'https://aruskas-docs.herisant.dev',
    repoUrl: 'https://github.com/herisant/aruskas-gateway',
  },
  {
    id: 'catatan-tim',
    title: 'Naskah Sync',
    subtitle: 'Ruang Dokumen Kolaboratif Real-Time',
    category: 'Backend & API',
    year: '2024',
    role: 'Fullstack Developer',
    client: 'Proyek Open Source',
    summary:
      'Mesin sinkronisasi dokumen tim berbasis WebSocket dengan resolusi konflik otomatis dan riwayat revisi per sesi.',
    challenge:
      'Tim jarak jauh membutuhkan editor spesifikasi ringan yang tetap bisa dipakai saat koneksi terputus lalu menyelaraskan perubahan tanpa menimpa tulisan rekan.',
    solution:
      'Mengimplementasikan lapisan sinkronisasi CRDT dengan penyimpanan snapshot berkala ke PostgreSQL dan fallback penyimpanan lokal IndexedDB.',
    outcome: 'Mendukung hingga 80 kontributor aktif dalam satu dokumen dengan latensi sinkronisasi di bawah 90ms.',
    stack: ['TypeScript', 'Node.js', 'WebSocket', 'PostgreSQL', 'React'],
    diagramType: 'realtime',
    demoUrl: 'https://naskah-demo.herisant.dev',
    repoUrl: 'https://github.com/herisant/naskah-sync',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 — Sekarang',
    role: 'Senior Fullstack Web Developer',
    company: 'PT Karya Sistem Digital',
    location: 'Jakarta · Hybrid',
    description:
      'Memimpin perancangan arsitektur frontend dan layanan API inti untuk produk SaaS manajemen keuangan serta operasional B2B.',
    highlights: [
      'Memangkas waktu build dan deployment CI/CD dari 14 menit menjadi di bawah 4 menit.',
      'Merancang ulang sistem desain internal yang digunakan oleh 4 squad produk berbeda.',
    ],
  },
  {
    period: '2022 — 2024',
    role: 'Fullstack Engineer',
    company: 'Karsa Teknologi',
    location: 'Bandung · Remote',
    description:
      'Mengembangkan aplikasi web e-commerce headless, integrasi gerbang pembayaran lokal, serta dashboard inventaris multi-gudang.',
    highlights: [
      'Meningkatkan konversi checkout seluler sebesar 28% melalui optimasi Core Web Vitals.',
      'Membangun API integrasi kurir dan notifikasi pesanan real-time untuk 150+ merchant.',
    ],
  },
  {
    period: '2021 — 2022',
    role: 'Web Developer',
    company: 'Studio Ruang Kode',
    location: 'Jakarta · On-site',
    description:
      'Membangun situs profil perusahaan, landing page interaktif, dan aplikasi web kustom bagi klien startup tahap awal.',
    highlights: [
      'Menyelesaikan lebih dari 10 proyek web tepat waktu dengan standar aksesibilitas AA.',
      'Menyusun dokumentasi handover teknis agar mudah dikelola oleh tim internal klien.',
    ],
  },
];
