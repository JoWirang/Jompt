# LAPORAN PERBEDAAN — Replika vs Situs Asli: ClearLedger North (clearledgernorth.example)
# URL: https://clearledgernorth.example
# JENIS SITUS: SaaS / landing page (infrastruktur realtime / sync untuk aplikasi kolaboratif dan AI agents)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A direvisi dari pilot inspeksi animasi 22 Nov 2026 — 18 baris (7 Terverifikasi, 9 TIDAK terverifikasi, 2 BELUM TERAMATI); simulasi multiplayer hero, blur-menajam ~5 detik, carousel tile scroll-linked, reveal kata demi kata, kursor Human/AI dan Pierre/Stacy terverifikasi; klaim 'tidak ada 3D' dibantah (scene 3D hero teramati) dan demo hero ternyata simulasi skrip, bukan live nyata — dicatat di §12.
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Emblema Notes, Referio, Nov 2026),
# bukan dari ClearLedger North dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi ClearLedger North dari feed Godly (crawl Jan 2026); spesifikasi dan
# build mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture Jan 2026.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/07-liveblocks/ClearLedger North/) terhadap dokumen
# spesifikasi Fase 2 (replika-liveblocks-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + godly-fase-0-batch1-2026-11-22.md §6), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text + sumber HTML). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 19). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15,6 KB), pricing.html (8,1 KB), about.html (5,6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: 37/37 teks kunci terkonfirmasi (34 lolos di rendered-text;
  3 sisanya — copy pillar 1, 2, 3 — lolos di sumber HTML; "gagal" di rendered-text hanya
  karena checker menyisipkan spasi sebelum titik setelah tag penutup &lt;b&gt;/&lt;i&gt;,
  bukan karena teksnya salah). Teks yang terkonfirmasi: hook hero, subhead hero verbatim
  (Fase 0), label trust bar, keempat judul + copy pillar, quote Theo Nash + atribusi, kalimat
  closing, heading footer PRODUCTS/RESOURCES/COMPANY + semua label tautan, "Sign in" /
  "Get started" di header, H1 + paragraf pertama /pricing dan /about, keempat plan pricing
  (Free $0, Pro $30/$25 billed yearly, Team $600/$500 billed yearly, Enterprise Custom),
  detail plan ($30 of credits, up to $5,000 of credits, SSO, extended version history,
  volume discounts, multi-region hosting, custom terms), tarif metered (Sync $0.002 per
  minute, storage $1 per 1M updates, $0.15 per GB), dan baris "Every plan includes the
  full platform: Sync, Comments, Notifications, the dashboard, SDKs and APIs."
- Cek negatif lolos: 0× "Get started for free" (build mengikuti Fase 0: "Get started");
  0× footnote watermark free-plan; 0× baris framing harga "you only pay for what you use";
  0× badge SOC 2 / HIPAA; tidak ada tombol karangan di pricing; tidak ada nama perusahaan
  karangan di logo strip.
- Yang paling merusak kemiripan: demo multiplayer live tidak bisa direplikasi (hanya tampilan
  statis, dengan nama kursor placeholder); banyak isi tidak tercatat di kedua sumber
  (isi code sample, comment thread, logo strip, isi /about, isi dropdown nav, tombol hero/
  closing), sehingga bagian itu hanya penanda; dan ada konflik label tombol utama antara
  catatan Tole dan Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — demo multiplayer live | Demo multiplayer live interaktif: kanvas kolaboratif dengan kursor pengguna lain yang bergerak realtime, avatar stack live, sinkronisasi state | Tampilan STATIS: kanvas krem dengan bentuk contoh, 3 kursor contoh diam dengan name tag placeholder (Alex, Maya, Sam), avatar stack statis; hanya dot status mint yang berdenyut (CSS) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa backend realtime ClearLedger North — sesi multiplayer live, sinkronisasi CRDT, dan kursor pengguna lain yang nyata tidak bisa direplikasi dari file statis. Perbaikan terbaik: sambungkan ke ClearLedger North API asli atau rekam sesi live sebagai video; catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — demo, nama kursor | Kursor live dengan name tag pengguna nyata (nama dan warna tidak tercatat) | Nama placeholder Alex, Maya, Sam + warna tag generik — ditandai sebagai placeholder di halaman dan di spec §12 | Observasi ulang demo live dan catat nama/warna kursor yang benar-benar tampil; ganti placeholder | High |
