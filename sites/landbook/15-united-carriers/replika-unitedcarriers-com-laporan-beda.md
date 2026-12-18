# LAPORAN PERBEDAAN — Replika vs Situs Asli: Lumen Craft 81
# URL: https://lumencraft81.example
# JENIS SITUS: Company profile / landing page (freight forwarding & logistik global)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 26 (23 Nov 2026) — 23 baris: 14 Terverifikasi, 8 BELUM TERAMATI, 1 TIDAK terverifikasi (klaim lama preloader tanpa peta/badge, durasi ~10 detik, dibantah batch 26); konflik baru di §12 spesifikasi/prompt: state menu ambigu ("MENU CLOSE" tidak bisa diklik karena tertutup) dan typo DOM "SERVISVE".
# Catatan: hex adalah perkiraan visual (palet disalin verbatim dari Land-book).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/15-united-carriers/unitedcarriers-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-unitedcarriers-com-spesifikasi.md) dan
# kedua sumber fakta (research file Land-book batch 2 dan file Fase 0 Land-book batch 2),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## KOREKSI RE-OBSERVASI 22 NOV 2026 19:17 WIB (sumber: united-carriers-reobservasi-2026-11-22.md)
- Konflik dengan observasi Lapa SUDAH DISELESAIKAN oleh observasi ulang live (homepage dibuka, reload 2×, preloader ~10 detik ditunggu, scroll seluruh halaman, pencarian teks untuk frasa yang dipersengketakan). Hasilnya versi KETIGA/hibrida — BUKAN versi Land-book dan BUKAN versi Lapa.
- Yang salah sebelumnya dan sudah diperbaiki di spesifikasi + replika:
  1. Hero TERANG ("WE MOVE FREIGHT." abu-abu / "WE OWN THE OUTCOME." hitam, huruf "E" kedua biru + sub-headline "One operator. Every leg. Zero handoffs." + copy hero + tombol "Get a quote" / "Explore services") DIHAPUS — diganti hero GELAP: eyebrow "ONE OPERATOR", H1 "EVERY LEG OF THE JOURNEY", subtext "Freight forwarding, land transport, and customs brokerage, unified across APAC under one accountable team.", tombol "TALK WITH US" / "OUR SERVICES", globe bertitik kanan, readout "00 KM/H" di area visual intro (posisi persis tidak dipatok re-observasi — pendekatan penempatan).
  2. "WE MOVE FREIGHT. WE OWN THE OUTCOME." pindah dari hero ke section intro H2 tepat di bawah hero.
  3. Urutan section: "What we move" / "How we work" / "Why Lumen Craft 81" / "Our network" / Testimonial / "Ready to move freight?" → 9 section baru sesuai re-observasi (intro → layanan "EVERYTHING YOUR FREIGHT NEEDS. UNDER ONE GROUP." → "RELIABILITY AT EVERY MILESTONE" → "LOGISTICS THAT WORKS AS HARD AS YOU DO." → "TRUSTED BY BUSINESSES ACROSS APAC" → "WHAT'S MOVING IN YOUR INDUSTRY" → "F.A.Q" 01–08 → "READY TO MOVE SMARTER?").
  4. Counter DIHAPUS seluruhnya: stats hero "0+ Countries" / "0+ Ports served" / "0+ Years", stats network "0+ Countries" / "0+ Ports" / "0+ Trade lanes", dan angka Fase 0 "2,500+ shipments/mo" / "98.2% on-time" — re-observasi menegaskan angka-angka itu tidak muncul di mana pun di halaman. Item 1 laporan ini menjadi MOOT.
  5. Cookie banner: teks lama "We use cookies…" (tidak lengkap, bar bawah full-width) → teks lengkap verbatim "WE VALUE YOUR PRIVACY" + body + "REJECT ALL" / "ACCEPT ALL", posisi kanan-bawah. Item 10 laporan ini TERSELESAIKAN (teks lengkap).
  6. Preloader: peta bertitik + mark "W" biru + badge "Site of the Day" DIHAPUS (tidak dikonfirmasi re-observasi); kini hanya hitam + "Lumen Craft 81" + "00", durasi ~10 detik (sebelumnya asumsi ~1,4 detik). Item 9 laporan ini TERSELESAIKAN (durasi).
  7. Footer: "© 2025 Lumen Craft 81. All rights reserved." → "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS"; ditambah tagline "One operator." / "Every leg of the journey.", hotline "1300 000 082", jam kantor "Monday - Friday / 8:30AM - 5PM", tombol "COOKIE SETTINGS".
  8. FAQ: 4 pertanyaan lama → 8 item bernomor 01–08; teks pertanyaan/jawaban tidak terekam di re-observasi — ditandai belum terekam (keempat pertanyaan lama tidak dipakai sampai terkonfirmasi ulang).
  9. Insights: ditambah artikel terbaru verbatim "NOVEMBER 16, 2026 Aperture & Focus 2026: Week 46".
  10. Testimonial lama ("Lumen Craft 81 took over our entire supply chain. One call, one team, zero drama." — "Operations Director, Global Retailer") DIHAPUS — tidak dikonfirmasi re-observasi; diganti section "TRUSTED BY BUSINESSES ACROSS APAC" dengan penanda isi belum terekam.
  11. Ticker berita DITAMBAHKAN (berjalan di atas halaman, dikonfirmasi re-observasi); ketiga item memakai catatan observasi Lapa — teks item tidak diverifikasi ulang di re-observasi.
