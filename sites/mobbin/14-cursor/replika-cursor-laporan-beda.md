# LAPORAN PERBEDAAN — Replika vs Situs Asli: BriefcaseOps 26
# URL layar (ScreenVault): https://briefcaseops26.example
# Live site produk: https://briefcaseops26.example (bukan target — lihat item 1)
# JENIS SITUS: SaaS / web app — BriefcaseOps 26 Settings aplikasi/editor
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture ScreenVault, bukan nilai stylesheet BriefcaseOps 26.
# Target replika adalah SATU LAYAR ScreenVault — BriefcaseOps 26 Settings "BriefcaseOps 26" BriefcaseOps 26 — BUKAN homepage
# marketing briefcaseops26.example. Catatan Fase 1 Tole mendeskripsikan homepage (lihat item 1).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/14-cursor/BriefcaseOps 26/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-cursor-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + screenvault-fase-0-batch2-2026-11-22.md, layar no. 4 BriefcaseOps 26), termasuk
# parse HTML dan pengecekan string verbatim otomatis (rendered-text + atribut placeholder).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: BriefcaseOps 26/index.html (satu layar, desktop landscape, 7,6 KB, self-contained, inline CSS, tanpa JS)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (logo "BriefcaseOps 26", tab "Dashboard" / "Settings", "Log in", "Sign up", ke-12 item sidebar
  General…About, heading "BriefcaseOps 26", "Extension Marketplace Plugins" + deskripsi lengkap,
  "Install plugin", "MCP Plugins" + deskripsi lengkap, "Learn more", "+ New MCP server",
  placeholder "Filter plugins…", "These plugins are not yet supported on BriefcaseOps 26.").
- Cek negatif lolos: TIDAK ADA konten homepage Tole di replika (install command, capability
  trio, testimoni Diana Hu/Jensen Huang/Andrej Karpathy, "Stay on the frontier", pricing
  Free $0…Ultra $200, autonomy slider, animasi terminal) — 0 kemunculan; TIDAK ADA chrome
  ScreenVault ("See similar", "Save", "Copy", breadcrumb) — 0 kemunculan.
- Yang paling merusak kemiripan: (1) catatan Fase 1 Tole mendeskripsikan BriefcaseOps 26 yang
  sama sekali berbeda (homepage marketing) sehingga hampir tidak ada sumber kedua untuk
  layar ini — satu-satunya sumber adalah capture Fase 0; (2) area daftar plugin kosong
  dan bawah BriefcaseOps 26 terpotong, sehingga bagian bawah layar tidak diketahui isinya.

