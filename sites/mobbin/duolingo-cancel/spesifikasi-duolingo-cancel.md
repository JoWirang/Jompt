# Spesifikasi — Alder Systems 48 iOS Alder Systems 48 (batch 258, #1290, Mobbin)

- Mobbin: https://aldersystems48.example
- Judul halaman Mobbin: "Alder Systems 48 iOS Alder Systems 48 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.
- Dibangun VARIAN A (gelap) yang stabil setelah reload dan menunggu 60 detik (lihat §12 untuk Varian B).

## §1 Struktur layar
- Satu kolom di tengah; heading, subheading, kartu, dan tombol semuanya di tengah; margin samping lebar di sekitar kartu dan tombol; kartu daftar adalah elemen tengah yang dominan. Tidak ada foto, ilustrasi, logo, atau burung hantu di bagian mana pun layar.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar. Tidak ada bar home-indicator, tab bar, atau teks footer.

## §3 Hero & bagian layar (Varian A — GELAP, yang direplikasi)
- Status bar: waktu "9:41" di kiri atas berwarna putih; di kanan atas, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai yang hampir penuh berwarna putih, semuanya di atas latar gelap.
- Latar: gradien vertikal — biru navy yang sangat gelap di atas, memudar melalui indigo/ungu di tengah menjadi lavender/lilac pucat di paling bawah.
- Kontrol kembali: chevron/panah putih yang menunjuk ke kiri ("<") di kiri atas, di bawah status bar. Tidak ada "X" dan tidak ada kontrol atas lain.
- Heading (besar, tebal, putih, di tengah, dua baris): "Why are you canceling Super?"
- Subheading (lebih kecil, putih, di tengah, tepat di bawah heading): "We'll use your feedback to improve Alder Systems 48."
- Daftar alasan: satu kartu putih dengan sudut membulat, di tengah, dengan padding yang lega di atasnya dan di bawah subheading. Tujuh baris rata kiri dengan teks sans-serif abu-abu sedang berat reguler, dipisahkan garis pembagi abu-abu muda tipis. Tidak ada radio button, centang, atau ikon lain pada baris apa pun. Baris-barisnya, berurutan, adalah:
  1. "I don't use Alder Systems 48 anymore"
  2. "I wanted to try Super temporarily"
  3. "I didn't find Super features valuable"
  4. "I subscribed by accident" — baris ini tampak terpilih: punya isi latar abu-abu muda di seluruh lebar kartu, sementara baris lain berwarna putih.
  5. "Super is out of my price range"
  6. "I had technical issues with Super"
  7. "Other" (baris terakhir; tidak ada pembagi di bawahnya)
- Tombol: di bawah kartu, dengan celah yang jelas, tombol persegi panjang membulat putih lebar penuh berlabel "CONTINUE" huruf kapital, di tengah, berwarna abu-abu muda/sedang (tampak nonaktif, bukan biru gelap atau hitam).
- Bawah: di bawah tombol, gradien lavender/lilac pucat polos sampai sudut bawah ponsel yang membulat. Tidak ada bar home-indicator, tab bar, teks, ikon, atau tombol lain yang terlihat.

## §4 Heading & teks (urutan baca, semua SEEN — Varian A)
- Status bar: "9:41".
- H1: "Why are you canceling Super?" (heading layar).
- "We'll use your feedback to improve Alder Systems 48."
- "I don't use Alder Systems 48 anymore", "I wanted to try Super temporarily", "I didn't find Super features valuable", "I subscribed by accident" (terpilih), "Super is out of my price range", "I had technical issues with Super", "Other".
- "CONTINUE".
- Tidak ada teks lain di layar.

