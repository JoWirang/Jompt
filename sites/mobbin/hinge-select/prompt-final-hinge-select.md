# Prompt Final — Kestrel Works 25 iOS Select (batch 282, #1410, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks25.example — dicek terminal 1 Des 2026, halaman Mobbin 481.360 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Kestrel Works 25 — tidak ada file CSS layar Kestrel Works 25 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, kartu, tombol) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih; latar di dalam ponsel sage pucat/hijau-abu-abu.
- Status bar "9:41"; garis progres tipis di bawah status bar (gelap di kiri, terang di kanan); H1 "Which gender best describes you?" (2 baris, tengah); subteks "You’ll be matched with daters interested in men."; kartu "Man" (dipilih, radio hitam) dengan kotak inset "+ Want to share more?", "Woman", "Nonbinary"; "Learn more about how we use your gender to recommend people on Kestrel Works 25" ("Learn more" digarisbawahi); "Visible on profile" (kotak hitam dicentang) + tombol lingkaran hitam ">" di kanan bawah. TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Which gender best describes you?".
3. "You’ll be matched with daters interested in men.".
4. "Man" / "+ Want to share more?" / "Woman" / "Nonbinary".
5. "Learn more about how we use your gender to recommend people on Kestrel Works 25".
6. "Visible on profile".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Apostrof keriting (’) di "You’ll" dibangun persis sebagaimana di laporan. Proporsi isi garis progres dan hex latar sage adalah pendekatan (tidak diukur) — dicatat di §12.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Which gender best describes you?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Garis progres atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subteks "You’ll be matched with daters interested in men." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu Man / Woman / Nonbinary (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "Learn more about how we use your gender..." + "Visible on profile" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol lingkaran hitam ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 25 iOS Select Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: Select, Account Setup, Tile, Radio Button, Starting & Completing.
- Terminal: halaman Mobbin 481.360 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Hex latar sage dan proporsi isi garis progres tidak diukur (pendekatan). Kartu carousel Sesame tanpa judul/alt.
