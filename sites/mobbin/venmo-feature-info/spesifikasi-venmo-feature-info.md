# Spesifikasi — Northbound 461 iOS Feature Info (batch 278, #1386, Mobbin)

- Mobbin: https://northbound461.example
- Judul halaman Mobbin: "Northbound 461 iOS Feature Info Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai persegi panjang tinggi dengan sudut membulat di tengah di atas latar putih halaman. Latar layar gradien halus: salmon/peach di kiri atas, ungu/magenta di tengah kiri, biru-violet gelap di kanan atas, cyan/turquoise terang di sisi kanan, memudar ke putih/biru pucat di bawah. Semua teks dan kartu di bawah berada di atas gradien ini.

## §2 Header & footer
- Status bar (di atas gradien): kiri, "9:41" — dengan titik dua, PUTIH. Kanan, putih: bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (outline putih, tampak sebagian besar penuh). Tidak ada nama carrier dan tidak ada teks atau ikon status bar lain. TIDAK ada notch dan TIDAK ada Dynamic Island — tepi atas bersih.
- Tidak ada tombol kembali, tombol tutup/X, kolom pencarian, gear pengaturan sebagai kontrol tingkat atas, lonceng notifikasi, saldo, harga, persentase, atau tanggal di layar ponsel.
- Home indicator: TIDAK ADA. Tidak ada bar home-indicator hitam atau putih di bawah tab bar; tab bar adalah elemen terakhir, berakhir di sudut bawah membulat layar.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Di bawah status bar, di kiri atas, label "Cards" putih, tebal, sans-serif (label layar, BUKAN H1).
- Di tengah, besar dan miring diagonal (atas condong ke kanan): kartu debit Northbound 461. Kartu itu sendiri gradien pink ke biru muda, pink di atas memudar ke biru muda di bawah. Di kartu, dalam urutan baca: chip putih dekat kanan atas, dengan simbol gelombang contactless putih kecil di kanannya; kata "Northbound 461" huruf kecil tebal putih di tengah; kata "debit" huruf kecil putih kecil di kiri bawah; dan mark Mastercard di kanan bawah — dua lingkaran tumpang tindih, merah di kiri dan kuning/oranye di kanan.
- Di bawah kartu, di atas latar bawah putih/biru pucat, di tengah: heading "Spend with Northbound 461" di baris pertama dan "everywhere¹" di baris kedua, sans-serif tebal abu-abu gelap/hitam, dengan superscript "1" tepat setelah "everywhere". Tidak ada footnote untuk "1" itu yang terlihat di mana pun di layar.
- Di bawah itu, di tengah, dalam teks abu-abu gelap yang lebih kecil: "In stores. Online. And with Apple Pay."
- Di bawah itu, tombol pill biru terang yang hampir selebar penuh, di tengah, dengan teks putih: "Get your debit card".
- Di bawah tombol, dua kartu persegi panjang membulat putih berdampingan, tanpa teks yang terlihat di keduanya. Kartu kiri punya, di kiri bawahnya, lingkaran gradien ungu-ke-biru yang berisi ikon dompet/kartu putih (persegi panjang horizontal). Kartu kanan punya, di kanan bawahnya, lingkaran biru terang yang berisi "$" putih di dalam ring bergerigi/seperti cog. Hanya bagian atas kedua kartu putih ini yang terlihat; tepi bawahnya bertemu tab bar (terpotong di gambar sumber).
- Tumpang tindih dengan kedua kartu putih dan tab bar, di tengah, adalah lingkaran biru terang besar yang terangkat berisi huruf kecil putih "v". Ini tombol tab-bar tengah.
- Tab bar bawah, latar putih, kiri ke kanan: "Home" — ikon rumah biru di atas label biru "Home"; "Cards" — ikon kartu biru gelap di atas label biru gelap/tebal "Cards" (tab aktif, cocok dengan label "Cards"); "Pay/Request" — lingkaran "v" biru terangkat yang dideskripsikan di atas, dengan label biru "Pay/Request" di bawahnya; "Crypto" — lingkaran biru dengan simbol crypto putih seperti "C" di atas label biru "Crypto"; "Me" — avatar foto melingkar coklat/tan kecil di atas label biru "Me" (tidak ada wajah atau identitas yang bisa dibedakan pada resolusi ini).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Label layar: "Cards" (BUKAN H1).
- Kartu debit: "Northbound 461" / "debit".
- H1: "Spend with Northbound 461" / "everywhere¹" (dua baris, superscript "1").
- Subteks: "In stores. Online. And with Apple Pay."
- Tombol: "Get your debit card".
- Tab bar: "Home" / "Cards" / "Pay/Request" / "Crypto" / "Me"; tombol tengah "v".

## §5 Formulir
- Tidak ada kolom input/formulir di layar (tombol "Get your debit card" adalah CTA, bukan form).

## §6 Harga
- Tidak ada harga, persentase, tanggal, atau saldo di layar ponsel, selain waktu "9:41" dan superscript "1".
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" putih (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Label "Cards" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu debit Northbound 461 miring (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Spend with Northbound 461 everywhere¹" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Get your debit card" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Dua kartu putih terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar + tombol "v" terangkat (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kartu debit, ikon, dan avatar dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 461 iOS Feature Info Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Feature Info", "Button", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (469.516 byte) — CSS-nya milik Mobbin, bukan layar Northbound 461, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Superscript "1" setelah "everywhere" TIDAK punya footnote di layar — tidak ada footnote yang dibangun.
- Ikonografi persis lingkaran biru kecil di kartu putih kanan dideskripsikan sebagai "$" di dalam ring bergerigi/seperti cog, karena pada zoom 2x itulah yang tampak; glyph presisnya tidak bisa dikonfirmasi di luar itu.
- Dua kartu putih di atas tab bar tidak berisi teks yang terbaca dan terpotong di gambar sumber Mobbin itu sendiri (terpotong di tempat bertemu tab bar / tombol "v" terangkat tumpang tindih dengannya) — dibangun terpotong.
- Avatar "Me" adalah foto melingkar coklat/tan kecil; tidak ada wajah atau identitas yang bisa dibedakan — dibangun sebagai panel avatar tanpa wajah.
- File gambar CloudFront langsung tidak bisa dibuka sendiri (error DNS browser, "name_not_resolved", di tab terpisah), jadi file intrinsik diverifikasi hanya sebagaimana dirender di halaman Mobbin.
- Tampilan pucat/memudar sementara gambar ponsel saat scroll adalah efek scroll halaman Mobbin, bukan properti layar — dibangun dengan warna penuh.
- "Cards" adalah label layar di kiri atas, BUKAN H1; H1 adalah "Spend with Northbound 461 everywhere¹".
