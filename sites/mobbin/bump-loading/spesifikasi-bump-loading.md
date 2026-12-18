# Spesifikasi — Harbor Craft 234 iOS Loading (batch 269, #1341, Mobbin)

- Mobbin: https://harborcraft234.example
- Judul halaman Mobbin: "Harbor Craft 234 iOS Loading Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih/off-white. Heading "Bring the whole crew" di tengah di bawah status bar; label + kolom pencarian; area skeleton putih besar; keyboard iOS tema terang di bawah. Tidak ada home indicator.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di ujung kiri, langsung diikuti panah lokasi hitam kecil (panah diagonal menunjuk ke kanan atas). Tengah: lencana pill BIRU TERANG yang memanjang horizontal berisi ikon kecil di kirinya dan kata uppercase putih "Harbor Craft 234" — ini BUKAN Dynamic Island dan bukan notch. Di ujung kanan, tiga ikon berjajar — sinyal seluler (empat bar), Wi-Fi (ikon kipas), dan ikon baterai (hampir penuh). Tidak ada nama operator, tanggal, atau ikon status lain.
- Tidak ada header aplikasi, tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Heading (di tengah, besar, tebal, hitam, satu baris): "Bring the whole crew".
- Label kecil (rata kiri dengan kolom pencarian, abu-abu, uppercase, berjarak huruf): "FILL YOUR MAP WITH FRIENDS".
- Kolom pencarian: lebar, abu-abu hangat muda / taupe pucat, persegi panjang membulat penuh dengan border tipis. Di tengahnya teks "Valentin_Fgrs" abu-abu gelap/hitam, langsung diikuti kursor teks vertikal tipis (|) setelah "s" terakhir. Di ujung kanan di dalam kolom ada lingkaran abu-abu kecil berisi "×" (tombol hapus). Tidak ada ikon kaca pembesar dan tidak ada teks placeholder — kolom terisi dengan nama yang diketik.
- Area skeleton / loading: hamparan besar ruang putih polos berisi lima baris placeholder abu-abu pucat yang sangat samar dan identik, berjarak merata secara vertikal. Setiap baris terdiri dari dua bar horizontal pendek di kiri (bar atas lebih panjang, bar bawah lebih pendek) dan satu placeholder persegi panjang membulat kecil di kanan. Tidak ada teks yang bisa dibaca, tidak ada nama, tidak ada foto avatar, tidak ada tombol nyata, dan tidak ada peta atau ilustrasi di area ini; placeholder sangat rendah kontras sehingga hampir tidak terlihat di atas latar putih. Tidak ada spinner, progress bar, atau kata "loading" yang muncul.
- Keyboard (keyboard sistem iOS, tema terang): area keyboard abu-abu sangat muda dengan tombol membulat putih/abu-abu muda dan huruf kecil abu-abu gelap. Baris 1: q w e r t y u i o p. Baris 2: a s d f g h j k l. Baris 3: shift (ikon panah atas), z x c v b n m, backspace abu-abu (⌫). Baris 4: "123" (abu-abu), tombol wajah smiley/emoji, tombol "space" tengah yang lebar, tombol "return" abu-abu (huruf kecil "return"). Sapuan gradien biru lavender lembut yang samar terlihat di area baris space-bar. Di bawah keyboard, pada strip pucat: ikon globe di ujung kiri dan ikon mikrofon di ujung kanan. Tidak ada label bahasa (mis. "EN") yang terbaca, dan tidak ada bar saran/prediksi dengan kata-kata di atas keyboard.
- Tepi bawah: sudut bawah ponsel membulat; tidak ada bar home-indicator dan tidak ada navigasi aplikasi. Bagian paling bawah layar yang terlihat adalah strip globe/mikrofon keyboard.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Lencana pill status bar: "Harbor Craft 234".
- H1: "Bring the whole crew" (satu H1).
- Label: "FILL YOUR MAP WITH FRIENDS".
- Kolom pencarian: "Valentin_Fgrs" (+ kursor teks tipis setelah "s").
- Keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "return". Elemen shift, backspace, emoji, globe, dan mikrofon adalah ikon, bukan kata.

## §5 Formulir
- Kolom pencarian berisi teks yang diketik "Valentin_Fgrs" + tombol hapus "×". Tidak ada kolom formulir lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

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

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (semua ikon dibangun sebagai teks/bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 234 iOS Loading Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Skeleton", "Following & Subscribing", "Searching & Finding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (525.309 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 234, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Lencana pill biru "Harbor Craft 234" di tengah status bar BUKAN Dynamic Island dan bukan notch — dibangun sebagai pill biru, bukan potongan hitam. Ikon kecil di kiri pill terlalu kecil untuk dideskripsikan dan dibangun generik.
- Area skeleton TIDAK berisi teks yang bisa dibaca — kekosongan itu adalah state skeleton-loading yang dimaksud di gambar sumber, bukan kegagalan rendering. Tidak ada spinner, progress bar, atau persentase loading di layar.
- Tidak ada home indicator di layar (tidak ada di file sumber sendiri).
- URL gambar langsung Mobbin mengembalikan halaman 404 milik Mobbin, jadi layar hanya bisa diperiksa sebagaimana dirender di halaman Mobbin, bukan sebagai file standalone.
- Saat halaman di-scroll, Mobbin menerapkan overlay peredupan di atas gambar ponsel dan pill "See similar" menutupi sebagian keyboard — keduanya efek halaman Mobbin, bukan bagian layar Harbor Craft 234.
