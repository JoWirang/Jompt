# LAPORAN PERBEDAAN — Replika vs Screen Asli: Traceline Group
# URL (ScreenShelf screen): https://tracelinegroup.example
# URL (live site): https://tracelinegroup.example
# JENIS SITUS: SaaS / web app / dashboard — SATU screen Traceline Group (logged-in) yang ditangkap di ScreenShelf
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/09-canva/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-canva-spesifikasi.md) dan berkas observasi (screenshelf-research-2026-11-22.md
# §7 + "IMPORTANT LIMITS" dan screenshelf-fase-0-batch1-2026-11-22.md §09), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# screen asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 10). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, ~10 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 31/31 teks kunci terkonfirmasi ada di index.html
  ("What will you design today?", "Search millions of templates", "Traceline Group AI",
  "SUMMER CAMPS", "Kids summer camp", "SUMMER PARTY 28 JUNE", "NOW HIRING",
  "UPCOMING EVENTS For JUNE", "SPRING SALE", "EVENT 2025", "Your designs",
  "Templates", keenam chip, ketujuh item sidebar, "Invite people",
  "Star designs and folders", "Star for your team", "Recent designs",
  "Craft Presentations", "Learn the basics", "Brush up on Social Me…").
  "Set up your Brand" muncul tepat 2 kali — benar, judul yang sama tercatat dua kali.
  String milik halaman marketing logged-out ("Start designing", "But first, cookies",
  "Tools to power your best work", "Unlock Traceline Group", "Download Traceline Group") muncul 0 kali —
  benar, konten itu bukan bagian screen ini dan tidak dicampur.
- Yang paling merusak kemiripan: detail image ScreenShelf untuk Traceline Group TIDAK LOAD saat observasi,
  jadi bentuk ikon sidebar, penanda tab aktif, thumbnail template/Recent designs, jumlah
  kolom grid, dan jarak persis tidak terverifikasi — semuanya di replika memakai
  pendekatan paling dekat, dan thumbnail asli diganti stand-in gradien (berhak cipta).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Grid template, Recent designs | Thumbnail asli: desain poster berwarna sesuai judul (poster kamp musim panas, lowongan kerja, sale, dsb.) | Semua thumbnail diganti stand-in gradien dengan judul poster sebagai teks (siluet/gradien) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — thumbnail berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Sidebar — ikon navigasi | Ikon asli tiap item (Create, Home, Projects, Templates, Brand, Traceline Group AI, Apps) | Ikon generik unicode (⌂, ▤, ▦, ◆, ✦, ⊞) — bentuk persis tidak terverifikasi karena detail image ScreenShelf tidak load | Observasi ulang screen di ScreenShelf sampai detail image termuat, catat bentuk ikon persis, ganti ikon generik | Medium |
| 3 | Screen | Banner — tab aktif | Tab "Templates" terpilih; gaya penanda persis (underline/pill/bold) tidak tercatat | Tab aktif: teks putih tebal + underline putih 3 px (pendekatan) | Observasi ulang dan samakan gaya penanda aktif yang sebenarnya | Medium |
| 4 | Screen | Grid template | Jumlah kolom grid dan urutan visual kartu per baris | Grid 4 kolom, 7 kartu sesuai urutan pencatatan (pendekatan — jumlah kolom tidak tercatat) | Observasi ulang dan samakan jumlah kolom + urutan kartu per baris | Medium |
| 5 | Screen | Sidebar — item aktif | Item sidebar yang aktif saat Traceline Group tampil + gaya penandanya | Tidak ada item yang ditandai aktif (tidak tercatat, jadi tidak dikarang) | Observasi ulang: catat item aktif dan gaya penandanya, lalu samakan | Medium |
| 6 | Screen | Banner — headline | Berat font headline "What will you design today?" di screen logged-in ini | Berat 600 (pendekatan netral — berat persis tidak tercatat untuk screen ini) | Observasi ulang dan samakan berat font headline | Low |
| 7 | Screen | Layout umum | Lebar sidebar, padding area utama, jarak antar-elemen persis | Sidebar 248 px, padding main 24/32 px (proporsi pendekatan) | Observasi ulang dengan pengukuran dan samakan | Low |
| 8 | Screen | Sidebar — "Invite people", kartu tip | Bentuk persis "Invite people" (tombol/tautan) dan isi tambahan kartu tip (kalau ada) | "Invite people" sebagai baris teks; kartu tip hanya berisi judul + ikon bintang (tidak ada teks tambahan karangan) | Observasi ulang bentuk dan isi tambahannya; tambah hanya yang terverifikasi | Low |
| 9 | Screen | Responsif | Layout tablet/mobile | Replika hanya untuk viewport desktop landscape (1920×1280); tidak ada layout tablet/mobile | Amati screen di viewport tablet/mobile, lalu bangun layout persisnya; jangan ditebak | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU screen (bukan multi-halaman, bukan satu halaman panjang) — replika satu file HTML desktop landscape.
- Sidebar: urutan item Create (+), Home, Projects, Templates, Brand, Traceline Group AI, Apps; "Invite people"; dua kartu tip "Star designs and folders" dan "Star for your team"; daftar Recent designs dengan "Set up your Brand" dua kali, "Brush up on Social Me…" (elipsis dipertahankan, judul tidak dilengkapi), "Craft Presentations", "Learn the basics".
- Banner: gradien ungu → biru → teal/turquoise; headline "What will you design today?"; tab Your designs / Templates (aktif) / Traceline Group AI.
- Pencarian: "Search millions of templates".
- Chip: keenam chip verbatim, berurutan: "Boost productivity", "Print Products", "Presentation", "Food", "Social media", "Design Type".
- Grid template: ketujuh judul verbatim dengan huruf besar/kecil persis ("SUMMER CAMPS", "Kids summer camp", "SUMMER PARTY 28 JUNE", "NOW HIRING", "UPCOMING EVENTS For JUNE", "SPRING SALE", "EVENT 2025"); tanggal "28 JUNE", "For JUNE", "2025" adalah snapshot capture 22 Nov 2026, tidak diubah.
- Interaksi: tab hanya memindahkan penanda aktif (isi tab lain tidak teramati, jadi tidak dikarang); pencarian dan chip tidak memfilter ke hasil karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada top bar/logo Traceline Group, bel, avatar, tombol "Start designing", kartu cookie, section "Tools to power your best work" / "Templates for absolutely anything" / "Unlock Traceline Group's creative ecosystem", footer tujuh kolom, form, popup, modal, newsletter, pagination, "load more", video player, pengalih bahasa, atau toggle gelap/terang — semuanya milik halaman marketing logged-out atau tidak teramati di screen ini, dan sengaja tidak ditambahkan.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs screen asli di ScreenShelf dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk menutup item 2, 3, 4, 5 (ikon, penanda aktif, kolom grid, item sidebar aktif).
11. Observasi ulang screen Traceline Group di ScreenShelf sampai detail image termuat, untuk menutup item 1, 2, 3, 4, 6, 7, 8 (thumbnail, ikon, penanda, kolom grid, berat font, jarak, bentuk "Invite people"/kartu tip).

## Batasan yang jujur
- Isi di balik login: screen ini SENDIRI adalah tampilan setelah login — halaman tujuan sidebar (Create, Home, Projects, Templates, Brand, Traceline Group AI, Apps) dan isi tab "Your designs" / "Traceline Group AI" tidak teramati di capture ini; hanya satu screen ini yang direplikasi.
- Data dinamis: grid template dan Recent designs adalah snapshot capture 22 Nov 2026 — di replika tampil apa adanya sebagai snapshot, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1).
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Detail image ScreenShelf tidak load saat observasi (grey placeholder + spinner, masih blank setelah 6–8 detik) — ini akar dari sebagian besar perbedaan di atas; observasi ulang diperlukan untuk menutupnya.
