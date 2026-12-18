# LAPORAN PERBEDAAN — Replika vs Situs Asli: Folio System Co (foliosystemco.example)
# URL: https://foliosystemco.example
# JENIS SITUS: Portfolio / company profile (agensi desain / product design studio)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 3 (6 Terverifikasi, 4 BELUM TERAMATI, 6 klaim lama tidak terverifikasi).
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan Folio System Co — semua warna
# dideskripsikan / perkiraan visual, dan nilai pihak ketiga ditandai "third-party reported".
# Spesifikasi ini mengikuti LIVE SITE 22 Nov 2026; build mengikuti FASE 0 bila sumber konflik.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-the researcher/gallery/15-metalab/Folio System Co/) terhadap dokumen
# spesifikasi Fase 2 (replika-metalab-spesifikasi.md) dan kedua berkas sumber
# (prompt.md the researcher + gallery-fase-0-batch2-2026-11-22.md), termasuk parse HTML,
# pengecekan sintaks JS (node --check), dan pengecekan string verbatim otomatis
# (rendered-text) plus cek negatif. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 7 KB), work.html (indeks Work, 7 KB),
  dreamfield.html (case study Dreamfield, 6 KB) — self-contained, inline CSS+JS.
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray). Sintaks JS: ketiga
  file lolos node --check.
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "We Make Interfaces", "Interfaces That Matter", "0 -> 1", "EST 2006", "WM, NM",
  "Turn on dark theme" (homepage) / "Turn on light theme" (Work), strip footer
  "Folio System Co / Make / Interfaces / Gallery Site of the Day / Web Prize of the Day",
  kedelapan client pills (Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS,
  Calmspace), "Selected work from the past 20 years.", deskripsi Dreamfield lengkap
  ("Crafting the original interface for the world's leading prompt-to-image AI service."),
  tag "Product Design" / "Product Strategy", deskripsi Hoodvest lengkap
  ("Designing a world-class onboarding experience for the world's most disruptive brokerage."),
  dan ke-10 kode zona waktu live (YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT)
  per observasi live 23 Nov 2026 — catatan: source JS replika masih memuat 26 kode
  Fase 0, perlu perbaikan build (lihat revisi 23 Nov di atas).
- Cek negatif lolos: rekomendasi audit format lama the researcher muncul 0× di semua halaman —
  "See the work", "Start a project", "475+ products shipped", "24 unicorns",
  subhead the researcher "Since 2006, we've helped…", positioning "We're the team behind
  interfaces…", dan services "Product strategy and vision" tidak ada di replika.
- Yang paling merusak kemiripan: KONFLIK SUMBER tentang teks hero dan tema homepage
  (the researcher vs Fase 0) — build mengikuti Fase 0, tapi kebenaran live belum dipastikan;
  dan hampir semua isi di bawah hero / di dalam case study tidak tercatat di kedua
  sumber, sehingga Chatterly/Paveway/Weaveo hanya nama + penanda dan case Dreamfield hanya
  judul + deskripsi + tag + visual stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Teks hero live — KONFLIK SUMBER: the researcher (text fetch live 22 Nov 2026) mengembalikan "We make interfaces" + subhead "Since 2006, we've helped the most innovative startups and reputable brands design, build, and ship products worth talking about."; Fase 0 (browser live 22 Nov 2026) mengamati "We Make Interfaces" / "Interfaces That Matter" + "0 -> 1", "EST 2006", "WM, NM", TANPA subhead terpisah | Mengikuti Fase 0: "We Make Interfaces" / "Interfaces That Matter" + "0 -> 1", "EST 2006", "WM, NM"; tanpa subhead | Observasi ulang live (reload 2×, amati beberapa detik): tentukan teks hero definitif, apakah teks beranimasi/berganti, dan apakah subhead the researcher ada; samakan bila berbeda | Critical |