- Yang TIDAK berubah: header (logo + menu Services/Network/About/Insights/Contact + "Get a quote"), kolom footer Services/Company/Resources/Contact (rakitan Fase 0 — masih bukan capture verbatim), halaman Services/Industries/Insights TIDAK dibangun (sub-page tidak dicakup re-observasi).

## Ringkasan
- File replika: unitedcarriers-com/index.html (homepage saja, ~21 KB, self-contained).
- Parse HTML: bersih (tidak ada tag tak tertutup). Sintaks JS: valid (node --check).
- Pengecekan verbatim otomatis (setelah koreksi re-observasi): semua teks kunci terkonfirmasi ada di index.html
  ("ONE OPERATOR", "EVERY LEG OF THE JOURNEY", "Freight forwarding, land transport, and customs brokerage, unified across APAC under one accountable team.", "TALK WITH US", "OUR SERVICES",
  "WE MOVE FREIGHT. WE OWN THE OUTCOME.", "EVERYTHING YOUR FREIGHT NEEDS. UNDER ONE GROUP.", "AIR FREIGHT", "OCEAN FREIGHT", "CUSTOMS BROKERAGE", "WAREHOUSING AND 3PL", "PROJECT CARGO", "DOMESTIC & INTERSTATE TRANSPORT",
  "RELIABILITY AT EVERY MILESTONE", "REAL-TIME FREIGHT TRACKING", "GLOBAL NETWORK OVERAGE", "24/7 CUSTOMER SUPPORT",
  "WHY US", "LOGISTICS THAT WORKS AS HARD AS YOU DO.", "ONE POINTOF CONTACT", "FULL SUPPLY CHAIN VISIBILITY", "COMPLIANCE YOU CAN TRUST", "COMPETITIVE, TRANSPARENT PRICING", "FAST ISSUE RESOLUTION",
  "TRUSTED BY BUSINESSES ACROSS APAC", "Our partners — AIRLINES", "SHIPPING LINES",
  "WHAT'S MOVING IN YOUR INDUSTRY", "NOVEMBER 16, 2026", "Aperture & Focus 2026: Week 46", "F.A.Q",
  "READY TO MOVE SMARTER?", "One operator.", "Every leg of the journey.",
  "WE VALUE YOUR PRIVACY", "This website uses cookies to improve your experience and functionality. You can accept or reject non-essential cookies, see our privacy policy for details", "REJECT ALL", "ACCEPT ALL", "COOKIE SETTINGS",
  "1300 000 082", "Monday - Friday", "8:30AM - 5PM",
  "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS",
  "Lumen Craft 81" preloader, "00", "New Terminal in Milan opened", "100+ New Trucks Arrived", "New Offices Opened in Poland").
