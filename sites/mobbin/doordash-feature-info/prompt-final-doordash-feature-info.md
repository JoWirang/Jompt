# Prompt Final — Beacon Labs 12 iOS Feature Info (batch 272, #1360, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs12.example — dicek terminal 1 Des 2026, halaman Mobbin 481.729 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Beacon Labs 12 — tidak ada file CSS layar Beacon Labs 12 yang bisa diambil. §8A hanya dari apa yang terlihat di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 3 `<img>`, 1 `<video>` (rekaman layar sumber, autoplay ber-loop), 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi loop persis video (tidak ada timer/progress bar/scrubber — perkiraan ~10–15 detik dari sampling saja); semua durasi/easing animasi layar lain (status bar, header, foto, heading, baris benefit, tombol, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar "9:41" hitam + ikon sinyal/Wi-Fi/baterai (tanpa Dynamic Island/notch, tengah status bar putih kosong); header panah kembali "←" hitam + wordmark "DashPass" + "|" + "lyft" huruf kecil tebal di tengah; foto lebar penuh (dibangun sebagai panel warna CSS berlabel: wanita berjaket denim di pintu terbuka mobil merah terang); heading "Unlock exclusive benefits with DashPass and Lyft" (H1, dua baris); empat baris benefit dengan ikon berwarna + judul hitam tebal + subteks abu-abu, dipisahkan pembagi tipis: "%" oranye/merah "$10 off first 2 Lyft rides" / "New riders only. Valid for 14 days after linking account. Terms apply."; koper oranye/merah "10% off scheduled airport Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."; mobil merah muda "5% off on-demand Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."; berlian biru/ungu "2 free Priority Pickup upgrades" / "Reloads every month. Terms apply."; tombol pill merah-oranye terang "Link Lyft account" teks putih tebal lebar penuh; ruang putih kosong di bawah tombol. Konten di bawah status bar di-scroll lambat oleh animasi CSS ~12 detik (loop, titik tengah perkiraan ~10–15 detik — perkiraan, BUKAN nilai terukur).

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "DashPass" "|" "lyft".
3. Foto (panel berlabel).
4. "Unlock exclusive benefits with DashPass and Lyft" (H1).
5. "$10 off first 2 Lyft rides" / "New riders only. Valid for 14 days after linking account. Terms apply."
6. "10% off scheduled airport Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."
7. "5% off on-demand Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."
8. "2 free Priority Pickup upgrades" / "Reloads every month. Terms apply."
9. "Link Lyft account".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto dan ikon dibangun sebagai teks/panel CSS. Video sumber direproduksi sebagai animasi scroll CSS ~12 detik (perkiraan, ditandai eksplisit — BUKAN nilai terukur). Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Unlock exclusive benefits with DashPass and Lyft". Teks benefit "$10 off first 2 Lyft rides", "14 days", "4 discounted rides/mo" adalah teks benefit, BUKAN durasi — jangan hitung sebagai durasi terisi. TIDAK ADA navigation bar bawah, tab bar, search bar, tombol tutup "X", home indicator, tombol/tautan/harga dolar lain di luar teks benefit, kolom input, checkbox, atau konten layar kedua di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "DashPass / lyft" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Foto lebar penuh (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Unlock exclusive benefits with DashPass and Lyft" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Empat baris benefit (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Link Lyft account" + ruang putih bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Video rekaman layar ber-loop (scroll lambat, loop ~10–15 detik perkiraan dari sampling, durasi persis tidak terverifikasi; animasi scroll CSS replika ~12 detik — titik tengah perkiraan, BUKAN nilai terukur) | ~10–15 detik (perkiraan, tidak terverifikasi; animasi CSS replika 12 detik) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (video sumber direproduksi sebagai animasi scroll CSS) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; animasi scroll replika dimatikan untuk setting itu) | tidak berlaku (tidak ada animasi yang diredam di luar animasi scroll) | tidak berlaku (animasi scroll diredam) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 12 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Feature Info", "Photo", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 481.729 byte, 1 `<video>` di HTML mentah (rekaman layar sumber); CSS milik Mobbin, bukan layar — §8A hanya dari layar. Durasi loop video TIDAK terverifikasi (perkiraan ~10–15 detik dari sampling); animasi scroll CSS replika ~12 detik adalah titik tengah perkiraan, BUKAN nilai terukur. Frame transisional <2 detik tidak bisa dikesampingkan mutlak; audio tidak ada.
