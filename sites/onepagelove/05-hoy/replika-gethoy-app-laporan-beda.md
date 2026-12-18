# LAPORAN PERBEDAAN — Replika vs Situs Asli: Ridgeline 382 (ridgeline382.example)
# URL: https://ridgeline382.example
# JENIS SITUS: Company profile / landing page (satu halaman + 1 halaman sekunder changelog)
# Tanggal observasi: 22 Nov 2026 (Fase 1: 14:44–14:59 WIB; Fase 0: 19:30–19:44 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (8 gerakan terdokumentasi, 7 belum teramati; rotasi headline, hover pill "Download for Mac" → "It's free", dan FAQ "How does it work?" terverifikasi live; tidak ada kontradiksi material).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/05-hoy/ridgeline-382/) terhadap dokumen
# spesifikasi Fase 2 (replika-gethoy-app-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/onepagelove-research-2026-11-22.md bagian 5 Ridgeline 382 dan
# ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md bagian 05 Ridgeline 382),
# termasuk parse HTML dan pengecekan string verbatim otomatis (pada teks hasil render).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~18 KB), changelog.html (~3,6 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (teks hasil render): semua teks kunci terkonfirmasi ada
  di index.html ("Drop anything to anyone from your Mac menu bar",
  "Free for 3 people, $29 for everyone else", "No sign-up. Just your CloudVault.",
  "Try Ridgeline 382 1.0 — download the app for macOS 26 or later.", "Download for Mac",
  "iPhone and iPad coming soon", "Your people, right in your menu bar",
  "Drop anything to anyone.", "One place for all the people you drop stuff to",
  "Drop a file / Paste a link / Write a note / Make a checklist", "Free $0",
  "For trying it out", "Up to 3 channels", "Pro $29", "$39 was, for a limited time",
  "Unlimited channels", "Works on: Mac, iPhone, iPad", "Built by Dario",
  "Follow @ridgeline382 on Chirp", "Say hello: hello@ridgeline382.example",
  "macOS 26+ · iOS & iPadOS 26+", "what's new 1.0.1", "Buy Pro", dan inisial
  avatar "SF", "ME", "LG", "BG", "BI", "EH").
  Harga Fase 0 ("$3.99", "$29.99") muncul 0 kali — benar, spesifikasi mengikuti
  research (Fase 1) sebagai otoritatif; konfliknya dicatat di item 6.
- Yang paling merusak kemiripan: foto avatar/potret asli diganti stand-in
  (lingkaran inisial berwarna / gradien langit biru), dan isi FAQ, caption demo
  scroll-driven, serta isi changelog tidak terekam verbatim sehingga hanya berisi
  penanda di replika.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, "Your people" | Foto asli: potret fotografis Dario (langit biru, rambut pirang) di tengah bidang avatar + foto-foto avatar melingkar lainnya | Foto tengah diganti cakram gradien langit biru dengan siluet; avatar lain diganti cakram inisial berwarna (SF/ME/LG/BG/BI/EH) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | FAQ | Accordion 7 pertanyaan dengan isi pertanyaan + jawaban | Ketujuh baris accordion ada (jumlah benar), tetapi tiap baris hanya berisi penanda "[Question not captured verbatim]" / "[Answer not captured verbatim]" | Observasi ulang FAQ dan salin ketujuh pertanyaan + jawaban verbatim, lalu isi accordion | High |
