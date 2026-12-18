# LAPORAN PERBEDAAN — Replika vs Situs Asli: Type & Grid Digital (typegriddigital.example)
# URL: https://typegriddigital.example
# JENIS SITUS: Company profile / landing page (agensi digital creative & brand)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL (Fase 0 hanya menyebut "krem terang + aksen
# lime"); tidak ada hex atau nama font yang dipublikasikan di sumber mana pun.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/01-elegant-seagulls/elegant-seagulls/)
# terhadap dokumen spesifikasi Fase 2 (replika-elegant-seagulls-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live 23 Nov 2026 (6 gerakan terverifikasi, 3 TIDAK terverifikasi, 3 belum teramati — hover lift kartu dan count-up "99%" dibantah live; "Play Video", hover nav lain, dan alur REACH OUT masih belum teramati).

## Ringkasan
- File replika: index.html (homepage), work.html, about.html, services.html,
  results.html / ai-strategy.html / reach-out.html (kerangka),
  case-studies/birchwood.html, national-photographic.html, the-aa.html,
  virgin-money.html (kerangka) — 11 file HTML.
- Parse HTML: kesebelas file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html (headline "Creative that converts", subhead lengkap, heading
  "Featured case studies", ketujuh nama proyek + ketujuh set service tags, "View all
  projects", "99%", kalimat Quest Nutrition lengkap, kalimat "Plant your flag…" lengkap,
  "See the results", "Type & Grid Digital", "Ugly birds, beautiful ideas", keempat sosial,
  "Play Video", keenam label nav); H1 + intro Work dan About terkonfirmasi; ketujuh
  layanan Services terkonfirmasi.
- Cek negatif lolos: tidak ada konten yang hanya ada di generation prompt Tole
  ("Start a project" 0×, "trusted by Audible" 0×, "Marquette" 0×, "Red Bull"/"ESPN"/
  "Forbes" 0×, "Contact" 0×, "seagull mark" 0×, "count" 0×, "lazy-load" 0×, tidak ada
  teks "counts up"); tidak ada tombol CTA di hero; tidak ada tombol CTA di header;
  tidak ada strip logo klien; "99%" statis (bukan count-up).
- Yang paling merusak kemiripan: banyak isi halaman tidak tercatat di kedua sumber
  (isi About selain intro, isi Services selain daftar nama, isi Results/AI Strategy/
  Reach Out, isi keempat halaman case-study), fotografi case-study diganti stand-in
  gradien, dan tiga konflik sumber (nav, showreel, set case-study) yang hanya bisa
  ditutup dengan observasi ulang live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Featured case studies | Fotografi case-study besar asli (gambar berhak cipta via Contentful CDN) | Stand-in gradien CSS + nama proyek (7 kartu) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Showreel | Showreel video dengan tombol "Play Video" (video tidak terputar saat Fase 0) | Panel penanda + tombol "Play Video" yang tidak memutar apa pun | Amati ulang showreel live (isi video, durasi, sumber, posisi relatif terhadap hero); bila video bisa diputar, bangun pemutarnya dengan konten yang teramati | High |
