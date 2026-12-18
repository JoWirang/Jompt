# LAPORAN PERBEDAAN — Replika vs Situs Asli: OpsLedger (Web)
# URL (capture): https://opsledger.example
# URL (live, situs brand): https://opsledger.example
# JENIS SITUS: SaaS / web app / dashboard — SATU screen web (capture ScreenVault)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/10-midday/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-midday-spesifikasi.md) dan berkas observasi
# (screenvault-research-2026-11-22.md section 10 + screenvault-fase-0-batch1-2026-11-22.md
# section 10), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah
# (item 12). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, 14 KB, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("$11,135.04", "vs $7,669 last period", "Pro trial · 7 days left",
  "What's my burn rate", "What's my runway", "Spending", "Invoices",
  "Find anything…", "Jul 1 '24 – Jul 9 '25", "Current Period", "Last Period",
  "Office Supplies", "Other", "Internet And Telephone", "Good", "Payment score",
  "Revenue", "Assistant").
- Yang paling merusak kemiripan: tinggi tiap batang chart dan panjang progress bar
  Spending adalah perkiraan visual (nilai per batang tidak tercatat di observasi),
  dan ketiga kartu bawah hanya teramati sebagian karena terpotong di capture.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Bar chart | Tinggi tiap batang (nilai revenue per bulan) mengikuti data asli; pola: puncak di Agu/Sep | Tinggi batang adalah PERKIRAAN VISUAL yang mengikuti pola "puncak di Agu/Sep" (Aug 97%, Sep 93% skala 6000; batang lain 30–73%) — nilai per batang tidak tercatat di observasi | Observasi ulang capture ScreenVault dan ukur tinggi tiap batang relatif terhadap sumbu 0–6000, lalu samakan; jangan mengarang angka | High |
