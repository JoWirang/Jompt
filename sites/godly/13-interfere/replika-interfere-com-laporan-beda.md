# LAPORAN PERBEDAAN — Replika vs Situs Asli: VantageGrid Plus
# URL: https://vantagegridplus.example
# JENIS SITUS: SaaS / landing page (produk production-visibility)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 20 (3 gerakan terverifikasi, 6 belum/tidak terverifikasi — marquee logo, dropdown Product hover, tanpa preloader; blur reveal testimonial belum terkonfirmasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/13-vantagegridplus/vantagegridplus-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-vantagegridplus-com-spesifikasi.md) dan berkas observasi
# (design-prompts/gallery-research-2-2026-11-22.md §2 + gallery-fase-0-batch2-2026-11-22.md
# §13), termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 22.029 byte), for-engineers.html (7.089 byte), changelog.html (8.070 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Ship software that never breaks", subhead lengkap, "buildResetLink",
  "https://vantagegridplus.example", "https://vantagegridplus.example", "Investigating...",
  "Fixing the reset link issue", "Suggested fix", "View all code changes",
  "The issue appears resolved", "Trusted and funded by", "VantageGrid Plus finds issues in
  your app, understands what's happening, and owns resolution from first signal to
  fix.", "#87", "#120", "#65", "#108", "#95", "UNDER INVESTIGATION 2", "ACTIVE 3",
  "1,521", "2,122", "SOC 2 Type II", "GDPR", "NOV 12, 2026", "NOV 6, 2026",
  "OCT 26, 2026", "Copyright © 2026 VantageGrid Plus, Inc. All rights reserved.",
  "Notifications alt+T", "Skip to content"). Teks yang terpotong di catatan observasi
  tetap terpotong di replika (feature block (c) dan kutipan Corin Haldane, ketiga kutipan
  Changelog) — tidak dilengkapi.
- Yang paling merusak kemiripan: isi body halaman For Engineers tidak terekam sama
  sekali (halaman hanya berisi header/footer + judul), tab Detect/Triage/Resolve tidak
  bisa diverifikasi perilakunya, dan logo/wordmark "Trusted and funded by" diganti
  wordmark teks.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | For Engineers | Seluruh body halaman | Halaman peran "For Engineers" dengan isi body (tidak terekam dalam observasi ini) | Hanya header + footer + judul "For Engineers" + penanda "[Content of this page was not captured…]" — body kosong | Observasi ulang halaman For Engineers dan salin seluruh isinya verbatim, lalu bangun body-nya; jangan mengarang isi | Critical |
