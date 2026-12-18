# Spesifikasi — Beacon Labs 736 iOS Beacon Labs 736 (batch 264, #1317, Mobbin)

- Mobbin: https://beaconlabs736.example
- Judul halaman Mobbin: "Beacon Labs 736 iOS Beacon Labs 736". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos. Heading besar rata kiri di atas, subtitle abu-abu di bawahnya, daftar chip minat dua kolom longgar di tengah, baris aksi "Skip"/"Next" di paling bawah di atas home indicator abu-abu gelap.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" di ujung kiri dengan teks hitam semibold; di ujung kanan, tiga ikon hitam berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (hampir penuh). Tidak ada notch dan tidak ada Dynamic Island yang terlihat; tepi atas putih tanpa putus dengan sudut membulat.
- Tidak ada header aplikasi, tidak ada tab bar bawah, tidak ada tombol kembali.

## §3 Hero & bagian layar
- Blok heading rata kiri dengan ruang putih besar di atas dan bawah: heading hitam tebal besar dalam dua baris "Choose your" / "interests"; tepat di bawahnya subtitle abu-abu reguler lebih kecil "Get better video recommendations".
- Chip minat di bawah subtitle: semuanya chip berbentuk pill putih dengan border abu-abu sangat muda, teks hitam, dan emoji berwarna di kiri setiap label; TIDAK ADA yang terpilih — tidak ada chip yang punya latar berwarna/terisi, centang, atau tanda cek. Dalam urutan visual, atas ke bawah, kiri ke kanan:
  1. Baris: 🐱 "Animals" | 🤣 "Comedy"
  2. Baris: 🏖️ "Travel" | 🍔 "Food"
  3. Baris: 🏀 "Sports" | 💄 "Beauty & Style"
  4. Baris: 🎨 "Art" | 🎮 "Gaming"
  5. Baris (satu chip lebar): 🤓 "Science & Education"
  6. Baris: 💃 "Dance" | ✂️ "DIY"
  7. Baris: 🚗 "Auto" | 🎵 "Music"
  8. Baris (satu chip): 💡 "Life Hacks"
  Total 14 chip. Chip disusun dalam tata letak dua kolom longgar dengan lebar bervariasi, rata kiri, dengan label yang lebih lebar ("Beauty & Style", "Science & Education") memakan lebih banyak lebar; sisi kanan layar di samping chip yang lebih pendek adalah ruang putih kosong. Trek scrollbar vertikal tipis dan pucat membentang di tepi kanan daftar chip, menunjukkan daftar bisa di-scroll.
- Baris aksi bawah (di paling bawah layar, di atas home indicator): kiri tombol teks biasa abu-abu gelap/hitam "Skip" (tanpa border atau latar); kanan tombol persegi panjang lebar yang sepenuhnya membulat dengan warna pink pucat / merah Beacon Labs 736 muda dan teks putih "Next". Isian pucat dan tercucinya membuatnya tampak nonaktif/disable — konsisten dengan tidak ada minat yang dipilih (penilaian visual saja).
- Home indicator: bar horizontal abu-abu gelap pendek di tengah di paling bawah.
- Warna: latar putih; teks hitam/abu-abu; chip putih dengan border abu-abu sangat muda; tombol "Next" pink pucat; home indicator abu-abu gelap.
- Tidak ada logo Beacon Labs 736, tidak ada panah kembali, tidak ada kolom pencarian, tidak ada titik progres, dan tidak ada gambar tambahan selain emoji kecil di setiap chip.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Choose your interests" (satu H1, dua baris).
- Subtitle: "Get better video recommendations".
- Chip: "Animals", "Comedy", "Travel", "Food", "Sports", "Beauty & Style", "Art", "Gaming", "Science & Education", "Dance", "DIY", "Auto", "Music", "Life Hacks".
- Baris aksi: "Skip", "Next".
- Tidak ada kata lain di layar ponsel.

## §5 Formulir
- Tidak ada formulir; chip minat adalah pilihan statis (tidak ada yang terpilih).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Choose your interests" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Daftar chip minat (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Trek scrollbar daftar chip (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Next" pink pucat (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (emoji chip dibangun sebagai karakter teks).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 736 iOS Beacon Labs 736", deskripsi "Beacon Labs 736 screen with selectable options.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Browsing Tutorial", "Creating Account", "Onboarding", "Selecting & Choosing", "Watching Video", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (509.748 byte) — CSS-nya milik Mobbin, bukan layar Beacon Labs 736, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Emoji kecil terbaca pada ukuran yang diperbesar, meskipun varian tepatnya (mis. wajah tertawa yang tepat untuk "Comedy", wajah nerd untuk "Science & Education") ditampilkan pada ukuran kecil di gambar sumber; emoji dibangun apa adanya dari crop yang diperbesar.
- Nuansa pink tepat tombol "Next" dideskripsikan secara kualitatif (pink pucat) karena Mobbin tidak memublikasikan nilai warna untuknya; tombol tampak nonaktif adalah penilaian visual saja.
- Pill "See similar" Mobbin sempat menutupi tengah baris bawah ("Skip"/"Next") di tampilan halaman awal dan scroll menerapkan overlay peredupan ke bagian bawah gambar; keduanya efek halaman, bukan konten layar — baris bawah dibangun penuh dan tidak diredupkan.
- Tidak ada chip atau baris teks yang terpotong di dalam gambar sumber itu sendiri; daftar berakhir dengan "Life Hacks" diikuti langsung baris "Skip"/"Next".
- Tidak ada notch, Dynamic Island, atau kamera depan yang terlihat di status bar.
