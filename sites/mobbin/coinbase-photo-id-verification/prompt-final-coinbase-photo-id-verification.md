# Prompt Final — Bramble Labs 69 iOS Photo ID Bramble Labs 69 (batch 275, #1372, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs69.example — dicek terminal 1 Des 2026, halaman Mobbin 496.680 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Bramble Labs 69 — tidak ada file CSS layar Bramble Labs 69 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, ikon "X", indikator progres, ilustrasi kartu ID, H1, body, tombol "Continue", home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar putih "09:41" + ikon sinyal/Wi-Fi/baterai; baris "X" + indikator progres 4 segmen (3 biru + 1 abu-abu, dua pertama lebih panjang); ilustrasi kartu ID (persegi abu-abu muda di belakang kartu biru terang: area foto putih dengan kepala hitam di atas bahu kuning, coretan tanda tangan, bar kuning + garis putus-putus, bintang putih, lingkaran putih dengan cincin kuning berisi kaca pembesar berlensa biru muda); H1 "Verify your photo ID"; ringkasan body satu paragraf Indonesia; tombol pill biru terang "Continue"; home indicator abu-abu.

## Layar (urutan baca)
1. Status bar "09:41" + ikon sinyal/Wi-Fi/baterai.
2. "X" + indikator progres 4 segmen.
3. Ilustrasi kartu ID.
4. H1 "Verify your photo ID".
5. Ringkasan body.
6. Tombol "Continue".
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ilustrasi kartu ID dibangun sebagai panel warna CSS/SVG tanpa teks yang terbaca. Dua paragraf body DIRINGKAS menjadi satu paragraf ringkasan Indonesia, BUKAN dibangun verbatim. Label Mobbin TIDAK dibangun sebagai konten layar. Status bar "09:41" dengan nol di depan, persis sebagaimana di layar. "3 of 4" adalah tampilan langkah, BUKAN durasi. Tombol "Continue" adalah satu-satunya call to action.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "09:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ikon "X" + indikator progres 4 segmen (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi kartu ID + kaca pembesar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | H1 "Verify your photo ID" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ringkasan body dua paragraf (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 69 iOS Photo ID Bramble Labs 69", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 69", "Creating Account", "Onboarding", "Setting Up", "Taking Photos", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 496.680 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Status bar "09:41" dengan nol di depan; body diringkas, bukan verbatim.
