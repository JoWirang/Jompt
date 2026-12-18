# Prompt Final — Linden Kitchen Nine iOS Linden Kitchen Nine (batch 282, #1409, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lindenkitchennine.example — dicek terminal 1 Des 2026, halaman Mobbin 517.353 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Linden Kitchen Nine — tidak ada file CSS layar Linden Kitchen Nine yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, baris jawaban, tombol, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; indikator progres di tengah (titik hitam + gelas anggur dalam lingkaran + 3 titik abu-abu pucat); H1 "Do you drink?"; baris jawaban "Yes" / "Sometimes" (dipilih, radio ungu gelap) / "No" / "Prefer not to say"; ruang kosong putih besar; "Visible on profile" (kotak ungu dicentang) + tombol lingkaran ungu ">" di kanan bawah; home indicator hitam di paling bawah.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Do you drink?".
3. "Yes" / "Sometimes" / "No" / "Prefer not to say".
4. "Visible on profile".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Do you drink?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Indikator progres (titik + gelas anggur + 3 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris jawaban Yes / Sometimes / No / Prefer not to say (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Visible on profile" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran ungu ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Linden Kitchen Nine iOS Linden Kitchen Nine", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin 517.353 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. URL gambar adalah token terenkode panjang, tidak dibangun.
