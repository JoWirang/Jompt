# Prompt Final — Clearway 58 iOS Clearway 58 & Clearway 58 (batch 281, #1405, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway58.example — dicek terminal 1 Des 2026, halaman Mobbin 552.870 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 58 — tidak ada file CSS layar Clearway 58 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, kotak kode, keypad, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar. Satu-satunya nilai timing yang DINYATAKAN di layar adalah "This code should arrive within 8s" (lihat §8A baris 7).

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; H1 "Verify your" / "number"; "Enter code we've sent by text to" / "+16502137379." + "Change number" abu-abu redup; label "Code"; enam kotak kode kosong, kotak pertama kursor vertikal biru; "This code should arrive within 8s" + tombol lingkaran abu-abu muda dengan chevron kanan; keypad putih membulat ("1", "2 ABC", "3 DEF" / "4 GHI", "5 JKL", "6 MNO" / "7 PQRS", "8 TUV", "9 WXYZ" / sel kosong, "0", hapus ⌫); home indicator hitam di bawah "0".

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Verify your" / "number".
3. "Enter code we've sent by text to" / "+16502137379." / "Change number".
4. "Code".
5. "This code should arrive within 8s".
6. Keypad: "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "0" / hapus.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Kursor dan chevron dibangun sebagai karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Nomor "+16502137379." dibangun sebagaimana ditampilkan (dengan titik). "8s" dibangun persis sebagaimana ditampilkan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Verify your number" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris "Enter code we've sent by text to" + nomor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "Code" + enam kotak kode kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keypad (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Petunjuk kedatangan kode "This code should arrive within 8s" — interval kedatangan yang DINYATAKAN aplikasi (batas atas 8 detik, tidak presisi) | 8 detik (batas atas, dinyatakan di layar) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 58 iOS Clearway 58 & Clearway 58 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Clearway 58 & Clearway 58", "Creating Account", "Onboarding".
- Terminal: halaman Mobbin 552.870 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. "8s" adalah interval yang dinyatakan aplikasi (tidak diukur/diuji); nomor "+16502137379." dibangun sebagaimana ditampilkan.
