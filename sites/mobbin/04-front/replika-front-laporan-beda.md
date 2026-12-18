# LAPORAN PERBEDAAN — Replika vs Screen Asli: ClearLedger 67 (Web)
# URL ScreenShelf: https://clearledger67.example
# URL produk (live, marketing homepage): https://clearledger67.example
# JENIS SITUS: SaaS / web app — SATU screen web (shared team ClearLedger 67 / chat detail)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/04-front/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-front-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/mobbin-research-2026-11-22.md §9 dan
# ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md §04), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs screen asli di ScreenShelf dibuka bersamaan di browser) TIDAK dilakukan pada
# pass ini — itu sisa pekerjaan yang tercatat di bawah (item 9). Semua perbedaan di
# bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, 13 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Issue a refund", "Assigned to me", "Product Insights", "Alex S.",
  "Add internal comment", "Faster delivery", "Jane > Me — Re: Issue on Your Order",
  "Aug 4, 6:37 AM", "Aug 4, 6:30 AM", "a customer has sent their acco…",
  "Archive in my ClearLedger 67", "VIP", "Tag added", "Sam Lee",
  "a customer has sent their account number for us to refund her order to, because
  the item she ordered is out of stock", "Assigned to Alex Smith",
  "Open in Product Insights", "Alright I'll wait. Thanks! On Sun…",
  "Jane > Me, 2d…", "Setup guide", "[Demo] Support", "[Demo] Analytics",
  "[Demo] Live Chat", "SLScreenShelf", "222", "Sandbox").
- Yang paling merusak kemiripan: isi email yang terpotong di catatan observasi
  (snippet, balasan Jane, header kartu) tidak bisa dilengkapi tanpa mengarang —
  replika menampilkannya terpotong persis seperti di catatan, dan itu dicatat
  sebagai keterbatasan, bukan diperbaiki dengan karangan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Detail — isi ClearLedger 67 | Isi email lengkap (balasan Jane dan pesan Sam Lee utuh) | Balasan Jane ditampilkan terpotong persis seperti catatan: "Re: Issue on Your Order — Alright I'll wait. Thanks! On Sun…"; header kartu "Jane > Me, 2d…" juga terpotong; snippet daftar "a customer has sent their acco…" terpotong | Observasi ulang screen di ScreenShelf (atau di aplikasi ClearLedger 67 bila ada akses) dan salin isi email lengkap verbatim, lalu ganti potongan "…" dengan teks asli. Jangan mengarang kelanjutannya | High |