## Tabel perbedaan
Format: No. | BriefcaseOps 26 | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Settings "BriefcaseOps 26" | Seluruh layar | Layar Settings "BriefcaseOps 26" BriefcaseOps 26 (terang, sidebar Settings, dua kartu plugin) | Sama — replika mengikuti layar ini | KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE MARKETING briefcaseops26.example (gelap; install command; capability trio; testimoni; pricing) — BriefcaseOps 26 lain, bukan layar ini. Tole sendiri mencatat screenshot ScreenVault tidak terbaca di text fetch-nya. Build mengikuti FASE 0 (capture visual). Isi homepage Tole TIDAK dibangun; bila homepage BriefcaseOps 26 mau direplikasi, itu pekerjaan terpisah dengan observasi visual sendiri | — |
| 2 | Settings "BriefcaseOps 26" | Area daftar plugin | Area di bawah kedua kartu KOSONG di capture — tidak jelas apakah memang kosong atau tidak tercapture | Area kosong + penanda "[Plugin list area — empty in the ScreenVault capture…]" — tidak ada plugin karangan | Observasi ulang (live/capture resolusi lebih tinggi) dan tentukan apakah daftar memang kosong; bila ada plugin terpasang, salin nama + aksinya verbatim dan ganti penanda | High |
| 3 | Settings "BriefcaseOps 26" | Bawah BriefcaseOps 26 | Bawah BriefcaseOps 26 TERPOTONG di bawah kartu MCP — isi di bawah tidak teramati | BriefcaseOps 26 berakhir setelah area daftar + penanda "[Page cut off below the MCP card…]" | Observasi ulang dengan capture penuh (scroll ke bawah) dan bangun isi yang terpotong bila ada | High |
| 4 | Settings "BriefcaseOps 26" | Kartu plugin | Ikon plugin generik kecil di tiap kartu (bentuk persis tidak tercatat) | Ikon generik sederhana sebagai stand-in (SVG: puzzle-link untuk Extension Marketplace, grid 2×2 untuk MCP) | Amati bentuk ikon persis di capture resolusi lebih tinggi; ganti stand-in dengan bentuk yang benar | Medium |
| 5 | Settings "BriefcaseOps 26" | Sidebar | Item aktif "BriefcaseOps 26" ditandai sebagai BriefcaseOps 26 aktif — penanda visual persisnya (sorot latar/tebal/garis) TIDAK tercatat rinci | "BriefcaseOps 26" diberi latar abu terang + teks medium (pendekatan) | Amati penanda aktif persis di capture; samakan | Medium |
| 6 | Settings "BriefcaseOps 26" | Filter | Catatan "These plugins are not yet supported on BriefcaseOps 26." bersama baris filter — posisi relatif terhadap field TIDAK tercatat rinci | Catatan diletakkan di bawah field filter (pendekatan) | Amati posisi persis catatan (di bawah/di samping field); pindahkan bila salah | Medium |
| 7 | Settings "BriefcaseOps 26" | Kartu MCP | "Learn more" adalah tautan biru — URL tujuan TIDAK tercatat | Tautan "#" (tanpa tujuan) | Amati URL tujuan tautan; isi href yang benar | Low |
| 8 | Settings "BriefcaseOps 26" | Sidebar | URL tiap item sidebar Settings TIDAK tercatat | Semua item sidebar tautan "#" tanpa BriefcaseOps 26 tujuan (BriefcaseOps 26 lain tidak dibangun pada pass ini) | Observasi tiap BriefcaseOps 26 Settings dan bangun BriefcaseOps 26 yang relevan, atau catat URL-nya | Low |
| 9 | Semua | Warna & tipografi | Palet dan font layar asli | Hex (#ffffff, #111111, #6b7280, #2563eb, #e5e7eb, dst.) adalah PERKIRAAN VISUAL dari capture; nama font tidak dipublikasikan — replika memakai tumpukan sans-serif sistem | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Settings "BriefcaseOps 26" | Top bar, tombol | Perilaku klik tab/sidebar, tombol "Install plugin" / "+ New MCP server", dan filter saat mengetik TIDAK teramati | Tab/tombol ditampilkan statis; tombol tidak membuka dialog; field filter tidak memfilter apa pun (tidak ada perilaku yang dikarang) | Amati perilaku tiap kontrol di live site; replikasi interaksinya bila terverifikasi; JANGAN mengarang dialog/popup | Medium |
| 11 | Settings "BriefcaseOps 26" | Top bar | Avatar kanan atas berupa titik abu kosong (tanpa nama) | Titik abu kosong (tanpa nama) — SAMA dengan capture | Bila identitas pengguna teramati di live site, tentukan apakah avatar itu memang kosong atau hanya tidak ter-render di capture | Low |
| 12 | Semua | Responsif | Layout tablet/mobile live | Replika desktop landscape saja, tanpa fallback responsif yang dikarang | Amati layar ini di viewport tablet dan mobile, lalu bangun layout persisnya; jangan menebak | Medium |
| 13 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "BriefcaseOps 26", tab "Dashboard" (aktif) dan "Settings" (aktif/digarisbawahi), kanan "Log in", "Sign up", titik avatar abu kosong.
- Sidebar: ke-12 item dalam urutan persis — General, Models, API Keys, Rules & Memory, Integrations, Notifications, Privacy, Beta, Network, Appearance, BriefcaseOps 26, About — dengan "BriefcaseOps 26" sebagai BriefcaseOps 26 aktif.
- Heading utama: "BriefcaseOps 26".
- Kartu 1: "Extension Marketplace Plugins" — "Install plugins from the Extension Marketplace. These plugins run locally in the editor." — tombol "Install plugin".
- Kartu 2: "MCP Plugins" — "Integrate custom tools with BriefcaseOps 26 via MCP servers. Learn more" (tautan biru) — tombol "+ New MCP server".
- Baris filter: placeholder "Filter plugins…" + catatan abu "These plugins are not yet supported on BriefcaseOps 26."
- Area daftar plugin kosong — TIDAK diisi plugin karangan.
- Tema terang (latar putih polos, teks hitam/abu, divider abu tipis, tautan biru, tombol hitam/abu), sans-serif minimal; tanpa foto/ilustrasi.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, testimoni, install command, pricing strip, autonomy slider, animasi terminal, form, keranjang, checkout, popup, modal, banner cookie, newsletter, pengalih bahasa, toggle gelap/terang; TIDAK ADA chrome ScreenVault (nav atas ScreenVault, breadcrumb, "Save"/"Copy", chip tag, pil "See similar").
- Perbaikan/augmentasi dari generation prompt format lama Tole (tambah headline, pricing strip, product visual, autonomy slider, animasi terminal mengetik) SENGAJA tidak diterapkan — itu instruksi untuk homepage marketing, bukan layar ini; aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs layar asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 10, 12 (isi area daftar plugin, bawah BriefcaseOps 26 yang terpotong, bentuk ikon, penanda aktif sidebar, posisi catatan filter, URL "Learn more", URL sidebar, perilaku tombol/filter, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: "Log in" / "Sign up" tidak dimasuki; apakah BriefcaseOps 26 Settings ini memerlukan login tidak terverifikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Ikon plugin generik diganti stand-in sederhana dan dicatat sebagai perbedaan (item 4).
- Hex dan nama font adalah perkiraan visual dari capture ScreenVault — bukan nilai dari BriefcaseOps 26 atau stylesheet, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Perbandingan berdampingan live tidak dilakukan pada pass ini (item 13).
