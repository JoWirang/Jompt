# Spesifikasi — Harbor Craft 66 iOS Signup (batch 261, #1305, Mobbin)

- Mobbin: https://harborcraft66.example
- Judul halaman Mobbin: "Harbor Craft 66 iOS Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar ponsel tegak tinggi, latar hitam solid di seluruh layar. Kontennya jarang: blok header kecil di atas, satu baris nomor telepon kira-kira tiga perlima ke bawah, dan catatan plus tombol di dekat bawah. Dua area besar ruang hitam kosong memisahkannya — kira-kira 40% tinggi antara subtitle dan baris nomor telepon, dan hamparan kosong serupa antara baris itu dan catatan di bawah. Tidak ada ilustrasi, foto, gradien, atau pola di mana pun.

## §2 Header & footer
- Status bar (paling atas, teks/ikon putih di atas hitam): "9:41" di ujung kiri; di ujung kanan, berurutan, ikon sinyal seluler (empat bar menanjak), ikon kipas Wi-Fi, dan ikon baterai yang ditampilkan putih dan hampir penuh. Tidak ada notch dan tidak ada Dynamic Island yang terlihat — tepi atas adalah hitam lurus dengan item status bar berada langsung di atasnya.
- Baris navigasi / progres, tepat di bawah status bar, di kiri: lingkaran abu-abu gelap kecil berisi chevron putih yang menunjuk ke kiri "<" (tombol kembali). Di kanannya, trek progres horizontal tipis berwarna abu-abu sangat gelap, membentang hampir selebar sisa lebar; di ujung paling kirinya ada satu titik kecil pucat/putih-biru (bagian yang terisi). Ini menunjukkan langkah awal, dengan hanya sebagian kecil trek yang terisi.
- Tidak ada footer aplikasi; tidak ada bar home-indicator (bar horizontal putih di bawah layar iPhone modern) yang terlihat di mana pun di atas strip footer file.
- Strip arang gelap di bawah file sumber (logo Harbor Craft 66 persegi membulat putih kecil dan kata "Harbor Craft 66" putih di kiri; "curated by" putih diikuti logo Mobbin dan "Mobbin" putih tebal di kanan) melekat di file sumber Mobbin — ini footer tangkapan Mobbin, bukan bagian antarmuka aplikasi Harbor Craft 66 sendiri — TIDAK dibangun.

## §3 Hero & bagian layar
- Ikon aplikasi, di tengah di bawah baris progres: ikon persegi membulat berwarna ungu/lavender terang dengan gagang telepon putih yang digambar diagonal di dalamnya (receiver di kiri atas, mouthpiece di kanan bawah).
- Heading, di tengah di bawah ikon, putih tebal, lebih besar dari teks badan: "Create your account"
- Subtitle, di tengah di bawah heading, teks abu-abu muda lebih kecil dalam tiga baris: "Sign up using your primary phone number." / "You'll use this method to log into Harbor Craft 66" / "from other devices"
- Baris nomor telepon, rata kiri (dimulai dekat tepi kiri, tidak di tengah), kira-kira 60% ke bawah layar: pill membulat abu-abu gelap kecil berisi "+1" teks putih tebal, segera diikuti "(201) 555-0123" teks abu-abu sedang yang lebih besar. Tidak ada border kolom, garis bawah, label di atasnya, atau kursor teks yang terlihat. Nomor itu adalah nomor gaya contoh/placeholder (rentang 555).
- Di dekat bawah, di tengah, teks abu-abu muda kecil: "We'll send a verification code to your phone."
- Tombol, di bawah catatan itu, pill lebar penuh dengan margin samping, latar abu-abu gelap dan teks abu-abu sedang, tampak redup/nonaktif (kontras rendah, bukan tombol aktif putih/hitam solid): "Continue"
- Proporsi/posisi: ikon, heading, dan subtitle menempati seperempat atas; baris ponsel berada jauh di bawah tengah vertikal; catatan dan tombol "Continue" berada di ~15% bawah layar, di atas strip footer file.
- Warna: latar hitam; teks putih dan abu-abu muda/sedang; ikon ungu/lavender terang dengan gagang telepon putih; pill "+1" dan tombol "Continue" abu-abu gelap.
- Tidak ada navigation bar bawah, tab bar, tautan "Skip" / "Log in" / "Continue with Apple/Google", teks syarat-dan-privasi, kolom password atau email, dan tidak ada keyboard iOS — nomor telepon ditampilkan tanpa keyboard. Tidak ada ikon, gambar, ilustrasi, avatar, badge, pesan error, atau tombol sekunder lain.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Create your account" (satu H1 — heading putih tebal di tengah).
- Subtitle: "Sign up using your primary phone number.", "You'll use this method to log into Harbor Craft 66", "from other devices".
- Baris nomor telepon: "+1", "(201) 555-0123".
- Catatan: "We'll send a verification code to your phone."
- Tombol: "Continue".
- Tidak ada teks lain di layar (strip footer file "Harbor Craft 66" dan "curated by Mobbin" BUKAN konten aplikasi — tidak dibangun).

## §5 Formulir
- Baris nomor telepon ditampilkan tanpa kolom input yang bisa diisi dan tanpa keyboard (layar statis). Tombol "Continue" tampak nonaktif. Tidak ada formulir lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris navigasi / progres (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ikon aplikasi + heading "Create your account" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subtitle 3 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris nomor telepon "+1 (201) 555-0123" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Catatan + tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Ruang hitam kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon aplikasi dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 66 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Calling", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (517.202 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 66, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nilai hex warna yang tepat tidak diukur (warna dideskripsikan sebagaimana terlihat — hitam, ungu/lavender, abu-abu gelap, putih, dan abu-abu sedang/terang).
- Keadaan nonaktif yang tampak pada tombol "Continue" adalah penilaian visual dari kontras abu-abu redup di atas abu-abu gelap, karena gambar statis tidak bisa membuktikan interaktivitas.
- Pill "See similar" / peredupan saat scroll adalah efek halaman yang sementara menutupi bawah gambar dalam tampilan halaman normal, itulah sebabnya file sumber langsung juga diperiksa — tidak ada yang terpotong atau tidak terbaca di file sumber.
