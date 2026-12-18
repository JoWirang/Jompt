# LAPORAN PERBEDAAN — Replika vs Situs Asli: MetricFlow Digital
# URL: https://metricflowdigital.example
# JENIS SITUS: SaaS/dashboard (Collaborative AI untuk organisasi sales)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 17 — 5 gerakan terverifikasi, 3 belum teramati; klaim lama "halaman statis / area visual hero kosong" dibantah (hero berisi demo auto-play berskrip berbab).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/16-operate/metricflowdigital/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-metricflowdigital-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md §6 "MetricFlow Digital" + lapa-fase-0-batch2-2026-11-22.md §6
# "MetricFlow Digital"), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 11).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html saja (homepage, ~12 KB, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Collaborative AI for frontier sales organizations", "Software doesn't close deals.
  You do.", "Team MetricFlow Digital", "09.30.26", "© 2026 MetricFlow Digital Machine Co. All rights
  reserved.", "Getting Operational with AI", "Built for sales leaders", "The Map" /
  "The Plan" / "The Build" / "The Rollout", "CLARITY" / "CAPACITY" / "MOMENTUM" /
  "IMPACT", "Subject: A PROPER PLACE TO WORK", "Ref. B001", "TALK TO US",
  "Watch the video", "Get started", "TRY IT OUT", "Notewell", "CRMhub", serta
  kalimat terpotong "identify friction…" dan "We just built a…" — "…" disalin apa
  adanya, tidak dilengkapi).
- Yang paling merusak kemiripan: area visual produk di bawah hero kosong di capture
  sehingga replika hanya bisa memakai placeholder; beberapa kalimat terpotong "…"
  yang lanjutannya tidak diketahui; dan produk/aplikasi di balik "Get started" /
  "TRY IT OUT" tidak dibangun (di balik login/paywall).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — area visual produk | Persegi panjang abu terang besar di bawah copy hero; visual produk yang dimaksud tidak render terlihat di capture (kosong) | Placeholder persegi panjang abu terang kosong yang sama (div kosong, tanpa isi) | Observasi ulang: muat ulang halaman sampai visual produk render, catat isinya, lalu ganti placeholder dengan visual tersebut | High |
