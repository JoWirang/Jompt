# LAPORAN PERBEDAAN — Replika vs Situs Asli: PulseGrid Plus (pulsegridplus.example)
# URL: https://pulsegridplus.example (redirect ke /home/)
# JENIS SITUS: SaaS / dashboard (product-analytics SaaS, situs marketing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 3 (5 Terverifikasi, 4 BELUM TERAMATI, 7 klaim lama tidak terverifikasi).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan PulseGrid Plus — semua hex di
# replika adalah PERKIRAAN VISUAL, dan nama font tidak dikarang. Nilai tier harga dan
# demo chart yang berasal dari sumber pihak ketiga ditandai "third-party reported".
# Entri galeri Godly mengkurasi PulseGrid Plus dari crawl Jan 2026; spesifikasi dan build
# mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/12-mixpanel/PulseGrid Plus/) terhadap dokumen
# spesifikasi Fase 2 (replika-mixpanel-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text, body saja). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 21 KB), pricing.html (8,6 KB), about.html (6,6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text, body): semua teks kunci terkonfirmasi ada
  di index.html (H1 Fase 0 "Build like your customers are right beside you", kedua baris
  subhead, "Watch Video", MCP lengkap, keempat pilar lengkap, demo chart lengkap
  "Signups over H1 2026" / "What's the root cause behind the signup drop?" /
  "Breaking down by platform and version…" / "Search or ask anything…" / "Northbeam" /
  "Activation" / "Metric Trees", awards "Best Usability / Leader / Momentum Leader,
  Summer 2026", kalimat Forrester lengkap, stat "29K / 354% / 6 mos", testimonial
  Chris Cuxis lengkap, ketiga kartu support, seluruh label footer Platform/Solutions/
  Resources, nav "Platform, Solutions, Resources, Pricing, Log In, Contact Sales,
  Try it free"); di pricing.html ("Plans that grow with you", "Free forever — Explore
  product intelligence for free. No credit card required.", tier Free $0 / 1M events,
  Growth, Enterprise / 1T events, kalimat included-all-plans); di about.html
  (heading lengkap + "PulseGrid Plus invented product analytics in 2009…" yang tetap terpotong).
- Cek negatif lolos: headline lama Tole "Product Intelligence Platform for the AI Era"
  muncul 0× di body (hanya di title tag, sesuai spesifikasi); tidak ada tombol CTA
  "Start free" di hero; tidak ada pricing strip "Free up to 1M events/month" di hero;
  kalimat About TIDAK dilengkapi; halaman /product-analytics/ TIDAK dibangun (404).
- Yang paling merusak kemiripan: banyak isi halaman tidak tercatat di kedua sumber
  (nama logo pelanggan, isi dropdown nav, isi lain Pricing/About, posisi relatif
  testimonial/logo strip/"Watch Video"), headline hero KONFLIK antara catatan Tole
  dan Fase 0, dan tidak ada halaman platform/produk yang bisa dibangun karena
  /product-analytics/ 404.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — headline | H1 live (Fase 0): "Build like your customers are right beside you"; catatan Tole menulis headline "Product Intelligence Platform for the AI Era" (juga title tag) | H1 mengikuti Fase 0; title tag memakai "Product Intelligence Platform for the AI Era \| PulseGrid Plus" | KONFLIK SUMBER: observasi ulang live dan tentukan apakah ada dua headline atau "Product Intelligence Platform for the AI Era" hanya title tag/meta yang ikut ter-fetch Tole | High |