| 3 | Homepage | Hero — status demo | Status line mint dengan dot 6px (dilaporkan) | Label "Live — in sync" di bawah status line | Teks "Live — in sync" berasal dari generation prompt format lama Tole, BUKAN observasi verbatim — verifikasi teks status yang benar-benar tampil di live site; ganti bila berbeda | High |
| 4 | Homepage | Hero, Closing | Tombol di hero dan di closing: ada/tidak ada dan teksnya TIDAK tercatat di kedua sumber | Tidak ada tombol di hero maupun closing — hanya "Get started" di header | Observasi ulang homepage dan catat tombol hero/closing (ada/tidak, teks persis); tambahkan hanya bila terverifikasi ada | High |
| 5 | Homepage | Hero — tombol utama | KONFLIK SUMBER: catatan Tole (ekstraksi DOM) melaporkan "Get started for free"; Fase 0 (browser live) mencatat "Get started" | "Get started" (mengikuti Fase 0) | Observasi ulang header live dan tentukan label yang benar saat ini; kemungkinan label berubah atau berbeda antara header dan hero | High |
| 6 | Homepage | Trust bar | Strip logo customer live | 8 placeholder abu-abu netral + penanda — tanpa nama perusahaan | Observasi ulang trust bar dan catat nama perusahaan / logo yang tampil; ganti placeholder dengan wordmark teks | High |
| 7 | Homepage | Pillar 1 | Code sample dengan baris kode nyata | Penanda — isi baris kode tidak dibangun | Observasi ulang section dan salin baris kode verbatim, lalu ganti penanda | Medium |
| 8 | Homepage | Pillar 2 | Demo panel comment thread + notification feed dengan teks nyata | Penanda — isi komentar/notifikasi tidak dibangun | Observasi ulang section dan salin teks komentar/notifikasi verbatim, lalu ganti penanda | Medium |
| 9 | Homepage | Pillar 3 | Kartu SDK/API (Presence, Storage, Comments, Notifications, AI Copilots) dengan deskripsi | Daftar nama produk saja, tanpa deskripsi | Observasi ulang dan catat deskripsi tiap kartu (bila ada); tambahkan hanya yang terverifikasi | Medium |
| 10 | Homepage | Pillar 4 | Badge/angka reliabilitas (SOC 2, HIPAA — hanya dari generation prompt format lama Tole) | Hanya judul + copy; badge/angka TIDAK dibangun | Verifikasi apakah badge/angka itu benar-benar ada di live site; bila ada, catat dan bangun; bila tidak, tetap tidak dibangun | Medium |
| 11 | Homepage | Quote | Quote Theo Nash (teks + atribusi terverifikasi) — POSISI di halaman tidak tercatat | Ditempatkan setelah pillar, sebelum pricing teaser/closing (sintesis) | Verifikasi posisi persis quote di live site; pindahkan bila salah tempat | Medium |
| 12 | Homepage | Pricing teaser | Pricing teaser dilaporkan ada (teks, harga, posisi tidak tercatat) | Penanda saja | Observasi ulang homepage dan catat teks + harga + posisi teaser; ganti penanda | Medium |
| 13 | /pricing | Halaman pricing | Urutan plan, label tombol tiap plan, teks penjelas lain | Empat kartu plan dengan detail tercatat saja; tanpa tombol, tanpa teks penjelas tambahan | Observasi ulang /pricing dan catat urutan plan, label tombol, dan teks penjelas; lengkapi | Medium |
| 14 | /about | Halaman about | Isi setelah paragraf pertama | Hanya H1 + paragraf pertama + penanda | Observasi ulang /about dan salin isinya verbatim; lengkapi | Medium |
| 15 | Semua halaman | Header | Dropdown Products / Solutions / Resources / Company (isi tidak tercatat) | Tautan polos href="#" tanpa dropdown | Observasi ulang nav dan catat isi tiap dropdown + URL tiap item; bangun dropdown-nya | Medium |
| 16 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#000000, #6cefce, dst.) dan nama font (Alpine Grotesk, Codeline Mono) dari ANALISIS PIHAK KETIGA, bukan dari ClearLedger North/stylesheet | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 17 | Homepage | Hero — headline | Headline hero (level heading dan apakah hook adalah H1 atau section terpisah, tidak terverifikasi) | Teks hook dipakai sekali sebagai h1 hero | Verifikasi level heading hero di live site; sesuaikan bila bukan h1 | Low |
| 18 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk, plan 4→2→1) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 20 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark ClearLedger North, enam tautan (Products, Solutions, Resources, Pricing, Changelog, Company), "Sign in" + tombol putih "Get started" (mengikuti Fase 0, bukan "Get started for free" dari catatan Tole).
- Hero: hook verbatim "Unlock the secret sauce behind world-class products. In just a few lines of code." + subhead verbatim Fase 0 "Build realtime features in days—not months. Storage, presence, comments, and AI Agents powered by the only platform built for agents and humans to share state."
- Trust bar: label verbatim "Trusted by leading engineering, product, and design teams".
- Pillar 1–4: judul + copy lengkap verbatim, termasuk penekanan (concurrency becomes the problem / updates stay consistent; agentic experiences users want to return to; the best developer experience / React pre-built components / SDKs; battle-tested platform).
- Pillar 3: nama produk Presence, Storage, Comments, Notifications, AI Copilots.
- Quote: teks + atribusi lengkap verbatim (Theo Nash, Co-founder & CTO at Pattern Forge).
- Closing: "Turn your product into the space where people and AI collaborate".
- /pricing: H1 "Pricing", "Start free. Upgrade as you scale.", keempat plan + detail + tarif metered + baris full-platform.
- /about: H1 "About", "ClearLedger North helps teams build collaborative products."
- Footer: tiga kolom PRODUCTS / RESOURCES / COMPANY dengan semua label tautan dalam urutan Fase 0.
- Tema hitam/gelap default; tidak ada toggle terang/gelap; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, login di landing publik.
- Perbaikan audit format lama Tole (tambah footnote watermark free-plan, tambah baris framing harga "you only pay for what you use", tambah hero CTA, "perbaiki" kontras teks muted, tambah alt text logo) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
21. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
22. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 20 (nama kursor, teks status demo, tombol hero/closing, konflik label tombol, logo strip, code sample, comment thread, deskripsi kartu SDK, badge reliabilitas, posisi quote, pricing teaser, detail /pricing, isi /about, isi dropdown nav, level heading hero, layout tablet/mobile, loader).

## Batasan yang jujur
- Demo multiplayer live TIDAK BISA direplikasi 1:1 dari file statis — tidak ada sesi multiplayer, sinkronisasi realtime, atau kursor pengguna lain yang nyata di replika; yang dibangun adalah tampilan statis dengan nama kursor placeholder (item 1–2).
- Isi di balik login/paywall: aplikasi ClearLedger North di balik "Sign in" / "Get started" — isi tidak teramati, tidak dibangun; hanya tampilan luar (tautan header) yang direplikasi.
- Data live: nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026 (harga pricing dari pencarian halaman live 22 Nov 2026).
- Foto/gambar berhak cipta (product screenshot, logo customer) tidak disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in, dan mencatatnya sebagai perbedaan (item 1, 6).
- Hex dan nama font adalah third-party reported (Emblema Notes, Referio) — bukan nilai dari ClearLedger North atau stylesheet, dan dicatat sebagai perbedaan (item 16), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 18), bukan ditebak.