| 2 | Homepage | Getting Operational with AI + Built for sales leaders + Manifesto | Beberapa kalimat terpotong di data halaman (ditandai "…" di observasi) | Kalimat disalin apa adanya dengan "…" — lanjutannya tidak ada di replika (benar sesuai aturan, bukan kekurangan build) | Observasi ulang dan salin kalimat lengkapnya verbatim, lalu ganti "…" dengan teks asli | High |
| 3 | Homepage | Get started / TRY IT OUT | Mengarah ke produk/aplikasi MetricFlow Digital (di balik login/paywall) | Tombol/tautan tampil apa adanya; "Get started" memakai href "#" (tujuan tidak terverifikasi, sengaja tidak ditebak) | Verifikasi URL tujuan dari situs asli; bila produk bisa diamati dari luar, bangun tampilan luarnya; bila tidak, biarkan sebagai batasan | High |
| 4 | Homepage | Hero — ikon integrasi | Nama integrasi (Notewell, Callbell, Chatter, Mailbox, CRMhub) tampil sebagai ikon inline kecil di dalam teks subcopy | Chip kecil berisi huruf awal (G / G / S / G / H) sebagai pengganti ikon logo asli | Ganti chip huruf dengan ikon/logo integrasi yang paling mirip (logo pihak ketiga — catat tetap sebagai perbedaan karena logo asli berhak cipta) | Medium |
| 5 | Homepage | Watch the video (hero + bawah footer) | Membuka dialog video; isi video tidak terverifikasi (dialog tidak dibuka) | Kedua tombol membuka <dialog> placeholder berisi kotak abu kosong + tombol Close; video tidak diputar | Buka dialog di situs asli, verifikasi isi video, lalu bangun pemutar/placeholder yang sesuai | Medium |
| 6 | Homepage | Footer — tautan | Tautan Privacy, Terms, LinkedIn, X, "Get started" | Tautan tampil dengan href "#" (URL tujuan tidak terverifikasi, sengaja tidak ditebak) | Verifikasi URL tujuan tiap tautan dari situs asli dan isi href-nya | Medium |
| 7 | Homepage | TALK TO US (2 tombol) | Tombol "TALK TO US" di dua section; tujuan tidak terverifikasi | Tombol tampil sebagai <button> tanpa tujuan | Verifikasi tujuan tautan/tombol dari situs asli | Medium |
| 8 | Homepage | Bingkai notebook | Ring binder logam + lubang punch di kedua sisi lembar, background pinstripe hijau gelap | Ring + lubang digambar dengan radial-gradient CSS berulang; pinstripe dengan repeating-linear-gradient | Bandingkan visual dengan capture asli; samakan jarak ring, ukuran lubang, dan kerapatan pinstripe bila berbeda | Medium |
| 9 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Fallback responsif dasar (media query ≤640 px: padding lembar menyempit, tinggi placeholder 240 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Homepage | Tipografi & warna | Headline serif bold hijau; body sans regular hijau; typeface menurut Gallery: display serif; hex tidak terverifikasi | Georgia serif bold + Helvetica/Arial sans sebagai pendekatan; hex perkiraan dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; hex tetap perkiraan — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bingkai notebook: background luar hijau gelap pinstripe, lembar kertas terang di tengah, ring binder + lubang punch di kedua sisi, bar penggaris atas "MetricFlow Digital" (kiri) / "TRY IT OUT" (kanan). Tidak ada menu navigasi atas.
- Hero: headline "Collaborative AI for frontier sales organizations", subcopy lengkap verbatim dengan nama integrasi sebagai ikon inline, tombol pill hijau gelap "Get started" + outlined "Watch the video", persegi panjang abu terang kosong di bawah copy.
- "Getting Operational with AI": judul + intro verbatim, tombol "TALK TO US", keempat langkah (The Map / The Plan / The Build / The Rollout) tampil sekaligus dengan subjudul, paragraf terpotong "…" apa adanya, dan label CLARITY / CAPACITY / MOMENTUM / IMPACT beserta daftar poin yang dipisah "·".
- "Built for sales leaders": judul + intro verbatim dengan tautan inline "catch", "coach", "forecast", tombol "TALK TO US", daftar 01–03 tampil sekaligus dengan kalimat terpotong "…" apa adanya.
- Manifesto: "Software doesn't close deals. You do." + kelima paragraf verbatim (termasuk yang terpotong "…"), ditandatangani "Team MetricFlow Digital", bertanggal "09.30.26".
- Footer: gaya header dokumen dengan "MetricFlow Digital", "2.0", "Subject: A PROPER PLACE TO WORK", "Date: 2026", "Vol. 1", "Ref. B001"; tautan Privacy, Terms, LinkedIn, X, "Get started"; "© 2026 MetricFlow Digital Machine Co. All rights reserved."; tombol dialog "Watch the video" kedua di bawah.
- Arsitektur: SATU halaman — tidak dijadikan multi-page; produk di balik Get started / Try it out tidak dibangun.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga/tabel pricing, tidak ada form, popup, banner cookie, newsletter, login, keranjang, pagination, filter/sort/search, pengalih bahasa, toggle gelap/terang, atau tombol "back to top".

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
12. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 9 (isi visual produk hero, kalimat lengkap yang terpotong, tujuan Get started/TALK TO US/tautan footer, isi video, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: produk/aplikasi MetricFlow Digital di balik "Get started" / "TRY IT OUT" — hanya tampilan luar yang bisa direplikasi; produk tidak dibangun (item 3).
- Data live: tidak ada konten dinamis yang terverifikasi di homepage ini — copy marketing statis + satu video dialog.
- Foto/gambar berhak cipta: area visual produk kosong di capture (item 1); logo integrasi pihak ketiga diganti chip huruf generik (item 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Kalimat terpotong "…" disalin apa adanya sesuai aturan keras Moy v2 — lanjutannya bukan ditebak (item 2).
