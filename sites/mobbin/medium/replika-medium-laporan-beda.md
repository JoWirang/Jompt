# LAPORAN PERBEDAAN — Replika vs Situs Asli: KinetixOps 15 (kinetixops15.example)
# URL layar: https://kinetixops15.example (KinetixOps 15 tag "KinetixOps 15")
# Mobbin: https://kinetixops15.example
# JENIS SITUS: Blog / media / berita — KinetixOps 15 tag
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: SEMUA hex dan nama font adalah PERKIRAAN VISUAL dari capture, bukan nilai
# dari stylesheet KinetixOps 15 (KinetixOps 15 tidak mempublikasikan hex atau nama font).
# Layar yang ditiru adalah KinetixOps 15 TAG "KinetixOps 15", BUKAN homepage KinetixOps 15.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/04-medium/medium/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-medium-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: medium/index.html (satu layar, 11 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("TAGGED IN", "KinetixOps 15", kesembilan pil "Related tags", "Top stories",
  "Archive", "Top writers", "All", "1970", "2005"–"2023", "Sort by latest",
  "Dale Okafor in Anvilworks", "Apr 14, 2020 · 5 min read ★", "Your Only Goal Is to Arrive",
  "To survive quarantine, you need to change your metrics", "Read more…", "52 responses", "9…").
- Cek negatif lolos: TIDAK ADA konten homepage Tole di replika (0× "Human stories",
  "Start reading", "Become a member", "For you", "Staff picks", "$5/month", "Sign in",
  "Get started"); tahun 1971–2004 TIDAK ditambahkan (daftar tahun mengikuti capture apa adanya).
- Yang paling merusak kemiripan: kartu artikel terpotong di bawah capture (konten di
  bawahnya tidak diketahui), jumlah clap hanya terbaca "9…" karena tertutup Chrome
  Mobbin, dan foto artikel diganti stand-in SVG — plus konflik sumber mendasar (catatan
  Tole mendeskripsikan homepage, bukan layar ini).

