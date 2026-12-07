/* ============ DAFTAR BRAND ============
   Satu blok = satu brand. Untuk brand baru:
   1) salin folder brands/navigeta lalu ganti nama foldernya (huruf kecil, tanpa spasi)
   2) isi data.js di dalamnya
   3) tambahkan satu blok di bawah ini
   id harus SAMA dengan nama folder. */
window.BRAND_LIST = [
  {
    id: "navigeta",
    name: "Navigētā",
    desc: "Perusahaan transportasi sewa mobil khusus driver online. Partner resmi GoTo.",
    color: "#3843eb",
    logo: "logogram.svg"          // file di dalam folder brand, dipakai di kartu pilih brand
  }
  // , { id: "brand-kedua", name: "...", desc: "...", color: "#000000", logo: "logogram.svg" }
];
window.BRANDS_DATA = window.BRANDS_DATA || {};
