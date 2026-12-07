/* ============ TEMPLATE BRAND BARU ============
   1) Salin file ini ke brands/NAMA-BRAND/data.js
   2) Ganti "id-brand" di baris BRANDS_DATA dengan id yang sama dengan nama folder
   3) Isi seperlunya. Bagian kosong ([] atau "") otomatis tidak tampil.
   4) Tambahkan brand di brands.js */
BRANDS_DATA["id-brand"] = {
  name: "", jpName: "", tagline: "", description: "", difference: "", vision: "", mission: [],
  values: [ /* { kanji: "", jp: "Nama", meaning: "Arti", text: "Penjelasan" } */ ],
  logo: {
    meaning: [],
    variants: [ /* { label: "Logo utama", file: "logo.svg", bg: "#ffffff" } */ ],
    clearSpace: "", minSize: "",
    donts: [ /* { type: "stretch|busy|", text: "" } */ ],
    assets: [ /* { title: "", desc: "", link: "link Google Drive (akses Dibatasi)" } */ ]
  },
  colors: [ /* { name: "", hex: "#000000", role: "Primer", note: "" } */ ],
  ratio: [ /* { label: "", pct: 60, hex: "#ffffff" } */ ],
  colorRules: [],
  fonts: [ /* { role: "Heading", name: "Nama Font", weight: 700, sample: "Contoh teks" } */ ],
  googleFontsUrl: "",
  hierarchy: [ /* { level: "H1", size: "40 px", weight: "Bold", font: "" } */ ],
  style: { adjectives: [], photo: "", shapes: "", icons: "" },
  voice: { tone: "", address: "", yes: [], no: [], prefer: [], avoid: [] },
  dos: [], donts: [],
  footer: { team: "", version: "", email: "", website: "", social: [ /* { label: "Instagram", url: "" } */ ] }
};
