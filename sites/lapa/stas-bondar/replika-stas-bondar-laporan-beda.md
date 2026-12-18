# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cinder Press 15 (cinderpress15.example)
# URL: https://cinderpress15.example
# JENIS SITUS: Portofolio (creative developer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch 429) |
# Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser, live) | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari observasi Fase 0, bukan nilai
# dari stylesheet. Tidak ada nama font yang dipublikasikan situs.
# Catatan Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED — Fase 0 adalah
# sumber utama; di mana keduanya bertentangan, build mengikuti Fase 0.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website-tole/lapa-ninja/28-stas-bondar/stas-bondar/)
# terhadap dokumen spesifikasi Fase 2 (replika-stas-bondar-spesifikasi.md) dan
# kedua berkas sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di
# bawah (item 15). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live Chrome 23 Nov 2026 (cinderpress15.example) — 19 gerakan terverifikasi, 7 belum teramati; klaim grid Cases ~15 detik TIDAK terverifikasi (halaman settle dalam 5 detik), video di halaman case Runway ada tetapi tidak main ("Unable to play media."), scramble heading berjalan terus (tetap mid-scramble di accessibility tree), dan footer/kasus Runway kini teramati; build TIDAK disentuh.

## Ringkasan
- File replika: index.html (homepage, 8,3 KB), cases.html (6,3 KB),
  contacts.html (kerangka bertanda, 3,5 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi
  ada — "Creative Developer" / "Developer" / "Creative", "LET'S TALK",
  "Case studies by Cinder Press 15", "# 001 Runway", "# 002 Depo Studio",
  "# 003 Dima Kutsenko", "# 004 Orb Space", "# 005 Bulletproof", nav
  HOME / CASES / CONTACTS. Alamat mailto:hello@cinderpress15.example terkonfirmasi di
  atribut href ketiga file (2× di index.html: nav + tombol hero; 1× di
  cases.html; 1× di contacts.html — plus 1× sebagai teks di penanda Contacts).
- Cek negatif lolos: tidak ada label nav karangan (Work/Awards/About) sebagai
  tautan; tidak ada <form> di halaman mana pun; tidak ada judul case placeholder;
  kalimat galeri Tole ("An award-winning multidisciplinary freelancer…") hanya
  muncul 1× dan hanya di dalam penanda sumber di homepage, bukan sebagai konten
  situs; "fluid simulation" hanya muncul 1× di dalam penanda yang sama.
- Yang paling merusak kemiripan: isi scene canvas homepage tidak teramati sama
  sekali (ter-render hitam polos), konten homepage di bawah hero tidak terlihat
  (kanvas menutupi halaman), halaman Contacts tidak pernah dibuka, dan tidak ada
  teks footer yang tercatat — sehingga sebagian besar homepage hanya penanda,
  dan tiga konflik sumber (aksen warna, layout Cases, teks hero) belum terselesaikan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — scene canvas | Scene gelap bergaya WebGL (isi: bentuk, warna, gerakan — tidak tercatat) | Halaman hitam polos + teks hero + penanda "[Scene canvas — not recorded]" | Observasi ulang homepage live dengan WebGL yang berfungsi (browser/GPU lain) dan catat isi scene; bangun ulang scene-nya | High |
| 2 | Homepage | Di bawah hero | Konten di bawah hero tidak terlihat di Fase 0 (kanvas menutupi halaman); studi kasus melaporkan awards cube 3D + about/process | Hanya penanda "[Below-fold homepage content — not verified live]" berisi kutipan studi kasus sebagai catatan sumber, bukan konten | Scroll homepage live sampai bawah, catat tiap section + teks verbatim, lalu bangun section yang terverifikasi | High |
| 3 | Contacts | Seluruh halaman | Halaman /contact ada di situs asli | Hanya kerangka + penanda "[Contacts page content — not recorded]" — tidak ada isi yang dibangun | Buka /contact live, salin seluruh isinya verbatim (teks, form, kontak, sosial), lalu bangun halamannya | High |
| 4 | Homepage, Cases, Contacts | Footer | Tidak ada teks footer yang tercatat di kedua sumber (homepage tertutup kanvas) | Tidak ada footer yang dibangun — hanya penanda "[Footer — not recorded]" | Amati footer live (di halaman Cases, yang tidak tertutup kanvas penuh) dan catat teks + tautannya; bangun footernya | High |
| 5 | Homepage | Hero — aksen warna | Aksen MERAH/ORANYE (Fase 0, browser live) | Aksen merah/oranye #ff3d00 (perkiraan visual) | KONFLIK SUMBER: catatan Tole (studi kasus + Muzli) melaporkan aksen hijau-kuning vivid / hijau vivid. Observasi ulang live dan tentukan aksen yang benar (kemungkinan versi situs berubah, atau aksen berbeda per section) | High |
| 6 | Cases | Grid case | Grid gambar berulang (Fase 0) — isi tiap gambar tidak tercatat | Lima kartu dengan stand-in gelap (gradien + tint aksen samar), label "# 00N" + judul | KONFLIK SUMBER: studi kasus menyebut "independently scrolling columns". Observasi ulang halaman Cases live (scroll + interaksi) dan tentukan layout yang benar; ganti stand-in dengan gambar case asli berlisensi atau tangkapan observasi | High |
| 7 | Homepage | Hero — teks | Tiga baris "Creative Developer" / "Developer" / "Creative", tanpa subhead (Fase 0) | Tiga baris yang sama + tombol "LET'S TALK" | KONFLIK SUMBER: kalimat galeri Tole ("An award-winning multidisciplinary freelancer…") tidak muncul di hero live. Observasi ulang dan tentukan apakah kalimat itu ada di section lain (mis. About) atau hanya copy galeri | Medium |
| 8 | Semua halaman | Header — wordmark/logo | Bentuk dan teks wordmark tidak tercatat di kedua sumber | Teks polos "Cinder Press 15" (nama situs) sebagai pendekatan | Amati header live dan catat bentuk/teks wordmark persis; ganti pendekatan dengan yang teramati | Medium |
| 9 | Cases | Grid — perilaku muat | Grid gambar baru muncul setelah ~15 detik (halaman hitam di awal) | Grid tampil langsung, tanpa penundaan | Verifikasi apakah penundaan 15 detik itu lazy-load, animasi masuk, atau artefak browser observasi; bila perilaku muat itu bagian dari desain, replikasi ritmenya | Medium |
| 10 | Homepage | Hero — teks fisika | Teks tampil normal, pecah saat scroll, kembali utuh (DILAPORKAN studi kasus: Matter.js + GSAP) — tidak terverifikasi live | Efek scatter ringan saat scroll yang selalu kembali ke teks utuh yang bisa dibaca; statis bila reduced-motion | Amati perilaku teks saat scroll di live site (apakah benar pecah, seberapa jauh, dan keadaan akhirnya); samakan amplitudo/ritme bila berbeda | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0a0a0a, #f2f2f2, #ff3d00, dst.) adalah PERKIRAAN VISUAL dari Fase 0; tidak ada nama font yang dipublikasikan | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Fluid simulation | Simulasi fluida halus di bawah seluruh situs (DILAPORKAN studi kasus) — tidak terlihat di browser observasi | Tidak dibangun sebagai efek yang berfungsi; hanya penanda | Amati live dengan WebGL berfungsi; bila simulasi terkonfirmasi, bangun versi ringannya dengan fallback statis | Low |
| 13 | Homepage | Awards cube 3D | Cube 3D interaktif (DILAPORKAN studi kasus: CSS 3D + GSAP, bereaksi terhadap scroll dan mouse) — tidak terverifikasi live | Tidak dibangun; hanya dikutip di dalam penanda sumber | Verifikasi keberadaan cube di homepage live; bila ada, bangun interaksinya (scroll + mouse) dengan fallback statis | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid Cases jadi 1 kolom ≤760px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: HOME (/), CASES (/cases), CONTACTS (/contact) + tombol "LET'S TALK"
  (mailto:hello@cinderpress15.example) di ketiga halaman; tautan antar-halaman berfungsi.
- Hero: tiga baris verbatim "Creative Developer" / "Developer" / "Creative" +
  tombol "LET'S TALK"; TANPA subhead (sesuai live, bukan kalimat galeri Tole).
- Cases: heading verbatim "Case studies by Cinder Press 15", TANPA paragraf intro,
  lima case dalam urutan live: "# 001 Runway", "# 002 Depo Studio",
  "# 003 Dima Kutsenko", "# 004 Orb Space", "# 005 Bulletproof".
- Tema gelap (hitam, aksen merah/oranye per Fase 0); tidak ada toggle
  gelap/terang; tidak ada pengalih bahasa; tidak ada video/audio/peta di luar
  scene canvas; tidak ada login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang,
  checkout, popup, modal, banner cookie, newsletter, testimonial/quote, atau
  teks footer karangan.
- Arsitektur multi-page dipertahankan (bukan satu halaman seperti generation
  prompt Tole).
- Penyimpangan sadar dari generation prompt Tole (format lama) — SENGAJA tidak
  diterapkan: nav karangan (Work/Cases, Awards, About, Contact), satu halaman,
  kalimat galeri sebagai hero, portrait dengan pixel-distortion, kolom Cases
  scroll independen, judul case placeholder, awards cube yang berfungsi, section
  About, dan contact block dengan social links. Aturan Moy: tiru situs live apa
  adanya, jangan tambah/ubah. Bukan bug; jangan "diperbaiki" dengan menambahkannya.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
    browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan
    sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14
    (isi scene canvas, konten bawah hero, isi Contacts, footer, aksen warna,
    layout Cases, teks hero, wordmark, perilaku muat grid, teks fisika, fluid
    simulation, awards cube, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: scene canvas adalah konten dinamis; yang direplikasi adalah keadaan
  teramati saat observasi (22 Nov 2026), bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gelap
  untuk gambar case dan tidak membangun ulang scene canvas, dan mencatatnya
  sebagai perbedaan (item 1, 6).
- Hex dan nama font: hex adalah perkiraan visual dari observasi Fase 0, bukan
  nilai dari stylesheet; tidak ada nama font yang dipublikasikan situs (item 11).
- Catatan Tole untuk situs ini LIVE NOT VERIFIED (fetch 429) — semua detail yang
  hanya berasal dari Tole/studi kasus (teks fisika, fluid simulation, awards
  cube, about/process, riwayat awards) diperlakukan sebagai laporan pihak ketiga
  yang belum terverifikasi live, bukan fakta teramati.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi
  dan dicatat sebagai perbedaan (item 14), bukan ditebak.
