# SPESIFIKASI REPLIKA — BLOCK

- URL: https://arcadeninewest.example
- JENIS SITUS: Landing page korporat — Block (induk Square, Cash App, Afterpay, TIDAL, Bitkey, Proto)
- Tanggal observasi: 27 Nov 2026 (15:34–15:36 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Block
- URL: https://arcadeninewest.example (tidak ada redirect)
- Judul tab homepage: "Block"
- Bahasa: Inggris.
- Jenis: homepage satu tampilan penuh (single full-screen view); scroll tidak menggerakkan halaman.

## §2. PETA SITUS

- /pricing → 404; judul tab "Block - Error 404"; H1 "This page is lost, for the moment or forever." + H4 "Error 404"; tautan "visit home page"; header dan footer seperti halaman 404 lain.
- /about → 404; judul tab "Block - Error 404"; H1 "This page is lost, for the moment or forever." + H4 "Error 404"; header, ilustrasi, tautan, dan footer sama persis dengan /pricing.
- /blog → 404; judul tab "Block - Error 404"; H1 "This page is lost, for the moment or forever." + H4 "Error 404"; header, ilustrasi, tautan, dan footer sama persis dengan /pricing.
- /contact → 404; judul tab "Block - Error 404"; H1 "This page is lost, for the moment or forever." + H4 "Error 404"; header, ilustrasi, tautan, dan footer sama persis dengan /pricing.
- /careers → redirect ke /careers/jobs? (trailing "?" tanpa nilai query); judul tab "Block - Careers | What do you want to build?"; H1 "Work at Block"; daftar pekerjaan dengan "183 OPEN JOBS" dan "SHOWING 50 OF 183".

## §3. PALET WARNA

- Homepage putih polos; logo 3 × 3 grid kotak hitam; teks hitam; band hitam di /careers dengan teks putih.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 homepage "block builds technology for economic empowerment" huruf kecil semua, dua baris; H1 /careers "Work at Block" teks putih besar di band hitam.

## §5. LAYOUT UMUM

- TIDAK ada announcement bar. TIDAK ada cookie dialog, consent banner, atau pop-up di kunjungan ini.
- Homepage (satu tampilan penuh, TIDAK ada scroll, TIDAK ada footer terpisah):
  - Navigasi atas satu baris di tengah: "NEWS", "IMPACT", "AI", "OPEN SOURCE", "BITCOIN", "CAREERS", "BUILDER FELLOWSHIP", "INVESTORS", "LEGAL", "PRIVACY". Tidak ada logo, ikon search, atau kontrol header lain di atas; logo Block (grid 3 × 3 kotak hitam) berada di tengah halaman.
  - Hero: gambar logo 3 × 3 → panel berlabel (alt text "Block Logo"), H1 (persis): "block builds technology for economic empowerment" (dua baris: "block builds technology for" / "economic empowerment"). Tidak ada copy hero lain, sub-heading, tombol, harga, atau statistik.
  - Navigasi brand di bawah: "SQUARE", "CASH APP", "AFTERPAY", "TIDAL", "BITKEY", "PROTO".
  - Region brand ("Square content", "Cash App content", "Afterpay content", "TIDAL content", "Bitkey content", "Proto content") TIDAK menampilkan teks, gambar, atau video yang terlihat di screenshot mana pun; area di sekitar logo dan H1 tetap putih polos → dibangun sebagai region kosong berlabel + anotasi, TIDAK dikarang isinya.
  - Loader: saat first load dan lagi saat reload, screenshot pertama hanya layar putih polos dengan satu kata kecil "block" di tengah; setelah menunggu sebentar, homepage penuh tampil → dibangun sebagai panel loader statis + anotasi.
- Halaman 404 (/pricing, /about, /blog, /contact):
  - Header BERBEDA dari homepage: logo Block di kiri, "NEWS", "IMPACT", "AI", "OPEN SOURCE", "BITCOIN", "CAREERS", "BUILDER FELLOWSHIP", "INVESTORS" dengan panah dropdown di "NEWS", "IMPACT" dan "CAREERS", dan ikon search di kanan. TIDAK ada "LEGAL" atau "PRIVACY" di header ini.
  - Ilustrasi garis kecil → panel berlabel ("error" di accessibility tree), di atas H4 "Error 404", lalu H1 "This page is lost, for the moment or forever.", tautan "visit home page".
  - Footer abu-abu pucat dengan kolom "Company", "Brands" dan "Social", dan baris "© 2026 Block, Inc. BLOCK and the Block Logo are trademarks of Block, Inc." Tautan pill "NEWS", "SQUARE" dan "LINKEDIN" terlihat di atas footer; tautan footer lainnya diambil dari teks halaman, bukan dari screenshot yang terlihat penuh — dibangun hanya kolom + tautan pill yang terverifikasi + anotasi.
- /careers (redirect ke /careers/jobs?):
  - Header dan footer sama seperti halaman 404.
  - H1 "Work at Block" teks putih besar di band hitam; di bawahnya tombol pill "183 OPEN JOBS" dengan panah bawah.
  - Heading: "Block builds simple, powerful tools that make progress towards an economy that’s truly open to all."
  - Deskripsi brand (dari teks halaman): "Square" — "makes commerce and financial services accessible to sellers."; "Cash App" — "is the easy way to spend, send, and store money."; "Afterpay" — "is transforming the way customers manage their spending over time."; "TIDAL" — "is a music platform that empowers artists to thrive as entrepreneurs."; "Bitkey" — "is a simple self-custody wallet built for bitcoin."; "Proto" — "is a suite of bitcoin mining products and services. Together, we’re helping build a financial system" [TERPOTONG di teks halaman — dibangun sebagai panel "quote text not verified" dengan fragmen apa adanya, TIDAK dilengkapi].

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah; satu tampilan penuh):
1. Navigasi atas — "NEWS", "IMPACT", "AI", "OPEN SOURCE", "BITCOIN", "CAREERS", "BUILDER FELLOWSHIP", "INVESTORS", "LEGAL", "PRIVACY".
2. Hero — logo 3 × 3 → panel berlabel (alt "Block Logo"), H1 "block builds technology for economic empowerment".
3. Navigasi brand bawah — "SQUARE", "CASH APP", "AFTERPAY", "TIDAL", "BITKEY", "PROTO" + enam region brand kosong berlabel + anotasi.

