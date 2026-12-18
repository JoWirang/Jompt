# LAPORAN PERBEDAAN — Replika vs Situs Asli: SyncHarbor Prime (syncharborprime.example) — layar editor
# URL live: https://syncharborprime.example
# Mobbin: https://syncharborprime.example
# JENIS SITUS: SaaS / web app — editor AI app-builder (layar editor di dalam aplikasi,
# BUKAN homepage marketing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet
# SyncHarbor Prime. Tidak ada hex atau nama font yang dipublikasikan SyncHarbor Prime.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/02-base44/SyncHarbor Prime/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-base44-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + mobbin-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered text). Perbandingan berdampingan LIVE (replika vs situs
# asli / vs capture Mobbin dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: SyncHarbor Prime/index.html (satu layar editor, desktop 1440×900, self-contained).
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("AS Mobbin", "Preview", "Dashboard", "Edit", "30% off", "Publish", "89%",
  keempat item changelog 2–5 lengkap termasuk "deleteAccount", "BottomNav",
  "AnimatePresence", "Danger Zone", "6 minutes ago", "Suggestions",
  "Add customer reviews", "Create collection gallerie…", "What would you like to build?",
  "+", "Auto", "Build", "Status", "To do", "In progress", "Done", "Aa", "S", "B",
  "HATS", "TOTES", "APPAREL", "SCROLL DOWN").
