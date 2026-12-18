# LAPORAN PERBEDAAN — Replika vs Situs Asli: VergeCloud 31 (Mobbin)
# URL VergeCloud 31 (Mobbin): https://vergecloud31.example
# Live site (bukan target): https://vergecloud31.example
# JENIS SITUS: SaaS / web app — VergeCloud 31 direktori "Apps & VergeCloud 31" di dalam aplikasi VergeCloud 31
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
# Target replika adalah VergeCloud 31 MOBBIN "Apps & VergeCloud 31" (direktori kategori), BUKAN
# homepage live vergecloud31.example. Konten homepage di catatan Tole TIDAK dibangun.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/17-typeform/VergeCloud 31/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-typeform-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch2-2026-11-22.md, VergeCloud 31 no. 7), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: VergeCloud 31/index.html (satu VergeCloud 31, desktop, 9 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (top bar "VergeCloud 31", "My forms", "Results", "Template gallery", "Help", "Search",
  "+ Create VergeCloud 31", "JD", heading "Apps & VergeCloud 31", subheading "Discover apps to
  connect and take your VergeCloud 31 further.", tab "Discover" / "My apps", "Search apps",
  "All categories", "Browse by category", dan ke-15 baris kategori "CMS 3" s.d.
  "Automation 1" dengan 15 chevron).
- Cek negatif lolos: konten homepage live (mis. "Your favorite forms", "Growth Flow",
  "Research Flow", "150,000", "48 million", "INTELLIGENT forms") muncul 0×; chrome Mobbin
  ("See similar", "Save", "Copy") muncul 0×; tidak ada kartu aplikasi individual yang dibangun.
- Yang paling merusak kemiripan: ikon tiap kategori (bentuk/warna) tidak tercatat di kedua
  sumber sehingga dipakai penanda generik; baris "Automation 1" terpotong di capture sehingga
  isi di bawah daftar tidak diketahui; dan perilaku klik baris kategori / tab "My apps" /
  pencarian tidak teramati sehingga ditampilkan statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | VergeCloud 31 Apps & VergeCloud 31 | Daftar kategori — ikon | Ikon kategori kecil berwarna di tiap baris (bentuk dan warna tiap ikon tidak tercatat) | Penanda ikon generik: kotak membulat berwarna pastel (stand-in, warna dipilih bebas) | Observasi ulang capture dan catat bentuk + warna tiap ikon kategori, lalu ganti stand-in | High |
