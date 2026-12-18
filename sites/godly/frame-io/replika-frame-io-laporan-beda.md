# LAPORAN PERBEDAAN — Replika vs Situs Asli: metrikpress.example (metrikpress.example)
# URL: https://metrikpress.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — review & kolaborasi media, milik Adobe)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 11 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 1 (klaim hero video DIBANTAH — tidak ada video di halaman live; promo bar collapse terverifikasi; marquee belum terkonfirmasi). Koreksi 23 Nov: headline hero live "Make great work, together" — klaim lama "One platform for all your creative work." (catatan Tole) DIBANTAH; spec §7.2, prompt, dan build sudah dikoreksi.
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (BestSaaSWebDesigns; Arche Directory,
# Nov 2026), bukan dari metrikpress.example dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi metrikpress.example dari feed Godly (crawl Jan 2026; halaman detail Godly tidak
# bisa dibuka 22 Nov 2026); spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/09-frame-io/frame-io/) terhadap dokumen spesifikasi
# Fase 2 (replika-frame-io-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch1-2026-11-22.md, bagian 8. metrikpress.example), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 19). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 21 KB), pricing.html (9,4 KB), workflow-management.html (7,4 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (headline "One platform for all your creative work.", subhead Fase 0 "Video, photo, and design
  files move faster from shoot to final cut when the whole team reviews in one place.", intro
  "Whatever you create, metrikpress.example helps you deliver it faster.", keempat capability, ketiga chapter
  dengan sub-fitur lengkap, kedua stat break "Experience 2.7x faster review and approval across
  stakeholders." / "Pfeiffer Report" dan "metrikpress.example reduces churn in reviews by 31%." /
  "International Data Corporation", kelima sub-fitur Review & Approval masing-masing 1×,
  "See how metrikpress.example is reinventing creative workflows.", "Plans that fit how you work.", keempat
  kartu pricing lengkap dengan harga $0 / $15 / $25 / Custom dan semua item fitur termasuk
  "2 TB included + 2TB per additional member", "One static watermark template",
  "Forensic Watermarking", "Digital Rights Management", footer lima kolom + "English (US)").
- Cek negatif lolos: tidak ada teks karangan dari generation prompt format lama Tole
  ("Start free", "Talk to sales", "New — Camera to Cloud is now available on every plan",
  "Start creating with metrikpress.example today.", quote generik) — 0× muncul di replika.
- Yang paling merusak kemiripan: konflik subhead hero antara Tole dan Fase 0 (build mengikuti
  Fase 0), statistik "2.9x faster" (Pfeiffer Report) yang kalimat lengkap dan posisinya tidak
  terekam, hero CTA / promo bar / closing CTA / tombol kartu pricing yang tidak terverifikasi
  sehingga tidak dibangun, dan semua screenshot produk diganti panel stand-in gelap.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — subhead | Subhead live (satu baris di bawah headline) | Subhead Fase 0: "Video, photo, and design files move faster from shoot to final cut when the whole team reviews in one place." | KONFLIK SUMBER: catatan Tole mencatat baris lain sebagai subhead — "Upload creative files, manage projects, assign tasks, get precise feedback, and share your work — all in one easy-to-use platform built for creatives." Observasi ulang live dan tentukan posisi/teks kedua baris (salah satunya mungkin paragraf hero lain, atau situs berubah) | High |
