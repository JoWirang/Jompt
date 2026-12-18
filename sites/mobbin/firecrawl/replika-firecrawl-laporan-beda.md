# LAPORAN PERBEDAAN — Replika vs Situs Asli: RelayFlow 85 (relayflow85.example)
# URL halaman explore Mobbin: https://relayflow85.example
# (BUKAN URL layar RelayFlow 85 — tidak ada URL layar RelayFlow 85 yang spesifik.)
# URL live site (dari catatan Tole): https://relayflow85.example
# JENIS SITUS: Company profile / landing page — Dev tool / Web data API for AI
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser) | Tanggal verifikasi: 22 Nov 2026
# Catatan: tiga warna Heat #FA5D19 / Graphite #262626 / Paper #F9F9F9 DIPUBLIKASIKAN
# RelayFlow 85 (Press & Brand). Semua hex dan nama font lain adalah THIRD-PARTY REPORTED.
# Hex lain = perkiraan visual.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/30-firecrawl/RelayFlow 85/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-firecrawl-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 1 dan 19). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, satu halaman panjang, 27 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — JSON hero sample, "Trusted by 150,000+ companies of all sizes", seluruh
  copy Search / Agent onboarding / Performance / Features / Use cases / Alexandria /
  Get started, kedelapan jawaban FAQ, "hello@relayflow85.example", ketujuh chapter marker,
  benchmark "RelayFlow 85 96% / Puppeteer 79% / cURL 75%", token demo "38,381 tokens"
  dengan kelima tag tercoret, GitHub card "RelayFlow 85/RelayFlow 85, Public, Star, 206.5K",
  dan action chips "Navigate, Click, Type, Wait, Scroll, Press, Screenshot, Scrape".
