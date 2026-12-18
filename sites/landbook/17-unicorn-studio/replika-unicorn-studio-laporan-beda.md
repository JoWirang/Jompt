# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stackline Nine
# URL: https://stacklinenine.example
# JENIS SITUS: SaaS/dashboard (studio desain grafis animasi/interaktif WebGL) — landing page
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Chrome Jo (8 gerakan terverifikasi, 8 belum teramati; tanpa kontradiksi).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/17-stackline-nine/stackline-nine/) terhadap dokumen
# spesifikasi Fase 2 (replika-stackline-nine-spesifikasi.md) dan berkas observasi
# (landbook-research-2-2026-11-22.md §7 dan landbook-fase-0-batch2-2026-11-22.md §7),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~17 KB), pricing.html (~12 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di file yang benar
  (index.html 45/45 setelah memperhitungkan encoding `&amp;`; pricing.html 32/32).
  Termasuk: "Design something attention-worthy.", "Craft interactive graphics that ship.",
  "Stackline Nine is the fastest way to design and ship interactive WebGL scenes — no code,
  no plugins, no headaches.", "No credit card required", semua 9 layer, semua 3 prompt
  Stackline Nine Agent, "Artboard W1440 H900", "Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px",
  "Export", "Share", "HD", "66%", "No code. No plugins. Just drag, drop, and ship.",
  "Pick a template." / "Make it yours." / "Ship it.", "© 2025 Stackline Nine",
  "Free — $0/mo", "Legend — $14/mo billed yearly $168" beserta seluruh daftar fitur kedua tier,
  dan keempat pertanyaan FAQ pricing.
- Yang paling merusak kemiripan: (1) scene WebGL interaktif asli diganti canvas/placeholder
  visual — kanvas hero tidak ter-render di observasi sehingga tampilan persisnya tidak
  diketahui; (2) isi case studies, testimoni, tabel perbandingan pricing, dan jawaban FAQ
  tidak tercatat dalam observasi, sehingga section tersebut dibangun dengan penanda
  "[not captured]" — jujur, tetapi tidak sama dengan situs asli yang punya isi lengkap;
  (3) halaman Templates dan Docs tidak dibangun (konten tidak cukup tercatat).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero / Editor preview | Scene WebGL interaktif yang bisa di-drag (Flowing ribbon, Persistent Glitch, Spa Glass, Grassy Sphere, Rocket Part, Tracing Paper) | Kanvas hero/editor diganti placeholder canvas yang menggambar pita-pita gradien animasi dari palet the gallery; bukan scene WebGL asli dan bukan interaktif drag | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi ulang yang berhasil me-render kanvas WebGL asli; bila ter-render, bangun ulang scene sesuai tampilan persisnya | High |
