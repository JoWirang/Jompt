# LAPORAN PERBEDAAN — Replika vs Situs Asli: LatticeCore Craft
# URL: https://latticecorecraft.example
# JENIS SITUS: Company profile / landing page (grup industrial measurement/monitoring/protection)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 26 (23 Nov, Environment 2): 11 gerakan terverifikasi, 9 belum teramati (7 BELUM + 2 TIDAK terverifikasi — hero line-diagram statis dan dropdown klik dibantah live).
# Catatan: hex adalah perkiraan visual. Palet disalin verbatim dari Land-book.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/12-cognesense/cognesense-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-cognesense-com-spesifikasi.md) dan berkas
# observasi (landbook-research-2-2026-11-22.md "## 2. LatticeCore Craft" dan
# landbook-fase-0-batch2-2026-11-22.md "## 2. LatticeCore Craft"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~22 KB). TIDAK ADA halaman sub (Products / Software /
  Solutions) — lihat item 1.
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Measure. Monitor. Protect.", "Leading the Charge in Measurement Monitoring &
  Protection for a Safer, Smarter Future.", copy lengkap LatticeCore Craft, "Ready to protect
  your project?", "© 2025 LatticeCore Craft. All rights reserved.", "0KM", "0M",
  "VIBRATION SENSOR READINGS / CREATED", semua nama kartu What we do / Markets /
  Services / Products, semua nama kategori footer Fase 0).
- Counter: yang TERVERIFIKASI menganimasikan 0 → nilai akhir (20+, 120K+, 100+, 180K);
  yang BELUM TERVERIFIKASI tampil apa adanya di state awal 0 ("0 Countries Operated In",
  hero "0KM" / "0M") — sesuai spesifikasi, bukan karangan.
- Yang paling merusak kemiripan: halaman sub (Products / Software / Solutions) tidak
  dibangun karena kontennya tidak tercatat, isi dropdown dan artikel News &amp; Insights
  tidak tercatat, dan grafis asli (line-diagram hero, peta dunia bertitik) diganti
  stand-in SVG.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Products / Software / Solutions | Seluruh halaman | Halaman sub multi-page (Fase 0: replikasi dulu Home + Products + Software + Solutions); footer merinci kategori Products, Software, Solutions | TIDAK DIBANGUN — hanya homepage | Observasi ulang halaman Products, Software, Solutions dan catat isi tiap halaman verbatim (judul, deskripsi, daftar produk), lalu bangun ketiga halaman. Jangan mengarang deskripsi dari nama kategori saja | High |
