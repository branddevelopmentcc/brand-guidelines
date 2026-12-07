/* ============ PUSAT PENGATURAN: NAVIGĒTĀ ============
   Ganti teks di antara tanda kutip "...", lalu simpan dan unggah ulang.
   Bagian yang dikosongkan ([] atau "") otomatis tidak ditampilkan.
   Letakkan file logo di folder yang sama dengan file ini. */
BRANDS_DATA["navigeta"] = {

  /* 1. TENTANG */
  name: "Navigētā",
  jpName: "ナビゲーター",
  tagline: "Tumbuh bersama, melaju bersama.",
  description: "Navigētā adalah perusahaan transportasi yang menyediakan sewa mobil khusus driver online dan menjadi Partner Resmi GoTo. Kami hadir untuk mitra driver sebagai penunjuk arah, penggerak, dan teman bertumbuh.",
  difference: "Kami ingin tumbuh bersama mitra, bukan hanya mencari profit. Karena kami memanusiakan manusia.",
  vision: "Menjadi perusahaan transportasi digital terdepan yang menghubungkan jutaan perjalanan dengan pelayanan yang aman, terpercaya, dan penuh manfaat bagi seluruh mitra dan pelanggan di Indonesia.",
  mission: [
    "Menghadirkan layanan transportasi yang cepat, aman, dan nyaman bagi setiap pelanggan.",
    "Membangun ekosistem kemitraan yang adil, transparan, dan saling menguntungkan.",
    "Mengembangkan teknologi yang mempermudah setiap perjalanan.",
    "Meningkatkan kesejahteraan mitra driver secara berkelanjutan.",
    "Berkontribusi positif terhadap pertumbuhan ekonomi digital Indonesia."
  ],

  /* 2. NILAI UTAMA */
  values: [
    { kanji: "精密",  jp: "Seido",   meaning: "Craftsmanship",          text: "Kami bekerja dengan ketelitian dan kualitas terbaik pada setiap detail perjalanan." },
    { kanji: "一貫性", jp: "Ikkansei", meaning: "Consistency",            text: "Kami menghadirkan pengalaman yang sama baiknya di setiap perjalanan." },
    { kanji: "改善",  jp: "Kaizen",  meaning: "Continuous Improvement", text: "Kami terus meningkatkan kualitas layanan, sedikit demi sedikit, setiap hari." },
    { kanji: "快適",  jp: "Kaiteki", meaning: "Comfort",                text: "Kami menjadikan kenyamanan sebagai standar, bukan keistimewaan." },
    { kanji: "共生",  jp: "Kyōsei",  meaning: "Growing Together",       text: "Tumbuh dan sejahtera bersama." }
  ],

  /* 3. LOGO */
  logo: {
    meaning: [
      "Panah mengarah ke atas adalah elemen utama logogram. Ia melambangkan arah yang jelas, kemajuan, dan pertumbuhan berkelanjutan, sekaligus peran Navigētā sebagai penuntun bagi driver dan pelanggan.",
      "Logotype “navigētā” memakai tipografi custom yang bersih dan kontemporer. Tulisan ナビゲーター (Nabigeta) memperkuat identitas global dan menghormati filosofi transportasi Jepang yang tertib dan presisi.",
      "Biru dongker dipilih untuk kepercayaan, profesionalisme, dan stabilitas, serta memberi kontras kuat pada bodi kendaraan putih."
    ],
    variants: [   // file = nama file di folder ini, bg = warna latar kotak pratinjau
      { label: "Logo utama (biru)", file: "logo.png",        bg: "#ffffff" },
      { label: "Logo putih",        file: "logo-putih.png",  bg: "#3843eb" },
      { label: "Logogram (ikon)",   file: "logogram.png",    bg: "#f4f6fb" }
    ],
    clearSpace: "Beri ruang kosong di semua sisi logo sebesar tinggi huruf “n” pada logotype (x). Jangan ada teks, gambar, atau tepi halaman yang masuk ke area ini.",
    minSize: "Logogram minimal 24 px (digital) atau 15 mm (cetak). Logo lengkap minimal 96 px lebar (digital) atau 30 mm (cetak).",
    donts: [      // type: stretch / busy akan menampilkan contoh visual
      { type: "stretch", text: "Jangan diregangkan atau diubah proporsinya." },
      { type: "busy",    text: "Jangan ditaruh di latar ramai atau berpola." },
      { type: "",        text: "Jangan mengubah warna logo di luar versi biru dan putih." },
      { type: "",        text: "Jangan menambah bayangan, garis tepi, atau efek lain." }
    ],
    /* Aset mentah: taruh di Google Drive dengan akses "Dibatasi", lalu tempel linknya.
       Orang yang klik akan diminta izin lewat fitur bawaan Google Drive. */
    assets: [
      { title: "Logo mentah Navigētā", desc: "File master logo (SVG/PNG). Akses diberikan setelah permintaan disetujui.", link: "" }
    ]
  },

  /* 4. WARNA */
  colors: [
    { name: "Biru Navigētā", hex: "#3843EB", role: "Primer",        note: "Warna utama logo, tombol, dan penanda penting." },
    { name: "Biru Dongker",  hex: "#141B6B", role: "Primer gelap",  note: "Latar gelap, judul, dan teks penekanan." },
    { name: "Kuning Arah",   hex: "#FFB703", role: "Aksen",         note: "Sorotan kecil: panah, lencana, ajakan bertindak." },
    { name: "Putih",         hex: "#FFFFFF", role: "Netral",        note: "Latar utama dan teks di atas biru." },
    { name: "Abu Kabut",     hex: "#F4F6FB", role: "Netral",        note: "Latar kartu dan bagian pemisah." },
    { name: "Arang Biru",    hex: "#1A1D2E", role: "Teks",          note: "Teks isi pada latar terang." },
    { name: "Hijau",         hex: "#12A150", role: "Status sukses",    note: "" },
    { name: "Oranye",        hex: "#F59E0B", role: "Status peringatan", note: "" },
    { name: "Merah",         hex: "#E5484D", role: "Status error",     note: "" }
  ],
  ratio: [
    { label: "Putih / netral", pct: 60, hex: "#FFFFFF" },
    { label: "Biru",           pct: 30, hex: "#3843EB" },
    { label: "Kuning aksen",   pct: 10, hex: "#FFB703" }
  ],
  colorRules: [
    "Pakai rasio 60-30-10: 60% putih/netral, 30% biru, 10% kuning aksen.",
    "Jangan menaruh teks biru di atas latar biru gelap tanpa kontras cukup.",
    "Jangan memakai kuning sebagai latar yang luas."
  ],

  /* 5. TIPOGRAFI & GAYA */
  fonts: [
    { role: "Heading", name: "Plus Jakarta Sans", weight: 800, sample: "Tumbuh bersama mitra" },
    { role: "Isi (body)", name: "Inter", weight: 400, sample: "Perjalanan yang nyaman dimulai dari detail yang rapi." },
    { role: "Tulisan Jepang", name: "Noto Sans JP", weight: 700, sample: "ナビゲーター　共生" }
  ],
  googleFontsUrl: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@500;700&display=swap",
  hierarchy: [
    { level: "H1", size: "40 px", weight: "Bold (700)",     font: "Plus Jakarta Sans" },
    { level: "H2", size: "28 px", weight: "Semibold (600)", font: "Plus Jakarta Sans" },
    { level: "H3", size: "20 px", weight: "Semibold (600)", font: "Plus Jakarta Sans" },
    { level: "Isi", size: "16 px", weight: "Regular (400)", font: "Inter" }
  ],
  style: {
    adjectives: ["Tertib", "Andal", "Modern", "Hangat", "Presisi"],
    photo: "Natural dan terang. Tampilkan driver dan mobil di jalan nyata. Hindari foto stok yang kaku.",
    shapes: "Sudut membulat sedang (12–16 px), dipadu garis tegas dan grid rapi ala transportasi Jepang.",
    icons: "Ikon garis tipis (outline) dengan ketebalan konsisten. Panah ke atas menjadi motif berulang."
  },

  /* 6. BAHASA, DO & DON'T */
  voice: {
    tone: "Ramah, hormat, dan jelas, seperti rekan kerja yang bisa diandalkan.",
    address: "Gunakan “Anda” untuk komunikasi resmi. Saat menyapa mitra secara personal, pakai Mas/Mbak/Bapak/Ibu + nama.",
    yes: ["Halo, Pak Budi! Mobil Anda siap diambil hari ini."],
    no:  ["Harap patuhi aturan, keterlambatan akan dikenai denda."],
    prefer: ["mitra", "tumbuh bersama", "nyaman", "tertib"],
    avoid:  ["“karyawan kami” untuk driver", "bahasa mengancam", "jargon yang membingungkan"]
  },
  dos: [
    "Taruh logo di latar bersih dan kontras.",
    "Patuhi clear space dan ukuran minimum logo.",
    "Terapkan warna sesuai rasio 60-30-10.",
    "Pakai font yang sudah ditentukan.",
    "Bicara dengan hormat dan jelas."
  ],
  donts: [
    "Jangan regangkan atau ubah proporsi logo.",
    "Jangan taruh logo di latar ramai.",
    "Jangan ganti warna logo.",
    "Jangan pakai font di luar yang ditentukan.",
    "Jangan pakai bahasa yang mengancam mitra."
  ],

  /* FOOTER & KONTAK. Link kosong ("") tidak ditampilkan. */
  footer: {
    team: "Brand Development Department",
    version: "v1.0.2027",
    email: "",                       // dikosongkan sesuai permintaan
    website: "",                     // contoh: "https://www.contoh.co.id"
    social: [
      { label: "Instagram", url: "" },
      { label: "TikTok",    url: "" },
      { label: "Facebook",  url: "" },
      { label: "YouTube",   url: "" }
    ]
  }
};