| 2 | Screen | Kartu bawah (Assistant, Spending, Invoices) | Ketiga kartu SEBAGIAN TERLIHAT / TERPOTONG di tampilan halaman ScreenVault — isi bawah kartu tidak terlihat di capture | Kartu dibangun hanya dengan isi yang teramati; area kartu dibiarkan memanjang ke bawah viewport (terpotong seperti di capture) | Amati capture dengan scroll/zoom di halaman ScreenVault untuk melihat isi bawah kartu; isi hanya yang terverifikasi, jangan dikarang | High |
| 3 | Screen | Spending — kategori | Baris kategori setelah "Internet And Telephone" ada (ditandai "…" di catatan) tapi tidak terbaca | Hanya tiga baris yang teramati (Office Supplies, Other, Internet And Telephone); tidak ada baris keempat | Observasi ulang untuk membaca baris kategori keempat dan seterusnya; tambahkan hanya bila terverifikasi | High |
| 4 | Screen | Spending — nominal & progress bar | Tiap kategori punya progress bar dengan panjang tertentu; nominal per kategori tidak tercatat | Panjang progress bar adalah perkiraan visual (Office Supplies 72%, Other 48%, Internet And Telephone 34%); tidak ada nominal | Ukur panjang bar dari capture; nominal hanya ditambahkan bila teramati di capture | Medium |
| 5 | Screen | Invoices — Payment score | "Good / Payment score" dengan bar meter vertikal hijau; nilai skor tidak tercatat | Meter vertikal hijau digambar sebagai 6 segmen (3 abu, 3 hijau) — jumlah segmen dan tinggi adalah perkiraan visual; tidak ada angka skor | Amati meter di capture (jumlah segmen/tinggi terisi) dan samakan; angka skor hanya bila terbaca | Medium |
| 6 | Screen | Interaksi (dropdown Revenue, rentang tanggal, filter, pencarian ⌘K, pagination < >, chip Assistant, tombol "+", bel, avatar, pill trial) | Perilaku tiap kontrol tidak terverifikasi dari capture statis (isi opsi dropdown tidak tercatat) | Semua kontrol tampil STATIS (tidak ada handler, tidak ada menu yang terbuka) | Verifikasi perilaku tiap kontrol di aplikasi/situs asli bila tersedia; jangan mengarang isi opsi dropdown | Medium |
| 7 | Screen | Rail kiri — ikon aktif | Ikon mana yang aktif/terpilih tidak tercatat | Ikon pertama (chart) diberi state aktif sebagai asumsi tampilan — ini ASUMSI, bukan hasil observasi | Verifikasi ikon aktif dari capture; ubah bila salah | Medium |
| 8 | Screen | Avatar & logo bar atas | Isi avatar (foto/inisial/warna) dan bentuk persis logo OpsLedger di bar atas tidak tercatat | Avatar diganti lingkaran abu generik; logo bar atas memakai tanda asterisk + kata "OpsLedger" | Amati avatar dan logo dari capture; ganti bila bentuk aslinya berbeda | Low |
| 9 | Screen | Tipografi | Angka headline monospace-style; sans untuk isi; tidak ada nama font yang dipublikasikan | Font sistem (ui-monospace/NovaMono/NovaMono untuk angka; -apple-system/NovaUI/Nova/Helvetia/Aerial untuk isi) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Screen | Warna | Hex adalah perkiraan visual dari capture | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Screen | Responsif | Layout tablet/mobile belum terverifikasi | Replika dibangun sebagai layout desktop landscape saja (sesuai tugas); tidak ada fallback mobile | Amati screen di viewport tablet/mobile, lalu bangun layout persisnya; jangan menebak | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar atas: logo OpsLedger, pencarian "Find anything…" (⌘K), "Pro trial · 7 days left", bel, avatar — urutan dan teks sama.
- Rail kiri: hanya ikon, urutan asterisk, chart, inbox, list, doc, timer, people, briefcase, grid, gear.
- Kontrol chart: dropdown "Revenue ▾", rentang tanggal "Jul 1 '24 – Jul 9 '25 ▾", ikon filter.
- Angka headline: "$11,135.04" monospace-style dengan "vs $7,669 last period" abu — angka, format, dan tanda baca tidak diubah.
- Legenda: "● Current Period ● Last Period" (hitam vs abu-abu).
- Bar chart: grouped bars (Current Period hitam, Last Period abu-abu muda), sumbu-x Jul–Jul (13 bulan), sumbu-y 0–6000, gridline dashed, puncak di Agu/Sep, panah pagination < > di kanan-bawah chart.
- Kartu Assistant: judul "Assistant" + chip "What's my burn rate" / "What's my runway" — verbatim.
- Kartu Spending: judul "Spending — Last 30 days ▾" + baris "Office Supplies" (kotak merah + progress bar), "Other" (hitam), "Internet And Telephone" (salmon) — verbatim, tanpa nominal karangan.
- Kartu Invoices: judul "Invoices" + tombol "+" + sub-kartu "Good / Payment score" dengan bar meter vertikal hijau — verbatim, tanpa angka skor karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, hero, pricing, footer, popup, banner cookie, video, peta, pengalih bahasa, toggle gelap/terang, atau tab bar bawah. Homepage marketing opsledger.example ("OpsLedger is joining LedgerPeak", "The business stack for modern founders", "Start your trial") TIDAK dicampur ke dalam replika ini.
- Semua angka/tanggal disalin verbatim; tidak ada typo yang "diperbaiki" (tidak ada typo yang tercatat di screen ini); tidak ada elemen tambahan.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 7 (tinggi batang per bulan, isi bawah kartu yang terpotong, baris kategori Spending keempat, panjang progress bar, meter Payment score, ikon rail aktif).

## Batasan yang jujur
- Isi di balik login: screen dashboard ini adalah tampilan setelah login di aplikasi OpsLedger; yang ditiru hanyalah tampilan screen yang tertangkap di ScreenVault — data akun asli tidak tersedia.
- Data live: semua angka adalah snapshot capture 22 Nov 2026 (rentang data "Jul 1 '24 – Jul 9 '25"); di replika nilainya statis sesuai snapshot, bukan live.
- Foto/gambar berhak cipta: screen ini tidak mengandung foto; avatar dan logo diganti bentuk generik (lingkaran abu, tanda asterisk) dan dicatat sebagai perbedaan (item 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Batasan ScreenVault: tanpa sign-in ke ScreenVault tidak tersedia urutan "flow" multi-screen — screen ini adalah satu screen tunggal.
