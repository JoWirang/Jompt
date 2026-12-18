# LAPORAN PERBEDAAN — Replika vs Situs Asli: Threadline East (threadlineeast.example /en)
# URL: https://threadlineeast.example (redirect ke /en)
# JENIS SITUS: Portfolio / company profile (agensi digital — design-driven tech agency)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 5 (8 Terverifikasi, 4 BELUM TERAMATI, 3 klaim lama tidak terverifikasi).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly, dan
# TIDAK ADA analisis pihak ketiga yang melaporkan hex/font untuk situs ini. Semua hex di
# replika adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# KONFLIK SUMBER: build mengikuti FASE 0 (observasi browser live) pada setiap konflik
# dengan catatan Tole (tema, paragraf intro hero, paragraf About, daftar nav).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/18-becklyn/Threadline East/) terhadap dokumen
# spesifikasi Fase 2 (replika-becklyn-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md §7), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Threadline East/index.html (homepage, 13,8 KB), Threadline East/about.html (About, 9,8 KB),
  Threadline East/cases.html (Cases, 9,3 KB).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  file yang semestinya — hero "We transform ideas into Websites." + paragraf intro VERSI
  FASE 0 ("…strong aesthetics to craft digital products that users love. We are passionate
  about what we do – and we do it well."), "More about us", "Cases – Insights & Results",
  keempat case dengan tags + deskripsi (termasuk koma akhir "…Concept House," dan "für"
  di "Modern websites für brand and marketing experiences"), numbered list 00–06 lengkap,
  kalimat penutup services, "Partners, Clients, Friends.", "Meet the team" / "Meet everyone",
  "Seek+ Find", "hello@threadlineeast.example", "07141 4888 660", keenam tautan footer, "First things
  first.", "Dark / Light", serta di About: "We are Threadline East." + paragraf intro VERSI FASE 0
  ("…make great digital products. People with a passion for details, high standards and
  honest communication."), "This is us." / "Turning complexity into visual clarity.",
  Marvin/Anni/Thomas + kutipan, dan paragraf prinsip interdisciplinarity.
- Cek negatif lolos: varian panjang Tole (intro hero "…creative approaches… generate
  relevance, resonance and results…", About "…make great digital products possible. We are
  not just a team, but many perspectives that complement each other.") muncul 0× di build —
  build mengikuti Fase 0. Tidak ada custom cursor, tidak ada pause control, tidak ada nama
  partner karangan, tidak ada tombol CTA tambahan di hero, tidak ada single-page.
- Yang paling merusak kemiripan: konflik sumber yang besar (tema terang-vs-gelap, dua versi
  paragraf intro hero dan About) hanya bisa diputus oleh Fase 0 tanpa observasi ulang live;
  dan banyak isi halaman tidak tercatat (16 dari 20 cases, isi Blog, halaman Services, halaman
  Jerman, body banner cookie), sehingga bagian itu hanya penanda atau tidak dibangun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, About, Cases | Tema | Tema gelap default + toggle Dark/Light eksplisit (Fase 0, browser live) — TAPI catatan Tole mendeskripsikan situs sebagai "clean, light, editorial" (dari text fetch, tanpa observasi visual) | Gelap default + toggle Dark/Light fungsional; semua hex adalah perkiraan visual (±#111111 latar, ±#f2f2f2 teks, ±#f5f5f3 mode terang) | KONFLIK SUMBER: observasi ulang live untuk memastikan tampilan default, tampilan mode terang, dan nilai warna yang sebenarnya; ganti perkiraan bila ada nilai terverifikasi | High |
| 2 | Homepage | Hero — paragraf intro | Dua versi tercatat: Fase 0 (pendek, "…strong aesthetics… We are passionate about what we do – and we do it well.") vs Tole (panjang, "…creative approaches… generate relevance, resonance and results… Ludwigsburg near Stuttgart…") | Versi pendek Fase 0 | Observasi ulang /en live dan tentukan versi mana yang tampil saat ini; bila versi panjang yang benar, ganti paragraf (dan catat tanggal perubahan) | High |
| 3 | About | Paragraf intro | Dua versi tercatat: Fase 0 ("…make great digital products. People with a passion for details, high standards and honest communication.") vs Tole ("…make great digital products possible. We are not just a team, but many perspectives that complement each other.") | Versi Fase 0 | Observasi ulang /en/about live; bila kalimat Tole berasal dari bagian lain halaman About, tempatkan di section yang benar, jangan di paragraf intro | High |
| 4 | Cases | Halaman indeks | 20 cases total (badge nav "Cases 20") | Hanya 4 case tercatat (ditix, Neohaus, Creditplus, Wir sind Süden) + penanda 16 case lainnya | Observasi halaman Cases live dan salin 16 case lainnya (judul, tags, deskripsi, gambar) verbatim, lalu tambah | High |
| 5 | Semua halaman | Nav | 6 item (Fase 0): Intro, About, Solutions, Cases, Blog (Seek+Find), Contact — Tole hanya mencatat 5 item, tanpa Contact | 6 item sesuai Fase 0; badge "20" pada Cases (hanya dicatat Tole) | Verifikasi live apakah badge "20" masih tampil dan apakah angka masih 20; verifikasi tujuan tautan Contact (halaman terpisah atau anchor footer) | Medium |
| 6 | Blog | Halaman Blog (Seek+Find) | Ada; heading "Seek+ Find"; post pertama "Unic x Threadline East - Two paths become one", 17.09.2025 | TIDAK dibangun (tautan Blog memakai href "#") | Observasi halaman Blog live (daftar post, tanggal, isi) dan bangun halamannya | Medium |
| 7 | Services | Halaman /services | Ada; eyebrow "Exploring Digital Future. Together.", heading "We create Digital Products and Experiences. For People.", tiga pilar, catatan partner Mayd (per Tole, dari search-indexed content) | TIDAK dibangun; daftar 00–06 hanya ada di homepage + judul di About | Observasi /services live dan bangun halamannya dari teks verbatim | Medium |
| 8 | Semua halaman | Bahasa Jerman | Default Jerman; halaman / (Jerman) ada; copy Jerman hero + services tercatat di Tole | TIDAK dibangun; switch DE memakai href "#" | Observasi dan bangun halaman Jerman (minimal homepage Jerman) atau putuskan eksplisit bahwa replika ini hanya versi /en | Medium |
| 9 | Homepage | Hero — rotating word | Tole mengklaim headline memakai rotating word; kata alternatif dan durasi TIDAK tercatat; Fase 0 mencatat headline statis | Headline statis final "We transform ideas into Websites." (tanpa rotasi) | Amati hero live beberapa detik; catat kata-kata rotasi + keadaan akhir; bila rotasi terverifikasi, bangun dengan kata yang tercatat (jangan karang) | Medium |
| 10 | Semua halaman | Custom cursor / animasi | Godly memfilter situs ini di animation/custom-cursor; perilaku TIDAK terverifikasi di kedua observasi | TIDAK ada custom cursor, TIDAK ada animasi gerak | Amati live (cursor, animasi scroll/hover); replikasi hanya bila terverifikasi. BUKAN bug — penambahan tanpa observasi akan melanggar aturan Moy | Medium |
| 11 | Homepage | Partners strip | Heading "Partners, Clients, Friends." + daftar partner/klien (nama tidak muncul sebagai teks di fetch) | Heading + penanda "[Partner names not recorded…]" | Observasi ulang dan salin nama partner/klien verbatim bila tampil sebagai teks; bila hanya berupa logo gambar, catat sebagai stand-in | Medium |
| 12 | Semua halaman | Banner cookie | Banner Usercentrics "First things first."; tidak ada yang diterima | Banner dengan heading + penanda; TIDAK ADA tombol persetujuan (tidak disimulasikan) | Amati banner live dan catat body + label tombol verbatim; bangun kontrolnya tanpa mensimulasikan persetujuan | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual; system sans stack; weight headline 500 / body 400 sebagai pendekatan | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/font yang dipublikasikan atau dilaporkan pihak ketiga; jangan klaim perkiraan sebagai nilai stylesheet. Bila font/hex teridentifikasi, ganti | Medium |
| 14 | About | Team | Anggota tim + kutipan (hanya 3 tercatat: Marvin, Anni, Thomas; kutipan Anni tidak tercatat) | 3 anggota + penanda "[Quote not recorded…]" untuk Anni dan "[Further team members not recorded…]" | Observasi /en/about live; salin anggota tim lengkap + kutipan Anni | Low |
| 15 | Homepage | Services — paragraf penutup | Kalimat Inggris pertama tercatat; kalimat lanjutan hanya ada dalam bahasa Jerman | Hanya kalimat pertama Inggris yang dibangun | Observasi /en live untuk kalimat lanjutan versi Inggris (jangan terjemahkan sendiri dari Jerman) | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (nav membungkus, kartu menumpuk) — ASUMSI, bukan observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "Threadline East", 6 tautan (Intro, About, Solutions, Cases 20, Blog, Contact),
  switch DE/EN, toggle Dark/Light fungsional (default gelap).
- Hero: headline verbatim + paragraf intro versi Fase 0 + tautan "More about us"; TANPA tombol
  CTA tambahan; TANPA kata rotasi karangan.
- Cases: heading "Cases – Insights & Results" + 4 case dengan tags + deskripsi verbatim
  (termasuk koma akhir Neohaus dan "für" di Modern Websites) + "To all cases".
- Services: heading "Our Services & Solutions" + numbered list 00–06 lengkap dengan deskripsi
  verbatim + kalimat penutup services (kalimat pertama Inggris).
- Partners: heading "Partners, Clients, Friends." — tanpa nama partner karangan.
- Team teaser: "Meet the team" + "Meet everyone" (ke About).
- About: heading + paragraf intro versi Fase 0 + "This is us." / "Turning complexity into
  visual clarity." + 3 anggota tim + prinsip interdisciplinarity + daftar services 00–06.
- Footer: TANPA kolom (satu daftar tautan) — "Certifications", "Privacy", "Imprint",
  "Instagram", "LinkedIn", "Seek + Find" + heading kontak "Seek+ Find" + "hello@threadlineeast.example"
  + "07141 4888 660".
- Banner cookie: "First things first." tampil; tidak ada persetujuan yang disimulasikan.
- Tema gelap default; tidak ada video/audio/peta/3D; tidak ada form, kolom pencarian,
  keranjang, checkout, popup, newsletter, atau testimonial.
- Perbaikan audit format lama Tole (tambah pause control, render nama partner sebagai teks,
  tambah custom cursor, single-page, "perbaiki" copy) SENGAJA tidak diterapkan — aturan Moy:
  tiru situs apa adanya, jangan tambah/ubah. Switch DE/EN BUKAN tambahan — teramati live di Fase 0.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum
    menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16
    (tema/mode terang, kedua versi paragraf, 16 case, badge, Blog, Services, halaman Jerman,
    rotating word, custom cursor, partner, banner cookie, tim lengkap, responsif).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall yang teramati.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot
  observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien untuk
  imagery case, dan mencatatnya sebagai perbedaan (item 1 mencakup keterbatasan visual ini;
  stand-in tidak bisa menggantikan foto asli).
- Hex dan nama font: TIDAK ADA yang dipublikasikan situs ini atau dilaporkan pihak ketiga —
  semua hex di replika adalah perkiraan visual dan system sans stack adalah pendekatan,
  dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 16), bukan ditebak.
- Toggle Dark/Light: label tombol "Dark / Light" di replika adalah pendekatan (label persis
  tidak tercatat); perilaku penyimpanan preferensi tidak dibangun (tidak teramati).
- URL halaman Cases tidak tercatat persis — replika memakai cases.html sebagai nama file lokal.
