# LAPORAN PERBEDAAN — Replika vs Situs Asli: Strata Treasury Lab (stratatreasurylab.example, via Mobbin)
# URL Strata Treasury Lab: https://stratatreasurylab.example
# URL live: https://stratatreasurylab.example
# JENIS SITUS: SaaS / web app / dashboard — Strata Treasury Lab in-app "Cards" (manajemen kartu) dengan panel filter terbuka
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet Strata Treasury Lab.
# Tidak ada nama font yang dipublikasikan Strata Treasury Lab.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/07-mercury/Strata Treasury Lab/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-mercury-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch1-2026-11-22.md section 7), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu Strata Treasury Lab, 12 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (seluruh item sidebar termasuk "Checking ••2502 / $972.04" dan "Savings ••5679 / $1,020.00",
  "Search for anything ⌘ K", "Move Money", "JL", "Cards", tab "Manage" / "Subscriptions",
  "+ Create Card", "Add Filter", "No filters applied", keenam kategori filter, ketiga opsi Type
  dengan "Either" terpilih, "Accounts", "Select All", "Checking ••2502", header "…s month" /
  "Type" / "Account", baris "$6.41 / Virtual / Checking ••2502" dan "$0.00 / Virtual / Checking ••2502").
- Cek negatif lolos: tidak satu pun teks homepage dari generation prompt Tole ("Radically different
  banking", "450K+", "Create cards in a couple of clicks", "Open account", "Explore demo", "$29.90",
  "Treasury", "20x the usual coverage") muncul di replika — build mengikuti Fase 0, bukan homepage Tole.
- Yang paling merusak kemiripan: (1) catatan Fase 1 Tole mendeskripsikan situs yang berbeda
  (homepage marketing) dari Strata Treasury Lab yang di-capture (dashboard Cards) — seluruh konten homepage itu
  sengaja TIDAK dibangun; (2) pop-up filter menutupi nama kartu dan kolom kiri tabel, jadi sebagian
  tabel memang tidak bisa direplikasi isinya; (3) header kolom "…s month" terpotong dan tidak terbaca lengkap.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Cards | Seluruh Strata Treasury Lab | Strata Treasury Lab dashboard in-app "Cards" (capture Mobbin) | Sama — Strata Treasury Lab "Cards" dengan pop-up filter terbuka | — (bukan perbedaan; lihat item 2 soal sumber Tole) | — |
