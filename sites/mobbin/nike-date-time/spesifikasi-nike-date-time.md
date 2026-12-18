# Spesifikasi — Halcyon Co 98 iOS Date & Time (batch 273, #1363, Mobbin)

- Mobbin: https://halcyonco98.example
- Judul halaman Mobbin: "Halcyon Co 98 iOS Date & Time Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut atas membulat: status bar abu-abu muda di paling atas; area chat di bawah status bar putih. Layar secara keseluruhan adalah chat dukungan pelanggan, BUKAN pemilih tanggal/waktu — meskipun judul/tag Mobbin "Date & Time", tidak ada kalender, jam, pemilih tanggal, atau pemilih waktu yang ditampilkan; satu-satunya tanggal/waktu adalah timestamp chat.

## §2 Header & footer
- Status bar (bar abu-abu muda di paling atas ponsel, sudut atas membulat): kiri waktu "9.41" hitam, tebal (dengan TITIK, bukan titik dua); kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai hitam (hampir penuh). Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Baris header, tepat di bawah status bar: "Chat" dalam teks hitam tebal kecil di kiri atas; chevron bawah kecil (⌄) di kanan atas.
- Tidak ada navigation/tab bar bawah, tombol kembali, kolom pencarian, ikon pengaturan/menu, tombol panggilan/video, indikator mengetik, atau badge belum dibaca di layar.
- Home indicator (paling bawah): bar horizontal abu-abu gelap/hitam pendek di tengah di tepi paling bawah ponsel, di bawah composer.

## §3 Bagian layar
- Nama agen/kontak, di tengah, besar dan tebal, di tengah-atas layar: "Roda" (teks terbesar di layar).
- Di tengah di bawahnya, pill membulat abu-abu muda kecil: "Today · 9.19 PM".
- Bubble pesan pertama (outline putih/abu-abu muda, membulat, menempati tengah-kanan, dengan avatar Halcyon Co 98 lingkaran hitam kecil — tanda logo Halcyon Co 98 putih — di kiri bawahnya, di luar bubble): "Thanks for connecting with Halcyon Co 98. We're catching up with your messages and we'll be ready to help soon."
- Caption abu-abu kecil di bawah bubble itu, rata kiri di bawah bubble: "Automated Process · 9.19 PM".
- Bubble pesan kedua (gaya sama, tengah-kanan, dengan avatar lingkaran hitam kecil berisi "R" putih di kiri bawahnya): "Welcome to Halcyon Co 98  Alex,  Roda! 🙌 Please let me know more about your concern for today and I am happy to look on to this for you. How are you today?" — 🙌 adalah emoji tangan terangkat kuning di awal baris kedua; wording "look on to this" sebagaimana ditampilkan, dan "Alex,  Roda!" muncul dengan spasi yang ditampilkan.
- Caption abu-abu kecil di bawah bubble itu: "Roda · 9.20 PM".
- Di tengah, abu-abu kecil, dua baris: "Chats are monitored and recorded." / "View our Privacy Policy."
- Kotak composer di bawah: kotak persegi panjang membulat besar dengan border abu-abu tipis, dibagi garis horizontal menjadi area lampiran atas dan area teks bawah. Area atas: ikon "×" (tutup/hapus) hitam berlingkaran kecil dekat tengah atas, dan gambar profil samping kecil sepatu trainer abu-abu gelap/hitam di kiri. Area bawah, teks pesan draf: "Hi Roda! I would like to know more about Halcyon Co 98 Velora" — tidak ada titik atau tanda baca akhir lain yang terlihat.
- Kontrol composer: di luar kotak di kiri bawah, ikon "+" (plus) abu-abu dalam lingkaran samar; di dalam kotak di kanan bawah, ikon panah atas abu-abu (↑, kirim).
- Scrollbar vertikal abu-abu muda tipis terlihat di tepi kanan area chat, kira-kira setengah tinggi, menunjukkan chat bisa di-scroll.
- Gambar sepatu kecil (sekitar seperenam lebar layar), beresolusi rendah dan bernada abu-abu, jadi tidak ada teks brand atau detail model di sepatu itu sendiri yang bisa dibaca.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9.41".
- "Chat".
- H1: "Roda" (satu H1 — nama agen, teks terbesar di layar).
- "Today · 9.19 PM".
- "Thanks for connecting with Halcyon Co 98. We're catching up with your messages and we'll be ready to help soon."
- "Automated Process · 9.19 PM".
- "Welcome to Halcyon Co 98  Alex,  Roda! 🙌 Please let me know more about your concern for today and I am happy to look on to this for you. How are you today?"
- "Roda · 9.20 PM".
- "Chats are monitored and recorded." / "View our Privacy Policy."
- "Hi Roda! I would like to know more about Halcyon Co 98 Velora" (tanpa titik di akhir).

## §5 Formulir
- Kotak composer dengan area lampiran (gambar sepatu) dan area teks draf; kontrol "+" (tambah) dan panah "↑" (kirim). Tidak ada kolom input aktif lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9.41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Chat" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Nama agen "Roda" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Bubble pesan 1 + 2 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Teks "Chats are monitored and recorded." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Composer + draf "Hi Roda! …" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto sepatu trainer dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 98 iOS Date & Time Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Date & Time", "Badge", "Text Field", "Selecting & Choosing", "Uploading & Downloading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (514.758 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 98, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Layar ini adalah chat dukungan pelanggan, bukan pemilih tanggal/waktu: tidak ada pemilih tanggal/waktu, kalender, atau jam; satu-satunya tanggal/waktu adalah timestamp chat ("Today · 9.19 PM", "Automated Process · 9.19 PM", "Roda · 9.20 PM") — timestamp adalah teks chat, BUKAN durasi.
- Teks draf berakhir "…more about Halcyon Co 98 Velora" tanpa titik dan tanpa kelanjutan — ini ada di gambar sumber itu sendiri, bukan potongan viewport. Tidak bisa ditentukan dari gambar saja apakah "Velora" adalah nama produk lengkap (Halcyon Co 98 Velora adalah nama sepatu) dan kalimatnya sekadar draf yang belum selesai di composer, atau apakah kata-kata selanjutnya terpotong di tangkapan sumber. Dibangun persis sebagaimana ditampilkan; kelanjutan TIDAK dikarang.
- Gambar sepatu kecil, beresolusi rendah, dan bernada abu-abu, jadi tidak ada teks brand atau detail model di sepatu itu sendiri yang bisa dibaca; emoji 🙌 kecil tetapi bisa dikenali sebagai tangan terangkat; "×" di area lampiran kecil tetapi terbaca.
- Tidak ada pemilih tanggal/waktu, kalender, atau jam; tidak ada harga, nama produk (selain "Halcyon Co 98 Velora" di draf), detail pesanan, dan tidak ada chrome aplikasi Halcyon Co 98 di luar chat.
