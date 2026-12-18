# Spesifikasi — How We Vespera 14 iOS Vespera 14 List (batch 258, #1287, Mobbin)

- Mobbin: https://vespera14.example
- Judul halaman Mobbin: "How We Vespera 14 iOS Vespera 14 list". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.
- Dibangun KEADAAN HITAM yang stabil/terverifikasi (lihat §12 untuk keadaan putih yang tidak terverifikasi).

## §1 Struktur layar
- Satu layar iPhone portrait, dengan sudut membulat dan bingkai/bezel hitam, di tengah kartu putih Mobbin. Konten aplikasi mengisi ponsel dari tepi ke tepi. Tata letak, atas ke bawah: status bar; kolom pencarian; baris chip filter berwarna; daftar empat perasaan; celah hitam kosong besar; lalu keyboard di layar iOS yang menempati kira-kira sepertiga bawah. Tidak ada header aplikasi, tombol kembali, judul, tab bar, foto, atau ilustrasi selain ikon perasaan kecil berwarna. Tidak ada logo yang terlihat di layar itu sendiri.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator putih di bawah keyboard.

## §3 Hero & bagian layar
- Status bar (atas): latar hitam, teks/ikon putih. Kiri: "9:41". Kanan, berurutan: bar sinyal seluler, ikon Wi-Fi, ikon baterai (outline putih, sebagian besar penuh). Tidak ada notch/Dynamic Island yang terlihat; status bar berada langsung di atas layar hitam.
- Kolom pencarian: kolom pill persegi panjang membulat yang gelap, tepat di bawah status bar, dengan outline abu-abu tipis. Di dalamnya, kiri ke kanan: ikon "×" (tutup/hapus) putih, lalu teks yang diketik "Satisfied" berwarna putih, dengan kursor teks biru tipis tepat setelah "d" terakhir, lalu, di ujung kanan dalam teks abu-abu kecil, "Clear". Kolom tidak punya ikon kaca pembesar dan tidak ada teks placeholder yang terlihat — "Satisfied" adalah teks yang dimasukkan, bukan placeholder.
- Chip filter (satu baris horizontal, di bawah kolom pencarian): empat chip outline berbentuk pill di atas latar hitam, masing-masing dengan warnanya sebagai outline dan teks, tidak ada chip yang terisi/solid-terpilih: "Yellow" — outline dan teks kuning mustard/emas; "Green" — outline dan teks hijau mint/teal; "Blue" — outline dan teks biru periwinkle/biru muda; "Red" — outline dan teks merah. Chip berjarak sama, dengan celah kecil di antaranya, dan berada dekat di bawah kolom pencarian.
- Daftar perasaan (tengah, empat baris, spasi vertikal lega): setiap baris punya tiga kolom: ikon blob abstrak berwarna di kiri, nama perasaan di tengah (putih, huruf bergaya serif, sentence case), dan definisi singkat di kanan (abu-abu muda kecil, rata kiri, membungkus 2–3 baris). Baris dipisahkan ruang hitam lebar; tidak ada garis pembagi, chevron, atau latar baris.
  1. Ikon: hijau terang, blob membulat tidak beraturan, lebih lebar di atas, dengan notch/titik kecil di kiri bawah. Nama: "Satisfied". Definisi (kanan): "pleased with what you have or with something you did".
  2. Ikon: gradien biru ke ungu, seperti "V"/perisai membulat yang menunjuk ke bawah dengan notch di tengah atas. Nama: "Dissatisfied". Definisi: "unhappy with someone or something".
  3. Ikon: hijau, bentuk bunga/semanggi empat lobus. Nama: "Balanced". Definisi: "Vespera 14 stable and satisfied".
  4. Ikon: gradien biru ke ungu, seperti bentuk lengkung/rumah membulat dengan notch kecil yang terpotong di tengah bawah. Nama: "Discontented". Definisi: "dissatisfied with your circumstances".
