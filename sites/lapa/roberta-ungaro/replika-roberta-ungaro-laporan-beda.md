# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kopi Senja 35 (kopisenja35.example)
# URL: https://kopisenja35.example
# JENIS SITUS: Portfolio (fotografer fashion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch HTTP 429) |
#   Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser live) | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang terverifikasi dari situs/stylesheet.
# "Hijau terang (gaya #00FF00)" adalah PERKIRAAN VISUAL Fase 0; "Helvetica" yang disebut
# satu deskripsi pihak ketiga adalah THIRD-PARTY REPORTED.
# Build mengikuti FASE 0 bila sumber konflik (observasi browser live, paling baru).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/30-roberta-ungaro/roberta-ungaro/)
# terhadap dokumen spesifikasi Fase 2 (replika-roberta-ungaro-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md bagian 10),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari inspeksi animasi Fase 2 batch 35 (live, 23 Nov 2026): 6 gerakan terdokumentasi, 6 belum teramati — intro splash ~5 detik + replay per halaman (merah Portfolio / hijau Beauty) terverifikasi; fade-in dan smooth scrolling TIDAK terverifikasi.

## Ringkasan
- File replika: index.html (Portfolio, 23 KB), beauty.html (19 KB), about.html (7,6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi —
  caption homepage 1–30 ("1. Reign SS22" … "30. Vogue"), menu bernomor 0–5
  ("0 Portfolio", "1 Beauty", "2 Stills&Accessories", "3 Kids", "4 Commercial",
  "5 About"), "Contact", "info(at)kopisenja35.example", "Privacy Policy",
  placeholder "yourname@kopisenja35" (atribut, ada di ketiga halaman), "Subscribe",
  "(I accept the terms)", "Instagram", "All right are reserved (c) 2024" (typo
  dipertahankan), banner cookie "We use cookies to provide you with a better
  navigation experience. Learn more" + "DENY" / "ACCEPT", heading "Beauty",
  ketiga paragraf About verbatim (Italia + Inggris + "Nel corso degli anni…").
- Cek negatif lolos: "Dermolab" 0×, "Iceland" 0× (bio Lapa yang tidak terverifikasi
  live TIDAK dibangun); tidak ada skema gelap (0× latar hitam); tidak ada contact
  block tambahan, scrim/chip gelap, atau hero CTA dari generation prompt lama Tole.
- Yang paling merusak kemiripan: (1) KONFLIK WARNA antar sumber — dua deskripsi
  pihak ketiga (latar gelap vs halaman putih tipe merah) bertentangan dengan
  observasi live Fase 0 (latar putih, tipe hijau terang); (2) gunakan mockup atau gambar generated sebagai pengganti foto
  31–60 tidak tercatat, jadi hanya penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Warna | Latar putih, tipe/tautan hijau terang (gaya #00FF00) — per Fase 0 live | Sama: latar #ffffff, tipe/tautan #00ff00 | KONFLIK SUMBER: dua deskripsi pihak ketiga bertentangan (Lapa Jan 2025: latar GELAP; Palate 2026: halaman putih dengan tipe merah kecil tebal). Observasi ulang live dan tentukan skema mana yang berlaku saat ini; bila live berubah, samakan | High |
| 2 | Homepage, Beauty | Foto | Foto fashion/editorial asli berhak cipta (60 foto home, 51 foto Beauty) | Stand-in gradien netral (div, bukan foto) dengan nomor + caption asli | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Homepage | Daftar 31–60 | 60 item; caption 31–60 ADA di situs asli | Nomor 31–60 + penanda "[caption not recorded]" — caption tidak dibangun | Observasi ulang homepage dan salin caption 31–60 verbatim, lalu ganti penanda | High |
| 4 | Semua halaman | Menu 2–4, Privacy Policy | Halaman Stills&Accessories, Kids, Commercial, dan Privacy Policy ADA di situs (tautan tercatat) | Item menu 2/3/4 dan tautan Privacy Policy memakai href="#" dengan komentar penjelas — halaman TIDAK dibangun | Observasi tiap halaman (URL + isi) dan salin verbatim, lalu bangun halamannya | High |
| 5 | Homepage | Daftar foto | Foto dimuat lazy — halaman awalnya sebagian besar putih kosong, hanya angka terlihat | Perilaku yang sama direplikasi (blok foto opacity 0 sampai masuk viewport via IntersectionObserver; angka selalu terlihat) | Verifikasi live apakah pemicu load-nya persis saat masuk viewport; samakan bila berbeda | Medium |
| 6 | Semua halaman | Banner cookie | Banner "We use cookies… Learn more" + DENY / ACCEPT (posisi persis tidak tercatat) | Banner fixed di bawah; klik DENY/ACCEPT menutup banner | Verifikasi posisi persis banner di live site; verifikasi perilaku setelah klik DENY vs ACCEPT (apakah berbeda) | Medium |
| 7 | Semua halaman | Footer Newsletter | Field "yourname@kopisenja35" + "Subscribe" + "(I accept the terms)" (perilaku submit tidak tercatat) | Form yang sama; submit dicegah (tidak mengirim ke mana pun, tanpa pesan sukses karangan) | Amati perilaku submit live (pesan sukses/error, redirect); bangun bila terverifikasi | Medium |
| 8 | Semua halaman | Menu / wordmark | Menu bernomor sisi kiri + wordmark "Kopi Senja 35" (posisi persis wordmark, perilaku menu saat scroll, dan penanda halaman aktif TIDAK tercatat) | Wordmark di atas menu dalam sidebar kiri fixed; halaman aktif digarisbawahi | Observasi ulang: posisi wordmark, apakah menu fixed saat scroll, dan bagaimana halaman aktif ditandai; samakan | Medium |
| 9 | About | Isi halaman | Tiga paragraf terverifikasi (Italia + Inggris + majalah); paragraf/section lain TIDAK tercatat | Hanya tiga paragraf verbatim yang dibangun | Observasi ulang halaman About lengkap (apakah ada paragraf Inggris untuk bagian majalah, foto potret, daftar klien); tambahkan bila terverifikasi | Medium |
| 10 | Semua halaman | Tipografi | Tipe kecil fungsional (nama font TIDAK terverifikasi; satu klaim pihak ketiga menyebut "tiny bold red Helvetica" — third-party reported, dan warnanya bertentangan dengan Fase 0) | Helvetica/Arial, 13px, tanpa klaim berat | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim nama/berat font sebagai nilai situs. Bila font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Semua halaman | Footer Beauty/About | Footer di Beauty dan About TIDAK terverifikasi terpisah (diasumsikan sama dengan homepage) | Footer yang sama dipakai di ketiga halaman | Verifikasi footer di /beauty dan /about/ live; samakan bila berbeda | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query ≤700px: sidebar jadi statis, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Homepage | Proyek Dermolab | Halaman proyek "Dermolab - Glass Skin Campaign" terindeks search (crawled 21 Nov 2026) — TIDAK terverifikasi live, TIDAK muncul di daftar homepage Fase 0 | TIDAK dibangun | Observasi halaman /projects/dermolab/ live (apakah ada, isinya apa); bangun bila terverifikasi | Low |
| 15 | Semua halaman | Skema gelap (Tole) | — | TIDAK dibangun — SAMA dengan Fase 0 | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole membangun situs SATU HALAMAN dengan skema GELAP + contact block + scrim/chip + bio Lapa. Aturan Moy melarang menambah/mengubah: replika mengikuti situs live Fase 0 (multi-page, terang, tanpa tambahan). Bukan bug; jangan "diperbaiki" dengan menambah elemen Tole | — |
| 16 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Menu bernomor sisi kiri: 0 Portfolio (/), 1 Beauty (/beauty), 2 Stills&Accessories, 3 Kids, 4 Commercial, 5 About (/about/) + "Contact" kanan-atas (mailto) + "Privacy Policy".
- Homepage: daftar bernomor 60 item tampil sekaligus (bukan accordion/carousel/pagination); caption 1–30 verbatim; tanpa headline/subhead/hero — daftar foto dipimpin menu + wordmark "Kopi Senja 35".
- Beauty: heading "Beauty", 51 item bernomor tanpa caption, alt-text "Milan fashion and beauty photography by Kopi Senja 35" pada semua 51 item.
- About: heading "Kopi Senja 35" + tiga paragraf verbatim (Italia tidak diterjemahkan; versi Inggris "realise" dipertahankan).
- Footer: "info(at)kopisenja35.example", "Privacy Policy", Newsletter ("yourname@kopisenja35" + "Subscribe" + "(I accept the terms)"), "Instagram", "All right are reserved (c) 2024" (typo "All right" dipertahankan).
- Banner cookie: teks + "Learn more" + tombol "DENY" / "ACCEPT".
- Tema terang (latar putih, tipe hijau terang); tidak ada toggle gelap/terang; tidak ada pengalih bahasa; tidak ada video/audio/peta/3D; tidak ada testimonial/quote.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero CTA, tidak ada form selain Newsletter, tidak ada kolom pencarian, keranjang, checkout, popup/modal selain banner cookie, tidak ada contact block tambahan, tidak ada scrim/chip label.
- Bio Lapa ("…moved to Iceland…") dan proyek Dermolab SENGAJA tidak dibangun — tidak terverifikasi live; dicatat di spesifikasi §12.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 1, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14 (skema warna, caption 31–60, halaman 2–4 + Privacy Policy, posisi/perilaku banner cookie, submit Newsletter, posisi wordmark + perilaku menu, isi About lengkap, footer Beauty/About, layout tablet/mobile, loader, halaman Dermolab).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall di situs ini.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien netral, dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font tidak terverifikasi dari situs/stylesheet — "hijau terang (gaya #00FF00)" adalah perkiraan visual Fase 0; "Helvetica" adalah third-party reported (Palate) dan dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Catatan Fase 1 Tole untuk situs ini LIVE NOT VERIFIED (fetch HTTP 429) — sebagian besar isi Tole (skema gelap, bio Lapa, Dermolab) tidak terverifikasi live dan tidak dibangun; Fase 0 adalah sumber utama.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
