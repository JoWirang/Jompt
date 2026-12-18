# Spesifikasi — Bramble Labs 71 iOS Bramble Labs 71 (batch 258, #1289, Mobbin)

- Mobbin: https://bramblelabs71.example
- Judul halaman Mobbin: "Bramble Labs 71 iOS Bramble Labs 71 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar ponsel punya latar ungu navy / indigo yang sangat gelap di seluruhnya (hampir hitam-ungu, seragam dari atas ke bawah). Semua teks di layar berwarna putih, kecuali tombol bawah. Tata letaknya sangat jarang dan berjarak vertikal: heading di dekat atas, area kosong gelap yang sangat besar, tiga baris opsi bertumpuk di tengah, area kosong gelap besar lainnya, dan satu tombol lebar penuh yang dipasang di dekat bawah. Tidak ada ilustrasi, foto, logo, maskot/burung hantu Duo, avatar, indikator progres, tab bar, tombol kembali, tombol tutup ("X"), tautan skip, subheading, atau teks isi.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar. Tidak ada home indicator yang terlihat di bawah "CONTINUE".

## §3 Hero & bagian layar
- Status bar (paling atas, putih di atas gelap): kiri: "9:41" berwarna putih. Kanan, kiri ke kanan: bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline putih, sebagian besar terisi putih). Tidak ada notch atau Dynamic Island yang terlihat di gambar; sudut atas hanya membulat.
- Heading (bagian atas, di tengah, putih tebal, lebih besar dari teks opsi): "How was the call?"
- Tengah — tiga baris opsi (lebar penuh, baris persegi panjang membulat, teks putih tebal rata kiri, dengan border lavender-abu-abu redup tipis dan tepi bawah yang sedikit lebih gelap / bayangan halus):
  1. "Too easy" — isi gelap, sangat dekat dengan warna latar.
  2. "Just right" — jelas berbeda dari dua lainnya: isinya tampak lebih muda, ungu abu-abu / ungu-slate yang redup, dan bordernya lebih muda. Ini terbaca sebagai keadaan terpilih.
  3. "Too hard" — isi gelap, sama dengan "Too easy".
- Baris-baris itu bertumpuk vertikal dengan celah kecil yang sama di antaranya. Tidak ada lingkaran radio, centang, ikon, atau angka di samping opsi apa pun, dan tidak ada teks lain di dalam atau di samping baris.
- Bawah — tombol utama (di dekat tepi bawah, lebar penuh dalam margin samping layar, tombol persegi panjang membulat putih): "CONTINUE" — huruf kapital, di tengah, berwarna ungu/indigo gelap, tebal, di atas latar putih. Di bawah tombol ada pita latar ungu navy yang sama sampai sudut bawah ponsel yang membulat. Tidak ada bar home-indicator yang terlihat di bawah tombol pada tampilan yang diperbesar.
- Spasi: heading berada kira-kira di seperenam atas layar; sekitar 40% tinggi layar adalah ruang gelap kosong antara heading dan "Too easy"; tiga opsi menempati bagian tengah; kira-kira seperempat tinggi layar lagi adalah ruang gelap kosong antara "Too hard" dan "CONTINUE".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "How was the call?" (heading layar).
- "Too easy".
- "Just right" (terpilih).
- "Too hard".
- "CONTINUE".
- Tidak ada teks lain di layar.

## §5 Formulir
- Tidak ada formulir. Tidak ada kolom komentar/teks atau rating bintang.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "How was the call?" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris opsi "Too easy" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris opsi "Just right" terpilih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris opsi "Too hard" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "CONTINUE" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (tidak ada gambar di layar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 71 iOS Bramble Labs 71 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 71", "Calling", "Giving Bramble Labs 71", "Starting & Completing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (498.163 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 71, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada logo Bramble Labs 71, burung hantu Duo, atau branding, ilustrasi, foto, atau ikon lain di dalam layar ponsel; tidak ada subheading, teks penjelasan, rating bintang, kolom komentar/teks, atau prompt Bramble Labs 71 selain "How was the call?" dan tiga opsi; tidak ada tombol kembali, tutup, skip, bantuan, pengaturan, atau tombol sekunder; tidak ada tab bar, bar navigasi, atau titik progres; tidak ada centang, radio button, atau tanda pilihan lain — satu-satunya indikasi pilihan adalah isi/border "Just right" yang lebih muda.
