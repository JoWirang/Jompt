# LAPORAN PERBEDAAN — Replika vs Situs Asli: RelayFlow Systems
# URL: https://relayflowsystems.example
# JENIS SITUS: SaaS / web app / dashboard — billing platform untuk perusahaan AI (landing page produk)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 7 (5 Terverifikasi, 6 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/13-polar/relayflow-systems/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-relayflow-systems-spesifikasi.md) dan berkas observasi
# (landbook-research-2-2026-11-22.md bagian "## 3. RelayFlow Systems" dan
# landbook-fase-0-batch2-2026-11-22.md bagian "## 3. RelayFlow Systems"), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: relayflow-systems/index.html (homepage saja, self-contained).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Billing platform for the intelligence era.",
  "Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software.",
  "Start free. Pay as you grow.", "© 2025 RelayFlow Systems Software Inc.",
  "5% + 50¢ per transaction", "$20 /mo", "3.8% + 40¢ per transaction",
  "$100 /mo", "3.6% + 35¢ per transaction", "$400 /mo", "3.4% + 30¢ per transaction",
  "Free for 12 months", "99.99% uptime", "150+ countries", "135+ currencies",
  "40+ payment methods", "$1,000,000 / $1,000,000 / $1,000,000",
  "RelayFlow Systems is the easiest way to monetize AI agents.").
- Yang paling merusak kemiripan: halaman fitur (10 halaman), 10 bab field guide, dan
  Docs TIDAK dibangun karena isinya tidak tercatat dalam observasi; deskripsi kartu
  fitur, isi testimoni lengkap, dan tautan footer tidak tercatat sehingga tidak bisa
  direplikasi tanpa mengarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman fitur | Usage Billing, Subscriptions, Merchant of Record, Seats, Credits, Benefits, Trials, Discounts, Cost Insights, Finance | 10 halaman fitur dengan isi masing-masing (nama halaman tercatat di Fase 0) | TIDAK DIBANGUN — hanya namanya tercatat di spesifikasi §12 | Observasi ulang tiap halaman fitur, salin isinya verbatim, lalu bangun tiap halaman | High |