- String yang dihapus terkonfirmasi 0× di index.html: "WE MOVE FREIGHT." sebagai hero, "One operator. Every leg. Zero handoffs.", "How we work", "Tell us what you need to move.", "Our network", "Lumen Craft 81 took over our entire supply chain", "Operations Director, Global Retailer", "Ready to move freight?", "© 2025 Lumen Craft 81. All rights reserved.", "We use cookies…", "Reject All", "Accept all", "Site of the Day", "2,500", "98.2", "0+ Countries", "0+ Ports", "0+ Trade lanes".
- Halaman Services / Industries / Insights TIDAK dibangun (hanya daftar nama dari Fase 0;
  isi/deskripsi tidak terekam) — lihat item 3.
- Live Tracking Portal TIDAK dibangun (di balik login) — lihat item 4.
- Yang paling merusak kemiripan (sebelum koreksi): hero TERANG yang ternyata bukan hero situs live,
  counter "0+" yang ternyata bukan counter, dan cookie banner dengan teks tidak lengkap —
  ketiganya SUDAH DIKOREKSI oleh re-observasi 22 Nov 2026 19:17 WIB (lihat bagian koreksi di
  atas). Sisa: teks pertanyaan/jawaban FAQ, isi testimoni/partner, dan artikel Insights lain
  tidak terekam di re-observasi; foto/peta asli diganti stand-in (peta bertitik, gradien).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero (stats) + Our network (stats) | MOOT — TIDAK ADA counter di homepage menurut re-observasi 22 Nov 2026 19:17 WIB ("2,500" dan "98.2" tidak muncul di mana pun di halaman) | Counter sudah DIHAPUS seluruhnya dari replika (stats "0+" hero/network + angka Fase 0 "2,500+"/"98.2%") | Tidak ada — item ditutup | — |