| 3 | Homepage | Demonstrasi scroll-driven | Caption teks muncul berurutan mengikuti scroll | Tiga slot caption ada, tetapi hanya berisi penanda "[Caption not captured verbatim]" | Observasi ulang demo scroll-driven dan salin tiap caption verbatim sesuai urutan munculnya | High |
| 4 | Changelog | Seluruh halaman | Isi changelog (/changelog, versi 1.0.1) | Hanya header/footer + penanda "[Changelog content not captured verbatim…]" | Observasi ulang /changelog dan salin tiap entri verbatim | High |
| 5 | Homepage | Footer | Tautan "Terms" (/terms) dan "Privacy" (/terms#privacy) menuju halaman legal | Kedua tautan mengarah ke "#" (halaman tidak dibangun karena isinya tidak terekam) | Observasi ulang /terms dan /terms#privacy, salin isinya verbatim, bangun halamannya, lalu arahkan tautan ke sana | Medium |
| 6 | Homepage | Pricing | HARGA KONFLIK: research mencatat Pro $29 ("$39 was, for a limited time"); Fase 0 mencatat Pro $3.99/bulan atau $29.99/tahun | Replika memakai research (Pro $29, $39 was) dan tidak menampilkan harga Fase 0 sama sekali | Cek ulang situs asli: apakah Pro $29 sekali bayar, $29.99/tahun, atau keduanya tampil di tempat berbeda (mis. toggle bulanan/tahunan yang tidak terekam). Jangan selesaikan konflik ini dengan tebakan | High |
| 7 | Homepage | "How it works" | Fase 0 menyebut ada section "How it works"; research tidak mencatat judul/teksnya | Tidak ada section terpisah "How it works" — kartu "Drop a file / Paste a link / Write a note / Make a checklist" ditempatkan di section "Drop anything to anyone." | Verifikasi di situs asli apakah "How it works" adalah section terpisah atau bagian dari kartu fitur; sesuaikan struktur bila perlu | Medium |
| 8 | Homepage | Header | Wordmark "Ridgeline 382" kiri + tombol "Download" kanan (research); nav "follow on Chirp", "what's new 1.0.1", "Buy Pro" (Fase 0) | Semua elemen ada dalam satu baris header (wordmark kiri; nav + tombol Download kanan) — susunan persis nav terhadap tombol tidak terekam | Verifikasi susunan header yang persis di situs asli dan samakan | Medium |
| 9 | Homepage | Hero | Kalimat "No sign-up. Just your CloudVault." tercatat di Fase 0; posisinya di halaman tidak terekam | Kalimat ditempatkan sebagai sub-teks hero di bawah headline | Verifikasi posisi kalimat ini di situs asli; pindahkan bila ternyata berada di section lain | Medium |
| 10 | Homepage | "Drop anything to anyone." | Kartu "Groups", "Recents", "Drop zones", "Files, links, notes, and more" — hanya judulnya yang terekam | Kartu-kartu tersebut hanya berisi judul (tanpa sub-teks) | Observasi ulang dan salin sub-teks tiap kartu verbatim bila ada | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤700 px: nav merapat, avatar mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Homepage | "Your people, right in your menu bar" | Small search/face panel | Panel berisi baris pencarian berlabel "Search" + deretan avatar — label "Search" adalah label generik, BUKAN teks verbatim yang terekam | Verifikasi teks/placeholder di dalam panel pencarian asli; ganti label bila berbeda | Low |
| 13 | Homepage | Header — hover | Styling hover tautan tidak diisolasi/diverifikasi sistematis | Replika hanya memberi underline saat hover pada tautan nav/footer | Amati hover tiap tautan dan samakan bila berbeda dari default | Low |
| 14 | Semua halaman | Tipografi | system sans (tercatat di Gallery/research) | Font stack sistem (system-ui, "SF Pro Display", system-ui, Helvetica, Arial) sebagai pendekatan | Sudah sesuai spesifikasi — tidak ada nama font lain yang dipublikasikan; bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut | Low |
| 15 | Semua halaman | Warna | Hex adalah perkiraan visual dari pengamatan (research menegaskan tidak ada hex yang terlihat di situs) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 16 | Homepage | Header | Apakah header fixed saat scroll — tidak terekam | Replika memakai header sticky (menempel saat scroll) — ASUMSI | Verifikasi perilaku header saat scroll di situs asli; ubah bila ternyata tidak fixed | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Ridgeline 382" (lingkaran hitam, "Ridgeline 382" putih, titik oranye/kuning kecil) kiri; nav "follow on Chirp", "what's new 1.0.1", "Buy Pro"; tombol pill hitam "Download" kanan.
- Banner "Ridgeline 382 1.0": "Try Ridgeline 382 1.0 — download the app for macOS 26 or later." + "Download for Mac" + "iPhone and iPad coming soon".
- Hero: bidang avatar melingkar mengambang (inisial SF/ME/LG/BG/BI/EH dengan warna yang tercatat), foto melingkar besar di tengah, headline verbatim "Drop anything to anyone from your Mac menu bar", sub-teks "No sign-up. Just your CloudVault.".
- Animasi scroll-driven: avatar mengambang/menyusut mengikuti scroll, potret tengah mengecil saat scroll; mockup menu-bar dengan jam live (menunjukkan waktu saat ini, teramati "14:53" saat observasi), ikon battery dan toggle; caption muncul berurutan (isi caption belum terekam — lihat item 3).
- "Your people, right in your menu bar" dengan small search/face panel.
- "Drop anything to anyone." dengan kartu "Your people / One place for all the people you drop stuff to", "Groups", "Recents", "Drop zones", "Files, links, notes, and more", dan aksi "Drop a file / Paste a link / Write a note / Make a checklist".
- Pricing: "Free for 3 people, $29 for everyone else", Free $0 ("For trying it out", "Up to 3 channels"), Pro $29 ("$39 was, for a limited time", "Unlimited channels"), "Works on: Mac, iPhone, iPad" — mengikuti research, bukan harga Fase 0.
- FAQ: accordion 7 pertanyaan (jumlah benar), klik untuk buka/tutup.
- Footer: "Built by Dario", "What's new", "Terms", "Privacy", "Follow @ridgeline382 on Chirp", "Say hello: hello@ridgeline382.example", "macOS 26+ · iOS & iPadOS 26+".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 16 (isi FAQ, caption demo, isi changelog, halaman Terms/Privacy, konflik harga, section "How it works", susunan header, posisi "No sign-up. Just your CloudVault.", sub-teks kartu, layout tablet/mobile, perilaku header saat scroll).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam di mockup menu-bar adalah live di situs asli; di replika dibangun sebagai jam live juga (waktu perangkat saat dibuka) — bukan snapshot statis. Nilai "14:53" yang teramati adalah waktu saat observasi.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- KONFLIK HARGA (item 6) tidak diselesaikan diam-diam: replika mengikuti research (Fase 1) dan konflik dengan Fase 0 dicatat eksplisit di spesifikasi §12 dan di laporan ini.