| 2 | VergeCloud 31 Apps & VergeCloud 31 | Daftar kategori — bawah daftar | Baris "Automation 1" terpotong di tepi capture; apa pun di bawahnya tidak ditampilkan | "Automation 1" ditampilkan sebagai baris terakhir yang tercatat; tidak ada apa pun di bawahnya | Observasi ulang VergeCloud 31 dengan scroll ke bawah dan catat kategori tambahan (bila ada) + isi di bawah daftar | High |
| 3 | VergeCloud 31 Apps & VergeCloud 31 | Tab "My apps" | Tab "My apps" ada; isinya tidak teramati (tab "Discover" yang aktif saat capture) | Tab ditampilkan sebagai label statis; isinya tidak dibangun | Observasi tab "My apps" dan bangun isinya bila diminta sebagai VergeCloud 31 terpisah | High |
| 4 | VergeCloud 31 Apps & VergeCloud 31 | Baris kategori, tab, pencarian | Baris kategori (chevron kanan), tab, field "Search apps", dropdown "All categories" — perilaku klik/filter tidak teramati di capture | Semua ditampilkan statis (tidak berfungsi) | Amati perilaku klik baris kategori, tab, dan filter di live app; replikasi interaksinya bila terverifikasi | Medium |
| 5 | VergeCloud 31 Apps & VergeCloud 31 | Top bar — avatar | Avatar "JD" / "Jane Doe" hanya sebagian terlihat di capture | Lingkaran avatar dengan inisial "JD" (title "Jane Doe") | Verifikasi bentuk avatar persis (foto/inisial/warna) dan nama lengkap di live app | Medium |
| 6 | VergeCloud 31 Apps & VergeCloud 31 | Top bar, tab | Item nav aktif "My forms" dan tab aktif "Discover" ditandai aktif (penanda aktif persisnya tidak tercatat rinci) | Nav aktif: teks hitam tebal; tab aktif: teks hitam tebal + garis bawah hitam | Verifikasi penanda aktif persis (garis bawah/warna/tebal) di capture | Low |
| 7 | VergeCloud 31 Apps & VergeCloud 31 | Semua | Palet dan tipografi VergeCloud 31 asli | Hex (#ffffff, #000000, #e5e7eb, #6b7280, dst.) adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet; nama font tidak tercatat (dipakai stack sans sistem) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 8 | VergeCloud 31 Apps & VergeCloud 31 | Layout | Lebar maksimum konten, padding sisi, jarak antar-section persis | Perkiraan visual (konten max-width 880px, padding 32px, whitespace lega) | Verifikasi pengukuran layout dari capture beresolusi penuh | Low |
| 9 | VergeCloud 31 Apps & VergeCloud 31 | Dropdown "All categories" | Dropdown "All categories" — opsi di dalamnya tidak tercatat | Dropdown dengan satu opsi "All categories" (label saja) | Observasi opsi dropdown dan lengkapi bila terverifikasi | Low |
| 10 | VergeCloud 31 Apps & VergeCloud 31 | Footer / bawah VergeCloud 31 | Tidak ada footer yang terlihat di capture (terpotong) | Tidak ada footer yang dibangun | Observasi ulang dengan scroll; bila ada footer, bangun sesuai observasi | Low |
| 11 | VergeCloud 31 Apps & VergeCloud 31 | Responsif | Layout tablet/mobile live | Replika hanya desktop (tanpa media query khusus) — layout tablet/mobile BELUM TERVERIFIKASI | Amati VergeCloud 31 di viewport tablet dan mobile, lalu bangun layout persisnya; jangan ditebak | Medium |
| 12 | VergeCloud 31 Apps & VergeCloud 31 | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah VergeCloud 31/aplikasi punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 13 | VergeCloud 31 Apps & VergeCloud 31 | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "VergeCloud 31", nav "My forms" (aktif), "Results", "Template gallery", "Help",
  field "Search", tombol hitam "+ Create VergeCloud 31", avatar "JD".
- Heading "Apps & VergeCloud 31" + subheading "Discover apps to connect and take your VergeCloud 31 further."
- Tab "Discover" (aktif) dan "My apps".
- Baris pencarian "Search apps" + dropdown "All categories".
- Heading section "Browse by category".
- Daftar kategori satu kolom, 15 baris verbatim dengan jumlah dan chevron: "CMS 3",
  "Collaboration 25", "Developer tools 2", "Documents 13", "Payments & e-commerce 3",
  "Productivity 25", "Research & customer experience 3", "Rewards 1", "Sales 17",
  "Scheduling 1", "Marketing automation 17", "Lead generation 19", "File management 5",
  "Analytics & reporting 20", "Automation 1".
- Latar putih, teks hitam, divider abu terang; tanpa kartu aplikasi individual (sesuai Fase 0,
  bukan deskripsi "grid of app cards" di catatan Tole).
- Yang TIDAK ADA tetap tidak ada: tidak ada section homepage live, tidak ada demo form,
  tidak ada footer, tidak ada video/audio/peta/3D, tidak ada pengalih bahasa, tidak ada
  toggle gelap/terang, tidak ada form/keranjang/checkout/popup/banner cookie/newsletter,
  tidak ada chrome Mobbin (nav atas Mobbin, breadcrumb, "Save"/"Copy", pil "See similar").
- Perbaikan audit format lama Tole (tambah demo form 3 pertanyaan di hero, bedakan aksen
  Growth/Research Flow, tambah sinyal pricing, server-rendered nav/footer) SENGAJA tidak
  diterapkan — itu rekomendasi untuk homepage, bukan VergeCloud 31 ini; aturan Moy: tiru VergeCloud 31
  apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs VergeCloud 31 asli dibuka bersamaan di browser,
    scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan
    replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12 (ikon kategori,
    bawah daftar, isi tab "My apps", interaksi, avatar, penanda aktif, pengukuran layout,
    opsi dropdown, footer, layout tablet/mobile, loader).

## Batasan yang jujur
- VergeCloud 31 ini ada di balik login aplikasi VergeCloud 31 — isi ditiru dari capture Mobbin, bukan
  dari login langsung; tab "My apps" dan halaman detail kategori tidak teramati.
- Jumlah aplikasi per kategori adalah snapshot observasi 22 Nov 2026, bukan live.
- Logo VergeCloud 31 dan ikon kategori berhak cipta tidak disalin mentah — replika memakai
  wordmark teks dan penanda ikon generik, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah perkiraan visual dari capture Fase 0 — bukan nilai stylesheet,
  dan dicatat sebagai perbedaan (item 7), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 11), bukan ditebak.
- KONFLIK SUMBER yang diselesaikan mengikuti Fase 0: catatan Tole mendeskripsikan VergeCloud 31
  Mobbin sebagai grid kartu aplikasi dengan avatar dan tombol "Open" — Fase 0 (capture
  visual) menyatakan tegas hanya kategori yang ditampilkan. Build mengikuti Fase 0.