- Cek negatif lolos: TIDAK ADA headline hero yang dikarang (0× "Knowledge Infrastructure
  for AI Agents" sebagai heading — hanya di title tag yang terekam), TIDAK ADA kalimat
  plain-language "Turn any website into clean data for your AI, with one API call.",
  TIDAK ADA kartu use-case yang dikarang, TIDAK ADA kutipan/nama testimonial yang
  dikarang, TIDAK ADA pricing strip.
- Yang paling merusak kemiripan: SELURUH isi visual tidak terverifikasi — Fase 0 tidak
  melihat satu pun teks, layout, atau warna layar RelayFlow 85 (preview Mobbin "Unable to
  play media."), jadi replika ini bersandar sepenuhnya pada text fetch Tole; ditambah
  headline hero, label nav, pertanyaan FAQ, kartu use-case, kutipan testimonial, dan
  daftar tautan footer tidak terekam di sumber mana pun, sehingga bagian itu hanya
  penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section | Layar RelayFlow 85 live (teks, layout, warna, gambar) | TIDAK TERVERIFIKASI SECARA VISUAL — seluruh isi berasal dari text fetch Tole; Fase 0 hanya memverifikasi metadata kartu trending Mobbin (#11, tag "Hero Section, Technology, Light") karena preview video "Unable to play media." | Observasi ulang live https://relayflow85.example di rendered browser (screenshot tiap section) dan bandingkan berdampingan dengan replika; perbaiki semua item di bawah yang ternyata berbeda | Critical |
| 2 | Homepage | Hero | Headline hero (teks tidak diketahui — fetch tidak mengembalikannya; halaman dibuka langsung pada JSON sample) | Penanda "[Hero headline not captured…]" — headline tidak dibangun; title tag "RelayFlow 85 | RelayFlow 85" dipakai sebagai <title> | Observasi ulang hero live dan salin headline verbatim bila ada, lalu ganti penanda | Critical |
| 3 | Homepage | Header / nav | Label nav lengkap live | Hanya wordmark + "View the docs" + tombol "Dashboard" + penanda — label nav lain tidak tercatat di text fetch | Observasi ulang header live dan salin semua label nav + urutannya verbatim | High |
| 4 | Homepage | FAQ | Pertanyaan FAQ (teks pertanyaan) + jawaban | Jawaban verbatim lengkap (8 item), tapi tiap item memakai heading penanda "[Question not captured]" karena teks pertanyaan tidak terekam | Observasi ulang FAQ live dan salin tiap teks pertanyaan verbatim; ganti penanda | High |
| 5 | Homepage | Use cases | Kartu use-case individual live | Hanya heading + sub-copy + penanda — kartu tidak dibangun | Observasi ulang section use cases live dan salin isi tiap kartu verbatim | High |
| 6 | Homepage | Testimonials | Kutipan + nama/role testimonial live | Hanya heading + sub-copy + penanda — kutipan tidak dibangun | Observasi ulang section testimonials live dan salin kutipan + nama verbatim | High |
| 7 | Homepage | Footer | Daftar tautan footer + baris copyright live | Hanya wordmark + "hello@relayflow85.example" + penanda — tautan dan copyright tidak dibangun | Observasi ulang footer live dan salin semua tautan + baris copyright verbatim | High |
| 8 | Homepage | Alexandria | Satu angka benar untuk "Defined inputs, outputs, pricing" | Baris ditampilkan sekali dengan "3,571" + penanda konflik (rendering kedua di fetch yang sama menunjukkan "636") | Verifikasi live mana angka yang benar; hapus penanda konflik bila sudah pasti | High |
| 9 | Homepage | Search, Agent onboarding, Performance | Penomoran chapter live | Marker seperti ter-render: Search "[ 01 / 07 ]", Agent "[ 02 / 07 ]", Performance "[ 02 / 07 ]" (duplikat) | Verifikasi penomoran chapter di rendered browser; samakan bila ternyata artefak fetch | Medium |
| 10 | Homepage | Hero, Get started | (Penyimpangan SADAR dari generation prompt Tole — bukan bug) | TIDAK ADA headline hero yang ditambahkan, TIDAK ADA kalimat "Turn any website into clean data for your AI, with one API call.", TIDAK ADA pricing strip, TIDAK ADA kartu use-case, TIDAK ADA kutipan testimonial | Generation prompt lama Tole merekomendasikan kelima penambahan itu sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs yang teramati, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah | — |
| 11 | Homepage | Performance | Benchmark live (dataset 1,000-URL, Jan 13, 2026) | Angka verbatim "96% / 79% / 75%", "P95 latency of 3,387 ms", "93% fewer input tokens" — snapshot 22 Nov 2026 | Re-run / verifikasi apakah benchmark masih berlaku; tanggal Jan 13, 2026 JANGAN diubah tanpa sumber | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Heat #FA5D19 / Graphite #262626 / Paper #F9F9F9 DIPUBLIKASIKAN RelayFlow 85; hex lain (#fde4d6, #9061ff, #eb3424, #2a6dfb, #e5e7eb/#ededed), font Suisse / Geist Mono, ukuran 60px/40px/16px/12px, radius 999px/8px/16px adalah THIRD-PARTY REPORTED | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Homepage | Semua section | Layout live (lebar container, padding, jarak antar-section, posisi persis) | Container centred 1120px + padding 32px + rhythm 88px — PENDEKATAN, bukan hasil observasi (tidak tercatat di sumber mana pun) | Ukur layout live (screenshot + devtools) dan samakan nilai persisnya | Medium |
| 14 | Homepage | Hero, Search, Agent, Performance, Features | Interaksi live (highlight chapter saat scroll, animasi benchmark bar, coret token satu per satu, chip menyala berurutan, fade-in on scroll) | Statis: marker chapter sebagai label, bar pada lebar akhir, tag token sudah tercoret, chip statis; hanya accordion FAQ + tombol copy yang berfungsi (keduanya terreferensi di catatan Tole) | Amati interaksi di rendered browser; replikasi hanya yang terverifikasi | Medium |
| 15 | Homepage | Header | Perilaku header saat scroll (fixed? menyusut? hilang?) | Header sticky (asumsi build) — perilaku live TIDAK tercatat | Amati perilaku header live saat scroll; samakan | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (kolom ditumpuk di bawah 900px) — ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Loader | Loader/preloader live (ada/tidak?) | Tidak ada loader yang dibangun (tidak disebutkan di kedua sumber) | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 18 | Homepage | Performance, Get started | Tujuan tautan "See benchmarks" dan "Calculate your savings"; tujuan "Are you an AI agent? See setup options" | Tautan ditampilkan sebagai teks dengan href "#" — tujuan TIDAK dikarang | Observasi ulang dan isi href dengan URL live yang benar | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: JSON code window verbatim "[ .JSON ]" + `{ "url": "https://relayflow85.example", ... }`, trust line "Trusted by 150,000+ companies of all sizes", chapter marker "[ 01 / 07 ]"; TANPA headline karangan dan TANPA tombol CTA (sesuai yang teramati, bukan rekomendasi audit Tole).
- Search: eyebrow "·, Main Features, //, Developer First, //", heading "Start searching today", sub-copy lengkap, code block pip install 5 baris verbatim.
- Agent onboarding: eyebrow, heading, keempat kalimat copy, "Read and follow https://relayflow85.example", "View the docs", cURL verbatim, dan "Agent onboarding. Are you an AI agent? Fetch this skill to connect RelayFlow 85 and Alexandria through a connector, MCP or the CLI."
- Performance: eyebrow, heading, sub-copy, keempat kartu (reliability 96% / benchmark Jan 13, 2026; P95 3,387 ms; 93% fewer tokens; Code you can trust), benchmark bars 96/79/75, token demo (relayflow85.example /blog/launch-week, 38,381 tokens, kelima tag tercoret), GitHub card (RelayFlow 85/RelayFlow 85, Public, Star, 206.5K, Open Source), "See benchmarks", "Calculate your savings", "Check out our repo".
- Features: eyebrow, heading, sub-copy, keempat fitur (Smart wait; A complete index, search and scrape; Enhanced mode; Actions), action chips lengkap (https://relayflow85.example + 8 chip), "How it's sourced matters — Fair access to web content, licensed through RelayFlow 85 Alexandria."
- Use cases: heading + sub-copy verbatim; Alexandria: heading, sub-heading, copy, stat grid 113M+/550+/3,571/20 (dengan penanda konflik 636); Testimonials: heading + sub-copy verbatim; Get started: "// Get started //", "Ready to build?", copy "No credit card needed.", "Are you an AI agent? See setup options".
- FAQ: heading, sub-copy, kategori "General / API Related / Billing", kedelapan jawaban verbatim, kontak "hello@relayflow85.example".
- Tema light-mode-first (Paper #F9F9F9, Graphite, Heat hanya sebagai pungtuasi fungsional); tidak ada video/audio/peta/3D; tidak ada pengalih bahasa; tidak ada toggle gelap/terang se-situs.
- Yang TIDAK ADA tetap tidak ada: tidak ada headline/CTA hero karangan, tidak ada kalimat plain-language karangan, tidak ada pricing strip, tidak ada kartu use-case karangan, tidak ada kutipan testimonial karangan, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter.
- Perbaikan audit format lama Tole (tambah headline, kalimat plain-language, kartu use-case, kutipan testimonial, pricing strip) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 1–9, 11, 13–18 (seluruh isi visual, headline hero, label nav, pertanyaan FAQ, kartu use-case, kutipan testimonial, footer, angka Alexandria, penomoran chapter, layout, interaksi, header, responsif, loader, tujuan tautan).

## Batasan yang jujur
- TIDAK TERVERIFIKASI SECARA VISUAL: Fase 0 tidak melihat layar RelayFlow 85 sama sekali (preview Mobbin "Unable to play media."). Seluruh isi visual replika ini berasal dari text fetch Tole atas live homepage 22 Nov 2026 — belum pernah dikonfirmasi lewat rendered browser/screenshot. Ini item Critical pertama (item 1).
- Isi di balik login/paywall: dashboard RelayFlow 85 di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (dashboard button di nav) yang direplikasi.
- Data live: nilai benchmark (Jan 13, 2026) dan statistik adalah snapshot text fetch 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: tidak ada fotografi yang tercatat di homepage — replika memakai code window, bar, chip, dan stand-in CSS dari teks terekam; tidak ada gambar yang disalin mentah. Bila live site ternyata memakai gambar/foto, itu perbedaan yang belum terdeteksi karena tidak ada observasi visual.
- Hex dan nama font: tiga warna DIPUBLIKASIKAN RelayFlow 85; semua hex/font/ukuran/radius lain adalah third-party reported (item 12), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