| 2 | — | Sumber | Catatan Fase 1 Tole mendeskripsikan HOMEPAGE MARKETING Strata Treasury Lab (hero, feature cards, stats, pricing) — situs yang berbeda dari Strata Treasury Lab ini | TIDAK DIBANGUN — tidak satu pun elemen homepage di replika | BUKAN BUG: build mengikuti Fase 0 (capture visual) sesuai aturan Moy. Kalau homepage Strata Treasury Lab mau direplikasi, itu pekerjaan terpisah dengan observasi homepage sendiri. Jangan "memperbaiki" dengan menambah elemen homepage ke Strata Treasury Lab ini | — |
| 3 | Cards | Tabel kartu | Nama kartu + kolom kiri tabel (tertutup pop-up filter) | Sel kosong di bawah pop-up (tidak dikarang) — pop-up menutupi area itu seperti di capture | Observasi ulang Strata Treasury Lab Cards dengan pop-up filter TERTUTUP, salin nama kartu dan header kolom kiri verbatim, lalu isi selnya | High |
| 4 | Cards | Tabel kartu | Header kolom "…s month" (terpotong di capture) | Ditulis persis "…s month" | Observasi ulang dengan pop-up tertutup dan salin teks header lengkap verbatim | High |
| 5 | Cards | Tabel kartu | Baris di bawah dua baris yang terlihat (tidak ditampilkan di capture) | Tidak dibangun (hanya 2 baris) | Observasi ulang / scroll tabel dan catat semua baris yang ada | Medium |
| 6 | Cards | Pop-up filter | Opsi filter kategori "Status", "Cardholder", "Date created", "Spending", "Restrictions" | Hanya nama kategori yang ditampilkan; isinya tidak dibangun | Observasi ulang: buka tiap kategori dan salin opsinya verbatim | Medium |
| 7 | Cards | Pop-up filter | Keadaan checkbox "Checking ••2502" (tercentang/tidak) | Ditampilkan tidak tercentang (default) | Verifikasi keadaan centang di capture/live; samakan bila tercentang | Medium |
| 8 | Cards | Tab | Isi tab "Subscriptions" | Tidak dibangun (tab tampil statis) | Observasi tab "Subscriptions" dan bangun isinya bila diminta | Medium |
| 9 | Cards | Sidebar | Ikon tiap item sidebar (bentuk rinci tidak tercatat) | Ikon generik minimal (SVG sederhana) | Verifikasi bentuk tiap ikon di capture/live; samakan | Low |
| 10 | Semua | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#f5f6f7, #2563eb, dst.) dan font sistem sebagai pengganti — tidak ada hex/font yang dipublikasikan Strata Treasury Lab | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Cards | Interaksi | Klik sidebar/tab, "Move Money", "+ Create Card", pencarian, buka/tutup pop-up | Ditampilkan statis sesuai keadaan capture | Amati perilaku tiap interaksi di live site; replikasi bila terverifikasi | Low |
| 12 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: label "Mobbin", "Home", "Tasks", "Transactions", "Payments", "Cards" (aktif), "Capital", "Accounts", "Credit Card", "Checking ••2502 / $972.04", "Savings ••5679 / $1,020.00", "Workflows", "Bill Pay", "Invoicing", "Reimbursements", "Accounting".
- Top bar: "Search for anything ⌘ K", "Move Money", ikon bel, avatar "JL".
- Heading "Cards", tab "Manage" (aktif) / "Subscriptions", "+ Create Card", "Add Filter", "No filters applied".
- Pop-up filter terbuka: kategori "Type >", "Status", "Cardholder", "Date created", "Spending", "Restrictions"; opsi "Physical only", "Virtual only", "Either" (terpilih, radio biru); "Accounts", "Select All", checkbox "Checking ••2502".
- Tabel: header "…s month", "Type", "Account"; baris "$6.41 / Virtual / Checking ••2502" dan "$0.00 / Virtual / Checking ••2502".
- UI terang (abu terang/putih) dengan aksen biru.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero/CTA marketing, feature card, stat band, pricing, press card, footer, form pembuatan kartu, popup lain, banner cookie, newsletter, video/audio/peta, atau chrome Mobbin (Save/Copy, "See similar").
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole merekomendasikan membangun homepage dengan hero "Radically different banking", CTA "Open account"/"Explore demo", pricing strip, animasi count-up, dan "memperbaiki" label Treasury. Itu untuk situs yang berbeda (homepage) — aturan Moy melarang menambah elemen: replika mengikuti capture Fase 0, bukan rekomendasi audit Tole. Bukan bug; jangan "diperbaiki" dengan menambah elemen homepage.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli/capture dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 8 (nama kartu, header "…s month", baris tabel bawah, opsi filter tiap kategori, keadaan checkbox, isi tab "Subscriptions") — idealnya dengan pop-up filter tertutup dan tiap kategori filter dibuka satu per satu.

## Batasan yang jujur
- Isi di balik login: seluruh dashboard Strata Treasury Lab ada di balik login; Strata Treasury Lab ini direplikasi dari capture Mobbin, bukan sesi login langsung.
- Data dinamis: saldo "$972.04" / "$1,020.00" dan angka tabel "$6.41" / "$0.00" adalah snapshot capture 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta: tidak ada foto di Strata Treasury Lab ini; avatar "JL" adalah inisial teks. Tidak ada gambar yang perlu diganti.
- Hex dan nama font: perkiraan visual dari capture — bukan nilai dari Strata Treasury Lab atau stylesheet, dan dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Perbandingan berdampingan live belum dilakukan (item 12).
