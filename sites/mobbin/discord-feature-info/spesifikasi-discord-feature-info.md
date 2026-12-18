# Spesifikasi — Ridgeline 42 iOS Feature Info (batch 269, #1343, Mobbin)

- Mobbin: https://ridgeline42.example
- Judul halaman Mobbin: "Ridgeline 42 iOS Feature Info Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih / abu-abu sangat pucat. Header "Enable Community" di atas; ilustrasi hero rumah/komunitas; heading "Are you building a Community?"; body copy; tombol "Get Started"; baris pendukung; tiga kartu fitur (kartu ketiga terpotong); home indicator menutupi heading kartu ketiga.

## §2 Header & footer
- Status bar (atas layar, teks/ikon hitam di atas putih): waktu "9:41" di ujung kiri; di ujung kanan, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (hampir penuh, terisi hitam). TIDAK ada notch dan TIDAK ada Dynamic Island — ruang antara waktu dan ikon di kanan polos putih. Layar punya sudut atas membulat.
- Baris header (di bawah status bar, latar putih): chevron/panah kembali hitam menunjuk ke kiri di ujung kiri, dan judul di tengah "Enable Community" hitam tebal.
- Tidak ada tab bar / navigation bar bawah.

## §3 Hero & bagian layar
- Ilustrasi hero (di bawah header, di atas latar abu-abu sangat pucat/off-white): ilustrasi isometrik besar rumah/komunitas di atas petak hijau persegi — rumah dengan atap miring biru, pagar cokelat, halaman hijau, pohon kecil, figur manusia hitam kecil, tangga yang bersandar di atap, bendera biru di puncak atap, dan menara biru-putih kecil di tepi kanan. Di sekitarnya, empat chip server kecil berlabel dan sparkle dekoratif: chip kiri atas — ikon crest Hogwarts biru gelap kecil + "Hogwarts School"; chip kanan atas — ikon sepatu/sneaker oranye + "Sneaker Fans"; chip kiri bawah — avatar potret kecil + "Learn Latin"; chip kanan bawah — ikon Poké Ball + "Pokemon GO". Dekorasi: "×" pink di atas "Hogwarts School", bintang/sparkle empat titik kuning di kiri, sparkle "+" biru pucat di kanan, dan bintang kuning kecil di bawah "Pokemon GO". Panah kursor mouse hitam terlihat di atas rumah di tangkapan (bagian dari screenshot sumber, bukan kontrol UI).
- Heading (hitam tebal besar, di tengah, di bawah ilustrasi): "Are you building a Community?"
- Body copy (abu-abu lebih kecil, di tengah, tiga baris): "Convert to a Community Server to access additional administrative tools that help you moderate and grow your server. Learn more." — "Learn more." berwarna biru dan satu-satunya teks berwarna tautan di layar.
- Tombol utama (lebar penuh, membulat, biru indigo terang, teks putih, di tengah): "Get Started".
- Baris pendukung (abu-abu lebih kecil, di tengah, dua baris): "Community Servers are larger spaces where people with shared interests can come together."
- Kartu fitur 1 (kartu putih dengan bayangan lembut, ikon lingkaran abu-abu muda di kiri): ikon persegi hijau dengan chart/panah naik putih. Heading (hitam tebal): "Grow your community". Badan (abu-abu, tebal pada frasa kunci): "Apply to be in Server Discovery so more people can find your server directly on Ridgeline 42."
- Kartu fitur 2 (gaya sama): lingkaran kuning pucat/abu-abu dengan ikon lampu bohlam kuning. Heading: "Keep members engaged". Badan: "Access tools like Server Insights that can better help you moderate and keep your server engaged."
- Kartu fitur 3 (hanya bagian atasnya ada di gambar): ikon lingkaran biru pucat di kiri dan heading "Stay informed" hitam tebal; teks badannya tidak terlihat.
- Home indicator: pill horizontal abu-abu gelap/hitam tebal, di tengah dekat paling bawah layar, tumpang tindih dengan heading "Stay informed".
- Warna: keseluruhan latar putih / abu-abu sangat pucat; heading hitam; teks badan abu-abu sedang; teks tautan biru ("Learn more."); tombol "Get Started" biru indigo terang; ikon aksen hijau, kuning, dan biru di kartu.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Enable Community".
- Chip hero: "Hogwarts School", "Sneaker Fans", "Learn Latin", "Pokemon GO".
- H1: "Are you building a Community?" (satu H1).
- Body copy: "Convert to a Community Server to access additional administrative tools that help you moderate and grow your server. Learn more."
- Tombol: "Get Started".
- Baris pendukung: "Community Servers are larger spaces where people with shared interests can come together."
- Kartu 1: "Grow your community"; "Apply to be in Server Discovery so more people can find your server directly on Ridgeline 42."
- Kartu 2: "Keep members engaged"; "Access tools like Server Insights that can better help you moderate and keep your server engaged."
- Kartu 3 (sebagian terhalang): "Stay informed".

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
| 2 | Header "Enable Community" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi hero + chip (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Are you building a Community?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Body copy + tombol "Get Started" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu fitur 1–3 (statis; kartu 3 terpotong) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi dan ikon dibangun sebagai teks/bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 42 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Feature Info", "Setting Up", "Turning On/Off", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (499.788 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 42, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kartu fitur ketiga ("Stay informed") terpotong: hanya serpihan ikon dan heading-nya yang terlihat, dan heading itu sendiri dilintasi pill home-indicator. Body copy-nya dan kartu/tombol apa pun di bawahnya tidak bisa dibaca. Pemendekan ini ada di file sumber Mobbin itu sendiri — gambar tampaknya adalah tangkapan yang terpotong dari halaman Ridgeline 42 yang lebih panjang dan bisa di-scroll. Warna hex persis, nama/ukuran font, dan kata-kata lengkap kartu "Stay informed" tidak bisa ditentukan dari gambar sebagaimana disediakan.
- Panah kursor mouse hitam di atas ilustrasi rumah adalah bagian dari screenshot yang ditangkap (penunjuk mouse yang tertangkap di tangkapan asli), bukan elemen UI Ridgeline 42 — tidak dibangun.
- Tidak ada tab bar / navigation bar bawah, tidak ada daftar server Ridgeline 42, tidak ada chat, tidak ada search bar, tidak ada roda gigi pengaturan, tidak ada tombol tutup (×), tidak ada tombol sekunder/tersier, tidak ada toggle switch, tidak ada kolom form.
- Efek halaman yang BUKAN konten layar: pill mengambang Mobbin "See similar ↓" menutupi bawah gambar ponsel saat scroll, dan header Mobbin berubah tembus pandang/blur di atas halaman saat di-scroll.