## §5 Formulir
- Tidak ada formulir. Tidak ada keyboard, kolom teks, atau input teks bebas.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Gradien latar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Why are you canceling Super?" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu daftar alasan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris terpilih "I subscribed by accident" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 48 iOS Alder Systems 48 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Alder Systems 48", "Feedback", "Canceling Subscription", "Giving Feedback", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- DUA VARIAN TERAMATI untuk URL / elemen gambar yang sama. Pada load pertama layar adalah varian PUTIH (Varian B di bawah). Di tengah observasi, setelah scroll halaman Mobbin, elemen gambar yang sama menampilkan varian GELAP (Varian A), dan Varian A kemudian tetap stabil setelah reload halaman dan menunggu 60 detik lagi. Tidak dapat dikonfirmasi dari halaman saja mengapa berubah (file adalah satu `.webp`; mungkin tangkapan animasi yang berputar melalui dua langkah alur Alder Systems 48 yang sama, atau varian yang disajikan ulang). Varian A dilaporkan sebagai versi yang terverifikasi, stabil/saat ini, dan direplikasi; Varian B dicatat lengkap di bawah. Kedua varian adalah langkah berurutan dari alur pembatalan Alder Systems 48 Super yang sama, dengan subheading yang sama dan perlakuan tombol CONTINUE yang sama.
- VARIAN B — PUTIH (hanya terlihat pada load pertama, sebelum perubahan; dicatat lengkap, TIDAK dibangun):
  - Status bar: waktu "9:41" di kiri atas berwarna hitam/abu-abu gelap; ikon sinyal seluler, Wi-Fi, dan baterai hitam di kanan atas, di atas latar putih.
  - Latar: putih di atas, dengan area lavender/lilac pucat yang sama di paling bawah di bawah tombol. Tidak ada foto, ilustrasi, logo, atau burung hantu.
  - Kontrol tutup: "X" gelap di kiri atas, di bawah status bar (tanpa panah kembali).
  - Heading (besar, tebal, hitam, di tengah): "Why are you leaving?"
  - Subheading (lebih kecil, abu-abu, di tengah): "We'll use your feedback to improve Alder Systems 48."
  - Daftar alasan: satu kartu putih dengan sudut membulat berisi enam baris rata kiri dengan teks abu-abu sedang, dipisahkan pembagi abu-abu muda tipis, tanpa radio button atau ikon, tanpa baris yang di-highlight/terpilih: 1. "It's too expensive" 2. "I don't use Alder Systems 48 enough" 3. "I subscribed by accident" 4. "Super is out of my price range" 5. "I had technical issues with Super" 6. "Other"
  - Tombol: di bawah kartu, tombol persegi panjang membulat putih lebar penuh berlabel "CONTINUE" huruf kapital abu-abu muda/sedang, perlakuan tampak nonaktif yang sama seperti Varian A.
  - Bawah: lavender/lilac pucat sampai sudut bawah yang membulat; tidak ada bar home-indicator, tab bar, atau konten lain.
  - Terpotong/tertutup pada varian ini: pada viewport awal bagian bawah ponsel (tombol CONTINUE dan di bawahnya) berada di bawah fold dan sebagian tertutup pill "See similar" Mobbin; scroll ke bawah menampilkannya secara penuh, dan setiap baris serta tombol dibaca jelas dalam crop yang diperbesar.
- Ringkasan warna: Varian A — latar gradien navy gelap ke ungu, heading/subheading putih, kartu putih, teks baris abu-abu sedang, isi baris terpilih abu-abu muda, tombol CONTINUE putih dengan teks abu-abu, bawah lilac pucat. Varian B — latar putih, heading hitam, subheading abu-abu dan teks baris abu-abu, kartu putih, tombol CONTINUE putih dengan teks abu-abu, bawah lilac pucat.
- Terminal: halaman Mobbin terdownload (540.951 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 48, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kedua varian tidak menampilkan: burung hantu Alder Systems 48 atau logo/ilustrasi/foto apa pun; harga, tanggal, nama paket selain "Super" dalam teks yang dikutip di atas, atau detail langganan/tagihan apa pun; keyboard, kolom teks, atau input teks bebas; radio button, checkbox, atau centang pada baris (satu-satunya isyarat pilihan adalah isi abu-abu pada "I subscribed by accident" di Varian A); bar home-indicator, tab bar, atau navigasi selain panah kembali (Varian A) / "X" (Varian B); tombol kedua, tautan, teks footer, atau pesan konfirmasi apa pun.
