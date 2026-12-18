# Prompt Final — Cinder Works Collective iOS Cinder Works Collective (batch 265, #1325, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkscollective.example — dicek terminal 1 Des 2026, halaman Mobbin 472.415 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Cinder Works Collective — tidak ada file CSS layar Cinder Works Collective yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, baris stories, foto post, baris aksi, caption, navigation bar bawah) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman abu-abu muda.
- Layar: latar putih; status bar "9:41" + Dynamic Island hitam pill di tengah atas; header wordmark script "Cinder Works Collective" di tengah + ikon hati outline dan Messenger kanan + ikon outline kecil di ujung kiri (digambarkan generik, bentuk tidak ditebak); baris stories ("Your story" + 4 foto lingkaran + lingkaran kelima terpotong; username story selain "Your story" tidak dibangun); header post (avatar "NYT" + "nytimes" + "Original audio" + "…"); foto post adegan White House sebagai panel warna CSS (tanpa `<img>`); baris aksi hati/komentar/bagikan + bookmark (tanpa jumlah); "1,583 likes"; caption "nytimes Former President Barack Obama returned to the White House on Tuesday to celebrate a... more" (terpotong persis); navigation bar bawah (Home aktif, Search, Reels, Shop, avatar profil); home indicator. TIDAK ADA H1.

## Layar (urutan baca)
1. Status bar "9:41" + Dynamic Island + ikon sinyal/Wi-Fi/baterai.
2. Wordmark "Cinder Works Collective" (bukan heading).
3. "Your story".
4. "NYT" / "nytimes" / "Original audio".
5. "1,583 likes".
6. "nytimes Former President Barack Obama returned to the White House on Tuesday to celebrate a... more".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto post dan avatar dibangun sebagai panel warna CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: 0 — wordmark "Cinder Works Collective" dibangun sebagai elemen teks biasa, BUKAN `<h1>`. Username story selain "Your story" TIDAK dibangun. Caption dibangun terpotong persis dengan "... more".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header wordmark "Cinder Works Collective" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris stories (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Foto post White House (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris aksi + "1,583 likes" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Caption "nytimes Former President Barack Obama..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Navigation bar bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works Collective iOS Cinder Works Collective", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Home", "Adding & Creating", "Recording Audio & Video", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 472.415 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
