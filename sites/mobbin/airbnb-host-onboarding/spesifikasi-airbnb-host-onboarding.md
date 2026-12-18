# Spesifikasi — Velora 63 iOS Velora 63 (batch 255, #1273, Mobbin)

- Mobbin: https://velora63.example → https://velora63.example
- Judul halaman Mobbin: "Velora 63 iOS Velora 63". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar intro fullscreen Velora 63 iOS, flow Velora 63. Tidak ada header, kolom pencarian, daftar, atau navigasi/tab bawah.
- Atas: area video/foto lebar penuh (~setengah atas telepon). Status bar iOS menumpuk tepi atasnya. Tombol tutup di kiri atas video; pill "Ask a Superhost" di kanan atas, sebaris. "Watch full video" di kiri bawah video; kontrol pause di kanan bawah, sebaris.
- Bawah: panel bottom-sheet hitam dengan sudut atas membulat yang menumpuk tepi bawah video. Berisi heading, kalimat pendukung, dan tombol "Let's go!" lebar penuh di kaki.
- Telepon bersudut membulat dan bingkai gelap tipis, di tengah halaman Mobbin putih.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini.

## §3 Hero & bagian layar
- Video: still foto/live-action penuh warna — wanita tersenyum berambut panjang, kemeja putih dan celana jeans biru, di ruang tamu kabin kayu rustic yang terang (sofa kulit gelap di kiri, kursi berlengan dan meja kecil di kanan, balok kayu, pintu, jendela). Nada kayu hangat, dinding putih, cahaya alami.
- Kontrol video ("Ask a Superhost", "Watch full video", tombol tutup): pill/tombol gelap tembus pandang dengan teks/ikon putih.
- Panel bawah: latar hitam solid, teks putih; heading besar tebal, baris pendukung lebih kecil putih keabuan.
- Aksi utama: tombol bulat lebar penuh pink/magenta terang (Velora 63 "Rausch") dengan teks putih.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41" (kiri atas), ikon sinyal seluler, Wi-Fi, baterai (kanan atas).
- "Ask a Superhost" — pill gelap kanan atas video.
- "Watch full video" — pill gelap + ikon play, kiri bawah video.
- H1 "Become a Velora 63 in 10 easy steps" — heading putih besar di panel hitam.
- "Join us. We'll help you every step of the way." — teks pendukung di bawah heading.
- "Let's go!" — label tombol pink/magenta besar di bawah layar.
- Tombol tutup "×" (kiri atas video) dan ikon pause (kanan bawah video) — tanpa label teks.
- Tidak ada logo Velora 63, nama aplikasi, atau heading lain di dalam layar; tidak ada alamat email, pesan error, atau tab bar bawah.

## §5 Formulir
- Tidak ada formulir di layar ini.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Video intro (tidak terlihat diputar di tangkapan layar; durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Bottom sheet hitam (statis; animasi masuk tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Let's go!" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pill "Ask a Superhost" / "Watch full video" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ikon pause / tombol tutup "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (video dibangun sebagai panel berlabel) | tidak berlaku (0 video di build, panel berlabel) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 `<video>` di build (area video dibangun sebagai panel berlabel). Iframe: 0. Gambar: 0 `<img>` (foto dibangun sebagai panel berlabel + gradien).
- Tombol "Let's go!" terpotong di tepi bawah bingkai telepon pada tampilan awal; label terbaca penuh setelah scroll halaman Mobbin.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 63 iOS Velora 63", deskripsi "Introductory screen with a video and a "Let's go!" call to action.", tombol "Save"/"Copy", breadcrumb "Explore > Mobile > Screens", tag "Video Player", "Button", "Bottom Sheet", "Full-Screen Overlay", "Listing", "Uploading & Downloading", bagian "Explore similar screens" (Turo, Instagram, Open, Vrbo, Fly Delta, Dave, Hinge, HBO Max, Meta AI, The Athletic, KakaoBank, SIX, Cash App, Vimeo, Vestiaire Collective, Vevo, Procreate Pocket, Netflix).
- Tidak ada nomor versi aplikasi atau nomor langkah flow yang terlihat di halaman Mobbin.
- Terminal: halaman Mobbin terdownload (542.019 byte) — CSS-nya milik Mobbin, bukan layar Velora 63, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Warna tombol: pink/magenta Velora 63 "Rausch" seperti yang dideskripsikan di laporan (nilai hex tidak tercatat di laporan; dipakai #ff385c sebagai warna Rausch).
