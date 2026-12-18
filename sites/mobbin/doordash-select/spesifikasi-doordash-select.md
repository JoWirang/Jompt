# Spesifikasi — Bramble Labs 25 iOS Select (batch 273, #1361, Mobbin)

- Mobbin: https://bramblelabs25.example
- Judul halaman Mobbin: "Bramble Labs 25 iOS Select Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: status bar dan area pencarian abu-abu muda; area konten utama putih/abu-abu sangat pucat; bottom sheet putih menutupi bagian bawah layar. Sudut atas membulat. Tidak ada home indicator.

## §2 Header & footer
- Status bar (tepi atas, latar abu-abu muda): kiri "9:41" hitam; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Baris pencarian, tepat di bawah status bar: panah hitam menunjuk ke kiri "←" di ujung kiri, lalu kolom pencarian membulat abu-abu pucat berisi ikon kaca pembesar dan teks "Search Safeway" abu-abu.
- Tidak ada navigation bar bawah, tab bar, ikon keranjang/tas, alamat pengiriman, nama toko/header selain "Search Safeway", ikon profil/akun, bel notifikasi, harga total, atau tombol checkout di layar ponsel.
- Tidak ada bar home indicator — tidak ada garis home indicator hitam di ruang putih di bawah tombol merah "Request".

## §3 Bagian layar
- Heading bagian: hitam tebal "Epic deals" di kiri, dengan tombol lingkaran abu-abu muda kecil berisi panah kanan hitam "→" di ujung kanan baris yang sama.
- Carousel horizontal "Epic deals", tiga kartu kiri ke kanan:
  - Kartu kiri — kartu promosi navy/ungu gelap, lebih tinggi daripada kartu produk. Di atas ada dua telur cokelat (telur kiri atas sebagian terpotong oleh tepi atas kartu); di tengah ikon lencana putih bergerigi berisi tanda "D" DashPass; di bawahnya, teks kapital putih tebal "EPIC DEALS ONLY ON DASHPASS"; di bawah, tomat merah (kiri) dan alpukat hijau terbelah dengan bijinya (kanan).
  - Kartu tengah — foto besar satu alpukat utuh hijau gelap/hitam, di tengah, di atas latar sangat pucat. Tumpang tindih dengan sudut kanan bawahnya adalah lingkaran hitam kecil dengan teks putih "1×". Di bawah foto adalah dropdown berbentuk pill putih bertuliskan "Ripeness" dengan chevron bawah "∨". Di bawah itu, berurutan: ikon api merah kecil dan teks merah "56% off"; teks abu-abu/biru "with DashPass" (dengan ikon DashPass); harga merah "$0.88" ("88" lebih kecil/superscript) di samping "$2.00" abu-abu yang dicoret; lalu teks hitam "Medium Avocado" pada satu baris dan "(each)" pada baris berikutnya.
  - Kartu kanan — hanya sebagian terlihat, terpotong di tepi kanan ponsel. Terlihat: atas karton telur (karton telur "Lucerne", label biru/oranye, sebagian terbaca); di bawahnya, ikon api merah dan teks merah "30% off"; "with DashPass"; "$3.00" merah di samping "$4.29" abu-abu yang dicoret; "12 ct" abu-abu; "Lucerne Cage" hitam dan "Extra Large W…" (terpotong).
- Heading bagian berikutnya: hitam tebal "Fruits" di kiri, dengan tombol lingkaran abu-abu muda kecil berisi panah kanan hitam "→" di ujung kanan baris yang sama.
- Bottom sheet: sheet putih dengan tepi atas membulat yang tumpang tindih dengan konten di bawah "Fruits". Di tengah atas sheet adalah drag handle horizontal abu-abu muda pendek. Di dalam sheet, berurutan:
  - Heading hitam tebal: "Do you have a preference?"
  - Subteks abu-abu lebih kecil: "Your Dasher will see if it's available"
  - Tiga opsi kematangan alpukat berjajar, kiri ke kanan, dihubungkan garis putus-putus horizontal abu-abu muda pendek di antaranya: alpukat utuh kecil hijau muda, label "Firm" (teks hitam polos, tidak terpilih); alpukat utuh hijau gelap/hitam, label "Almost ripe" (teks hitam polos, tidak terpilih); alpukat terbelah yang menunjukkan biji dan separuh kedua di belakangnya, label "Ripe" dalam teks putih di atas pill hitam (opsi yang terpilih).
  - Tombol merah terang lebar penuh dan membulat di bawah sheet dengan teks putih tebal di tengah: "Request".
- Di bawah tombol merah ada bentangan pendek ruang putih polos sampai tepi bawah membulat layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Search Safeway".
- "Epic deals".
- "EPIC DEALS ONLY ON DASHPASS".
- "Ripeness", "1×", "56% off", "with DashPass", "$0.88" / "$2.00", "Medium Avocado", "(each)".
- "30% off", "with DashPass", "$3.00" / "$4.29", "12 ct", "Lucerne Cage", "Extra Large W…" (terpotong).
- "Fruits".
- H1: "Do you have a preference?" (satu H1 — heading sheet bawah).
- "Your Dasher will see if it's available".
- "Firm", "Almost ripe", "Ripe".
- "Request".

## §5 Formulir
- Tidak ada kolom input. Dropdown "Ripeness", tiga opsi kematangan, dan tombol "Request" adalah interaksi layar.

## §6 Harga
- Harga: "$0.88" (was "$2.00", "56% off"), "$3.00" (was "$4.29", "30% off"). Harga adalah teks statis, BUKAN durasi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris pencarian "Search Safeway" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Carousel "Epic deals" (statis, tidak ada gerakan terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Epic deals" + "Fruits" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bottom sheet "Do you have a preference?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Opsi kematangan "Firm" / "Almost ripe" / "Ripe" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Request" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto produk, karton telur, dan alpukat dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Harga: "$0.88" (was "$2.00"), "$3.00" (was "$4.29").
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 25 iOS Select Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Select", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (428.049 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 25, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kartu produk kanan di carousel "Epic deals" terpotong di tepi kanan layar ponsel di file sumber Mobbin itu sendiri — karton telur hanya terlihat setengah, nama produk berakhir "Extra Large W…" dengan kata(-kata) sisanya tidak terbaca; baris "with DashPass" di kartu itu juga terpotong di tepi kanan. Nama lengkap TIDAK ditebak.
- Tidak ada home indicator di layar ini; tidak ada tombol tutup "×" di bottom sheet (hanya drag handle abu-abu); tidak ada stepper kuantitas selain badge "1×" pada alpukat; tidak ada harga total dan tidak ada tombol checkout.
- "Request" adalah label tombol lengkap sebagaimana ditampilkan; tidak ada sufiks (misalnya harga atau jumlah item) yang mengikutinya di layar.
