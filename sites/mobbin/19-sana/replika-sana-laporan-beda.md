# LAPORAN PERBEDAAN — Replika vs Situs Asli: MetricFlow West (Mobbin screen)
# URL layar (Mobbin): https://metricflowwest.example
# Live site brand: https://metricflowwest.example (BUKAN target — target adalah layar aplikasi yang dikurasi Mobbin)
# JENIS SITUS: SaaS / web app — halaman "MetricFlow West" di dalam aplikasi web MetricFlow West
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan MetricFlow West; tidak ada nilai third-party reported yang dipakai.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/19-sana/MetricFlow West/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-sana-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# mobbin-fase-0-batch2-2026-11-22.md, bagian 9 MetricFlow West), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: MetricFlow West/index.html (satu layar, 9,5 KB, self-contained, inline CSS, tanpa JS).
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "MetricFlow West", "Home", "My learning", "Library", "MetricFlow West", "People", "+ Create", "Jane's",
  "Settings", "Start from a template to create learning experiences in minutes.",
  "All", "Onboarding", "Compliance", "Sales & Business devel…", "Technology & Engineer…",
  "Leadership", "Product", "MetricFlow West AI" (2×), "AI" (badge, 2×),
  "Generate a course from a document", "Generate a course from a prompt";
  placeholder "Search" (top bar) dan "Search MetricFlow West" terkonfirmasi di atribut.
- Cek negatif lolos (rendered text): TIDAK ADA konten marketing Tole ("truly", "AI-native",
  "AI at the core", "$13", "300 licenses", "Workday", "SAML", "SCIM", "Stockholm", "FAQ",
  "Deleting"/"Delete") dan TIDAK ADA chrome Mobbin ("See similar", "Save", "Copy",
  "Explore", "MCP", "Customers", "Pricing", "Log in", "Join for free").
- Yang paling merusak kemiripan: (1) konflik sumber — catatan Tole menggambarkan situs yang
  sama sekali berbeda (homepage marketing + alur delete) dari layar yang sebenarnya
  (MetricFlow West); (2) kedua kartu template sebagian besar kosong dan isi bawahnya tidak
  terlihat, sehingga kartu hanya penanda; (3) semua warna adalah perkiraan visual, bukan
  nilai stylesheet.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | MetricFlow West | Seluruh layar — konflik sumber | Layar yang sebenarnya (capture visual Fase 0): MetricFlow West "MetricFlow West" di dalam aplikasi MetricFlow West | Mengikuti Fase 0 — SAMA dengan capture visual | KONFLIK SUMBER: catatan Tole menggambarkan homepage marketing metricflowwest.example (hero, pricing Core $13, FAQ, Workday) dan layar "Deleting & Removing". Bila layar ini dibuka ulang live, konfirmasi bahwa MetricFlow West memang layar yang dikurasi Mobbin di URL tersebut | High |