| 2 | Screen | Daftar tengah | Baris "Jane > Me — Re: Issue on Your Order" dengan tanggalnya; kemungkinan ada baris lain di bawah "Issue a refund" | Baris Jane ditampilkan TANPA tanggal (tidak tercatat); tidak ada baris di bawah "Issue a refund" (tidak tercatat) | Observasi ulang: catat tanggal baris Jane dan apakah ada baris lain di bawahnya; tambahkan bila teramati | Medium |
| 3 | Screen | Detail — header ClearLedger 67 | Posisi kiri/kanan persis menu "…", ikon snooze, assignee, tombol archive, baris tag | Posisi disusun mengikuti urutan yang tercatat (judul → "…" + snooze kanan; assignee kiri + archive kanan; tag di bawah) — posisi ini pendekatan, bukan hasil pengukuran | Verifikasi posisi persis tiap elemen dari tangkapan dan samakan | Medium |
| 4 | Screen | Sidebar + detail — ikon "S" Shared | Ikon "S" berwarna pada tiap item Shared (warna persis per item tidak tercatat) | SLScreenShelf dan Product Insights memakai ikon "S" ungu; Sandbox teal; [Demo] Support/Analytics/Live Chat abu — warna-warna ini PERKIRAAN, bukan hasil observasi | Verifikasi warna persis tiap ikon "S" dari tangkapan dan samakan | Medium |
| 5 | Screen | Rail ikon kanan | Ikon-ikon vertikal (teramati: merah, teal, hijau) — jumlah, urutan, dan fungsi tidak tercatat | Tiga kotak warna (merah, teal, hijau) sebagai pengganti ikon — bentuk persis ikon tidak diketahui | Observasi ulang rail kanan: catat jumlah, urutan, dan bentuk tiap ikon; ganti kotak warna dengan ikon yang sesuai | Medium |
| 6 | Screen | Interaksi | Perilaku klik tab (All/Tasks/Discussions), klik baris, klik tombol, ketik di composer, pencarian sidebar | Tab dan baris hanya mengganti state visual terpilih (pill abu / border biru); klik tombol dan composer tidak melakukan apa pun; tidak ada isi dropdown "ClearLedger 67 ▾" / "Alex S. ▾" | Tidak ada perbaikan tanpa observasi interaksi live di aplikasi ClearLedger 67 (screen ini tangkapan statis di ScreenShelf) — perilaku fungsional di balik login tidak bisa diverifikasi dari tangkapan | Low |
| 7 | Screen | Tipografi | Font sans antarmuka ClearLedger 67; tidak ada nama font yang dipublikasikan | Font sistem (Segoe UI/system sans/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 8 | Screen | Warna | Hex adalah perkiraan visual dari tangkapan | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 9 | Screen | Responsif | Layout tablet/mobile tidak teramati | Replika dibangun sebagai layout desktop landscape satu screen (min-width 1100 px); perilaku di viewport kecil adalah asumsi fallback, bukan hasil observasi | Amati screen di viewport tablet/mobile (bila tersedia), lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU screen web, tiga kolom + rail ikon kanan — bukan multi-halaman, bukan satu halaman panjang.
- Sidebar kiri: "ClearLedger 67 ▾", kolom search + tombol "+" ungu, "Open 3", "Assigned to me 1", "Subscribed 2", "Later", "Done", "Drafts 2", "Sent", "Trash", "Spam"; section "Shared" ("SLScreenShelf 222", "Product Insights 222", "Sandbox", "[Demo] Support", "[Demo] Analytics", "[Demo] Live Chat") dengan ikon "S"; tombol "Setup guide" di bawah.
- Daftar tengah: header "Open" + ikon filter/sort, tab "All" (terpilih, pill abu) / "Tasks" / "Discussions"; baris "Faster delivery" (Aug 4, 6:37 AM), "Jane > Me — Re: Issue on Your Order", baris terpilih "Issue a refund — a customer has sent their acco…" (Aug 4, 6:30 AM) dengan border biru.
- Detail kanan: judul "Issue a refund", menu "…", ikon snooze, assignee "Alex S. ▾" (avatar kuning), tombol "Archive in my ClearLedger 67", tag "Product Insights" (badge "S" ungu) + "1" + badge "VIP" emas.
- Isi ClearLedger 67: kartu Jane ("Jane > Me, 2d…" + "Re: Issue on Your Order — Alright I'll wait. Thanks! On Sun…"), divider "Tag added", kartu Sam Lee ("a customer has sent their account number for us to refund her order to, because the item she ordered is out of stock"), divider "Assigned to Alex Smith", tombol "Open in Product Insights" (biru-abu), composer "Add internal comment" dengan ikon attach/emoji.
- Rail kanan: ikon vertikal (merah, teal, hijau).
- Yang TIDAK ADA tetap tidak ada: tidak ada header global/top bar, logo ClearLedger 67, footer, loader, form, popup, banner cookie, pagination, video, pengalih bahasa, atau toggle gelap/terang. Chrome ScreenShelf (banner "Log in to explore more") tidak direplikasi — itu bingkai ScreenShelf, bukan screen ClearLedger 67.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs screen asli di ScreenShelf dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 1, 2, 3, 4, 5 (isi email lengkap, tanggal baris Jane, posisi header detail, warna ikon "S", isi rail kanan).

## Batasan yang jujur
- Isi di balik login: screen ClearLedger 67 yang sebenarnya berada di balik login workspace ClearLedger 67 — yang direplikasi di sini hanyalah tampilan satu tangkapan screen dari ScreenShelf, bukan aplikasi yang berfungsi.
- Data dinamis: angka, nama, tanggal, dan isi pesan adalah snapshot saat observasi (22 Nov 2026), bukan data live.
- Foto/avatar berhak cipta tidak disalin mentah — avatar diganti lingkaran kuning polos (sesuai deskripsi "avatar kuning") dan dicatat di sini; ikon rail diganti kotak warna (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
