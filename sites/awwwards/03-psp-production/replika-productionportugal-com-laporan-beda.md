# LAPORAN PERBEDAAN — Replika vs Situs Asli: Monograph House (Monograph House)
# URL: https://monographhouse.example
# JENIS SITUS: Company profile / landing page (jasa produksi film)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 22 — 9 gerakan terdokumentasi, 3 belum teramati; hover work-list TIDAK menukar preview video (hanya bracket hijau), klik baris proyek TIDAK bernavigasi (hanya lompat reel), mask headline di-scrub scroll, hero reel auto-advance + NEXT white wipe — build perlu diperbaiki (lihat §8A).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/03-MGH-production/productionportugal-com/)
# terhadap dokumen spesifikasi Fase 2
# (replika-productionportugal-com-spesifikasi.md) dan berkas observasi Fase 1 + Fase 0,
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~14 KB), directors.html, clients.html, contact.html,
  locations.html, about-us.html (6 file HTML).
- Parse HTML: keenam file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 44 dari 45 string kunci terkonfirmasi ada di index.html,
  termasuk "SIB: INTERNACIONAL" (ejaan asli, TIDAK "diperbaiki" menjadi INTERNATIONAL —
  "INTERNATIONAL" muncul 0 kali), "115+ BRANDS ALL AROUND THE WORLD",
  "SKIP THE HESITATION. COME SAY HI", semua 7 judul recent commercials, semua 7 judul
  recent long format, semua label nav bracketed, kedua alamat, kedua email, dan telepon
  "+000 200 000 660". Satu string yang "tidak ada" adalah bentuk headline tanpa ®/bracket
  ("WE'RE A LEADING PREMIUM FULL-SCALE PRODUCTION SERVICE PARTNER IN NORTHMERE AND VALMARIN")
  — ini disengaja: spesifikasi §7.6 memakai bentuk dengan ® dan bracket di pink section
  dan melarang menggandakan headline; bukan kelalaian.
- Yang paling merusak kemiripan: video hero fullscreen dan preview video hover diganti
  stand-in (tidak bisa disalin mentah — berhak cipta dan tidak terekam isinya), dan
  beberapa teks (paragraf intro, quote pink section, isi Directors/Locations/About)
  tidak terekam verbatim dalam observasi sehingga halaman memakai penanda, bukan karangan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Video hero fullscreen (isi tidak terekam — video tidak ter-render di browser observasi) | Stand-in gradien gelap + label "HERO VIDEO — STAND-IN" | Observasi ulang video hero dan catat isinya; ganti stand-in dengan video/pengganti paling mirip | High |