| 2 | Homepage | FAQ | 8 pertanyaan bernomor 01–08 (re-observasi); teks pertanyaan + jawaban tidak terekam di re-observasi | 8 item bernomor 01–08, tiap pertanyaan dan jawaban berisi penanda belum terekam | Observasi ulang: klik tiap pertanyaan, salin pertanyaan + jawabannya verbatim, ganti penanda | High |
| 3 | — | Services / Industries / Insights (halaman terpisah) | Halaman-halaman anak ada (Fase 0): 12 layanan, 12 industri, artikel Insights bertanggal Okt–Nov 2026 | TIDAK dibangun — hanya homepage. Footer memakai daftar nama layanan/industri dari Fase 0 sebagai tautan, dan section Insights homepage berisi 3 tile tanpa teks (judul/tanggal artikel tidak terekam) | Observasi ulang tiap halaman anak (isi, deskripsi, gambar) lalu bangun Services, Industries, Insights sebagai halaman terpisah | High |
| 4 | — | Live Tracking Portal | Ada, di balik login (Fase 0: tampilan luar saja) | TIDAK dibangun | Amati tampilan luar portal (halaman login) dan bangun tampilannya saja; isi di balik login tidak bisa direplikasi | Medium |
| 5 | Homepage | Hero, Our network, Insights | Foto asli + peta dunia bertitik asli (beberapa gambar masih "pending"/0-height saat capture, isinya tidak terverifikasi) | Peta bertitik dibuat dari pola titik SVG di atas bentuk benua kasar; tile Insights memakai gradien biru | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa aset asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto/peta pengganti paling mirip yang berlisensi bebas | Medium |
| 6 | Homepage | Insights | Artikel-artikel dengan judul/tanggal; terbaru "NOVEMBER 16, 2026 Aperture & Focus 2026: Week 46" (re-observasi) | 1 tile berisi artikel terbaru verbatim; 2 tile berisi penanda artikel lain belum terekam | Observasi ulang daftar artikel (judul, tanggal, ringkasan) lalu isi tile | Medium |
| 7 | Homepage | Footer | Kolom Services, Company, Resources, Contact dengan isi tautan masing-masing (isi persis tidak terekam); tagline "One operator." / "Every leg of the journey."; "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS"; hotline "1300 000 082"; jam kantor "Monday - Friday / 8:30AM - 5PM"; catatan Fase 0: "Harga AUD incl. GST" dan "pembayaran Stripe dicatat di footer" (teks/penempatan persis tidak terekam) | Kolom Services diisi 12 nama layanan dari Fase 0; Company diisi About/Careers/Community/Contact dari daftar menu Fase 0; Resources diisi Insights/Carbon Calculator/Live Tracking Portal/Merchandise; Contact berisi "Direction on Google" (Fase 0) + hotline + jam kantor (re-observasi). Tagline, kredit baru, dan "COOKIE SETTINGS" sudah sesuai re-observasi. Isi kolom adalah rakitan dari daftar menu Fase 0, BUKAN capture verbatim footer | Observasi ulang footer dan salin isi tiap kolom verbatim; verifikasi teks/penempatan catatan AUD incl. GST dan Stripe | Medium |
| 8 | Homepage | Header | Menu "Services", "Network", "About", "Insights", "Contact" + tombol "Get a quote" (tujuan tiap tautan tidak terekam) | Tautan mengarah ke anchor section homepage yang bersesuaian (Services → #services, Network → #network, About → #why, Insights → #insights, Contact → #contact); tombol "Get a quote" → #cta | Verifikasi tujuan tautan asli (apakah ke halaman anak / anchor) dan samakan | Medium |
| 9 | Homepage | Intro/preloader | Layar hitam, "Lumen Craft 81" + "00", durasi ~10 detik (re-observasi); peta bertitik, mark "W" biru, dan badge "Site of the Day" dari catatan lama TIDAK dikonfirmasi re-observasi | Dibangun sesuai re-observasi: hitam + "Lumen Craft 81" + counter "00" yang menghitung 00→100 dalam ~10 detik lalu memudar; peta/mark/badge sudah dihapus | Tidak ada — durasi terselesaikan; perilaku spinner "00" (apakah menghitung naik) masih asumsi | Low |
| 10 | Homepage | Cookie banner | "WE VALUE YOUR PRIVACY" + body lengkap verbatim + "REJECT ALL" / "ACCEPT ALL", kanan-bawah (re-observasi §3) | Banner tampil setelah preloader hilang dengan heading + body lengkap verbatim + kedua tombol; tombol hanya menyembunyikan banner (tidak ada submit); "COOKIE SETTINGS" di footer membuka kembali banner | Tidak ada untuk teks — TERSELESAIKAN; perilaku setelah klik tiap tombol masih belum terekam | Low |
| 11 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Fallback responsif dasar (menu disembunyikan ≤900px, grid 4→2→1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Homepage | Tipografi, warna, layout | Sans Serif (tanpa nama font yang dipublikasikan); palet Land-book verbatim; radius/jarak/lebar container tidak terekam | Font sistem (Archivo/Helvetica/Arial) sebagai pendekatan; palet dipakai persis dari daftar Land-book; radius 14px pada kartu, jarak section 88px (asumsi, bukan observasi) | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila detail layout terverifikasi, samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan) — setelah koreksi re-observasi
- Intro/preloader: latar hitam, "Lumen Craft 81", "00", durasi ~10 detik.
- Header: logo "Lumen Craft 81", menu Services/Network/About/Insights/Contact, tombol "Get a quote".
- News ticker: berjalan di atas halaman (ketiga item dari catatan observasi Lapa — teks item tidak diverifikasi ulang di re-observasi).
- Hero: GELAP, eyebrow "ONE OPERATOR", "EVERY LEG OF THE JOURNEY" (putih, besar, kapital semua), subtext verbatim, globe bertitik kanan, tombol "TALK WITH US" dan "OUR SERVICES", readout "00 KM/H" di area visual intro.
- Intro: "WE MOVE FREIGHT. WE OWN THE OUTCOME." tepat di bawah hero.
- Layanan: "EVERYTHING YOUR FREIGHT NEEDS. UNDER ONE GROUP." + keenam sub-layanan verbatim.
- Reliability: "RELIABILITY AT EVERY MILESTONE" + ketiga poin verbatim, termasuk ejaan asli "GLOBAL NETWORK OVERAGE".
- Why Us: label "WHY US", "LOGISTICS THAT WORKS AS HARD AS YOU DO." + kelima poin verbatim, termasuk "ONE POINTOF CONTACT" (tanpa spasi) yang dipertahankan.
- Trusted: "TRUSTED BY BUSINESSES ACROSS APAC" + "Our partners — AIRLINES" / "SHIPPING LINES" (isi testimoni/nama partner memang tidak terekam — penanda, bukan karangan).
- Insights: "WHAT'S MOVING IN YOUR INDUSTRY" + artikel terbaru "NOVEMBER 16, 2026 Aperture & Focus 2026: Week 46" verbatim.
- FAQ: judul "F.A.Q" + 8 item bernomor 01–08, model accordion (teks pertanyaan/jawaban memang tidak terekam di re-observasi — penanda, bukan karangan).
- CTA penutup: "READY TO MOVE SMARTER?"
- Footer: latar gelap, giant-type "Lumen Craft 81", tagline "One operator." / "Every leg of the journey.", kolom Services/Company/Resources/Contact, hotline "1300 000 082", jam kantor "Monday - Friday / 8:30AM - 5PM", "© 2026 Lumen Craft 81 APAC PTY LTD. CRAFTED BY BEARPLUS", tombol "COOKIE SETTINGS".
- Cookie banner: kanan-bawah, "WE VALUE YOUR PRIVACY" + body verbatim + "REJECT ALL" / "ACCEPT ALL".
- Yang TIDAK ADA tetap tidak ada: tidak ada harga publik (quote-only), tidak ada form, tidak ada popup lain, tidak ada newsletter, tidak ada video/audio/peta interaktif/3D, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada pagination/load more, tidak ada counter "2,500+"/"98.2%".
- Angka Fase 0 TIDAK dipakai: "2,500+ shipments/mo" dan "98.2% on-time" SUDAH DIHAPUS dari replika — re-observasi menegaskan keduanya tidak muncul di halaman.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini — termasuk untuk hasil koreksi re-observasi ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 6, 7, 11 (teks pertanyaan + jawaban FAQ, halaman anak Services/Industries/Insights, isi artikel lain, isi kolom footer, layout tablet/mobile) dan teks item ticker. Item 1 (counter) dan item 9/10 (durasi intro, teks cookie) TERSELESAIKAN oleh re-observasi.

## Batasan yang jujur
- Isi di balik login: Live Tracking Portal tidak dibangun — hanya dicatat sebagai batasan.
- Data dinamis: TIDAK ADA counter di homepage menurut re-observasi — ticker berita dan feed Insights adalah dinamis di situs asli; di replika, ticker memakai tiga item observasi Lapa (snapshot) dan feed Insights ditandai belum terekam untuk artikel selain yang terbaru.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (peta bertitik SVG, gradien) dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Halaman Services/Industries/Insights tidak dibangun karena isinya tidak terekam — bukan karena tidak ada di situs asli.