| 2 | Homepage | Tema / opening | Tema homepage — KONFLIK SUMBER: review independen 1 Nov 2026 (third-party reported, via the researcher) mendeskripsikan "near-empty black canvas" / "a black opening"; Fase 0 (browser live 22 Nov 2026) mengamati homepage TERANG | Homepage terang (default light); toggle tersedia. Tidak ada opening/intro hitam | Observasi ulang live: apakah ada intro/loader hitam yang bertransisi ke homepage terang, atau situs berubah antara 1 Nov–22 Nov; bila ada intro hitam, bangun sesuai observasi | High |
| 3 | Homepage | Hero — client pills | Client-name pills — third-party reported (review independen 1 Nov 2026): Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace; TIDAK terverifikasi live di Fase 0 maupun fetch the researcher | Kedelapan pills ditampilkan di bawah statement | Verifikasi live apakah pills ada di homepage saat ini (dan urutan/posisinya); hapus atau pindahkan bila tidak ada | High |
| 4 | Work, case studies | Indeks Work, case Hoodvest/Chatterly/Paveway/Weaveo | Indeks Work berisi case Dreamfield, Hoodvest, Chatterly, Paveway, Weaveo; case study Hoodvest, Chatterly, Paveway, Weaveo ada di situs asli | Dreamfield + Hoodvest lengkap (deskripsi tercatat); Chatterly, Paveway, Weaveo hanya nama + penanda "[description not recorded]"; case study Hoodvest/Chatterly/Paveway/Weaveo TIDAK dibangun | Observasi tiap case study dan salin isinya verbatim (judul, deskripsi, gambar, hasil), lalu bangun halaman case yang belum ada dan lengkapi deskripsi di indeks | High |
| 5 | Case study | Dreamfield | Case study Dreamfield lengkap dengan gambar/hasil/teks (isi tidak tercatat di kedua sumber) | Hanya judul + deskripsi + tag + satu visual stand-in gradien | Observasi halaman case Dreamfield live dan salin isinya verbatim; ganti stand-in dengan visual yang sesuai (tetap catat gambar berhak cipta sebagai perbedaan) | High |
| 6 | Homepage, Work | Hero, indeks | Foto/gambar proyek asli (berhak cipta, via CDN situs) | Stand-in gradien (Dreamfield) / tanpa gambar (homepage, indeks) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar asli berlisensi atau tangkapan observasi, dan catat tetap sebagai perbedaan | High |
| 7 | Semua halaman | Header — Menu overlay | Overlay Menu minimal (Fase 0); isi/label item menu TIDAK tercatat | Overlay berisi tautan terverifikasi saja: Home, Work, Dreamfield | Observasi overlay Menu live dan catat label + urutan itemnya; samakan isi overlay | Medium |
| 8 | Homepage, Work | Work — filter & constellation | Work page filterable by stage/industry; constellation grid ("each project becomes its own square star (or pixel) on a map", Frames/Constellations/Editorial layers) — third-party reported (case study a design gallery Folio System Co sendiri), TIDAK terverifikasi live | Daftar case statis; tidak ada filter, tidak ada constellation grid interaktif | Verifikasi live apakah filter dan constellation grid ada dan bagaimana perilakunya (hover/drag); replikasi interaksinya bila terverifikasi | Medium |
| 9 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#ffffff / #0a0a0a); serif sistem (Georgia) sebagai pengganti — nama font asli TIDAK dipublikasikan | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Semua halaman | Footer | Strip bawah + jam zona waktu (observasi live 23 Nov 2026: hanya 10 jam — YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT — menggilir satu per satu; klaim 26 kode Fase 0 DIBANTAH); baris copyright / alamat / email / telepon / sosial TIDAK tercatat | Strip + 26 jam zona waktu live (JS, kode Fase 0); tanpa baris copyright/kontak | Perbaikan build: ganti 26 kode dengan 10 kode live dan jadikan ticker satu kota per waktu; observasi ulang footer: catat apakah ada baris copyright/kontak/sosial di luar strip; tambahkan bila ada | Medium |
| 11 | Case study | Dreamfield — tema | Tema halaman case TIDAK tercatat (hanya homepage terang dan Work gelap yang tercatat) | Tema terang (default situs) dengan toggle berfungsi | Verifikasi tema default halaman case di live site; samakan bila gelap | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: padding menyempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Animasi | "Animasi/video berat" dilaporkan Fase 0 sebagai sifat umum situs, tanpa rincian per halaman; fade-in statement line-by-line hanya dari prompt lama the researcher (bukan observasi) | Hanya jam live + toggle tema + overlay menu yang berfungsi; tidak ada animasi fade-in/drift | Amati animasi spesifik di live site (apa yang bergerak saat load/scroll/hover); replikasi yang terverifikasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero (mengikuti Fase 0): "We Make Interfaces" / "Interfaces That Matter" + "0 -> 1",
  "EST 2006", "WM, NM"; TANPA subhead terpisah; TANPA tombol CTA di hero.
- Toggle tema eksplisit berfungsi dengan label verbatim "Turn on light theme" /
  "Turn on dark theme" (homepage terang → tombol "Turn on dark theme"; Work gelap →
  tombol "Turn on light theme").
- Homepage terang, halaman Work gelap.
- Footer: tanpa kolom konvensional; strip "Folio System Co / Make / Interfaces /
  "Gallery Site of the Day" / "Web Prize of the Day"" + 10 jam zona waktu live
  (YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT) per observasi live 23 Nov 2026
  — catatan: source JS replika masih memuat 26 kode Fase 0, perlu perbaikan build.
- Indeks Work: "Selected work from the past 20 years." + Dreamfield (deskripsi +
  Product Design, Product Strategy) + Hoodvest (deskripsi lengkap) + Chatterly, Paveway, Weaveo.
- Case Dreamfield: judul + deskripsi + tag verbatim.
- TIDAK ADA testimonial di homepage; tidak ada form, kolom pencarian, keranjang,
  checkout, popup, modal, banner cookie, newsletter, atau pengalih bahasa.
- Rekomendasi audit format lama the researcher SENGAJA tidak diterapkan: tidak ada hero CTA
  "See the work" / "Start a project", tidak ada outcome line "475+ products shipped,
  24 unicorns", tidak ada featured project preview, tidak ada services section,
  tidak ada studio note — aturan the editor: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 7, 8, 10, 11, 12, 13 (teks hero
    definitif, tema/opening, client pills, isi case study, isi overlay Menu, filter/
    constellation, footer lengkap, tema case, layout tablet/mobile, animasi).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada yang teramati — tidak ada login/paywall di situs ini.
- Data live: jam zona waktu adalah live (JS); nilai lain adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien untuk
  visual case Dreamfield dan mencatatnya sebagai perbedaan (item 6).
- Hex adalah perkiraan visual dan nama font serif adalah pengganti sistem — Folio System Co tidak
  mempublikasikan keduanya; dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Client pills, filter work, constellation grid, services, track record, dan angka tim
  adalah third-party reported — bukan hasil observasi live; dicatat di spesifikasi §12.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 12), bukan ditebak.