| 2 | Homepage | Hero — tab Detect/Triage/Resolve | Tab "Detect", "Triage", "Resolve" (perilaku pergantian tidak terverifikasi — tab tidak diklik saat observasi; konten tab Triage dan Resolve tidak terekam) | Tab tampil statis; "Detect" tampak aktif; klik tab tidak mengubah panel | Klik tiap tab di situs asli, catat konten tiap panel dan perilaku pergantiannya, lalu bangun sesuai hasil observasi | High |
| 3 | Homepage | "Trusted and funded by" | Logo/wordmark asli sembilan pendukung: Earthforge Ventures, Z Accelerator, a host, Bay Compute, Deepwell, Folders, Oracleo, DF, HB (bentuk tiap logo tidak tercatat satu per satu) | Wordmark teks biasa untuk kesembilan nama | Amati bentuk tiap logo (gambar vs teks, gaya) dan ganti wordmark teks dengan reproduksi/pengganti yang paling mirip | High |
| 4 | Homepage | Header — logo | Logo diamond-grid + "VantageGrid Plus" serif (desain grid berlian persis tidak tercatat) | SVG pendekatan: dua bujur sangkar berputar 45° | Amati geometri grid berlian persisnya dan samakan SVG-nya | Medium |
| 5 | Homepage | Feature (a) — kanban Inbox | Dua kolom "UNDER INVESTIGATION 2" dan "ACTIVE 3" dengan lima kartu isu; pembagian kartu per kolom TIDAK tercatat per kartu | Dua kartu pertama (#87, #120) di kolom UNDER INVESTIGATION, tiga kartu berikutnya (#65, #108, #95) di kolom ACTIVE — pembacaan urutan catatan, bukan fakta terverifikasi per kartu | Verifikasi di situs asli kartu mana yang ada di kolom mana, lalu perbaiki penempatan bila berbeda | Medium |
| 6 | Homepage | Feature (a) — kanban Inbox | Titik-titik kecil berwarna (biru, hijau, oranye) di daftar isu; warna per kartu tidak tercatat | Titik diberi warna bergiliran biru/hijau/oranye per kartu — asumsi, bukan hasil observasi | Amati warna titik tiap kartu dan samakan | Medium |
| 7 | Homepage | Hero — panel produk | Panel code-diff gelap dengan status "Investigating...", judul, diff, "Suggested fix", "View all code changes", "The issue appears resolved"; susunan persis elemen di dalam panel tidak tercatat selengkapnya | Susunan mengikuti urutan penyebutan dalam catatan observasi (status + judul di atas, diff di tengah, "Suggested fix" + tautan + status resolved di bawah) | Amati susunan persis panel di situs asli dan samakan bila berbeda | Medium |
| 8 | Homepage | Header — dropdown Resources/Company | Tombol dropdown "Resources" dan "Company" (isi dropdown tidak tercatat; perilaku buka/tutup tidak diuji) | Tombol tanpa panel dropdown; klik tidak melakukan apa pun | Buka kedua dropdown di situs asli, catat isinya, lalu bangun panelnya | Medium |
| 9 | Homepage | Footer | Catatan trademark (isi teks tidak tercatat); region "Notifications alt+T" (posisi persis tidak tercatat) | Penanda "[Trademark note — text not recorded in observation]" di baris bawah footer; "Notifications alt+T" sebagai chip di kanan baris bawah | Catat isi teks trademark dan posisi persis region notifikasi, lalu samakan | Medium |
| 10 | Homepage | Feature (c) + Changelog | Teks feature block (c) terpotong ("…and tracking"), kutipan Corin Haldane terpotong ("…VantageGrid Plus gives your team"), ketiga kutipan Changelog terpotong dengan "…" | Teks tetap terpotong persis seperti catatan, dengan penanda "[text cut off in page view]" / "[quote cut off in page view]" | Observasi ulang sampai teks lengkap terekam, lalu ganti penanda dengan teks asli; JANGAN menebak kelanjutannya | Medium |
| 11 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kanban satu kolom, footer dua kolom, nav disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi & warna | Serif display + sans-serif + mono; tidak ada nama font yang dipublikasikan; hex adalah perkiraan visual | Font sistem (Georgia + system sans + ui-monospace) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |
| 13 | Semua halaman | Tautan | Path URL tiap item menu/footer, URL tujuan tautan "Ask about VantageGrid Plus on", dan tujuan tiap tautan daftar fitur tidak tampil/tidak tercatat | Tautan ke halaman yang dibangun (index.html, for-engineers.html, changelog.html) berfungsi; semua tautan lain memakai href "#" | Verifikasi tiap href di situs asli dan isi tautan yang benar; hapus "#" bila href asli diketahui | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Skip link "Skip to content" sebagai elemen pertama halaman.
- Header: logo diamond-grid + "VantageGrid Plus" serif; dropdown "Product" dengan isi "For Engineers", "For Designers", "For Product Managers", "For Customer Support"; tautan "Contact"; "Login" dengan petunjuk tombol "L"; tombol pill "Get started" dengan petunjuk tombol "G".
- Hero: band gradien pastel (peach-pink → lavender → biru pucat); headline "Ship software that never breaks" dengan "that" italic serif; subhead verbatim lengkap; tab "Detect", "Triage", "Resolve"; panel produk gelap dengan code diff "buildResetLink", "https://vantagegridplus.example" vs "https://vantagegridplus.example", "Investigating...", "Fixing the reset link issue", "Suggested fix", "View all code changes", "The issue appears resolved".
- "Trusted and funded by": kesembilan nama berurutan (Earthforge Ventures, Z Accelerator, a host, Bay Compute, Deepwell, Folders, Oracleo, DF, HB).
- Statement: "VantageGrid Plus finds issues in your app, understands what's happening, and owns resolution from first signal to fix."
- Feature (a): heading + teks isi verbatim; kanban dengan kolom "UNDER INVESTIGATION 2" dan "ACTIVE 3"; kelima kartu isu dengan nomor, judul, severity, dan angka persis ("#87 … High, 1,521, Reasoning", "#120 … High, 2,122", "#65 … Low, 340, Reasoning", "#108 … Medium, 870", "#95 … Low, 109"); daftar enam tautan lengkap.
- Feature (b): heading + teks isi verbatim termasuk koma di akhir ("…explains what's broken,"); kode reset-link; daftar lima tautan lengkap.
- Feature (c): heading; teks isi TERPOTONG persis seperti catatan (tidak dilengkapi); kutipan Corin Haldane, CTO, Deepwell TERPOTONG persis seperti catatan (tidak dilengkapi); daftar tujuh tautan lengkap.
- Security: "Secure by design. Safe by default." + "Learn more"; "SOC 2 Type II — Completed — View SOC 2 Type II details"; "GDPR — Completed — View GDPR details".
- Changelog: heading "The Latest"; tiga entri bertanggal dengan judul dan kutipan TERPOTONG persis seperti catatan ("NOV 12, 2026 Make VantageGrid Plus your own", "NOV 6, 2026 Desktop App", "OCT 26, 2026 Command Menu"); tautan "See all releases" (mengarah ke changelog.html).
- Closing CTA: "Ship software that never breaks" (dengan "that" italic serif) + "Get started".
- "Ask about VantageGrid Plus on": AskBot, Assistant B, Querybot, Twinbot, Graspbot, berurutan.
- Footer: empat kolom lengkap (Product, Resources, Company, Legal) dengan semua item sesuai catatan — termasuk perbedaan label yang tercatat ("For Engineers" di dropdown vs "Engineers" di footer); "Copyright © 2026 VantageGrid Plus, Inc. All rights reserved."; region "Notifications alt+T".
- Kanban tetap mockup statis (bukan board interaktif) sebagaimana teramati; tab tetap tab (tidak diubah menjadi accordion atau carousel).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, section pricing, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Login/Get started TIDAK dibangun sebagai aplikasi — sesuai batasan (gated app).

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 5, 6, 7, 8, 9, 10, 11 (isi For Engineers, perilaku tab, pembagian kartu kanban, warna titik, susunan panel hero, isi dropdown Resources/Company, teks trademark, teks lengkap yang terpotong, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: Login/Get started mengarah ke aplikasi yang di-gate — isinya tidak bisa direplikasi; hanya tampilan luar yang dicatat dan tombolnya tidak dibangun sebagai aplikasi.
- Data live: feed Changelog adalah snapshot saat observasi 22 Nov 2026; entri baru setelah tanggal itu tidak tercakup.
- Logo/wordmark berhak cipta tidak disalin mentah — replika memakai pengganti teks/SVG dan mencatatnya sebagai perbedaan (item 3, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Tidak ada video atau animasi bergerak yang teramati — tetapi karena tab tidak diklik dan halaman hanya di-scroll, animasi hover atau transisi halus mungkin ada tanpa tercatat.