Halaman 404 (/pricing, /about, /blog, /contact):
1. Header halaman 404 (lihat §5).
2. Ilustrasi "error" → panel, H4 "Error 404", H1 "This page is lost, for the moment or forever.", tautan "visit home page".
3. Footer abu-abu pucat: kolom "Company", "Brands", "Social"; baris "© 2026 Block, Inc. BLOCK and the Block Logo are trademarks of Block, Inc."

/careers:
1. Header halaman 404 (lihat §5).
2. Band hitam: H1 "Work at Block" + tombol pill "183 OPEN JOBS".
3. Heading "Block builds simple, powerful tools that make progress towards an economy that’s truly open to all." + deskripsi enam brand (Proto TERPOTONG → panel "quote text not verified").
4. Filter di atas daftar: "Search roles", "0 options for Team selected", "0 options for Location selected", switch "Remote", "0 options for Type selected", "183 JOBS" dan "RESET FILTERS" (terlihat disabled). Checkbox brand: "block", "square", "cashapp", "spiral" [disabled], "afterpay", "tidal" [disabled] dan "proto" [disabled].
5. Daftar pekerjaan: "SHOWING 50 OF 183" dengan tombol "LOAD MORE". Kategori pertama di data halaman: "Analytics & Data Science" — "5 JOBS"; "Artificial Intelligence" — "4 JOBS"; "Compliance" — "5 JOBS"; "Corporate & Business" — "2 JOBS"; "Design" — "2 JOBS"; "Finance" — "7 JOBS"; "Hardware" — "2 JOBS"; "Information Technology" — "1 JOB"; "Marketing" — "6 JOBS"; "Operations" — "1 JOB"; "People" — "1 JOB"; "Product" — "1 JOB"; "Sales" — "97 JOBS". Contoh peran pertama: "Compliance Technology Program Lead", "Senior Data Scientist, First Line Risk" dan "Senior Model Risk Analyst, AI & Model Risk", masing-masing dengan "Remote" dan lokasi seperti "Bay Area, CA, US".
6. Footer sama seperti halaman 404.

## §7. HARGA & STATISTIK