| 2 | Homepage | Header + second nav | Dropdown "+" (CORPORATE +, PRODUCTS +, MARKETS +, SERVICES +, ABOUT +) dengan isi menu | Tanda "+" ada dan bisa diklik (berputar, aria-expanded berubah), tapi TIDAK ADA panel isi — isi dropdown tidak tercatat di observasi | Observasi ulang: buka tiap dropdown dan catat isinya verbatim, lalu isi panel dropdown | High |
| 3 | Homepage | News &amp; Insights | Articles (judul, tanggal, isi ada di situs asli) | Judul section + 3 kartu penanda "[Article not captured verbatim — title and content not recorded in observation]" | Observasi ulang section News &amp; Insights dan catat tiap artikel (judul, tanggal, ringkasan) verbatim, lalu ganti penanda | High |
| 4 | Homepage | Hero, Our impact | Hero line-diagram asli; grafis peta dunia bertitik asli (gambar, bukan Google Maps) | Stand-in SVG: diagram garis abstrak (garis + simpul + lingkaran) di hero; peta dunia bertitik dari blob berisi pola titik di section Our impact | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa grafis asli — grafis berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan grafis pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Our impact | Counter "Countries Operated In" punya nilai akhir (tidak teramati — counter di state awal 0 saat capture); hero "0KM" / "0M" punya nilai akhir dan arti yang tidak tercatat | Menampilkan "0" (Countries), "0KM", "0M" — state awal persis seperti tercapture, tanpa animasi ke nilai akhir | Observasi ulang: tunggu counter selesai menganimasikan dan catat nilai akhirnya; ganti "0" dengan nilai akhir + animasi 0 → nilai akhir. Jangan mengarang angka | High |
| 6 | Homepage | Case studies | Case-study tiles Construction / Mining / Infrastructure dengan isi (judul studi, gambar, ringkasan) | Tile hanya berisi nama ("Construction", "Mining", "Infrastructure") tanpa isi | Observasi ulang tiap case study dan catat judul + isi verbatim, lalu isi tile | Medium |
| 7 | Homepage | What we do / Markets / Services / Products | Kartu-kartu dengan deskripsi isi (ada di situs asli, tidak tercatat di observasi) | Kartu hanya berisi judul, tanpa deskripsi | Observasi ulang tiap kartu dan catat deskripsinya verbatim, lalu tambahkan | Medium |
| 8 | Homepage | Footer | Kolom Company dan Contact berisi tautan/kontak asli; social links dengan platform tertentu | Kolom Company diisi dari item navigasi yang tercatat (About, News, Case Studies, Careers) — komposisinya INFERENSI, bukan capture verbatim footer; kolom Contact hanya berisi CTA "Get a quote" / "Let's talk"; social links TIDAK DIBANGUN (platform tidak tercatat) | Observasi ulang footer dan catat tiap tautan di kolom Company/Contact + nama platform sosial verbatim, lalu samakan | Medium |
| 9 | Homepage | Header | Dua nav bar — catatan research dan catatan Fase 0 berbeda isinya (research: CORPORATE + / NEWS / INSIGHTS / CONTACT dan PRODUCTS + / MARKETS + / SERVICES + / ABOUT + / CASE STUDIES / CONTACT; Fase 0: Products, Software, Solutions, Services, Industries, Resources dan top bar Corporate, News, White Papers, Case Studies, Careers, Contact) | Replika memakai susunan nav dari research file (dua nav bar seperti teramati live); daftar Fase 0 hanya dipakai untuk footer dan peta situs | Verifikasi ulang di situs asli: nav mana yang tampil di viewport mana, dan samakan susunannya | Medium |
| 10 | Homepage | Our impact | Peta dunia bertitik — penempatan section-nya tidak tercatat di observasi | Peta diletakkan di section "Our impact" sebagai grafis dekoratif | Verifikasi penempatan peta yang sebenarnya di situs asli; pindahkan bila berbeda | Low |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: nav atas disembunyikan, kartu 2 lalu 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi | Hero headline serif elegan besar; label/menu sans uppercase kecil; tidak ada nama font yang dipublikasikan | Font sistem (Georgia/Times serif + Helvetica/Arial sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Dua nav bar: white pill header (logo "LatticeCore Craft", "CORPORATE +", "NEWS", "INSIGHTS", "CONTACT", tombol "GET A QUOTE") + second nav bar ("PRODUCTS +", "MARKETS +", "SERVICES +", "ABOUT +", "CASE STUDIES", "CONTACT", input "Search").
- Hero hitam: headline serif "Measure. Monitor. Protect.", sub-headline "Leading the Charge in Measurement Monitoring & Protection for a Safer, Smarter Future.", copy lengkap verbatim, label "MEASURE" / "MONITOR" / "PROTECT", tombol "EXPLORE PRODUCTS", stats "0KM" / "0M" (state awal 0, tidak dikarang), kartu "180K VIBRATION SENSOR READINGS / CREATED", tombol "GET A QUOTE" dan "LET'S TALK" kanan bawah.
- "Our impact": stats "20+ Years of Expertise", "0 Countries Operated In" (0 apa adanya), "120K+ Sensor Readings Recorded", "100+ Patents and Innovations" — counter terverifikasi menganimasikan dari 0.
- "What we do" dengan copy verbatim + tiga kartu "Precision Measurement", "Smart Monitoring", "Protective Solutions".
- Markets: heading verbatim + enam kartu "Construction", "Mining", "Infrastructure", "Energy", "Transport", "Environment".
- "Our Services": "Consulting", "Installation", "Support", "Training".
- "Our Products": "Vibration Monitoring", "Noise Monitoring", "Dust Monitoring", "Environmental Monitoring".
- CTA: "Ready to protect your project?" + "Get a quote" / "Let's talk".
- Footer gelap: kolom Products, Markets, Services, Company, Contact + "© 2025 LatticeCore Craft. All rights reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada harga (quote-only), tidak ada login/paywall, tidak ada form, popup, banner cookie, newsletter, video player, peta Google Maps, pengalih bahasa, toggle gelap/terang, pagination.
- Dropdown "+" tetap dropdown (bukan diubah jadi tautan biasa atau accordion isi karangan); counter tetap counter animasi dari 0 (bukan angka statis).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10 (halaman sub, isi dropdown, artikel, nilai akhir counter, isi case study dan kartu, footer, susunan nav, penempatan peta) dan layout tablet/mobile (item 11).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga/stok/feed live; counter animasi dibangun dari nilai teramati saat observasi (22 Nov 2026).
- Foto/grafis berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Form "Register your interest" dan form "Get a Quote" tidak dibangun karena field dan isinya tidak tercatat di observasi — membangunnya akan mengarang.