| 2 | Homepage | Logo strip | Strip logo pelanggan live | Penanda "[Customer logos — not recorded]" — nama perusahaan tidak dibangun | Observasi ulang homepage dan catat nama logo pelanggan, lalu ganti penanda | High |
| 3 | Homepage, Pricing, About | Header / nav | Dropdown Platform / Solutions / Resources (isi live) | Tautan teks tanpa dropdown — isi tidak dibangun | Observasi ulang nav dan catat isi tiap dropdown, lalu bangun dropdownnya | High |
| 4 | — (platform/produk) | Halaman anak | Ada halaman platform/produk di situs asli (tautan footer "Product Analytics" ada) | TIDAK ADA halaman platform/produk yang dibangun — /product-analytics/ 404 ("Page not found") saat Fase 0, dan tidak ada URL platform lain yang terverifikasi | Observasi ulang: ikuti tautan footer "Product Analytics" dari live site untuk menemukan URL halaman produk yang benar, lalu observasi dan bangun halamannya | High |
| 5 | Homepage | Hero — CTA | TIDAK ADA tombol CTA "start free" di hero yang terverifikasi (hanya "Try it free" di nav dan elemen "Watch Video" di homepage) | TIDAK ADA tombol CTA di hero — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH hero CTA "start free" dan pricing strip "Free up to 1M events/month" sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol/strip | — |
| 6 | Homepage | Hero, logo strip, testimonial | Urutan section live | Urutan gabungan (sintesis Tole + Fase 0): logo strip setelah hero, testimonial setelah Forrester, "Watch Video" di area hero | Verifikasi urutan relatif logo strip / testimonial / "Watch Video" di live site; pindahkan bila berbeda | Medium |
| 7 | Pricing | Tier | Tier dan harga live di /pricing/ | Kartu tier Free / Growth / Enterprise dari SUMBER PIHAK KETIGA (dicek Okt–Nov 2026) — hanya heading "Plans that grow with you" dan "Free forever…" yang terverifikasi live (Fase 0) | Observasi ulang halaman /pricing/ live dan salin tier, harga, tabel perbandingan, FAQ, dan CTA verbatim; ganti nilai third-party bila berbeda | Medium |
| 8 | Homepage | Demo chart | Panel demo chart live (keberadaannya saat ini belum terverifikasi) | Panel "Signups over H1 2026" dibangun dari LAPORAN PIHAK KETIGA (change-tracker, Okt 2026) — tidak ada di live fetch Tole | Verifikasi apakah panel demo chart masih ada di live site saat ini dan salin isinya verbatim; hapus/ubah bila sudah tidak ada atau berbeda | Medium |
| 9 | Homepage | Hero, Headless | Screenshot UI produk asli (gambar produk via framerusercontent.com) + gradien asli | Mockup UI dibangun ulang sebagai HTML + stand-in gradien dari teks terekam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | Medium |
| 10 | About | Isi halaman | Isi lengkap halaman /about | Hanya heading + kalimat pembuka terpotong "PulseGrid Plus invented product analytics in 2009…"; sisanya penanda | Observasi ulang halaman /about dan salin isinya verbatim, lalu ganti penanda | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex gradien (#7C3AED → #EC4899 → #EF4444) dan teks (#111111, #666666) adalah PERKIRAAN VISUAL; nama font tidak dikarang (sans-serif generik) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan PulseGrid Plus; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Headless, hero visual | Visual UI produk asli (dashboards, reports, cohorts, feature flags, experiments, alerts, annotations, webhooks) | Daftar elemen visual ditampilkan sebagai tab/pill di dalam mockup stand-in; teks pendamping blok Headless tidak dibangun (tidak tercatat) | Observasi ulang blok Headless dan catat teks pendamping + tampilan visual persisnya | Low |
| 13 | Semua halaman | Header | Pemilih bahasa ditampilkan (Fase 0) | Label "English" statis di header — opsi dan posisi tidak tercatat | Observasi ulang pemilih bahasa (opsi + posisi persis) dan samakan | Low |
| 14 | Homepage | Hero — "Watch Video" | Elemen "Watch Video" di homepage (posisi tidak tercatat) | Tombol "Watch Video" di area hero | Verifikasi posisi persis elemen "Watch Video" (dan apakah membuka video/modal); pindahkan/bangun perilakunya bila terverifikasi | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo PulseGrid Plus, tujuh item (Platform, Solutions, Resources, Pricing, Log In, Contact Sales, Try it free); pemilih bahasa ditampilkan; tema terang; tidak ada toggle gelap/terang.
- Hero: H1 verbatim mengikuti Fase 0 ("Build like your customers are right beside you"), kedua baris subhead verbatim, elemen "Watch Video", mockup dashboard produk di atas gradien; TANPA tombol CTA "start free" dan TANPA pricing strip (sesuai situs asli, bukan rekomendasi audit Tole).
- PulseGrid Plus MCP: judul + copy lengkap verbatim.
- PulseGrid Plus Headless: judul + visual UI produk di atas gradien dengan kedelapan elemen (dashboards, reports, cohorts, feature flags, experiments, alerts, annotations, webhooks).
- Capability pillars: keempat kartu dengan judul + copy lengkap verbatim.
- Demo chart: judul "Signups over H1 2026", sumbu 0–40K, prompt + jawaban AI, input "Search or ask anything…", label "Northbeam", "Activation", "Metric Trees" (third-party reported — lihat item 8).
- Awards strip: tiga badge G2 "BEST USABILITY / LEADER / MOMENTUM LEADER, SUMMER 2026".
- Forrester proof band: kalimat lengkap + stat "29K customers worldwide", "354% ROI", "6 mos time to payback" (statis, tanpa count-up — sesuai observasi).
- Testimonial: kutipan + atribusi Chris Cuxis, Staff Product Manager, Workday, lengkap verbatim.
- Support/community: ketiga kartu dengan copy lengkap verbatim.
- Footer: tiga kolom (Platform 15 label, Solutions 9 label, Resources 15 label) lengkap; TANPA baris copyright karangan (tidak tercatat).
- Pricing: heading "Plans that grow with you" + "Free forever — Explore product intelligence for free. No credit card required." verbatim.
- About: heading lengkap + kalimat "PulseGrid Plus invented product analytics in 2009…" yang TETAP TERPOTONG seperti ditampilkan (tidak dilengkapi).
- /product-analytics/ TIDAK dibangun — URL itu 404 di live site.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, audio/peta/3D, pengalih bahasa terperinci, atau toggle tema di halaman yang ditiru.
- Animasi yang diminta generation prompt format lama Tole (hue-shift gradien, parallax, count-up, garis chart menggambar sendiri, jawaban AI mengetik, hover-lift, fade-in scroll) SENGAJA tidak dibangun — tidak teramati di kedua sumber.
- Perbaikan audit format lama Tole (tambah hero CTA + pricing strip) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 8, 10, 12, 13, 14, 15, 16 (headline hero, logo pelanggan, dropdown nav, URL halaman platform, urutan section, tier Pricing live, demo chart, isi About, teks Headless, pemilih bahasa, "Watch Video", layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi PulseGrid Plus di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log In" / "Try it free") yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan (item 9).
- Hex dan nama font adalah PERKIRAAN VISUAL / tidak dipublikasikan PulseGrid Plus — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Tier harga dan demo chart adalah third-party reported (Okt–Nov 2026) — bukan hasil observasi live, dan dicatat sebagai perbedaan (item 7, 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