| 2 | Homepage | Case studies | Kartu-kartu studi kasus lengkap (satu judul tercatat: "How we built the Stackline Nine homepage", sisanya "etc.") | Hanya satu kartu dengan judul yang tercatat + penanda "[Other case studies not captured in observation]" | Observasi ulang section case studies dan catat semua judul + isi kartu verbatim, lalu bangun kartunya | High |
| 3 | Homepage | Testimoni ("Loved by designers.") | Kartu-kartu kutipan testimoni lengkap | Hanya judul + kotak penanda "[Testimonial quotes not captured in observation]" | Observasi ulang dan catat semua kutipan, nama, dan peran verbatim, lalu bangun kartunya | High |
| 4 | Pricing | Tabel perbandingan | Tabel perbandingan lengkap (baris/kolom/nilai) | Tabel dengan satu baris penanda "[Comparison table contents not captured in observation]" | Observasi ulang halaman Pricing dan salin isi tabel verbatim, lalu isi tabel | High |
| 5 | Pricing | FAQ | 4 pertanyaan + jawaban lengkap | 4 pertanyaan verbatim + penanda "[Answer not captured in observation]" per jawaban | Observasi ulang dan salin keempat jawaban verbatim, lalu isi FAQ | High |
| 6 | Semua halaman | Templates / Docs | Halaman Templates dan Docs terpisah (ada di menu) | TIDAK DIBANGUN — tautan "Templates" di header mengarah ke anchor #templates di homepage; tidak ada halaman Docs | Observasi ulang halaman Templates dan Docs, catat isinya, lalu bangun sebagai halaman terpisah | High |
| 7 | Homepage | Header — menu | Menu header tercatat dalam DUA versi yang konflik: research ("Pricing", "Templates", "Community", "Help Center", "Log in", "Try for free") vs Fase 0 ("Docs", "Templates", "MCP", "Pricing"; "Sign up"; "Log in") | Replika memakai versi research; "Docs", "MCP", dan "Sign up" tidak ada di header replika | Verifikasi menu header di situs asli (satu kali kunjungan) dan samakan; catat versi mana yang benar | Medium |
| 8 | Semua halaman | Footer — kolom | Kolom tercatat dalam dua versi yang konflik: research (Product, Resources, Company, Legal) vs Fase 0 (Resources, Company, Support + daftar tautan) | Replika memakai lima kolom (Product, Resources, Company, Support, Legal); kolom Product dan Legal hanya judul tanpa tautan (tautannya tidak tercatat) | Verifikasi kolom + tautan footer di situs asli dan samakan; isi kolom Product dan Legal | Medium |
| 9 | Homepage | Loading | Halaman pertama tampil hitam kosong ~10 detik sebelum konten muncul (halaman WebGL berat) | Layar hitam yang memudar setelah ~1,8 detik — durasi DIPERSINGKAT dengan sengaja agar replika bisa dipakai; bukan ~10 detik seperti aslinya | Bila kesetiaan penuh diutamakan, samakan durasi layar hitam dengan yang teramati (~10 detik); bila tidak, biarkan dan catat sebagai perbedaan yang disengaja | Medium |
| 10 | Semua halaman | Toggle tema | "Switch to light" dengan ikon bulan di header (mode gelap); label/ikon di mode terang TIDAK tercatat | Di mode terang replika menampilkan "Switch to dark" dengan ikon matahari — ASUMSI, bukan hasil observasi | Verifikasi label/ikon toggle di mode terang di situs asli dan samakan | Medium |
| 11 | Pricing | Toggle Monthly/Yearly | Toggle "Monthly / Yearly SAVE 30%"; harga Legend Yearly "$14/mo billed yearly $168" | Toggle berfungsi; saat Monthly dipilih, replika menampilkan harga Yearly yang tercatat + penanda "[Monthly price not captured in observation]" karena harga Monthly TIDAK tercatat | Observasi ulang harga Monthly tier Legend dan ganti penanda dengan harga asli | Medium |
| 12 | Homepage | Features / How it works | Kartu fitur dan 3 langkah — teks isi per kartu/langkah (bila ada di situs asli) | Kartu dan langkah dibangun dengan nama/judul saja; tidak ada teks isi karena TIDAK tercatat | Observasi ulang: bila tiap kartu/langkah punya teks isi, salin verbatim dan tambahkan | Medium |
| 13 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK tercatat | Replika memakai header sticky di atas (top: 16px) — ASUMSI | Amati perilaku header saat scroll di situs asli dan samakan | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile BELUM TERVERIFIKASI (hanya breakpoints "Desktop 1440px / Tablet 768px / Mobile 390px" yang tercatat di panel editor) | Replika punya fallback responsif dasar (media query: editor jadi satu kolom, pill membungkus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Homepage | Brands (the gallery) | the gallery mencatat satu section "Brands" (logo) | TIDAK DIBANGUN — nama brand/logo tidak tercatat dalam observasi live | Verifikasi apakah ada baris logo di homepage dan catat nama brand-nya; bila ada, bangun baris logo tersebut | Low |
| 16 | Homepage | Video launch film | Fase 0 mencatat video launch film ("Play the launch film") | TIDAK DIBANGUN — posisi dan perilaku tombol/link ini tidak tercatat dalam observasi live | Verifikasi posisi tombol "Play the launch film" di situs asli dan bangun sesuai posisinya | Low |
| 17 | Semua halaman | Tipografi & warna | Sans Serif (the gallery); tidak ada nama font yang dipublikasikan; palet the gallery #C94B5A, #8B3736, #B8543A, #97402B, #CF5243, #A73347, #94274E, #F2757A, #D43E72, #756CA6 | Font sistem (Inter/neutral sans/neutral sans) sebagai pendekatan; palet the gallery dipakai untuk thumbnail template dan pita canvas placeholder; tombol Export ungu #756CA6 | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 18 | Semua halaman | Tautan tanpa tujuan tercatat | Tujuan tautan "Community", "Help Center", "Log in", "Try for free", dan tautan footer (Getting Started, Changelog, dsb.) tidak tercatat sebagai URL | Semua tautan tersebut memakai href="#" (tautan mati/placeholder, seperti pilot ZRK memakai href="#" untuk "CRAFTED BY QREAM") | Verifikasi URL tujuan tiap tautan di situs asli dan ganti href="#" dengan URL aslinya | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pill putih centred, logo "Stackline Nine", menu "Pricing", "Templates", "Community", "Help Center", "Log in", tombol hitam "Try for free", toggle "Switch to light" dengan ikon bulan yang berfungsi mengganti tema gelap/terang.
- Hero: latar hitam, "Design something attention-worthy." / "Craft interactive graphics that ship." / copy lengkap verbatim / tombol "Try for free" dan "Browse templates" / "No credit card required".
- Editor preview: panel Layers dengan 9 layer verbatim berurutan, kanvas tengah dengan panel "Stackline Nine Agent" dan 3 prompt verbatim, panel kanan "Artboard W1440 H900", "Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px", tombol ungu "Export", "Share", "HD", "66%".
- Templates: grid 7 kartu scene dengan nama verbatim ("Ribbon", "Film Grain", "3D Colonnade Corridor", "Spa Glass", "Grassy Sphere", "Rocket Part", "Persistent Glitch").
- Features: "No code. No plugins. Just drag, drop, and ship." + 6 kartu nama verbatim.
- How it works: 3 langkah verbatim ("Pick a template." / "Make it yours." / "Ship it.").
- CTA: "Design something attention-worthy." + "Try for free".
- Footer: hitam, kolom Product/Resources/Company/Support/Legal, tautan Resources dan Company dari Fase 0, "© 2025 Stackline Nine".
- Pricing: toggle "Monthly / Yearly SAVE 30%", tier Free "$0/mo" + 6 fitur verbatim, tier Legend "$14/mo billed yearly $168" + 11 fitur verbatim + "Start free trial", 4 pertanyaan FAQ verbatim.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, pagination, filter/sort/search, peta, embed sosial, atau pengalih bahasa yang dikarang.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
20. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 11, 12, 15, 16, 18 (isi case studies, testimoni, tabel perbandingan, jawaban FAQ, halaman Templates/Docs, menu header, kolom footer, harga Monthly Legend, teks isi kartu fitur, baris Brands, video launch film, URL tujuan tautan).

## Batasan yang jujur
- Isi di balik login/paywall: editor desain (Sign up / Log in) — hanya tampilan luarnya (screenshot editor di homepage) yang direplikasi; isi editor tidak dibangun.
- Data live: tidak ada harga live/stok/feed yang tercatat; harga pricing adalah snapshot saat observasi (22 Nov 2026).
- Foto/gambar berhak cipta: thumbnail scene/template dan screenshot editor tidak disalin mentah — replika memakai pengganti visual (canvas/gradien sesuai deskripsi) dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Durasi layar hitam loading di replika dipersingkat dengan sengaja dari ~10 detik menjadi ~1,8 detik (item 9) — dicatat, bukan disembunyikan.
