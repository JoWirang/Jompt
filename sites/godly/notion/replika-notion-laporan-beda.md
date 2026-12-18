# LAPORAN PERBEDAAN — Replika vs Screen Asli: Notion — Web, Workspace home
# URL (screen yang ditangkap): https://driftlessplus.example
# URL produk: https://driftlessplus.example
# JENIS SITUS: SaaS / web app — SATU SCREEN workspace home (sudah login)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/07-notion/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-notion-spesifikasi.md) dan berkas observasi
# (design-prompts/mobbin-research-2026-11-22.md §6 dan
# replika-website/mobbin-fase-0-batch1-2026-11-22.md §07), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# capture Mobbin dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 10). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, 11 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 32 string kunci terkonfirmasi ada di index.html
  ("Good evening", "Ask or find anything from your workspace…", "Recently visited",
  "Upcoming events", "My tasks", "Welcome to Notion!", "Alex Smith's Noti…",
  "SLMobbin Creative Strat…", "Weekly To-do List", "Habit Tracker",
  "Start collaborating", "Settings", "Templates", "Trash", "Ask", "Research",
  "Build", "All sources", "Teamspace Home" (2 kartu), "Document Hub", "Land…",
  "Today July 11", "Landing page", "Saturday July 12", "Flag Banner", "Ad Spot",
  "July 11, 2025", "July 15, 2025", "Creative pipeline", "New task").
- Yang paling merusak kemiripan: thumbnail sampul kartu "Recently visited" diganti
  stand-in gradien (foto/sampul asli berhak cipta, tidak bisa disalin mentah), dan
  beberapa detail (pilihan terpilih segmented control, pemetaan thumbnail ke kartu,
  bentuk persis ikon) tidak terverifikasi di catatan sehingga replika memakai
  pendekatan netral yang ditandai di sini.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Recently visited — thumbnail kartu | Sampul asli: marmer teal, tangan melambai, kompas, ikon dokumen merah (foto/gambar berhak cipta) | Keempat thumbnail diganti stand-in gradien CSS (teal marmer, kuning hangat, biru-abu kompas, merah dokumen); 2 kartu lainnya memakai gradien netral | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Recently visited — pemetaan thumbnail | Research menyebut 4 deskripsi thumbnail untuk 6 kartu, tanpa pemetaan kartu mana memakai yang mana | Replika memetakan berurutan: kartu 1 teal, kartu 2 tangan melambai, kartu 3 kompas, kartu 4 dokumen merah; kartu 5–6 gradien netral | Observasi ulang capture Mobbin dan catat thumbnail tiap kartu satu per satu; sesuaikan pemetaan | Medium |
| 3 | Screen | Kotak AI — segmented Ask / Research / Build | Ada satu pilihan terpilih (yang mana tidak tercatat di observasi) | Ketiga segmen ditampilkan netral, tanpa penanda terpilih | Observasi ulang capture dan tandai segmen yang terpilih; jangan menebak | Medium |
| 4 | Screen | Sidebar — ikon tiap item | Ikon tiap item sidebar (Search, Home, Inbox, halaman Private, Settings, Templates, Trash) ada, bentuk persisnya tidak terverifikasi satu per satu | Replika memakai karakter/ikon generik (⌕ ⌂ ✉ ▤ ⚙ ▦ 🗑) sebagai pendekatan | Observasi ulang bentuk ikon tiap item dan ganti dengan ikon yang sesuai | Medium |
| 5 | Screen | Kotak AI — ikon attach / @ / send | Ikon attach, "@", dan send ada di kanan bawah kotak; bentuk persisnya tidak terverifikasi | Replika memakai 📎, "@" teks, dan panah ↑ dalam lingkaran sebagai pendekatan | Observasi ulang bentuk ikon dan samakan | Low |
| 6 | Screen | Sidebar — penanda aktif "Home" | "Home" ditandai terpilih; bentuk penanda persisnya tidak terverifikasi lebih jauh | Replika memakai latar abu muda (#EFEFEF) pada baris "Home" | Verifikasi bentuk penanda aktif yang sebenarnya dari capture dan samakan | Low |
| 7 | Screen | My tasks — baris "Ad Spot" | Hanya tanggal "July 15, 2025" yang teramati; label/properti lain tidak tercatat | Baris "Ad Spot" hanya berisi checkbox + nama + tanggal, tanpa tag | Observasi ulang apakah ada label/properti lain pada baris ini; bila ada, tambahkan | Low |
| 8 | Screen | Responsif | Layout tablet/mobile tidak teramati | Replika hanya layout desktop landscape (flex dua kolom, tanpa media query khusus) | Amati capture di viewport tablet/mobile bila tersedia, lalu bangun layout persisnya; jangan ditebak dari desktop | Medium |
| 9 | Screen | Tipografi & warna | Font sans geometris; tidak ada nama font yang dipublikasikan; hex tidak tersedia | Font sistem (Segoe UI/Inter/Helvetica/Arial) sebagai pendekatan; hex perkiraan visual dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: pengalih workspace "Alex Smith's Noti…" (terpotong seperti aslinya, tidak dilengkapi), Search, Home (dipilih), Inbox; kelompok "Private" ("SLMobbin Creative Strat…", "Welcome to Notion!", "Weekly To-do List", "Habit Tracker"); kelompok "Shared" ("Start collaborating"); Settings, Templates, Trash.
- Sapaan: "Good evening" (bold, besar, rata kiri, tanpa sub-teks tambahan).
- Kotak AI: placeholder "Ask or find anything from your workspace…", segmented "Ask / Research / Build", "All sources", ikon attach/@/send di kanan bawah.
- "Recently visited": 6 kartu berurutan dengan judul verbatim termasuk pemotongan ("SLMobbin Creative…", "Welcome to Notion!", "Teamspace Home", "Document Hub", "Teamspace Home" dua kali, "Land…").
- "Upcoming events": "Today July 11" — "Landing page"; "Saturday July 12" — "Flag Banner"; titik ungu di depan tiap event.
- "My tasks": "Landing page" dicentang (dengan coretan), "July 11, 2025", "Creative pipeline"; "Ad Spot", "July 15, 2025"; tombol solid biru "New task" di kanan bawah blok tugas.
- Tanggal snapshot dipertahankan apa adanya (Juli 2025) — tidak diubah ke tanggal observasi (22 Nov 2026).
- Arsitektur: SATU screen, bukan multi-halaman dan bukan satu halaman panjang; tidak ada header/top bar terpisah, tidak ada footer.
- Yang TIDAK ADA tetap tidak ada: tidak ada form login, popup, banner cookie, tombol marketing ("Get Notion free"), panel "Agents", avatar pengguna, video, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top" — semua itu tidak ada di screen yang ditangkap ini.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs capture Mobbin dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 2, 3, 4, 5, 7 (pemetaan thumbnail, segmen terpilih, bentuk ikon, label baris "Ad Spot") dan item 8 (layout tablet/mobile bila tersedia).

## Batasan yang jujur
- Isi di balik login: screen ini sendiri adalah tampilan setelah login; alur login tidak ditiru (melihat capture tidak butuh sign-in). Isi halaman-halaman workspace yang judulnya terlihat di sidebar/kartu tidak teramati — replika hanya meniru screen home ini.
- Data tanggal: semua tanggal di screen adalah snapshot capture (Juli 2025), ditampilkan apa adanya — bukan tanggal live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