| 2 | Homepage | Hero — work list | Preview video saat hover pada tile/item proyek | Blok media pink statis + label judul proyek yang di-hover (siluet/gradien, tanpa video) | Observasi ulang preview video per proyek; ganti stand-in dengan video/pengganti paling mirip | High |
| 3 | Homepage | Intro | Paragraf tentang senior executive producers (teks verbatim tidak tercatat) | Penanda "[ INTRO TEXT NOT CAPTURED VERBATIM IN OBSERVATION … ]" | Observasi ulang dan salin paragraf intro verbatim, lalu ganti penanda | High |
| 4 | Homepage | Pink section | Quote tentang filmmakers feeling looked after (teks verbatim tidak tercatat) | Quote tidak ditampilkan sama sekali (tidak dikarang) | Observasi ulang dan salin quote verbatim, lalu tambahkan di posisi aslinya | High |
| 5 | Directors | Seluruh halaman | Daftar sutradara (isi tidak tercatat) | Kerangka + penanda bahwa isi tidak terekam | Observasi ulang halaman /directors dan bangun daftar sutradara verbatim | High |
| 6 | Locations | Seluruh halaman | Isi halaman lokasi (tidak tercatat; hanya alamat Porto Alva & Corvia dari footer yang diketahui) | Kerangka + penanda (dengan dua alamat yang diketahui) | Observasi ulang halaman /locations dan bangun isinya verbatim | High |
| 7 | About | Seluruh halaman | Isi halaman about (tidak tercatat; hanya deskripsi Awwwards "25+ years" yang diketahui) | Kerangka + penanda (dengan kutipan deskripsi Awwwards) | Observasi ulang halaman /about-us dan bangun isinya verbatim | High |
| 8 | Homepage | Hero — work list | Work mencantumkan ~80 proyek | Hanya 14 judul yang tercatat verbatim (7 commercials + 7 long format); 66+ judul lain tidak ditampilkan | Observasi ulang daftar Work lengkap dan tambahkan judul yang tercatat verbatim; jangan mengarang | Medium |
| 9 | Homepage | Hero | Posisi relatif video hero terhadap dua work list; posisi/bentuk persis kontrol BACK/NEXT | Video sebagai latar penuh di belakang work list; BACK/NEXT sebagai tombol teks di atas daftar | Verifikasi layout hero dari struktur/screenshot asli; samakan posisi bila berbeda | Medium |
| 10 | Homepage | Pink section | Headline tercatat dalam dua bentuk di research (dengan ®/bracket dan tanpa); posisi headline "WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS" tidak dipetakan | Bentuk ®/bracket dipakai di pink section; headline "WE BRING…" ditampilkan sebagai section di bawah hero (posisi tidak terverifikasi) | Verifikasi bentuk headline yang tampil dan posisi "WE BRING…" di situs asli; samakan | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Fallback responsif dasar (work grid menumpuk 1 kolom di ≤820 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Header — toggle bahasa | "[ ENG ]" toggle bahasa; bahasa lain tidak dienumerasi | Klik "[ ENG ]" tidak melakukan apa pun (no-op) | Enumerasi bahasa lain dari situs asli dan bangun perilaku toggle yang benar | Low |
| 13 | Semua halaman | Tipografi | Grotesque condensed berat; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow / Helvetica Condensed / Impact) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Warna | Hex adalah perkiraan visual dari Awwwards/screenshot (#000000, #FF0063 dipublikasikan) | Replika memakai hex yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 15 | Semua halaman | Socials | Tautan [ X/TWITTER ] [ FACEBOOK ] [ INSTAGRAM ] (URL tujuan tidak tercatat) | Tautan memakai href "#" (placeholder, tidak ke mana-mana) | Verifikasi URL tujuan tautan sosial dan isi href yang benar | Low |
| 16 | Semua halaman | Interaksi | Perilaku parallax spesifik (tag Awwwards "Parallax") tidak tercatat | Tidak ada efek parallax di replika | Amati perilaku parallax asli dan bangun bila terkonfirmasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "MGH° PRODUCTION" kiri, nav bracketed "[ WORK ]" / "[ DIRECTORS ]" / "[ CLIENTS ]" / "[ LOCATIONS ]" / "[ ABOUT ]" / "[ ENG ]" / "[ CONTACT US ]" kanan, satu baris, fixed.
- Hero work lists: 7 judul recent commercials bernomor 01–07 dan 7 judul recent long format (tanpa nomor, sesuai catatan), item terpilih inverted (latar putih, teks hitam), hover menukar blok media pink, kontrol BACK/NEXT mengganti item terpilih.
- Headline: "WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS" dan headline pink section "®WE'RE A LEADING PREMIUM FULL-SCALE [PRODUCTION] SERVICE [PARTNER]" verbatim.
- Pink section: latar hot pink #FF0063 fullscreen, white block-wipe reveal pada headline, film still kecil (stand-in: dark doorway, car outside), "Film · TV · Commercials · Photography" dan "Senior-led. Fast. Seamless" verbatim.
- Clients: "115+ BRANDS ALL AROUND THE WORLD" + 7 pill klien (TMK, Elsewhere, Altillo, Tempo Films, Quay, vrnfilm, Wafer) verbatim.
- Footer/Contact: "SKIP THE HESITATION. COME SAY HI", hello@monographhouse.example, hello@monographhouse.example, "RUA DOS FARÓIS 16, 0000-000 PORTO ALVA", "+000 200 000 660", "PASSEIG DEL FAR 17 CORVIA 000000", "Terms & Conditions", "Privacy policy".
- Preloader: fullscreen hot pink yang terangkat (wipe) saat load — pink sebagai warna transisi fullscreen.
- Ejaan asli dipertahankan: "SIB: INTERNACIONAL" (bukan INTERNATIONAL).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga jual, pagination, filter/sort/search, audio, peta, 3D, toggle gelap/terang, atau tombol "back to top" — tidak ada yang ditambahkan.
- Arsitektur multi-halaman dipertahankan: homepage + 5 halaman (Directors, Clients, Locations, About, Contact) dengan navigasi antar-halaman yang berfungsi; Work tetap anchor #work di homepage.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 1–8 (isi video hero & preview, teks intro, quote pink section, isi Directors/Locations/About, daftar Work lengkap, layout hero, bentuk headline).
19. KONFLIK CATATAN yang perlu dicek ulang di situs asli: Fase 0 mencatat "Tema terang", sedangkan Fase 1 mencatat situs black-dominant dengan teks putih (didukung hex Awwwards #000000). Replika ini mengikuti Fase 1; verifikasi live mana yang benar.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten dinamis yang tercatat — semua konten diperlakukan sebagai statis (snapshot observasi 22 Nov 2026).
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
