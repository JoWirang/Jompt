# Prompt Final — Ridgeline 70 iOS Ridgeline 70 & Report (batch 265, #1324, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline70.example — dicek terminal 1 Des 2026, halaman Mobbin 509.225 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Ridgeline 70 — tidak ada file CSS layar Ridgeline 70 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, teks yang diketik, baris lampiran, keyboard, karet teks berkedip, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman abu-abu muda.
- Layar: latar putih; status bar "9:41" hitam; header chevron "<" + "Report technical problem" (H1) di tengah + "Send" teks biasa di kanan (bukan biru, bukan tombol terisi — state tidak diklaim); area entri teks "feature test" + karet teks biru tipis; baris lampiran dua pill "Screenshot" dan "Upload"; keyboard iOS bawah (tombol huruf sebagai span individual: q w e r t y u i o p / a s d f g h j k l / shift + z x c v b n m + hapus ⌫ / "123" + emoji + space bar lebar dengan "EN" abu-abu kecil samar di ujung kanan + return ↵; baris bawah ikon globe + mikrofon); gambar berakhir di baris globe/mikrofon. Tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Report technical problem" (H1) / "Send".
3. "feature test".
4. "Screenshot" / "Upload".
5. Keyboard: "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "a", "s", "d", "f", "g", "h", "j", "k", "l", "z", "x", "c", "v", "b", "n", "m", "123", "EN".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Tombol keyboard sebagai span individual. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Report technical problem". Frasa "Ridgeline 70 & Report" TIDAK dibangun sebagai teks layar (hanya H1/tag Mobbin). "Send" dibangun sebagai teks biasa, bukan tombol biru.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Report technical problem" + "Send" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks yang diketik "feature test" + karet teks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris lampiran "Screenshot" / "Upload" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Perilaku karet teks berkedip (tidak teramati dari tangkapan statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 70 iOS Ridgeline 70 & Report Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Ridgeline 70 & Report", "Reporting", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 509.225 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
