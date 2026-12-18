# Spesifikasi — Alder Systems 84 iOS Signup (batch 255, #1274, Mobbin)

- Mobbin: https://aldersystems84.example → https://aldersystems84.example
- Judul halaman Mobbin: "Alder Systems 84 iOS Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar signup Alder Systems 84 iOS. Atas: status bar iOS, lalu garis progres horizontal sangat tipis tepat di bawahnya (segmen gelap pendek di kiri). Di bawahnya chevron kembali di kiri atas.
- Heading besar "And, your email?" di bagian atas layar, jauh di bawah chevron kembali. Label "EMAIL ADDRESS" dan input bergaris bawah kosong di area tengah-atas.
- Di bawah input: kalimat persetujuan marketing di kiri, toggle switch di kanan, sejajar dua baris pertama teks. Tombol ">" bundar pucat di kanan bawah area konten utama, di atas keyboard.
- Bagian bawah layar dipenuhi keyboard iOS layar penuh; tidak ada navigasi/tab bar bawah aplikasi (keyboard menutupi area itu).

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini.

## §3 Hero & bagian layar
- Warna dominan teal gelap / cyan gelap, efek gradien/noda gelap halus di area konten utama; semua teks utama putih.
- Heading typeface serif besar yang ringan; label field sans-serif kecil, tebal, huruf besar semua; teks persetujuan sans-serif kecil, putih keabuan, ringan.
- Toggle ON: kenop bundar putih berisi centang teal, pada track ber-outline putih.
- Tombol maju bundar biru-keabuan/putih pucat dengan ">" teal.
- Keyboard: latar abu-abu-biru sangat pucat, tombol huruf putih, tombol fungsi biru-keabuan redup ("123", shift, delete, "Next").

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "11:10", ikon sinyal seluler, Wi-Fi, baterai.
- Chevron kembali "<" (kiri atas, tanpa kata).
- H1 "And, your email?"
- Label field: "EMAIL ADDRESS".
- Field email kosong — hanya kursor teks dan garis bawah, tidak ada alamat email yang dimasukkan.
- Teks persetujuan: "I'd like to receive marketing and policy communications from Alder Systems 84 and its partners."
- Tombol maju bundar ">" (kanan bawah area teal).
- Keyboard iOS — baris atas: "q w e r t y u i o p"; baris kedua: "a s d f g h j k l"; baris ketiga: shift, "z x c v b n m", delete; baris bawah: "123", "space", "@", ".", "Next". Ikon globe di kiri bawah keyboard.
- Tidak ada logo Alder Systems 84, nama aplikasi, atau heading lain di dalam layar; tidak ada alamat email, pesan error, atau tab bar bawah.

## §5 Formulir
- Field email kosong (tidak diisi). Toggle persetujuan dalam keadaan ON. Tidak ada tombol submit teks.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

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

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon status/keyboard dibangun sebagai teks/glyph).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 84 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Progress", "Progress Indicator", "Switch", pill "See similar" (UI Mobbin, menumpuk bagian bawah gambar telepon), deskripsi alt "Alder Systems 84 iOS Signup Screen containing Progress Indicator & Switch UI elements".
- Tidak ada nomor versi aplikasi atau nomor langkah flow yang terlihat.
- Terminal: halaman Mobbin terdownload (505.679 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 84, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
