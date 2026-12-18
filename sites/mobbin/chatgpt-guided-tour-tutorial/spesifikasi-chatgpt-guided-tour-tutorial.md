# Spesifikasi — Clearway 64 iOS Clearway 64 & Clearway 64 (batch 274, #1369, Mobbin)

- Mobbin: https://clearway64.example
- Judul halaman Mobbin: "Clearway 64 iOS Clearway 64 & Clearway 64 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: gambar ponsel membulat di atas latar putih. Bagian atas adalah band abu-abu muda (area status bar) dengan sudut atas membulat. Di bawahnya adalah sheet/kartu putih dengan sudut atas membulat dan sebuah pill horizontal abu-abu muda kecil (drag handle) di tengah di bagian atasnya. Sudut bawah membulat; tidak ada tab bar, keyboard, atau footer.
- Gambar adalah tangkapan layar statis; layar ini TIDAK menunjukkan gerakan atau animasi apa pun.

## §2 Header & footer
- Status bar (tepi atas, latar abu-abu muda): kiri "9:41" putih tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal (outline putih, terisi putih), semuanya putih. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada home indicator, tab bar / navigation bawah, keyboard, tombol kirim, sidebar Clearway 64, model picker, tombol suara/dikte, avatar pengguna, harga, persentase, tanggal, atau heading lain selain teks instruksi di layar ponsel.

## §3 Bagian layar
- Di bawah band abu-abu muda, sheet/kartu putih dengan sudut atas membulat dan sebuah pill horizontal abu-abu muda kecil (drag handle) di tengah di bagian atasnya.
- Baris atas sheet: "<" hitam di kiri dan "×" hitam di kanan.
- Di bawahnya, teks instruksi abu-abu yang terpusat dalam satu baris: "Turn your head slightly right".
- Di bawah teks instruksi, sebuah lingkaran abu-abu gelap (charcoal) besar yang memenuhi hampir seluruh lebar layar dan terpusat secara horizontal. Di sekeliling bagian tepinya terdapat busur hitam tebal yang dimulai dari tengah atas lingkaran, bergerak berlawanan arah jarum jam ke bawah di sisi kiri, dan berakhir di tengah bawah. Sisi kanan lingkaran tidak memiliki busur hitam.
- Di dalam lingkaran, terpusat, ada ilustrasi garis kepala-dan-bahu: rambut abu-abu muda yang dibelah samping di atas, wajah putih, garis hidung vertikal pendek, senyum horizontal kecil, telinga kecil, dan bahu/kemeja abu-abu muda di bawah.
- Di dalam lingkaran, di sisi kanan setinggi tengah, ada panah hitam menunjuk ke kanan "→".
- Sepertiga bawah layar adalah putih kosong (area putih besar di bawah lingkaran, tanpa teks atau ikon).
- Panah mouse-pointer di dekat tengah atas lingkaran adalah kursor browser live, bukan bagian dari layar, dan TIDAK dibangun.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Sheet: "<", "×".
- H1: "Turn your head slightly right" (satu H1 — satu-satunya teks instruksi di layar).
- Panah "→" di dalam lingkaran.

## §5 Formulir
- Tidak ada kolom input. Tombol "<" dan "×" adalah interaksi layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Sheet putih + drag handle + tombol "<" / "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks instruksi "Turn your head slightly right" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Lingkaran abu-abu gelap + busur hitam (statis; tanpa gerakan) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ilustrasi kepala-dan-bahu + panah "→" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang putih kosong di bawah lingkaran (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (lingkaran, busur, dan ilustrasi kepala-dan-bahu dibangun sebagai panel warna CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 64 iOS Clearway 64 & Clearway 64 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Clearway 64 & Clearway 64", "Coach Marks", "Scanning", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (505.712 byte) — CSS-nya milik Mobbin, bukan layar Clearway 64, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Busur hitam di sekitar lingkaran: posisi awal (tengah atas) dan akhir (tengah bawah) sebagaimana dilaporkan di laporan observasi; persentase presisi keliling yang ditutupi busur TIDAK terukur dari tangkapan layar dan TIDAK ditebak. Ini bukan persentase progres yang terverifikasi.
- Panah mouse-pointer di dekat tengah atas lingkaran adalah kursor browser live, bukan bagian dari layar, dan TIDAK dibangun.
- Tidak ada home indicator di layar ini; sepertiga bawah layar adalah putih kosong.