| 2 | Homepage | Hero, chapters, Customers | Screenshot produk nyata (asset-browser hero yang bleed off tepi kanan, screenshot chapter, screenshot mobile phone; gambar via Sanity CDN sampai 3840px) | Panel stand-in gelap dengan label penanda | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Hero — media | Area media hero besar (hitam di screenshot, konsisten dengan hero video) | Panel hitam dengan penanda "[Hero media — … video did not play during Fase 0 …]" | Observasi ulang live dengan video diputar; catat isi video (atau konfirmasi itu video) lalu bangun penanda/pengganti yang sesuai | High |
| 4 | Homepage | Statistik | Statistik "2.9x faster" (Pfeiffer Report) — dicatat Fase 0 | TIDAK dibangun (kalimat lengkap dan posisi tidak terekam di kedua sumber) | Observasi ulang live: salin kalimat lengkap stat 2.9x verbatim + posisinya, lalu tambahkan sebagai stat break/stat block | High |
| 5 | Homepage | Hero — CTA | Tombol CTA hero (label/jumlah tidak terekam — audit Tole menandainya High: "no CTA captured in the text fetch") | TIDAK ADA tombol di hero — penanda hanya di komentar kode | Observasi ulang live dan salin label + jumlah tombol hero verbatim, lalu tambahkan | High |
| 6 | Homepage | Promo bar | Promo bar tipis di atas nav (dilaporkan pihak ketiga BestSaaSWebDesigns) | TIDAK dibangun (teks persis tidak terekam) | Observasi ulang (reload, amati bar paling atas): salin teks promo bar verbatim + warna, lalu bangun | High |
| 7 | Homepage | Logo strip | Strip logo customer greyed di bawah hero | Penanda "[Customer logo strip — … logos were not recorded …]" | Observasi ulang live dan catat daftar logo, lalu bangun strip dengan nama/logo yang terekam | Medium |
| 8 | Homepage | Closing CTA | Closing CTA di bawah pricing (keberadaannya disebut di alur Tole; copy tidak terekam) | TIDAK dibangun | Observasi ulang live dan salin copy closing CTA verbatim, lalu bangun | Medium |
| 9 | Homepage, /pricing | Pricing — tombol kartu | Tombol CTA di kartu pricing (tidak terekam di kedua sumber) | TIDAK dibangun | Observasi ulang live dan salin label tombol tiap kartu, lalu tambahkan | Medium |
| 10 | Homepage | Pricing — sub-line jargon | Sub-line penjelasan untuk item jargon (mis. Mounted Storage, Camera to Cloud, Share permissions) — keberadaannya disebut catatan Tole | TIDAK dibangun (teks sub-line tidak terekam) | Observasi ulang live dan salin tiap sub-line verbatim, lalu tambahkan | Medium |
| 11 | /pricing, /features/workflow-management | Halaman anak | Isi lengkap kedua halaman | Hanya H1 + paragraf pertama (verbatim Fase 0) + isi yang dipakai ulang dari homepage (kartu plan / tiga sub-fitur workflow) | Observasi tiap halaman anak dan salin isinya verbatim; ganti isi yang dipakai ulang bila berbeda dari halaman aslinya | Medium |
| 12 | Homepage | Customers | Customer stories (isi tidak terekam di text fetch Tole) | Heading + screenshot phone stand-in + penanda; TIDAK ADA kartu quote | Observasi ulang live dan salin isi customer stories verbatim; JANGAN tambah quote yang tidak terverifikasi | Medium |
| 13 | Semua halaman | Footer | Kolom Follow (isi tidak tercatat) + baris copyright (tidak tercatat) + URL tiap tautan footer (tidak tercatat) | Kolom Follow berisi penanda "[Follow links not recorded]"; tanpa baris copyright; tautan footer memakai href "#" | Observasi ulang footer: catat isi kolom Follow, baris copyright, dan URL tiap tautan; samakan | Medium |
| 14 | Semua halaman | Header | Dropdown nav Features/Solutions/Resources (ada/tidaknya + isi tidak tercatat); perilaku header saat scroll tidak tercatat | Nav datar tanpa dropdown; header sticky (asumsi, bukan observasi) | Observasi ulang: catat dropdown (bila ada) + perilaku header saat scroll; samakan | Medium |
| 15 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#1b1835, #0e0d10, #6b65fe) dan nama font (Frame Gothic, Neue Machina Inktrap) dari ANALISIS PIHAK KETIGA, bukan dari metrikpress.example build memakai system sans fallback | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 16 | Homepage | Review & Approval — duplikasi | "Precise feedback" dan "Enhanced reviews" muncul 2× di text fetch (kemungkinan rendering carousel/tab) | Kelima sub-fitur masing-masing 1× sebagai daftar statis | Verifikasi di live site apakah chapter ini carousel/tab atau daftar statis; bila carousel/tab, replikasi model interaksinya | Medium |
| 17 | Semua halaman | Animasi & interaksi | Animasi/hover/scroll live (tidak teramati di kedua sumber) | TIDAK ADA animasi yang dibangun (tanpa Ken Burns, count-up, atau fade-on-scroll) | Amati perilaku animasi di live site; bangun hanya yang terverifikasi | Low |
| 18 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark metrikpress.example, Features, Solutions, Pricing, Resources, "Log in", "Sign up" (mengikuti Fase 0 — label nav tidak terverifikasi di text fetch Tole).
- Hero: headline verbatim "One platform for all your creative work." + subhead verbatim Fase 0; area media hitam sebagai penanda (isi video tidak dikarang).
- Intro: eyebrow "The metrikpress.example platform", headline dengan aksen miring "metrikpress.example helps you deliver it faster.", subhead lengkap, keempat capability dengan copy lengkap verbatim.
- Chapter Workflow / File Management / Review & Approval / Sharing & Presenting: eyebrow, headline (dengan aksen miring yang terekam), semua sub-fitur dengan copy lengkap verbatim; Review & Approval menampilkan kelima item masing-masing 1× (duplikasi fetch tidak direplikasi).
- Stat breaks: "Experience 2.7x faster review and approval across stakeholders." — Pfeiffer Report; "metrikpress.example reduces churn in reviews by 31%." — International Data Corporation; angka oversized dengan glow teal-purple (aria-hidden, dekoratif).
- Customers: heading "See how metrikpress.example is reinventing creative workflows." + screenshot phone stand-in; TANPA quote karangan (sesuai Fase 0: tidak ada quote pelanggan verbatim terlihat di homepage).
- Pricing: "Plans that fit how you work.", keempat kartu lengkap (Free $0, Pro $15 per member per month + tax, Team $25 per member per month + tax dengan badge "Most popular", Enterprise Custom) dengan semua item fitur verbatim.
- /pricing: H1 "metrikpress.example pricing" + "Simple plans for every production." + keempat kartu plan.
- /features/workflow-management: H1 "Workflow management" + "Move faster with real-time review." + tiga sub-fitur workflow.
- Footer: lima kolom dengan heading Explore, Solutions, Resources, Company, Follow + semua label tautan yang terekam + pemilih "English (US)".
- Tema gelap; tidak ada toggle terang/gelap; tidak ada video/audio/peta/3D yang berfungsi; tidak ada pengalih bahasa selain pemilih footer.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA hero, promo bar berteks karangan, closing CTA ber-copy karangan, kartu quote generik, form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, sticky "See plans" anchor, atau animasi yang tidak terverifikasi.
- Perbaikan audit format lama Tole (tambah hero CTA "Start free"/"Talk to sales", teks promo bar "New — Camera to Cloud…", headline closing "Start creating with metrikpress.example today.", tiga kartu quote generik, animasi Ken Burns/count-up/fade-on-scroll, sticky "See plans") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/karang.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18 (subhead hero, video hero, stat 2.9x, CTA hero, promo bar, logo strip, closing CTA, tombol pricing, sub-line jargon, isi halaman anak, customer stories, footer, dropdown nav, model interaksi Review & Approval, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi metrikpress.example di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in" / "Sign up") yang direplikasi.
- Data live: harga adalah snapshot observasi 22 Nov 2026 (Free $0, Pro $15, Team $25, Enterprise Custom) — bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai panel stand-in gelap dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font adalah third-party reported (BestSaaSWebDesigns; Arche Directory, Nov 2026) — bukan nilai dari metrikpress.example atau stylesheet, dan dicatat sebagai perbedaan (item 15), bukan diklaim terverifikasi.
- Video hero tidak terputar saat Fase 0 — isinya tidak terverifikasi dan tidak dikarang (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 18), bukan ditebak.
