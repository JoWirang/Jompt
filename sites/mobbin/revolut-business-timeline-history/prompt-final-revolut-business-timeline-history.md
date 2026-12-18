# Prompt Final — Northbound 341 Business iOS Northbound 341 & History (batch 276, #1378, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound341.example — dicek terminal 1 Des 2026, halaman Mobbin 474.505 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 341 Business — tidak ada file CSS layar Northbound 341 Business yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, baris atas, H1, kolom pencarian, baris transaksi, label bagian, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar hitam: status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai; baris atas panah kembali + ikon download; H1 "Transactions"; kolom pencarian "Search"; pill "Filters"; label "Today"; kartu transaksi abu-abu sangat gelap dengan empat baris ("Main · US dollar → Main · SGD" / "11:17 AM ·" + nama redaksi / "-$0.50" / "+S$0.64"; baris 2 terbungkus dua baris; "Sent via Payout link" / "11:06 AM ·" / "Travel" / "-S$1"; "To" + nama redaksi / "11:03 AM ·" / "Expense info required" oranye / "Travel" / "-S$1"); label "December 1"; kartu kedua yang terpotong dengan satu baris ("From" + nama redaksi / "7:51 PM" / "+S$10"). TIDAK ADA tab bar, TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Panah kembali + ikon download.
3. H1 "Transactions" + kolom pencarian "Search" + pill "Filters".
4. Label "Today" + kartu transaksi (empat baris).
5. Label "December 1" + kartu kedua yang terpotong (satu baris).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Bendera dan ikon dibangun sebagai panel CSS. Label Mobbin TIDAK dibangun sebagai konten layar. Jumlah/waktu adalah teks statistik/waktu, BUKAN durasi. Label transaksi di layar menampilkan literal "Main · USD → Main · SGD" — di build ditulis deskriptif "Main · US dollar → Main · SGD" sesuai aturan Jo 26 Nov 2026. Nama yang di-blur/redaksi dibangun sebagai bar abu-abu, BUKAN ditebak. Kartu "December 1" dibangun hanya dengan baris pertama yang terlihat dan terpotong di tepi bawah — TIDAK ADA tab bar atau home indicator yang dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris atas: panah kembali + ikon download (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Transactions" + kolom pencarian "Search" + pill "Filters" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "Today" + dua baris pertukaran "Main · USD → Main · SGD" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Sent via Payout link" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "To" + "Expense info required" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Label "December 1" + kartu kedua yang terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 341 Business iOS Northbound 341 & History Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Stacked List", "Badge", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 474.505 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Literal "USD" di label transaksi ("Main · USD → Main · SGD") ditulis deskriptif "Main · US dollar → Main · SGD" di build. Nama redaksi dibangun sebagai bar abu-abu; kartu "December 1" terpotong di sumber (hanya baris pertama).
