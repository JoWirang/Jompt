# Spesifikasi — Halcyon Co 38 iOS Halcyon Co 38 Bot (batch 278, #1387, Mobbin)

- Mobbin: https://halcyonco38.example
- Judul halaman Mobbin: "Halcyon Co 38 iOS Halcyon Co 38 Bot Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iPhone dengan sudut atas dan bawah membulat di tengah di atas latar putih halaman. Seluruh layar ponsel putih. Teks hitam, kecuali bubble pengguna biru (biru terang, teks putih) dan tautan biru terang bergaris bawah. Ikon feedback dan input pesan abu-abu muda.

## §2 Header & footer
- Status bar (atas ponsel, latar putih): kiri, waktu "9:41" hitam tebal, dengan titik dua (bukan titik). Kanan, hitam: bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal terisi hitam, tampak hampir penuh. Tidak ada notch dan tidak ada Dynamic Island — tepi atas adalah bar putih kontinu.
- Tidak ada tab bar, home indicator, tombol kirim, ikon lampiran/kamera/mikrofon, keyboard, timestamp atau tanggal pesan, avatar pengirim, logo/wordmark Halcyon Co 38 di dalam Halcyon Co 38, saldo, harga, atau jumlah.
- Home indicator: TIDAK ADA — tidak ada bar home-indicator hitam yang terlihat di mana pun di bawah gambar ponsel (dikonfirmasi di crop bawah 2×, yang hanya menunjukkan ruang putih di bawah "Type a message" sampai tepi bawah membulat).

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Baris header, di bawah status bar: chevron/panah kembali abu-abu tipis menunjuk ke kiri "<" di kiri; di tengah, hitam tebal "Halcyon Co 38 Assistant" dengan ikon bintang/sparkle empat titik biru terang kecil tepat di kanannya. Garis pemisah horizontal abu-abu muda tipis berjalan di seluruh lebar ponsel di bawah header ini.
- Bubble Halcyon Co 38 biru rata kanan, teks putih: "Hi, how do I add money to Halcyon Co 38?"
- Jawaban asisten, teks hitam, rata kiri: "You can add money to your Halcyon Co 38 balance through the app. Please note, this is not available on the web."
- Daftar bernomor, teks hitam: "1. Go to the Me tab." / "2. Tap Add Money." / "3. Select From a bank or debit card." / "4. Enter the amount and choose your payment method." (item ini membungkus dua baris: "Enter the amount and choose your" / "payment method.") / "5. Tap Add."
- "Limitations apply."
- "Read more here:"
- Lima tautan biru terang bergaris bawah, masing-masing di barisnya sendiri (yang keempat membungkus): "Adding Money to Your Halcyon Co 38 Balance" / "How to Transfer Money to a Bank Account" / "Sending & Requesting Money" / "Money in Your Halcyon Co 38 Account and Halcyon Co 38 Balance" (dibungkus sebagai "Money in Your Halcyon Co 38 Account and Halcyon Co 38" / "Balance") / "Add Cash in Stores".
- Baris feedback, di tengah, abu-abu: "Did this resolve your question?" diikuti, di kanannya, ikon thumbs-up outline dan ikon thumbs-down outline, masing-masing di dalam lingkaran abu-abu sangat muda. Ini "Rating Control" yang disebutkan di alt text gambar.
- Baris input bawah: di kiri, ikon tiga garis horizontal (hamburger/menu) hitam, di dalam tombol melingkar abu-abu sangat muda; di kanannya, kolom input pill lebar ber-outline dengan teks placeholder abu-abu "Type a message". Tidak ada tombol kirim, panah, atau ikon lain di dalam atau di samping kolom ini.
- Di bawah baris input: ruang putih polos sampai tepi bawah membulat gambar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "<" / H1 "Halcyon Co 38 Assistant" + ikon sparkle biru.
- Bubble pengguna: "Hi, how do I add money to Halcyon Co 38?"
- Jawaban: "You can add money to your Halcyon Co 38 balance through the app. Please note, this is not available on the web."
- Daftar: "1. Go to the Me tab." / "2. Tap Add Money." / "3. Select From a bank or debit card." / "4. Enter the amount and choose your payment method." / "5. Tap Add."
- "Limitations apply." / "Read more here:"
- Tautan: "Adding Money to Your Halcyon Co 38 Balance" / "How to Transfer Money to a Bank Account" / "Sending & Requesting Money" / "Money in Your Halcyon Co 38 Account and Halcyon Co 38 Balance" / "Add Cash in Stores".
- Feedback: "Did this resolve your question?"
- Input: "Type a message" (placeholder).

## §5 Formulir
- Satu kolom input pill "Type a message" (placeholder abu-abu, tanpa tombol kirim).

## §6 Harga
- Tidak ada harga, persentase, tanggal, atau jumlah di layar Halcyon Co 38 ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Halcyon Co 38 Assistant" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Bubble Halcyon Co 38 biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Jawaban + daftar bernomor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Lima tautan biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris feedback "Did this resolve your question?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris input "Type a message" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon sparkle, thumbs, dan menu dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 38 iOS Halcyon Co 38 Bot Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Layar ini TIDAK punya tag di halaman Mobbin.
- Terminal: halaman Mobbin terdownload (520.768 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 38, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Efek viewport/scroll, bukan potongan di file sumber: setelah scroll sekitar 0,6 halaman, Mobbin memudarkan gambar ponsel utama ke hampir putih — tautan menjadi biru/abu-abu pucat, teks menjadi abu-abu pucat, dan bingkai membulat ponsel menghilang ke halaman putih. Scroll kembali ke atas memulihkan opacity penuh. Build memakai opacity penuh.
- Nilai warna hex persis, dimensi piksel persis file gambar sumber, dan ambang scroll persis tempat fade Mobbin dimulai tidak terverifikasi — tidak ditampilkan oleh halaman.
- Ikon thumbs-up/down outline dibangun sebagai karakter 👍/👎 dalam lingkaran abu-abu sangat muda; ikon sparkle dibangun sebagai karakter ✢ biru.
- Tidak ada pesan Halcyon Co 38 lain selain satu pertanyaan biru dan satu jawaban; langkah 1 merujuk ke "the Me tab" tetapi tidak ada tab "Me" yang ditampilkan di layar.