- Celah: di bawah "Discontented" ada area hitam polos besar (kira-kira setinggi satu baris) tanpa apa pun di dalamnya, sebelum keyboard dimulai.
- Keyboard (sepertiga bawah): keyboard iOS gelap. Tombol adalah persegi panjang membulat abu-abu sedang dengan huruf kecil putih; tombol fungsi berwarna abu-abu lebih gelap.
  - Baris 1: "q w e r t y u i o p"
  - Baris 2 (menjorok): "a s d f g h j k l"
  - Baris 3: tombol shift (ikon panah ke atas), "z x c v b n m", tombol hapus/backspace (persegi panjang dengan "×" di dalamnya) di kanan.
  - Baris 4 (bawah): "123" (kiri), "space" (tombol tengah lebar), "return" (kanan).
  - Di bawah keyboard, kiri bawah: ikon wajah tersenyum/emoji putih kecil di atas latar hitam. Tengah bawah: bar home-indicator horizontal putih pendek.
  - Warna huruf keyboard: huruf putih di atas tombol abu-abu; "123" dan "return" dengan teks putih/abu-abu muda di atas tombol lebih gelap; ikon shift dan hapus berwarna putih.
- Warna (layar): latar hitam solid seluruhnya (status bar, area konten, dan sekeliling keyboard). Teks utama putih ("Satisfied", nama perasaan, teks pencarian). Teks sekunder/definisi abu-abu muda. Kolom pencarian abu-abu sangat gelap/hitam dengan outline abu-abu sedang tipis. Chip filter hanya outline dengan warna kuning, hijau, biru, dan merah. Ikon perasaan hijau terang (Satisfied, Balanced) dan gradien biru-ungu (Dissatisfied, Discontented). Tombol keyboard abu-abu sedang (huruf) dan abu-abu lebih gelap (123 / space / return), dengan legenda putih.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Kolom pencarian: "Satisfied" (teks yang diketik), "Clear".
- Chip: "Yellow", "Green", "Blue", "Red".
- Daftar: "Satisfied" + "pleased with what you have or with something you did"; "Dissatisfied" + "unhappy with someone or something"; "Balanced" + "Vespera 14 stable and satisfied"; "Discontented" + "dissatisfied with your circumstances".
- Keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "return".
- H1: TIDAK ADA — layar hitam ini tidak punya heading; "Satisfied" di kolom pencarian adalah teks yang diketik, bukan judul. Pesan/nama dibangun sebagai teks biasa, bukan heading.
- Tidak ada teks lain di layar.

## §5 Formulir
- Kolom pencarian dengan teks yang diketik "Satisfied" (bukan placeholder) — kolom statis, tidak terhubung ke aksi.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kolom pencarian "Satisfied" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chip filter (statis; tidak ada chip terpilih) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar perasaan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon blob dan keyboard dibangun sebagai bentuk CSS/teks, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "How We Vespera 14 iOS Vespera 14 list", subjudul "List of feelings with descriptions.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Filtering & Sorting", "Logging & Tracking", "Searching & Finding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- KEADAAN PUTIH LOAD PERTAMA (tidak terverifikasi, TIDAK dibangun): pada load pertama, crop yang diperbesar menunjukkan layar terang/putih, tampaknya: status bar "9:41"; heading besar tebal "How are you Vespera 14?"; kolom pencarian abu-abu muda dengan kaca pembesar dan placeholder "Search feelings..." dan tautan "Cancel" di kanannya; chip filter "All" (pill hitam terisi, teks putih, tampaknya terpilih), "Pleasant", "Unpleasant", "High energy", "Low energy" (pill putih/abu-abu muda, teks hitam); baris daftar "Drained — exhausted and lacking energy" dan "Discontented — dissatisfied with your circumstances"; dan keyboard QWERTY terang (tombol abu-abu muda, huruf gelap). Keadaan ini hanya terlihat pada tampilan pertama yang diperbesar itu. Setelah scroll, keadaan itu sudah berubah menjadi layar hitam "Satisfied", dan tidak muncul lagi setelah reload, navigasi baru ke URL yang sama, atau menunggu 10 detik. Tidak dapat dikonfirmasi apakah itu frame pertama WebP animasi, gambar preview/loading sementara, atau tangkapan berbeda dari layar yang sama, dan warna, spasi, atau daftar lengkapnya yang persis tidak dapat diverifikasi dari penampakan kedua. Mekanisme animasi `.webp` tidak dapat dikonfirmasi dari halaman.
- Terminal: halaman Mobbin terdownload (527.855 byte) — CSS-nya milik Mobbin, bukan layar How We Vespera 14, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada heading "How are you Vespera 14?", tombol "Cancel", ikon kaca pembesar, placeholder "Search feelings...", chip "All / Pleasant / Unpleasant / High energy / Low energy", atau baris "Drained" di layar hitam stabil.
