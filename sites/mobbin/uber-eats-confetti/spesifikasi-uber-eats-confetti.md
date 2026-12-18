# Spesifikasi — Beacon Labs 22 mobile Confetti (batch 261, #1301, galeri layar)

- galeri layar: beaconlabs22.example
- Judul halaman galeri layar: "Beacon Labs 22 mobile Confetti Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri layar cukup layar aja") — satu halaman HTML.
- Layar aslinya adalah VIDEO (autoplay, ber-loop), direproduksi dengan animasi CSS ~8 detik di build.

## §1 Struktur layar
- Screenshot ponsel portrait tinggi: latar layar abu-abu muda pucat seragam (perkiraan #E8E8E8) di seluruh layar. Kartu putih membulat menempati kira-kira 40% atas layar; sepertiga bawah layar adalah abu-abu pucat kosong, sampai strip abu-abu tipis yang sedikit lebih gelap di tepi paling bawah di atas sudut membulat.

## §2 Header & footer
- Status bar (atas layar, teks/ikon hitam di atas latar abu-abu pucat): kiri "9:41"; kanan, berurutan: bar sinyal seluler (empat bar menanjak), ikon kipas Wi-Fi, ikon baterai (pill horizontal, hampir penuh). Tidak ada notch dan tidak ada potongan pulau kamera — area status bar adalah abu-abu pucat yang tidak terputus di antara sudut atas yang membulat.
- Baris header di bawah status bar: kiri tanda "×" hitam (tutup); tengah "Preview" hitam, semibold, di tengah. Tidak ada ikon atau tombol header lain.
- Tidak ada footer aplikasi; tidak ada home indicator (tidak ada bar horizontal hitam di bawah).

## §3 Hero & bagian layar
- Kartu (satu-satunya blok konten): kartu persegi panjang membulat putih / off-white sangat pucat dengan strip header abu-abu yang sedikit lebih gelap di atasnya.
  - Strip header, di tengah, teks hitam kecil berat reguler: "Sam will see this:"
  - Area ilustrasi utama (latar putih di dalam kartu), berubah menurut frame video — dua keadaan:
    - Keadaan A — hadiah tertutup (awal loop): tooltip/label persegi panjang membulat hitam, di tengah di atas hadiah, teks putih "Tap to unwrap", dengan segitiga/pointer kecil yang menunjuk ke bawah di tengah bawahnya, mengarah ke gambar hadiah. Ilustrasi hadiah: gambar persegi panjang dengan sudut membulat, di atas latar ungu gelap — kue berlapis pink dengan icing putih dan lilin menyala, cupcake, dan topi pesta pink/hijau/biru, serta pita ungu yang melintasi gambar dengan pita besar di tengah. Kata putih sebagian di tepi kiri terpotong oleh tepi gambar (hanya huruf seperti "Beacon Labs 22" yang terlihat sebagian; tidak terbaca penuh).
    - Keadaan B — terbuka / pengungkapan: hadiah dan tooltip "Tap to unwrap" hilang. Sebagai gantinya, ilustrasi foto dua taco di atas latar putih: taco depan tegak di kiri (kulit cokelat/oranye, isian hijau), taco kedua di belakang/miring ke kanan, dengan keju kuning terlihat di atas. Potongan konfeti kecil berwarna (bintik biru, kuning, hijau, garis pendek dan, di puncak ledakan, garis bergelombang/squiggle biru di sisi kanan kartu dan titik/persegi panjang yang tersebar di seluruh kartu) jatuh di sekitar taco lalu memudar; di frame yang dijeda hanya beberapa bintik kecil yang tersisa di sekitar taco. Di tengah di bawah taco, teks hitam kecil berat reguler: "Two Tacos".
  - Di dekat bawah kartu, di tengah, teks hitam besar tebal: "Alex got you a gift!"
  - "Sam will see this:" (strip atas) dan "Alex got you a gift!" (bawah kartu) tidak berubah di kedua keadaan.
- Warna: latar layar abu-abu muda pucat (perkiraan #E8E8E8); kartu putih/off-white sangat pucat; strip header abu-abu sedikit lebih gelap; tooltip hitam dengan teks putih; ilustrasi hadiah latar ungu gelap; teks kartu hitam.
- Tidak ada navigation bar bawah, tab bar, tombol aksi (tidak ada CTA seperti "Send", "Claim", atau "Continue"), kolom teks, harga, nama restoran/toko, informasi pengiriman, atau UI aplikasi lain — layar hanya header "Preview" dan satu kartu hadiah di atas abu-abu kosong.
- Overlay jeda/play galeri layar (❚❚ saat memutar / ▶ saat dijeda, putih, di tengah kartu) adalah overlay pemutar video galeri layar, BUKAN konten layar Beacon Labs 22 — tidak dibangun.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Preview".
- Strip kartu: "Sam will see this:".
- Keadaan A: "Tap to unwrap".
- Keadaan B: "Two Tacos".
- H1: "Alex got you a gift!" (satu H1 — teks besar tebal di bawah kartu).
- Tidak ada teks lain yang terkonfirmasi di layar. Baris "They sent you a" yang sempat terlihat sekali di tampilan pertama beresolusi rendah tidak terverifikasi ulang di frame yang dijeda dan diperbesar mana pun — tidak dibangun.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Preview" + "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Strip kartu "Sam will see this:" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Loop video Keadaan A → ledakan konfeti → Keadaan B (loop ~6–10 detik, perkiraan observasi browser, tidak diukur tepat) | ~6–10 detik (perkiraan) | tidak tercatat | Terverifikasi |
| 5 | Ledakan konfeti (transien; posisi/kepadatan berubah tiap frame) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "Alex got you a gift!" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Latar abu-abu kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (video layar direproduksi dengan animasi CSS) | tidak berlaku (0 video di build) | tidak berlaku (animasi CSS, bukan video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; menampilkan Keadaan B) | tidak berlaku (animasi dimatikan; Keadaan B ditampilkan) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §9 Media
- Video: 1 di HTML mentah halaman galeri layar (`<video muted autoplay loop>` — video layar itu sendiri, bukan chrome halaman). Di build: 0 `<video>` (direproduksi dengan animasi CSS). Iframe: 0 di build (1 `<iframe>` di HTML mentah halaman galeri layar = chrome halaman, bukan konten layar). Gambar: 0 `<img>` (ilustrasi hadiah/taco dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri layar sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 22 mobile Confetti Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Confetti", pill "See similar" (UI galeri layar), bagian "Explore similar screens".
- Terminal: halaman galeri layar terdownload (482.358 byte) — CSS-nya milik galeri layar, bukan layar Beacon Labs 22, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat di layar. Video loop direproduksi dengan animasi CSS ~8 detik (nilai tengah perkiraan ~6–10 detik dari observasi browser; galeri layar tidak menampilkan durasi/timeline, jadi angka ini perkiraan, bukan nilai terukur).
- Kata putih sebagian di tepi kiri ilustrasi hadiah terpotong di frame video sumber itu sendiri (terpotong oleh tepi ilustrasi) — tidak dibangun sebagai teks.
- Konfeti adalah ledakan animasi singkat: posisi/kepadatan persisnya berbeda dari frame ke frame, jadi satu still tidak bisa menangkap semuanya; build menampilkan bintik-bintik konfeti yang jatuh dan memudar di tengah loop.
- Bawah ponsel sedikit di bawah lipatan pada posisi scroll awal halaman (sudut bawah ponsel yang membulat terpotong oleh tepi viewport), tetapi scroll ke bawah sedikit membawa seluruh ponsel ke tampilan — potongan viewport, bukan potongan di file sumber galeri layar.
- Nilai hex abu-abu yang tepat adalah perkiraan visual, bukan nilai yang diambil dari file sumber.
