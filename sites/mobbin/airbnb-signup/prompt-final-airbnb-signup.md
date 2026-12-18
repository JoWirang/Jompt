# Prompt Final — Alder Systems 84 iOS Signup (batch 255, #1274, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems84.example — dicek terminal 30 Nov 2026, halaman Mobbin 505.679 byte.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 84 — tidak ada file CSS layar Alder Systems 84 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (keyboard, toggle, progress, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar teal gelap + gradien halus; status bar "11:10"; garis progress tipis; chevron "<"; H1 "And, your email?"; label "EMAIL ADDRESS" + input kosong bergaris bawah; teks persetujuan + toggle ON; tombol ">" bundar pucat; keyboard iOS penuh di bawah.

## Layar (urutan baca)
1. Status bar "11:10" + ikon sinyal/Wi-Fi/baterai; garis progress (segmen gelap pendek di kiri).
2. Chevron kembali "<"; H1 "And, your email?".
3. Label "EMAIL ADDRESS"; field email kosong (kursor + garis bawah).
4. "I'd like to receive marketing and policy communications from Alder Systems 84 and its partners." + toggle ON (kenop putih + centang teal).
5. Tombol ">" bundar pucat; keyboard iOS ("q w e r t y u i o p" / "a s d f g h j k l" / shift + "z x c v b n m" + delete / "123", "space", "@", ".", "Next"; ikon globe kiri bawah).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. JANGAN membangun H1 selain heading layar. Field email dibiarkan kosong. Tidak ada harga, logo Alder Systems 84, pesan error, atau bottom nav.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Keyboard iOS (muncul di layar; animasi slide-in tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Toggle switch ON (keadaan statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Garis progress (segmen gelap pendek, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol maju ">" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kursor field email (terlihat; kedipan tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Heading serif "And, your email?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 84 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Progress", "Progress Indicator", "Switch", pill "See similar" (UI Mobbin), deskripsi alt "Alder Systems 84 iOS Signup Screen containing Progress Indicator & Switch UI elements".
- Tidak ada nomor versi aplikasi atau nomor langkah flow yang terlihat.
- Terminal: halaman Mobbin 505.679 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
