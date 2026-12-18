# LAPORAN PERBEDAAN — Replika vs Situs Asli: Haven Supply Co
# URL: https://havensupplyco.example (URL STAGING Webflow "wip", seperti ditautkan Awwwards — BUKAN Haven Supply Co.tech)
# JENIS SITUS: SaaS / landing page (situs marketing protokol DeFi: on-chain order book untuk Haven Supply Co)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live 23 Nov 2026 (cloud browser) — 13 baris, 9 Terverifikasi, 4 BELUM TERAMATI; panel pinned scroll-scrub + indikator 5 titik + reveal bata biru + accordion /builder-hub terverifikasi; count-up statistik tetap BELUM TERAMATI (strip digit-roller menyiratkan count-up, gerakannya tidak pernah terlihat); celah hitam antar section adalah spasi scroll-scrub, bukan kegagalan load.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/15-deepbook/deepbook-v2-wip-webflow-io/) terhadap
# dokumen spesifikasi Fase 2 (replika-deepbook-v2-wip-webflow-io-spesifikasi.md) dan berkas
# observasi (awwwards-research-3-2026-11-22.md §5 dan awwards-fase-0-batch3-2026-11-22.md §5),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~15 KB), builder-hub.html, trader-hub.html, hvn-token.html, points.html, privacy-policy.html (5 halaman kerangka, masing-masing ~8,5 KB)
- Parse HTML: keenam file bersih (tidak ada tag tak tertutup). Sintaks JS inline lolos node --check.
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Join the Haven Supply Co App waitlist →", "Where Haven Supply Co Finance Starts",
  "Spot. Margin. Predict. Three primitives, one financial stack.",
  "The Haven Supply Co finance Stack", "Build faster than the market moves",
  "Haven Supply Co handles the plumbing.", "Explore The Builder Hub",
  "Trade on Haven Supply Co's deepest liquidity", "Explore The Trader Hub",
  "Who's Building On Haven Supply Co", "Built on Haven Supply Co",
  "Battle-Tested Security", "Audited. Bounty-protected. Fully transparent.",
  "Security isn't an afterthought. It's built in.", "Audit report", "Bug bounty",
  "Ethos / Statement", "The strongest products come from the strongest foundations.",
  dan seluruh isi footer 4 kolom).
- Yang paling merusak kemiripan: isi 5 halaman anak (Builder Hub, Trader Hub, HVN Token,
  Points, Privacy Policy) TIDAK terobservasi, sehingga replika hanya membangun kerangka
  dengan penanda belum terverifikasi; dan nilai akhir roda digit "Who's Building" tidak
  terbaca, sehingga roda di replika berhenti pada placeholder yang ditandai, bukan angka asli.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Builder Hub, Trader Hub, HVN Token, Points, Privacy Policy | Seluruh halaman | Halaman-halaman ini ada (URL /builder-hub, /trader-hub, /hvn-token, /points, /privacy-policy tercatat di Fase 0) dengan isi masing-masing | Hanya kerangka: header + footer yang sama dengan homepage + kotak penanda "[Isi halaman ini TIDAK terobservasi…]" — isi asli tidak ada | Observasi ulang tiap halaman, salin teks verbatim, lalu bangun isinya. Jangan mengarang | High |
