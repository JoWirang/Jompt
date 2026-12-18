# Prompt Final — Alder Systems 18 iOS Alder Systems 18 (batch 282, #1406, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems18.example — dicek terminal 1 Des 2026, halaman Mobbin 496.560 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 18 — tidak ada file CSS layar Alder Systems 18 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, daftar, tombol, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; baris progres (titik hitam terpotong di tepi kiri + ikon lingkaran + ~13 titik abu-abu muda); H1 "What’s your Alder Systems 18?"; daftar tujuh baris etnisitas dengan kotak centang di kanan ("Southeast Asian" dicentang ungu); "Visible on profile" (kotak ungu dicentang, teks abu-abu kecil); "Wondering why we ask this? Learn more." ("Wondering why we ask this?" abu-abu muda, "Learn more." tautan ungu); tombol lingkaran ungu dengan chevron ">" putih di kanan bawah; home indicator hitam di paling bawah.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "What’s your Alder Systems 18?".
3. "Native American" / "Pacific Islander" / "South Asian" / "Southeast Asian" / "White/Caucasian" / "Other" / "Prefer not to say".
4. "Visible on profile".
5. "Wondering why we ask this? Learn more.".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Apostrof keriting (’) di "What’s" dibangun persis sebagaimana di laporan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "What’s your Alder Systems 18?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris progres (titik + ikon lingkaran + ~13 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar tujuh baris etnisitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Visible on profile" + "Wondering why we ask this? Learn more." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran ungu ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 18 iOS Alder Systems 18", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin 496.560 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Titik progres pertama terpotong di tepi kiri gambar; makna ikon lingkaran tidak terverifikasi.