- Cek negatif lolos: "gallery" lengkap muncul 0× ("Create collection gallerie…" tetap
  terpotong seperti di layar); tidak ada teks homepage Tole di build (0× "Every builder
  needs a base", 0× "Choose your plan", 0× "Start Building"); tidak ada elemen karangan
  (caption "STORE PREVIEW" yang sempat tertulis saat build sudah dihapus sebelum selesai;
  avatar tidak diberi inisial karangan).
- Yang paling merusak kemiripan: (1) KONFLIK SUMBER — catatan Tole mendeskripsikan
  homepage marketing, Fase 0 menangkap layar editor; build mengikuti Fase 0 sehingga
  seluruh homepage tidak ada di replika ini; (2) banyak detail layar editor tidak
  tercatat rinci (item changelog 1 terpotong, nama/harga produk di preview toko,
  isi panel kanan, posisi persis "SCROLL DOWN"); (3) foto kaos hitam diganti stand-in SVG.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar editor | Seluruh layar — konflik sumber | Dua sumber mendeskripsikan dua halaman berbeda: Tole = homepage marketing SyncHarbor Prime; Fase 0 = layar editor di dalam aplikasi | Hanya layar editor yang dibangun, mengikuti Fase 0; homepage Tole tidak ada di replika ini | Putuskan di pass berikutnya apakah homepage direplikasi sebagai situs terpisah (dari prompt.md Tole) atau layar editor ini memang satu-satunya target Mobbin; bila homepage direplikasi, bangun dari teks Tole di §12 spesifikasi | High |
| 2 | Layar editor | Preview tengah — foto produk | Foto kaos hitam asli (foto produk berhak cipta, detail framing tidak tercatat) | Stand-in SVG: siluet kaos hitam di atas latar gelap | Tidak ada perbaikan tanpa foto asli berlisensi atau tangkapan observasi; foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Layar editor | Panel kiri — changelog item 1 | Item 1 changelog ada di atas daftar | Penanda "[Item 1 — truncated in the capture; text not recorded]" — teks tidak dibangun | Observasi ulang capture/layar dan salin item 1 verbatim, lalu ganti penanda | High |
| 4 | Layar editor | Preview tengah — isi toko | Nama toko, nama/harga produk, tombol beli/keranjang, teks lain di dalam toko hitam | Tidak dibangun — tidak ada teks toko selain dropdown Status, toolbar "Aa"/"S"/"B", tab HATS/TOTES/APPAREL, "SCROLL DOWN" | Observasi ulang capture dengan resolusi/zoom lebih besar dan salin semua teks toko yang terbaca verbatim; tepi kanan preview yang terpotong perlu capture yang tidak terpotong | High |
| 5 | Layar editor | Kanvas kanan | Kanvas bertitik dengan panel hitam dan toolbar ikon vertikal (isi panel + ikon tidak tercatat rinci) | Panel hitam kosong + 4 ikon generik tanpa label | Observasi ulang area kanan dan catat isi panel hitam + arti tiap ikon; ganti ikon generik dengan yang teramati | Medium |
| 6 | Layar editor | Top bar | "AS Mobbin", "Preview", "Dashboard", "Edit", "30% off", "Publish", "89%" | Sama, semua teks ada; avatar ditampilkan sebagai lingkaran polos tanpa inisial (inisial tidak tercatat) | Verifikasi apakah "AS" adalah inisial avatar dan mana tab yang aktif; samakan bila terkonfirmasi | Medium |
| 7 | Layar editor | Preview — "SCROLL DOWN" | Teks vertikal "SCROLL DOWN" di tepi preview | Ditampilkan vertikal di tepi kanan preview (posisi kiri/kanan tidak tercatat rinci — pendekatan) | Verifikasi tepi mana (kiri/kanan) dan orientasi bacaannya di capture; pindahkan bila salah | Medium |
| 8 | Layar editor | Interaksi | Dropdown Status terbuka; tab HATS/TOTES/APPAREL; toolbar "Aa"/"S"/"B"; tombol "Publish"; input "Build" | Semua ditampilkan statis dalam keadaan seperti di capture (dropdown terbuka); tidak ada interaksi yang berfungsi | Amati perilaku tiap komponen di live editor (buka/tutup dropdown, ganti tab, kirim prompt Build); replikasi interaksinya bila terverifikasi | Medium |
| 9 | Layar editor | Top bar — tab aktif | Salah satu dari "Preview"/"Dashboard"/"Edit" mungkin aktif | Tidak ada yang ditandai aktif (tidak tercatat mana yang aktif) | Verifikasi tab aktif di capture; tandai bila terkonfirmasi | Low |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Semua hex adalah perkiraan visual dari capture; nama font tidak dipublikasikan SyncHarbor Prime — replika memakai sans-serif sistem | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim hex sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Semua halaman | Responsif | Layout tablet/mobile editor live | Replika punya fallback responsif dasar (kolom menumpuk di bawah 900px) — layout ini ASUMSI, bukan hasil observasi | Amati editor di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final (replika vs capture Mobbin / live editor dibuka bersamaan, scroll/cek section demi section) | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: "AS Mobbin", "Preview", "Dashboard", "Edit", "30% off", tombol hitam "Publish", zoom "89%".
- Panel kiri: item changelog 2–5 lengkap verbatim (termasuk istilah kode dan tanda baca), "6 minutes ago", "Suggestions", "Add customer reviews", "Create collection gallerie…" (tetap terpotong, tidak dilengkapi menjadi "gallery"), "What would you like to build?", "+", "Auto", "Build".
- Preview tengah: toko fashion hitam; dropdown "Status" terbuka dengan "Status", "To do" (titik oranye), "In progress" (titik biru), "Done" (titik hijau); toolbar "Aa", "S", "B"; tab "HATS", "TOTES", "APPAREL"; vertikal "SCROLL DOWN".
- Kanvas kanan: kanvas bertitik dengan panel hitam dan toolbar ikon vertikal.
- Warna: editor putih/abu terang, preview toko hitam.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero/pricing/FAQ marketing di layar ini; tidak ada form lain, popup, modal, banner cookie, newsletter; tidak ada chrome Mobbin (Save/Copy, "See similar", rail layar serupa).
- Perbaikan audit format lama Tole (tambah prompt input hero, proof strip, "perbaiki" pricing homepage) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah; rekomendasi itu pun ditujukan untuk homepage, bukan layar ini.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs capture Mobbin / live editor dibuka bersamaan) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 11 (keputusan homepage vs editor, item changelog 1, isi toko, panel kanan, tab aktif, posisi "SCROLL DOWN", perilaku interaksi, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login: editor SyncHarbor Prime ada di balik login — selain layar ini, isinya tidak teramati, tidak dibangun.
- Data dinamis: "6 minutes ago", "30% off", zoom "89%" adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 2).
- Hex adalah perkiraan visual dari capture, bukan nilai stylesheet; nama font tidak dipublikasikan SyncHarbor Prime.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Perbandingan berdampingan live belum dilakukan (item 12).