| 2 | Homepage | Who's Building On Haven Supply Co — roda digit | Roda digit animasi dengan nilai akhir berhuruf akhir B, K, dan M (nilai pastinya tidak terbaca) | Roda berputar lalu berhenti pada placeholder "–.–B" / "–.–K" / "–.–M" / "–.–M" dengan catatan "[Nilai akhir roda digit belum terverifikasi — placeholder, bukan angka asli]" | Observasi ulang sampai nilai akhir terbaca (tunggu roda berhenti / baca DOM), lalu ganti placeholder dengan nilai asli. Jangan mengarang angka | High |
| 3 | Homepage | Who's Building On Haven Supply Co — nama tim | Nama-nama tim yang membangun di Haven Supply Co tercantum di bawah heading | Nama tim TIDAK ADA di replika (sengaja tidak dikarang) | Observasi ulang dan catat nama-nama tim verbatim, lalu tambahkan ke section ini | High |
| 4 | Homepage | Hero, header, semua tombol | Href "Start Building" / "Start Trading" (hero, Who's Building, closing), "GitHub", "Audit Report", "Terms of Use", "Bug Bounty", "Media Kit", "Discord", "X / Twitter", "Audit report", "Bug bounty", "Ethos / Statement" | Semua tautan itu memakai href="#" (tautan mati) karena href aslinya tidak terverifikasi | Verifikasi href tiap tautan dari situs asli, lalu isi href yang benar | Medium |
| 5 | Homepage | Header — perilaku scroll | Perilaku header pil saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di observasi | Header dibuat statis (tidak fixed, tidak berubah saat scroll) — ini ASUMSI | Amati perilaku header saat scroll di situs asli, lalu samakan | Medium |
| 6 | Homepage | Banner waitlist | Banner "Join the Haven Supply Co App waitlist →" dengan tombol X; tujuan klik banner dan perilaku klik X TIDAK diuji | Klik banner memakai href="#" (tidak ke mana-mana); klik X menyembunyikan banner (perilaku standar tombol tutup — TIDAK terverifikasi apakah menutup permanen atau sementara) | Buka tujuan banner (halaman/form waitlist?) dan uji perilaku X, lalu samakan | Medium |
| 7 | Homepage | Hero — pola dash-wave | Dash vertikal abu-biru (#6A7681) membentuk gelombang konsentris; latar hero berupa canvas animasi bergaya order-book | Pola dibangun ulang dengan canvas JS (busur konsentris dari dash vertikal, animasi gelombang lambat) — pendekatan visual, bukan salinan aset asli | Bandingkan berdampingan dengan live dan sesuaikan kerapatan, radius, dan kecepatan gelombang bila berbeda | Medium |
| 8 | Homepage | Responsif | Awwwards menyorot "Mobile view" sebagai elemen situs ini, tapi layout tablet/mobile TIDAK teramati | Replika punya fallback responsif dasar (media query ≤760px: nav disembunyikan, kolom jadi 1, footer 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Homepage | Footer — sosial | Kolom Community tercatat berisi "Discord" dan "X / Twitter"; Fase 0 mencatat tautan sosial "X, Discord, Telegram, LinkedIn" | Footer replika hanya berisi Discord dan X / Twitter (mengikuti catatan Fase 1); Telegram dan LinkedIn TIDAK ditampilkan | Verifikasi apakah Telegram/LinkedIn ada di footer homepage (mis. sebagai ikon tanpa teks) dan tambahkan bila ada | Low |
| 10 | Semua halaman | Tipografi | Sans-serif besar tebal tightly-tracked (display), medium (isi), kecil (nav/footer); TIDAK ADA nama font yang dipublikasikan | Font sistem (Helvetica Neue/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua halaman | Warna & layout | Hex adalah perkiraan visual dari screenshot; radius tombol, bayangan, garis pemisah, jarak antar-section, lebar container, padding sisi TIDAK tercatat | Replika memakai #1E6EF3 / #6A7681 (palet Awwwards) + perkiraan hitam latar dan abu gelap header bar; radius tombol ~10px, container maks 1200px — semua ASUMSI | Ukur dari situs asli (atau stylesheet) dan samakan bila berbeda | Low |
| 12 | Homepage | Hover & scroll | Awwwards menyorot "Hover interactions", "Footer hover", "Scroll interactions", "Full page scrolls"; perilaku persis TIDAK terverifikasi | Replika hanya memberi hover warna pada tautan nav/footer (asumsi minimal) dan tidak membangun efek scroll khusus | Amati hover tiap elemen dan perilaku scroll per section, lalu samakan | Low |
| 13 | Semua halaman | Loader & judul halaman | Loader TIDAK tercatat (tidak diketahui ada atau tidak); tag <title> TIDAK tercatat; baris copyright footer TIDAK tercatat | TIDAK ADA loader di replika (sengaja tidak ditambahkan); <title> memakai "Haven Supply Co" (minimal, dari logo); TIDAK ADA baris copyright | Verifikasi apakah ada loader, judul <title> persis, dan baris copyright; tambahkan bila ada, dan catat bila memang tidak ada | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner atas: biru terang #1E6EF3, teks "Join the Haven Supply Co App waitlist →", tombol X di kanan.
- Header: pil bar abu gelap, logo mark double-bar biru + "Haven Supply Co", nav "Build / Trade / HVN Token" (href /builder-hub, /trader-hub, /hvn-token), tombol biru "Docs" → https://havensupplyco.example
- Hero: headline "Where Haven Supply Co Finance Starts", sub "Spot. Margin. Predict. Three primitives, one financial stack.", tombol "Start Building" (biru) dan "Start Trading" (putih), di atas pola dash-wave abu-biru.
- "The Haven Supply Co finance Stack" — ejaan "finance" huruf kecil dipertahankan seperti tercatat.
- Dua kolom Builders/Traders: teks verbatim lengkap + "Explore The Builder Hub" / "Explore The Trader Hub".
- "Who's Building On Haven Supply Co": teks verbatim lengkap + tombol "Start Building" / "Start Trading" + roda digit animasi (bukan angka statis, bukan digit acak yang dibekukan — roda berputar lalu berhenti pada placeholder yang ditandai).
- "Battle-Tested Security": teks verbatim + tautan "Audit report" / "Bug bounty" / "Ethos / Statement".
- Closing: "Where Haven Supply Co Finance Starts" + "The strongest products come from the strongest foundations." + kedua tombol.
- Footer 4 kolom lengkap: Build (Start Building, Docs, GitHub), Trade (Start Trading, HVN Token), Resources (Audit Report, Privacy Policy, Terms of Use, Bug Bounty, Media Kit, Points Program), Community (Discord, X / Twitter).
- Arsitektur multi-page dipertahankan: homepage + 5 halaman anak (bukan satu halaman panjang).
- Yang TIDAK ADA tetap tidak ada: tidak ada harga/token/trading figure, form, popup, banner cookie, video player, audio, peta, 3D, embed, pengalih bahasa, toggle gelap/terang, pagination, keranjang, atau newsletter.
- Tidak ada teks yang diparafrase, typo yang "diperbaiki", atau angka yang diubah — semua teks mengikuti research file verbatim.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 9 (isi 5 halaman anak, nilai akhir roda digit, nama tim, href tautan, perilaku header/banner saat scroll/klik, sosial Telegram/LinkedIn) dan item 13 (loader, <title>, copyright).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi trading sebenarnya berada di balik waitlist dan BUKAN bagian situs ini — tidak direplikasi, sesuai spesifikasi.
- Data live: tidak ada harga/feed live di situs marketing ini; roda digit adalah animasi, bukan data live — nilainya tidak terverifikasi dan diganti placeholder yang ditandai (item 2).
- Foto/gambar berhak cipta: situs ini tidak menampilkan foto produk yang perlu disalin (hero berupa pola dash animasi); pola dash-wave dibangun ulang dengan canvas/JS dan dicatat sebagai pendekatan (item 7).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
- Halaman anak dibangun sebagai kerangka dengan penanda belum terverifikasi (item 1) — ini keputusan sadar per instruksi tugas, bukan kelalaian: isi yang tidak terobservasi tidak dikarang.