| 2 | Field guide | 10 bab: Billing as code, Events, Meters, Local-first, Identities, Guardrails, Simulations, Credits, Entitlements, Bring your own PSP | 10 bab dengan isi masing-masing (nama bab tercatat di Fase 0) | TIDAK DIBANGUN — hanya namanya tercatat di spesifikasi §12 | Observasi ulang tiap bab, salin isinya verbatim, lalu bangun | High |
| 3 | Docs | Docs | Halaman dokumentasi (tautan ada di header/footer) | TIDAK DIBANGUN — isinya tidak tercatat | Observasi ulang Docs, salin strukturnya, lalu bangun | High |
| 4 | Homepage | Testimonials | Kutipan testimoni lengkap dengan nama/jabatan pemberi testimoni | Hanya satu kutipan yang tercatat ("RelayFlow Systems is the easiest way to monetize AI agents.") yang ditampilkan, dengan penanda bahwa sisanya tidak tercatat | Observasi ulang section testimoni, salin tiap kutipan + nama/jabatan verbatim, lalu lengkapi | High |
| 5 | Homepage | Features grid | Enam kartu (Checkout, Subscriptions, Meters, Taxes, Global payments, Analytics) dengan deskripsi masing-masing | Hanya judul keenam kartu; deskripsi tidak ada karena tidak tercatat | Observasi ulang tiap kartu, salin deskripsinya verbatim, lalu tambahkan | High |
| 6 | Homepage | Pricing | Empat tier + Startup dengan fitur per tier, tombol per tier, catatan kaki | Hanya nama tier, harga, dan tarif per transaksi + Startup; fitur/tombol/catatan kaki tidak ada karena tidak tercatat | Observasi ulang tabel pricing, salin fitur/tombol/catatan kaki verbatim, lalu lengkapi | Medium |
| 7 | Homepage | Footer | Kolom Products, Company, Resources, Legal (research) / Features, Resources, Company, Support (Fase 0) dengan tautan individual + social icons | Hanya nama kolom (menurut research file) + copyright; tautan individual tidak ada karena tidak tercatat verbatim | Observasi ulang footer, salin tiap tautan + tujuan sosial verbatim, lalu lengkapi; selesaikan juga konflik kolom research vs Fase 0 | Medium |
| 8 | Homepage | Header | Menu header (konflik: research — Products, Customers, Pricing, Docs, Company, Log in, "Create account"; Fase 0 — Features (dropdown), Docs, Blog, Company, Sign in, Get Started) | Memakai versi research file; versi Fase 0 dicatat sebagai konflik di spesifikasi §2/§12 | Observasi ulang header situs live, tentukan menu yang benar (termasuk apakah ada dropdown Features dan isinya), lalu samakan | Medium |
| 9 | Homepage | Hero — kartu dashboard + chart | Kartu "Dashboard" + gambar chart/grafik lebar (gambar masih loading/"pending" saat observasi, isinya tidak terverifikasi) | Kartu dashboard berisi "$1,000,000 / $1,000,000 / $1,000,000" + tabel "Subscriptions" (Max, Pro, Team) seperti tercatat; chart diganti panel grafik garis/batang abu-abu sederhana | Observasi ulang sampai chart termuat, catat isi/label grafiknya, lalu ganti pengganti dengan yang sesuai | Medium |
| 10 | Homepage | Logo row | Logo Opalis, Corebrane, Vertexa, Basewell, Prismic Labs, LinkChain, Emberscan, Lineward, Raymark, Drawboard, Notewell, Zipline Apps (komponen disebut "logo marquee" di research) | Logo ditampilkan sebagai teks wordmark dalam baris statis (logo asli tidak disalin mentah) | Verifikasi apakah logo row bergerak (marquee) atau statis; bila bergerak, bangun sebagai marquee; bila logo asli tersedia berlisensi, pakai logo aslinya | Medium |
| 11 | Homepage | "Built for scale." | Teks "Global scale, reliability, and security — now available for everyone." (research) vs headline the gallery "RelayFlow Systems's global scale, reliability, and security — now available for everyone." | Memakai bentuk research file | Observasi ulang dan samakan dengan bentuk yang benar di situs live | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu menyusut, grid melipat) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Grotesque sans (tanpa nama font yang dipublikasikan); palet grayscale the gallery #131313, #767676, #343434, #525252, #9A9A9A, #BBBBBB, #D7D7D7 (perkiraan visual) | Font sistem (neutral sans/neutral sans + sans-serif) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "RelayFlow Systems", menu Products, Customers, Pricing, Docs, Company, "Log in", tombol hitam "Create account" (versi research file).
- Hero: semua teks verbatim ("Billing platform for the intelligence era.", "Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software.", tombol "Start building" / "Read the docs", "No credit card required") di atas latar putih.
- Kartu dashboard: label "Dashboard", angka "$1,000,000 / $1,000,000 / $1,000,000", tabel "Subscriptions" dengan baris "Max, Pro, Team".
- Logo row: kedua belas nama logo, berurutan seperti tercatat.
- "Sell anything. Price it however you want." + "Subscriptions, Meters, One-time payments, Usage-based billing" + "Pricing that scales with you."
- Features grid: keenam judul kartu, tanpa deskripsi karangan.
- "Built for scale." + "Global scale, reliability, and security — now available for everyone." + stats "99.99% uptime", "150+ countries", "135+ currencies", "40+ payment methods".
- "Get paid anywhere." + "Accept payments from anywhere in the world."
- Pricing: "Pricing" / "Start free. Pay as you grow." + Starter Free "5% + 50¢ per transaction", Pro "$20 /mo" "3.8% + 40¢ per transaction", Growth "$100 /mo" "3.6% + 35¢ per transaction", Scale "$400 /mo" "3.4% + 30¢ per transaction", Startup "Free for 12 months" / "For early-stage startups." — angka dan harga tidak diubah.
- CTA: "The easiest path to revenue." + tombol "Start building" / "Talk to sales".
- Footer: hitam, kolom Products, Company, Resources, Legal, "© 2025 RelayFlow Systems Software Inc."
- Desain flat hitam-putih: tidak ada warna aksen apa pun yang ditambahkan.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form, popup, banner cookie, newsletter, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top" yang ditambahkan.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 (halaman fitur, field guide, Docs, testimoni lengkap, deskripsi fitur, detail pricing, tautan footer, menu header yang benar, isi chart, perilaku logo row, layout tablet/mobile).
16. Selesaikan konflik yang dicatat di spesifikasi §12: menu header (research vs Fase 0), kolom footer (research vs Fase 0), tema "Gelap by design" (Fase 0) vs hero putih (research), dan bentuk teks "Built for scale" (dengan/tanpa "RelayFlow Systems's").

## Batasan yang jujur
- Isi di balik login: dashboard billing (Sign in / Get Started) TIDAK dibangun — hanya kartu preview-nya di homepage yang direplikasi.
- Data live: harga pricing adalah snapshot saat observasi 22 Nov 2026, bukan live.
- Gambar/logo berhak cipta tidak disalin mentah — replika memakai teks wordmark dan pengganti grafik sederhana, dan mencatatnya sebagai perbedaan (item 9, 10).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Halaman fitur, field guide, dan Docs TIDAK dibangun di pass ini karena isinya tidak tercatat dalam observasi — membangunnya akan berarti mengarang, dan itu dilarang.