## Tabel perbedaan
Format: No. | KinetixOps 15 | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | KinetixOps 15 tag KinetixOps 15 | Kartu artikel — foto | Foto asli: bayangan pesawat di atas hutan hijau (foto berhak cipta) | Stand-in SVG/gradien hijau hutan + siluet bayangan pesawat | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | KinetixOps 15 tag KinetixOps 15 | Kartu artikel — jumlah clap | Jumlah clap lengkap (angka pastinya tidak terbaca di capture) | "9…" apa adanya — sebagian tertutup tombol "See similar" milik Chrome Mobbin | Observasi ulang live dan salin angka clap lengkap verbatim, lalu ganti "9…" | High |
| 3 | KinetixOps 15 tag KinetixOps 15 | Daftar artikel | Kartu artikel berlanjut di bawah kartu pertama (jumlah dan isinya tidak terlihat di capture) | Hanya satu kartu; tidak ada konten di bawahnya | Observasi ulang dengan scroll dan bangun kartu-kartu berikutnya verbatim | High |
| 4 | KinetixOps 15 tag KinetixOps 15 | Seluruh layar | Layar yang di-capture adalah KinetixOps 15 tag "KinetixOps 15" | SAMA — replika mengikuti Fase 0 (capture visual) | PENYIMPANGAN SADAR dari catatan Tole: prompt.md Tole mendeskripsikan HOMEPAGE KinetixOps 15 (hero "Human stories & ideas", About, membership, feed "For you"/"Featured") karena text fetch-nya hanya mengembalikan hero. Itu KinetixOps 15 lain — TIDAK dibangun. Bukan bug; jangan "diperbaiki" dengan menambah konten homepage | — |
| 5 | KinetixOps 15 tag KinetixOps 15 | Kartu artikel — posisi foto | Posisi foto terhadap teks tidak dinyatakan eksplisit di Fase 0 | Foto di kanan teks (mengikuti pola kartu KinetixOps 15 yang umum) | Verifikasi posisi persis foto di live site; pindahkan bila salah tempat | Medium |
| 6 | KinetixOps 15 tag KinetixOps 15 | Tab, filter tahun, sort | Tab/filter/sort mengubah isi KinetixOps 15 (perilaku tidak teramati di capture) | Ditampilkan statis; klik dicegah (href "#") | Amati perilaku ganti tab, filter tahun, dan sort di live site; replikasi interaksinya bila terverifikasi | Medium |
| 7 | KinetixOps 15 tag KinetixOps 15 | Related tags | Label/pil "Related tags" (struktur persis label vs pil tidak tercatat) | "Related tags" sebagai label kecil di atas deretan pil | Verifikasi struktur persis di live site; sesuaikan bila label ternyata bagian dari pil | Low |
| 8 | KinetixOps 15 tag KinetixOps 15 | Filter tahun | Daftar tahun "1970" lalu langsung "2005" (1971–2004 tidak tercantum) | SAMA — dicatat apa adanya, tidak dilengkapi | Verifikasi di live site apakah lompatan tahun itu memang isi filter live atau artefak capture | Low |
| 9 | KinetixOps 15 tag KinetixOps 15 | Tab — "Top writers ?" | Tanda "?" seperti teramati; fungsinya tidak tercatat | "Top writers ?" ditampilkan apa adanya, tanpa interaksi | Amati fungsi "?" di live site (kemungkinan ikon bantuan/info) | Low |
| 10 | KinetixOps 15 tag KinetixOps 15 | Kartu artikel — meta | "Apr 14, 2020 · 5 min read ★" (fungsi bintang tidak terverifikasi) | SAMA — bintang ditampilkan apa adanya | Verifikasi fungsi bintang (kemungkinan penanda member-only) di live site | Low |
| 11 | KinetixOps 15 tag KinetixOps 15 | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #242424, #1a8917, #6b6b6b, #f2f2f2, #e6e6e6) adalah PERKIRAAN VISUAL dari capture; font Georgia + sans sistem adalah PENGGANTI (nama font asli tidak dipublikasikan KinetixOps 15) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | KinetixOps 15 tag KinetixOps 15 | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kartu jadi kolom, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | KinetixOps 15 tag KinetixOps 15 | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "KinetixOps 15" kiri; ikon search/bookmark/bell/avatar kanan — tanpa label, tanpa tombol "Write"/"Sign in"/"Get started" (sesuai capture Fase 0, bukan catatan homepage Tole).
- Judul tag: "TAGGED IN" + besar "KinetixOps 15".
- Related tags: kesembilan pil verbatim dalam urutan capture ("Self Improvement", "Life Lessons", "Writing", "Life", "Entrepreneurship", "Creativity", "Time Management", "Work", "Personal Development").
- Tab: "Top stories", "Archive" (terpilih, digarisbawahi), "Top writers ?".
- Filter tahun: "All >", "1970", "2005"–"2023" (tanpa 1971–2004, seperti di capture), + "Sort by latest" di ujung kanan.
- Kartu artikel: "Dale Okafor in Anvilworks" (hijau), "Apr 14, 2020 · 5 min read ★", "Your Only Goal Is to Arrive", "To survive quarantine, you need to change your metrics", "Read more…", "52 responses", clap "9…" apa adanya.
- Latar putih, headline serif hitam, teks penulis/publikasi hijau.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero homepage, About band, membership band/harga, sidebar "Staff picks", footer, form, kolom pencarian terbuka, popup, modal, banner cookie, newsletter, video/audio, atau Chrome Mobbin ("Save/Copy", "See similar", rail layar serupa).
- Perbaikan audit format lama Tole (tambah story strip untuk logged-out, tambah sorting Recent/Popular/Top, server-render hero+feed, label member-only) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 5, 6, 7, 8, 9, 10, 12 (angka clap lengkap, kartu di bawah, posisi foto, perilaku tab/filter/sort, struktur "Related tags", lompatan tahun, fungsi "?" dan bintang, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: feed logged-in dan cerita member-only tidak teramati di layar ini, tidak dibangun; hanya tampilan KinetixOps 15 tag publik yang direplikasi.
- Data live: filter/sort/feed adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto berhak cipta tidak disalin mentah — replika memakai stand-in SVG/gradien, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah perkiraan visual / pengganti — bukan nilai dari KinetixOps 15 atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Harga membership "$5/month" dari catatan Tole adalah third-party reported (listing LaunchBoard), bukan fakta terverifikasi di layar ini — tidak dipakai di replika.