- TIDAK ada harga atau statistik di homepage.
- /careers: total "183" pekerjaan dan "SHOWING 50 OF 183" terlihat; hitungan kategori di atas hanya yang tercantum di data halaman untuk 50 pekerjaan pertama dan TIDAK direkonsiliasi terhadap total 183 — dibangun + anotasi.
- TIDAK ada gaji atau harga lain yang terlihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader kata "block" di layar putih saat first load, lalu homepage tampil | Load | Saat first load, screenshot pertama hanya layar putih polos dengan satu kata kecil "block" di tengah; setelah menunggu sebentar, homepage penuh tampil menggantikannya | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 2 | Loader kata "block" muncul lagi saat reload | Load | Setelah reload, loader kata "block" yang sama muncul dulu, lalu homepage yang sama kembali | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 3 | Loader kata "block" sebagai tampilan pertama di tiap tab sub-page | Load | Layar loader "block" yang sama juga menjadi tampilan pertama di tiap tab sub-page | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 4 | Dropdown "NEWS" / "IMPACT" / "CAREERS" di header halaman 404 | Klik | Dropdown header tidak diklik — isinya tidak terverifikasi | transition all 0s (var --dropdown-duration: 0s di inline style); ikon dropdown transform 150ms var(--twist-ease-out-1) | BELUM terverifikasi |
| 5 | Ikon search di header halaman 404 | Klik | Kontrol search tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tombol pill "183 OPEN JOBS" di /careers | Klik | Tombol "183 OPEN JOBS" tidak diklik — perilakunya tidak terverifikasi | background-color .1s ease-in-out (.button) | BELUM terverifikasi |
| 7 | Tombol "LOAD MORE" di /careers | Klik | Tombol "LOAD MORE" tidak diklik — perilakunya tidak terverifikasi | background-color .1s ease-in-out (.button) | BELUM terverifikasi |
| 8 | Filter daftar pekerjaan (Team, Location, Remote, Type) | Klik | Filter tidak diubah — perilakunya tidak terverifikasi | transform .3s ease (.controls__pill) | BELUM terverifikasi |
| 9 | Tautan footer di sub-page | Klik | Tautan footer tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Konten region brand (Square, Cash App, Afterpay, TIDAL, Bitkey, Proto) di homepage | Klik | Region brand tidak diklik/di-hover — apakah ada konten yang hanya muncul saat interaksi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah dan CSS | TIDAK ada |
| 12 | Video / animasi bergerak di homepage | Load | Tidak ada gerakan, pemutaran video, perubahan gambar, atau animasi lain yang terlihat di screenshot | 6 <video> muted+loop+playsinline, tanpa atribut autoplay di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Loader kata "block" di layar putih saat first load, reload, dan tiap tab sub-page.
- Dropdown "NEWS" / "IMPACT" / "CAREERS", ikon search, tombol "183 OPEN JOBS", tautan pekerjaan, "LOAD MORE", filter, dan semua tautan footer TIDAK diklik — tujuan dan isi dropdown tidak terverifikasi.
- Nama brand homepage TIDAK diklik atau di-hover — konten region brand tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua kontrol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada cookie dialog, consent banner, atau pop-up.
- Tidak ada footer terpisah di homepage (baris bawah adalah navigasi brand).
- Tidak ada harga, gaji, atau statistik di homepage.
- Tidak ada copy di region brand homepage (dibangun kosong berlabel + anotasi).
- Tidak ada copy about, history, statistik, atau informasi tim di /about (halaman 404); tidak ada post blog di /blog; tidak ada detail kontak di /contact.

## §12. YANG BELUM PASTI

- Apakah video/gambar brand dimaksudkan, gagal dimuat, atau hanya muncul saat interaksi tidak dapat diverifikasi (0 gambar HTML ter-decode di screenshot homepage).
- Kalimat "Proto" di /careers berakhir di tengah kalimat di teks halaman; alt text logo-lockup dan beberapa judul/lokasi pekerjaan TERPOTONG — TIDAK dilengkapi.
- Kolom footer sub-page hanya terlihat sebagian di screenshot; tautan footer selain pill "NEWS", "SQUARE", "LINKEDIN" diambil dari teks halaman.
- Di /pricing saat capture pertama, 1 gambar pending (0 × 0), lalu ter-decode di capture berikutnya dan ilustrasi 404 terlihat.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.