| 3 | About, Services, Results, AI Strategy, Reach Out, 4 halaman case-study | Halaman anak | Halaman-halaman tersebut ada di situs asli dengan isi lengkap | About hanya H1 + intro + penanda; Services hanya daftar 7 nama + penanda; Results/AI Strategy/Reach Out dan 4 halaman case-study hanya kerangka + penanda | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halaman yang masih kerangka/tidak lengkap | High |
| 4 | Homepage, Work | Case-study list | Set case-study live | KONFLIK SUMBER: Tole mencatat 7 kartu (Verint, Clearco, Lyric, Dig Insights, Booksy, Audible Gifting Quiz, Lionsgate); Fase 0 mencatat 4 URL (birchwood, national-photographic, the-aa, virgin-money) yang tidak satu pun cocok dengan ketujuh nama itu | Observasi ulang live (homepage + /case-studies) dan tentukan himpunan mana yang benar / apakah keduanya himpunan berbeda (featured vs daftar lengkap); samakan daftar dan tautan kartu | High |
| 5 | Homepage | Header/nav | Nav live | Work, About, Services, Results, AI Strategy, Reach Out (mengikuti Fase 0) — TANPA tombol CTA di header | KONFLIK SUMBER: generation prompt Tole merekonstruksi nav (Work, Services, About, Contact + contact CTA) dari fetch yang tidak menampilkan nav. Bila observasi ulang memastikan tidak ada CTA header, tidak ada yang perlu diubah; bila ternyata ada, tambahkan sesuai observasi | Medium |
| 6 | Homepage | Showreel — posisi | Posisi showreel relatif terhadap hero | Ditempatkan tepat setelah hero (pendekatan — posisi tidak terverifikasi) | Verifikasi posisi persis showreel di live site; pindahkan bila salah tempat | Medium |
| 7 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex krem/lime dan tumpukan sans sistem adalah PERKIRAAN VISUAL / pendekatan — tidak ada hex atau nama font yang dipublikasikan di sumber mana pun | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 8 | Semua halaman | Layout | Lebar container, jumlah kolom grid, radius, bayangan | Container 1200px, grid 2 kolom, sudut nyaris persegi — pendekatan, bukan observasi | Amati layout live (lebar, kolom grid, radius, bayangan) dan samakan; hapus asumsi | Medium |
| 9 | Homepage | Closing CTA | Tombol "See the results" (tujuan tidak tercatat) | Tombol memakai href="#" dengan komentar penjelas | Amati tujuan tautan tombol live dan samakan href-nya | Medium |
| 10 | Semua halaman | Footer | Footer live | "Type & Grid Digital" + "Ugly birds, beautiful ideas" + 4 sosial (URL memakai "#") | Amati URL tiap tautan sosial live dan samakan href-nya; verifikasi apakah ada baris copyright/tautan legal yang tidak tercatat | Low |
| 11 | Homepage | Proof band | Angka "99%" live | "99%" statis sebagai teks — SAMA dengan keadaan akhir yang teramati | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole mewajibkan animasi count-up 0→99% dan fade/rise on scroll + hover lift. Aturan Moy: animasi itu TIDAK teramati di situs asli, jadi tidak dibangun. Bukan bug; jangan "diperbaiki" dengan menambah animasi | — |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (grid menumpuk 1 kolom di bawah 720px, nav membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "Type & Grid Digital", enam tautan (Work, About, Services, Results, AI Strategy, Reach Out) dalam urutan Fase 0; TANPA tombol CTA di header (sesuai observasi Fase 0, bukan rekonstruksi Tole).
- Hero: headline "Creative that converts" + subhead lengkap verbatim; TANPA tombol CTA di hero.
- Showreel: panel + tombol "Play Video" (video tidak diputar — sesuai keadaan Fase 0).
- Featured case studies: heading "Featured case studies", ketujuh nama proyek + ketujuh set service tags verbatim, tautan "View all projects" → halaman Work.
- Proof band: "99%" statis + kalimat Quest Nutrition lengkap verbatim, TANPA baris konteks tambahan.
- Closing CTA: kalimat "Plant your flag…" lengkap verbatim + tombol "See the results".
- Footer: "Type & Grid Digital" + "Ugly birds, beautiful ideas" + LinkedIn, X, Instagram, Dribbble; tanpa heading kolom; tanpa baris copyright (tidak tercatat).
- Work: H1 "Work" + intro lengkap verbatim. About: H1 "About us" + intro lengkap verbatim. Services: ketujuh layanan verbatim dalam urutan Fase 0.
- Tema krem terang + aksen lime; Inggris saja; tanpa toggle gelap/terang; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote, strip logo klien, form, kolom pencarian, keranjang, checkout, pricing, popup, modal, banner cookie, newsletter, mark camar sebagai pembatas section, atau animasi count-up/fade/hover-lift.
- Perbaikan audit format lama Tole (tambah header CTA "Start a project", strip logo klien, baris konteks statistik, hover state kartu, animasi count-up/fade, mark camar) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 8, 9, 10, 12, 13 (showreel, isi halaman anak, set case-study, nav, posisi showreel, layout, tujuan tombol, URL sosial, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik halaman yang tidak tercatat (About selain intro, Services selain daftar nama, Results, AI Strategy, Reach Out, 4 halaman case-study) tidak bisa direplikasi penuh — hanya kerangka + penanda yang dibangun.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien + nama proyek, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah perkiraan visual / pendekatan — tidak ada hex atau nama font yang dipublikasikan di sumber mana pun — dan dicatat sebagai perbedaan (item 7), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Video showreel tidak terputar saat Fase 0 — isinya tidak terverifikasi dan tidak dibangun (item 2).
