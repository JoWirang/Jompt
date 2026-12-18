# Prompt Final — Harbor Craft 234 iOS Loading (batch 269, #1341, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft234.example — dicek terminal 1 Des 2026, halaman Mobbin 525.309 byte, CSS 5 file, total 216.117 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Harbor Craft 234 — tidak ada file CSS layar Harbor Craft 234 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, heading, kolom pencarian, area skeleton, keyboard, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar. Durasi loading skeleton TIDAK terukur: tidak ada spinner, progress bar, atau persentase di layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih; status bar "9:41" + panah lokasi + lencana pill biru "Harbor Craft 234" di tengah; heading "Bring the whole crew" (H1); label "FILL YOUR MAP WITH FRIENDS"; kolom pencarian berisi "Valentin_Fgrs"; area skeleton 5 baris placeholder abu-abu pucat yang sangat samar; keyboard iOS tema terang; TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + panah lokasi + lencana pill biru "Harbor Craft 234" + ikon sinyal/Wi-Fi/baterai.
2. "Bring the whole crew" (H1).
3. "FILL YOUR MAP WITH FRIENDS".
4. Kolom pencarian "Valentin_Fgrs" + kursor + tombol hapus "×".
5. Area skeleton (5 baris placeholder, tanpa teks).
6. Keyboard iOS ("q w e r t y u i o p" / "a s d f g h j k l" / "z x c v b n m" / "123" / "space" / "return") + strip globe/mikrofon.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Semua ikon dibangun sebagai teks/bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Bring the whole crew". Lencana pill biru "Harbor Craft 234" BUKAN Dynamic Island — bangun sebagai pill biru, bukan potongan hitam. Area skeleton dibangun sebagai 5 baris placeholder abu-abu pucat yang sangat samar tanpa teks — JANGAN tambahkan spinner, progress bar, atau persentase loading. Keyboard dibangun dengan tombol sebagai span individu. TIDAK ADA home indicator.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + lencana "Harbor Craft 234" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Bring the whole crew" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label "FILL YOUR MAP WITH FRIENDS" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom pencarian "Valentin_Fgrs" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area skeleton, 5 baris placeholder (statis, tanpa durasi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Skeleton loading (state loading terverifikasi: 5 baris placeholder statis, tanpa spinner/progress/durasi terukur) | tidak berlaku (skeleton statis, tanpa durasi terukur) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 234 iOS Loading Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Skeleton", "Following & Subscribing", "Searching & Finding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 525.309 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Lencana pill biru "Harbor Craft 234" BUKAN Dynamic Island. Area skeleton tidak berisi teks — state loading yang dimaksud, tanpa spinner/progress/durasi terukur.