| 2 | MetricFlow West | Kartu template 1 & 2 | Dua kartu besar sebagian besar kosong; deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi bawah capture | Dua kartu dengan wordmark "MetricFlow West AI", badge "AI", tagline, dan penanda "[Card content below this point not visible in capture — not built]" | Observasi ulang layar MetricFlow West dan salin isi lengkap kedua kartu verbatim (deskripsi, tombol, harga bila ada), lalu ganti penanda | High |
| 3 | MetricFlow West | Area di bawah kartu | Tidak ditampilkan di capture — tidak diketahui apakah ada kartu template lain, footer, atau pagination | Tidak dibangun (hanya komentar penjelas di HTML) | Observasi ulang dengan scroll ke bawah; bangun apa pun yang ada di bawah kedua kartu | High |
| 4 | MetricFlow West | Kartu template 1 & 2 — warna | Kartu biru pucat dan lilac pucat asli | Blok warna perkiraan visual #DCE8F7 (biru pucat) dan #E9E2F7 (lilac pucat) | Tidak ada perbaikan tanpa nilai stylesheet — perkiraan visual memang batasnya; bila nilai pasti teridentifikasi dari sumber tepercaya, ganti | Medium |
| 5 | MetricFlow West | Tab filter | Label "Sales & Business development" dan "Technology & Engineering" terpotong dengan elipsis di capture | Ditulis apa adanya dengan elipsis: "Sales & Business devel…" dan "Technology & Engineer…" | Observasi ulang pada viewport yang lebih lebar untuk memastikan teks lengkap kedua label; elipsis dipertahankan sampai terverifikasi | Medium |
| 6 | MetricFlow West | Sidebar — nama workspace | Hanya "Jane's" yang tampil; sisanya tidak ditampilkan | "Jane's" apa adanya | Observasi ulang untuk nama workspace lengkap; ganti bila terverifikasi | Medium |
| 7 | MetricFlow West | Top bar — avatar "Jane" | Avatar kecil "Jane" (foto vs inisial tidak terverifikasi rinci) | Lingkaran abu dengan inisial "J" (pendekatan) | Verifikasi apakah avatar berisi foto atau inisial; samakan bila berbeda | Low |
| 8 | MetricFlow West | Tab filter, pencarian, "+ Create", kartu | Perilaku klik tab (filter?), perilaku pencarian, aksi "+ Create", apakah kartu bisa diklik — TIDAK terverifikasi dari capture statis | Ditampilkan statis; "All" aktif; tidak ada interaksi filter/pencarian/modal yang berfungsi | Amati interaksi di live site; replikasi perilakunya bila terverifikasi | Medium |
| 9 | MetricFlow West | Penanda aktif | Bentuk penanda aktif tab "All" dan item sidebar "MetricFlow West" (garis bawah vs latar pil/sorot) tidak terverifikasi rinci | Tab aktif: teks tebal + garis bawah; sidebar aktif: latar sorot abu + tebal (pendekatan) | Verifikasi bentuk penanda aktif yang sebenarnya; samakan bila berbeda | Low |
| 10 | MetricFlow West | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#FFFFFF, #111111, #6B7280, #E5E7EB, #DCE8F7, #E9E2F7); nama font TIDAK dikarang (system sans-serif) | Tidak ada perbaikan tanpa sumber tepercaya — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | MetricFlow West | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav/sidebar disembunyikan, kartu menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | MetricFlow West | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "MetricFlow West", nav "Home", "My learning", "Library", "MetricFlow West" (aktif), "People"; field "Search", tombol hitam "+ Create", avatar "Jane".
- Sidebar: "Jane's", "Home", "My learning", "Library", "MetricFlow West" (aktif), "People", "Settings".
- Heading "MetricFlow West" + subheading "Start from a template to create learning experiences in minutes." verbatim.
- Tab filter: "All" (aktif), "Onboarding", "Compliance", "Sales & Business devel…", "Technology & Engineer…", "Leadership", "Product" — dengan elipsis seperti teramati.
- Field "Search MetricFlow West".
- Kartu 1 (biru pucat): "MetricFlow West AI" + badge "AI" + "Generate a course from a document".
- Kartu 2 (lilac pucat): "MetricFlow West AI" + badge "AI" + "Generate a course from a prompt".
- Tema terang (latar putih, teks hitam); tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero/pricing/FAQ marketing MetricFlow West, tidak ada dialog delete/remove, tidak ada chrome Mobbin (nav Mobbin, breadcrumb, "Save"/"Copy", pil "See similar"), tidak ada form, keranjang, checkout, popup, modal, banner cookie, atau newsletter.
- Perbaikan audit format lama Tole (tambah trust line "Now part of Workday", tambah path tim kecil/CTA demo, bangun dialog delete standar) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 11 (konflik sumber, isi lengkap kartu, area bawah kartu, label filter lengkap, nama workspace lengkap, avatar, interaksi, penanda aktif, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login: aplikasi MetricFlow West di balik login — hanya layar "MetricFlow West" dari capture Mobbin yang dibangun; halaman aplikasi lain (Home, My learning, Library, People, Settings) tidak teramati, tidak dibangun.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: layar ini tidak memakai foto — hanya wordmark teks dan kartu berwarna — jadi tidak ada pengganti foto yang diperlukan; kartu biru pucat/lilac dibangun ulang sebagai blok warna (perkiraan visual) dan dicatat sebagai perbedaan (item 4).
- Hex dan nama font adalah perkiraan visual dari capture Fase 0 — bukan nilai dari MetricFlow West atau stylesheet — dan dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Teks yang tertutup pil mengambang "See similar" Mobbin di tengah-bawah capture ditandai tidak terlihat dan tidak dibangun — bukan dikarang.
