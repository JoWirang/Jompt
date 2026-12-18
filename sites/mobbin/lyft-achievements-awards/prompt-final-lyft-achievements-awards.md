# Prompt Final — Clearway 380 iOS Clearway 380 & Awards (batch 271, #1354, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway380.example — dicek terminal 1 Des 2026, halaman Mobbin 484.722 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 380 — tidak ada file CSS layar Clearway 380 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, grid badge, ruang putih bawah, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih polos di seluruhnya; status bar "9:41" hitam dengan panah lokasi hitam kecil; header "×" hitam tipis di kiri + "Your badges" di tengah hitam tebal (H1); grid badge 3 kolom × 2 baris — "Marathoner" / "5 miles" (pentagon emas/kuning, speedometer, pill "New"), "Five-Star" / "Rider" / "1 rating" (pentagon gradien oranye/emas, bintang, pill "New"), "Lyftiversar" / "y" / "Not Started" (pentagon abu-abu sangat pucat, gembok, TANPA pill "New"), "Top Tipper" / "Not Started" (pentagon abu-abu pucat, gembok, TANPA pill "New"), "Helping" / "Hand" / "1 donation" (shield hijau, hati magenta/ungu, tangan peach, pill "New"), "Two-" / "Wheeler" / "2 rides" (shield biru, dua roda sepeda, pill "New"); pill "New" total ×4; di bawah grid hamparan putih kosong (~55% bawah).

## Layar (urutan baca)
1. Status bar "9:41" + panah lokasi + ikon sinyal/Wi-Fi/baterai.
2. "×" + "Your badges" (H1).
3. "Marathoner" / "5 miles" (pill "New").
4. "Five-Star" / "Rider" / "1 rating" (pill "New").
5. "Lyftiversar" / "y" / "Not Started".
6. "Top Tipper" / "Not Started".
7. "Helping" / "Hand" / "1 donation" (pill "New").
8. "Two-" / "Wheeler" / "2 rides" (pill "New").
9. Ruang putih kosong bawah.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon badge dibangun sebagai panel warna CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Your badges". Kata "Lyftiversary" dibangun TERPUTUS sebagai "Lyftiversar" / "y" sebagaimana ditampilkan; "Lyftiversary" penuh hanya disebut di panel catatan. Strip hitam arang "Clearway 380" + "curated by Mobbin" di paling bawah file sumber TIDAK dibangun (footer file Mobbin). TIDAK ADA navigation/tab bar bawah, home indicator, tombol CTA, pencarian, profil, progress bar, scroll bar, notifikasi, baris badge tambahan, atau paragraf deskriptif.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "×" + "Your badges" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Badge baris 1 — Marathoner (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Badge baris 1 — Five-Star Rider (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Badge baris 1 — "Lyftiversar / y" terkunci (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Badge baris 2 — Top Tipper terkunci / Helping Hand / Two-Wheeler (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Ruang putih kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 380 iOS Clearway 380 & Awards Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Clearway 380 & Awards" dan "Badge", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 484.722 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Angka "5 miles", "1 rating", "1 donation", "2 rides" adalah teks statistik, bukan durasi.
