export type ProjectCategory = "Semua" | "Web App" | "AI & Otomasi" | "UI/UX";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "Semua">;
  year: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  accentFrom: string;
  accentTo: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface CreativeShowcaseItem {
  id: string;
  title: string;
  tag: string;
  styleBadge: string;
  duration: string;
  description: string;
  tools: string[];
  gradient: string;
  accentColor: string;
}

export interface AboutTopic {
  id: "latar-belakang" | "keahlian-teknis" | "visi-kreatif";
  label: string;
  eyebrow: string;
  headline: string;
  paragraph: string;
  stats: { label: string; value: string }[];
}

export interface TechStackItem {
  name: string;
  category: string;
  accent: string;
}

export interface OrbitalThoughtCard {
  id: string;
  angle: 45 | 135 | 225 | 315;
  lead: string;
  sub: string;
}

export const PORTFOLIO_DATA = {
  preloader: {
    durationMs: 2200,
    statuses: [
      "INITIALIZING CREATIVE SPACE...",
      "LOADING MODULES...",
      "CHALIL.DEV READY",
    ],
  },

  personal: {
    name: "Muhammad Chalil Farhan",
    shortBrand: "CHALIL.DEV",
    fullName: "Muhammad Chalil Farhan",
    role: "Full-Stack Web Developer, AI Automation Builder & Creative Content Creator",
    shortRole: "Full-Stack & AI Builder",
    location: "Banda Aceh, ID",
    fullLocation: "Banda Aceh, Indonesia",
    availability: "Available",
    availabilityDetail: "Terbuka untuk Proyek Web, AI Otomasi & Kolaborasi Kreatif",
    profileImage: "/images/profile-chalil.jpg",
    email: "chalilfarhan11@gmail.com",
    whatsappUrl: "https://wa.me/6285189400556",
    whatsappDisplay: "+62 851-8940-0556",
    socials: {
      whatsapp: "https://wa.me/6285189400556",
      github: "https://github.com/AlilFarhan",
      instagram: "https://instagram.com/aan",
      email: "mailto:chalilfarhan11@gmail.com",
    },
  },

  navigation: [
    { label: "Beranda", href: "#hero" },
    { label: "Tentang", href: "#about" },
    { label: "Proyek", href: "#projects" },
    { label: "Visual Lab", href: "#creative-lab" },
    { label: "Kontak", href: "#contact" },
  ],

  hero: {
    badge: "Digital Craftsman • Banda Aceh, Indonesia",
    headlineLines: [
      "Merancang Web Modern,",
      "Otomasi AI Cerdas &",
      "Visual Berkarakter.",
    ],
    interactivePrompts: [
      "Saya membangun ekosistem produk digital end-to-end: mulai dari aplikasi web responsif berkecepatan tinggi, agen AI pintar yang bekerja otomatis 24/7, hingga visual storytelling sinematik yang menghidupkan identitas brand.",
      "Menggabungkan rekayasa perangkat lunak modern menggunakan Next.js dan Supabase dengan alur kerja otomatisasi n8n serta estetika motion design yang terasa hidup, organik, dan presisi.",
      "Berbasis di Banda Aceh dan siap berkolaborasi secara global untuk mengubah proses bisnis yang rumit menjadi sistem otomatis yang elegan dan berdampak nyata.",
    ],
    primaryCta: {
      label: "Jelajahi Karya",
      href: "#projects",
    },
    secondaryCta: {
      label: "Diskusi Proyek",
      href: "#contact",
    },
    floatingBadges: {
      topRight: "Full-Stack & AI Builder",
      bottomLeft: "Banda Aceh, ID",
    },
    orbitalArtboard: {
      cornerLabels: {
        topLeft: "CREATIVE SPACE",
        topRight: "WEB / AI",
        bottomLeft: "EXPLORING DIGITAL IDEAS",
        bottomRight: "EST. WITH CURIOSITY",
      },
      thoughtCards: [
        {
          id: "curiosity",
          angle: 45,
          lead: "Rasa ingin tahu.",
          sub: "Awal dari segalanya.",
        },
        {
          id: "small-steps",
          angle: 135,
          lead: "Langkah kecil.",
          sub: "Menuju karya bermakna.",
        },
        {
          id: "keep-learning",
          angle: 225,
          lead: "Terus belajar.",
          sub: "Terus bertumbuh.",
        },
        {
          id: "one-idea",
          angle: 315,
          lead: "Satu ide.",
          sub: "Banyak kemungkinan.",
        },
      ] as OrbitalThoughtCard[],
    },
  },

  aboutTopics: [
    {
      id: "latar-belakang",
      label: "Latar Belakang",
      eyebrow: "01 / Perjalanan & Identitas",
      headline: "Berakar di Banda Aceh, Berkarya Tanpa Batas Ruang",
      paragraph:
        "Saya Chalil, seorang kreator teknologi multidisiplin dari Banda Aceh yang percaya bahwa kode baris demi baris dan seni visual bukanlah dua dunia yang terpisah. Berawal dari ketertarikan memecahkan masalah operasional UMKM lokal lewat aplikasi web, perjalanan saya berkembang ke ranah rekayasa otomasi AI dan produksi konten kreatif berbasis cerita yang dekat dengan manusia.",
      stats: [
        { label: "Domisili", value: "Banda Aceh" },
        { label: "Fokus Utama", value: "Web • AI • Visual" },
        { label: "Pendekatan", value: "Human-Centered" },
      ],
    },
    {
      id: "keahlian-teknis",
      label: "Keahlian Teknis",
      eyebrow: "02 / Arsitektur & Otomasi",
      headline: "Full-Stack Engineering Berpadu Agen AI Otonom",
      paragraph:
        "Di sisi rekayasa sistem, saya merancang arsitektur web modern menggunakan Next.js, Node.js, TypeScript, dan Supabase yang cepat serta terukur. Lebih jauh lagi, saya mengintegrasikan alur kerja n8n, Google AI Studio, dan Telegram API untuk membangun asisten pintar yang mencatat transaksi, merangkum laporan harian, dan merespons pelanggan secara instan tanpa intervensi manual.",
      stats: [
        { label: "Stack Inti", value: "Next.js & Supabase" },
        { label: "Mesin Otomasi", value: "n8n & AI Agent" },
        { label: "Performa UI", value: "60fps Motion" },
      ],
    },
    {
      id: "visi-kreatif",
      label: "Visi Kreatif",
      eyebrow: "03 / Estetika & Eksplorasi",
      headline: "Teknologi Harus Terasa Hidup, Halus, dan Berkesan",
      paragraph:
        "Bagi saya, produk digital yang hebat tidak cukup hanya berfungsi—ia harus meninggalkan kesan emosional sejak detik pertama disentuh. Melalui perpaduan antarmuka mikro-interaktif dan eksplorasi AI Video bergaya 3D Clay hingga animasi karakter vertikal 9:16, saya membantu brand maupun inisiatif lokal tampil menonjol di tengah bisingnya lanskap digital masa kini.",
      stats: [
        { label: "Format Visual", value: "9:16 Storytelling" },
        { label: "Gaya Khas", value: "3D Clay & Chibi" },
        { label: "Filosofi Desain", value: "Ultra-Smooth" },
      ],
    },
  ] as AboutTopic[],

  techStack: [
    { name: "Next.js", category: "Full-Stack Framework", accent: "#10B981" },
    { name: "Node.js", category: "Backend Runtime", accent: "#34D399" },
    { name: "Supabase", category: "Database & Auth", accent: "#10B981" },
    { name: "Vercel", category: "Cloud Edge", accent: "#06B6D4" },
    { name: "n8n", category: "Workflow Automation", accent: "#22D3EE" },
    { name: "Telegram API", category: "Bot Ecosystem", accent: "#06B6D4" },
    { name: "Tailwind CSS", category: "Design System", accent: "#10B981" },
    { name: "Git", category: "Version Control", accent: "#34D399" },
    { name: "Google AI Studio", category: "Generative AI", accent: "#06B6D4" },
    { name: "Canva", category: "Visual Direction", accent: "#22D3EE" },
  ] as TechStackItem[],

  projectCategories: ["Semua", "Web App", "AI & Otomasi", "UI/UX"] as ProjectCategory[],

  projects: [
    {
      id: "pos-stok-umkm",
      title: "Sistem POS & Stok UMKM",
      subtitle: "Kasir Cloud Real-Time & Prediksi Inventori Pintar",
      category: "Web App",
      year: "2026",
      role: "Lead Full-Stack Developer",
      shortDescription:
        "Aplikasi kasir modern dan manajemen stok real-time yang dirancang khusus agar pemilik UMKM dapat memantau arus barang, margin laba, dan riwayat transaksi dari perangkat apa pun.",
      fullDescription:
        "Dibangun untuk menjawab kendala pencatatan manual pada pelaku usaha ritel dan kuliner lokal. Sistem ini menyatukan antarmuka kasir super cepat dengan sinkronisasi inventori langsung di Supabase, peringatan otomatis saat stok menipis, serta rekapitulasi laba-rugi harian yang rapi dan mudah dipahami tanpa latar belakang akuntansi.",
      highlights: [
        "Transaksi kasir responsif dengan pencarian produk instan & dukungan barcode/shortcut keyboard.",
        "Sinkronisasi stok multi-cabang secara real-time beserta notifikasi ambang batas minimum stok.",
        "Dashboard analitik penjualan harian, mingguan, dan ekspor laporan keuangan sekali klik.",
      ],
      metrics: [
        { label: "Kecepatan Input", value: "< 1.8 dtk" },
        { label: "Akurasi Stok", value: "99.8%" },
        { label: "Efisiensi Rekap", value: "4x Cepat" },
      ],
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
      accentFrom: "#10B981",
      accentTo: "#059669",
      liveUrl: "#contact",
      repoUrl: "https://github.com/AlilFarhan",
    },
    {
      id: "telegram-ai-agent-n8n",
      title: "Smart Telegram AI Agent & Auto-Reporting n8n",
      subtitle: "Asisten Operasional Otonom Berbasis Chat & Voice Prompt",
      category: "AI & Otomasi",
      year: "2026",
      role: "AI Automation Architect",
      shortDescription:
        "Ekosistem agen AI di Telegram yang terhubung dengan pipeline n8n untuk memproses pesan alami, mencatat data operasional otomatis, dan mengirimkan laporan eksekutif terjadwal.",
      fullDescription:
        "Mengubah aplikasi chat sehari-hari menjadi pusat komando bisnis otomatis. Tim lapangan cukup mengirim pesan teks natural ke bot Telegram, lalu workflow n8n bersama Google AI Studio mengekstrak entitas data secara terstruktur, menyimpannya ke database, dan mengirimkan ringkasan performa harian setiap malam secara otomatis.",
      highlights: [
        "Natural Language Parsing menggunakan model Gemini via Google AI Studio untuk input bebas format.",
        "Orkestrasi webhook dan penjadwalan cron otomatis di n8n dengan mekanisme retry anti-gagal.",
        "Pengiriman digest laporan pagi & malam langsung ke grup manajemen di Telegram.",
      ],
      metrics: [
        { label: "Otomasi Tugas", value: "85%" },
        { label: "Waktu Respons", value: "Real-Time" },
        { label: "Operasional", value: "24/7 Aktif" },
      ],
      techStack: ["n8n", "Telegram API", "Google AI Studio", "Node.js", "Supabase"],
      accentFrom: "#06B6D4",
      accentTo: "#10B981",
      liveUrl: "#contact",
      repoUrl: "https://github.com/AlilFarhan",
    },
    {
      id: "low-waste-eco-store",
      title: "Platform Kampanye Low-Waste & Eco-Store",
      subtitle: "Edukasi Gaya Hidup Minim Sampah & Katalog Produk Berkelanjutan",
      category: "Web App",
      year: "2025",
      role: "Full-Stack Developer & Motion Designer",
      shortDescription:
        "Platform web interaktif yang menggabungkan kampanye edukasi pengurangan sampah plastik dengan katalog kurasi produk ramah lingkungan dan kalkulator jejak harian.",
      fullDescription:
        "Dirancang untuk mengubah kesadaran lingkungan menjadi aksi nyata yang menyenangkan. Pengunjung dapat menjelajahi panduan praktis gaya hidup low-waste melalui storytelling visual yang mulus, menghitung estimasi pengurangan sampah plastik tahunan mereka, sekaligus berbelanja produk isi ulang dan kriya ramah lingkungan karya produsen lokal.",
      highlights: [
        "Kalkulator dampak lingkungan interaktif yang memvisualisasikan jumlah plastik yang berhasil dicegah.",
        "Katalog eco-store dengan filter bahan baku, panduan guna-ulang, dan alur pemesanan ringkas.",
        "Optimasi performa tinggi pada gambar & transisi halaman halus agar ringan diakses di jaringan mobile.",
      ],
      metrics: [
        { label: "Skor Lighthouse", value: "98 / 100" },
        { label: "Interaksi Edukasi", value: "+64%" },
        { label: "Desain", value: "Mobile-First" },
      ],
      techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Supabase", "Vercel"],
      accentFrom: "#34D399",
      accentTo: "#06B6D4",
      liveUrl: "#contact",
      repoUrl: "https://github.com/AlilFarhan",
    },
    {
      id: "ux-research-frozen-food",
      title: "UX Research UMKM Frozen Food",
      subtitle: "Riset Pengalaman Pelanggan & Desain Ulang Alur Pemesanan Cepat",
      category: "UI/UX",
      year: "2025",
      role: "UX Researcher & Product Designer",
      shortDescription:
        "Studi mendalam perilaku pembeli produk beku rumah tangga hingga perancangan prototipe pemesanan mobile yang memangkas kebingungan cek stok varian dan ongkos kirim instan.",
      fullDescription:
        "Berangkat dari tingginya angka batal-beli di chat manual pada usaha frozen food lokal, proyek riset ini memetakan titik friksi utama ibu rumah tangga & reseller melalui wawancara pengguna, affinity mapping, dan usability testing. Hasilnya adalah desain sistem katalog visual yang menonjolkan status ketersediaan dingin, paket bundling hemat, dan checkout terintegrasi WhatsApp.",
      highlights: [
        "In-depth user interview, penyusunan user persona pembeli harian vs reseller, serta customer journey map.",
        "Redesain arsitektur informasi produk berdasarkan kategori siap-goreng, stok mingguan, dan paket keluarga.",
        "Validasi prototipe interaktif yang menurunkan waktu pemilihan produk hingga separuh waktu awal.",
      ],
      metrics: [
        { label: "Waktu Checkout", value: "-52%" },
        { label: "Task Success", value: "96%" },
        { label: "Metode", value: "End-to-End UX" },
      ],
      techStack: ["UX Research", "Wireframing", "Interactive Prototype", "Canva", "Tailwind CSS"],
      accentFrom: "#22D3EE",
      accentTo: "#10B981",
      liveUrl: "#contact",
    },
  ] as ProjectItem[],

  creativeLab: [
    {
      id: "sabang-titik-nol",
      title: "Sabang: Titik Nol Indonesia",
      tag: "AI Visual Storytelling",
      styleBadge: "3D Clay Ghibli Style",
      duration: "00:58 • 9:16 Vertical",
      description:
        "Eksplorasi visual sinematik yang memadukan tekstur hangat 3D Clay dengan atmosfer puitis ala Ghibli untuk menceritakan pesona laut biru, mercusuar, dan keramahan Sabang di ujung barat Nusantara.",
      tools: ["Google AI Studio", "AI Video Gen", "Storyboard", "Canva"],
      gradient: "from-emerald-500/30 via-teal-500/15 to-cyan-500/30",
      accentColor: "#10B981",
    },
    {
      id: "commercial-brand-ad",
      title: "Commercial Brand Ad 9:16",
      tag: "High-Retention Reels Ad",
      styleBadge: "Dynamic Product Motion",
      duration: "00:35 • 9:16 Vertical",
      description:
        "Iklan komersial vertikal berorientasi konversi dengan hook visual 3 detik pertama yang kuat, transisi kamera dinamis, pencahayaan studio dramatis, dan ritme sound design presisi untuk media sosial.",
      tools: ["Visual Direction", "Prompt Engineering", "Motion Pacing", "Canva"],
      gradient: "from-cyan-500/30 via-sky-500/15 to-emerald-500/25",
      accentColor: "#06B6D4",
    },
    {
      id: "chibi-character-shorts",
      title: "3D Chibi Character Shorts",
      tag: "Character Micro-Series",
      styleBadge: "Expressive 3D Chibi",
      duration: "00:45 • 9:16 Vertical",
      description:
        "Seri video pendek berkarakter 3D Chibi menggemaskan dengan konsistensi ekspresi wajah, pencahayaan lembut yang playful, dan narasi ringan yang mudah dibagikan oleh audiens muda.",
      tools: ["Character Consistency", "Storyboard", "Google AI Studio", "Audio Sync"],
      gradient: "from-teal-400/30 via-emerald-500/15 to-cyan-400/30",
      accentColor: "#34D399",
    },
  ] as CreativeShowcaseItem[],
};
