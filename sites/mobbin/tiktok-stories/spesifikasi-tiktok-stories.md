# Spesifikasi — Meridian Studio 83 iOS Stories (batch 264, #1320, galeri)

- galeri: https://meridianstudio83.example
- Judul halaman galeri: "Meridian Studio 83 iOS Stories Screen". Breadcrumb: "Explore › Mobile › Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: satu frame video Meridian Studio 83 For You yang penuh dengan foto (bukan video), diambil sebagai gambar statis. Foto memenuhi seluruh layar tanpa bingkai ponsel yang terlihat. Status bar putih "9:41" berada di atas foto, dengan ikon status putih. Tab atas dan rel aksi kanan berada di atas foto; caption kiri bawah di atas foto; bar navigasi bawah hitam/translusen di paling bawah. Tidak ada home indicator yang terlihat.

## §2 Header & footer
- Status bar (atas, di atas foto): waktu "9:41" putih di kiri; di kanan, ikon sinyal seluler putih, Wi-Fi putih, dan ikon baterai putih. Tidak ada notch dan tidak ada Dynamic Island.
- Tab bar atas (teks putih di atas foto, bisa di-scroll horizontal): chip kecil "LIVE" dengan border putih di ujung kiri; lalu tab terpotong "…ity" (hanya akhiran yang terbaca); lalu "Local", "Following", "Shop", "For You" (tebal, dengan garis bawah putih pendek, aktif — karena ini feed For You); ikon kaca pembesar di ujung kanan.
- Navigasi bawah (hitam/translusen): "Home" (ikon rumah, aktif), "Friends" (ikon dua orang + titik notifikasi merah), tombol create tengah (persegi putih dengan "+" hitam dengan tepi cyan di kiri dan magenta/pink di kanan), "Inbox", "Profile".

## §3 Hero & bagian layar
- Foto latar full-bleed: pemandangan malam dengan langit kuning keemasan/oranye di dua pertiga atas dengan banyak percikan kembang api emas yang jatuh (bintik, goresan, dan garis vertikal pendek), plus dua kabel diagonal gelap di langit. Di sepertiga bawah, jalanan gelap di malam hari dengan rumah dan atap gelap di kiri, jendela yang diterangi cahaya hangat dan cahaya oranye/kuning dari jalanan di kanan, serta kerumunan kecil di tengah yang jauh. Sisi kanan bawah foto lebih terang dan lebih hangat.
- Rel aksi kanan (vertikal, teks/ikon putih, dari atas ke bawah):
  - Ikon lingkaran kecil (glyph jam/putar — detail samar).
  - Avatar profil lingkaran kecil dengan pola geometris/bintang gelap dan lencana merah kecil berisi "+" putih yang tumpang tindih di tepi bawahnya.
  - Ikon hati + "671.7K".
  - Ikon gelembung komentar + "1,637".
  - Ikon bookmark + "61.2K".
  - Ikon panah bagikan + "143.3K".
  - Ikon cakram audio/rekaman berputar di paling bawah.
- Blok caption kiri bawah (teks putih):
  - Baris lokasi dengan ikon pin hijau teal: "Riverside Matsuri Fireworks Fe… · Riverside" (terpotong dengan elipsis dalam sumber).
  - Username tebal: "TNB".
  - Caption: "Riverside Fireworks, the sound of the earth is too dangerous, so listen… more" (terpotong dengan elipsis dalam sumber).
  - Teks abu-abu lebih kecil: "Creator earns commission".
  - Teks abu-abu lebih kecil: "See original".
  - Dua pill gelap: "✕ Not interested" dan "✓ Interested", dengan lencana hati merah kecil berisi "2" yang tumpang tindih di ujung kanan pill "Interested".
- Warna: foto malam kuning/oranye/hitam; teks dan ikon putih di atas foto; nav bawah hitam/translusen; aksen merah Meridian Studio 83 pada lencana "+" dan lencana hati "2"; tombol create putih dengan tepi cyan dan magenta.
- Tidak ada H1 (tidak ada teks heading di layar — "For You" adalah label tab, bukan heading). Tidak ada segmen progres story, tidak ada tray "Stories", tidak ada kontrol pemutar video, tidak ada durasi video, dan tidak ada bilah kemajuan.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Tab atas: "LIVE", "…ity" (terpotong — hanya akhiran yang terbaca), "Local", "Following", "Shop", "For You".
- Rel aksi: "671.7K", "1,637", "61.2K", "143.3K".
- Caption: "Riverside Matsuri Fireworks Fe… · Riverside", "TNB", "Riverside Fireworks, the sound of the earth is too dangerous, so listen… more", "Creator earns commission", "See original", "✕ Not interested", "✓ Interested", "2".
- Navigasi bawah: "Home", "Friends", "Inbox", "Profile".
- Tidak ada H1. Tidak ada kata lain di layar ponsel.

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
| 2 | Foto kembang api malam (gambar statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tab atas "For You" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Rel aksi kanan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Blok caption "Riverside Matsuri Fireworks" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Navigasi bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (gambar statis; bukan video) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0 (sumber adalah satu still .webp dari frame video For You — bukan video; tidak ada durasi/kontrol/loop yang bisa diamati). Iframe: 0. Gambar: 0 `<img>` (foto dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 83 iOS Stories Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", tag "Stories", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (450.044 byte) — CSS-nya milik galeri, bukan layar Meridian Studio 83, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Meskipun tag galeri "Stories", layar yang terlihat adalah frame feed For You — tidak ada segmen progres story, tidak ada tray "Stories", tidak ada kontrol pemutar video, dan tidak ada H1. Hal ini dicatat di §12; layar dibangun apa adanya sebagai frame For You.
- Tab atas "…ity" terpotong di gambar sumber — hanya akhiran yang terbaca; kata penuhnya tidak ditebak.
- Baris lokasi dan caption terpotong dengan elipsis dalam sumber ("Riverside Matsuri Fireworks Fe… · Riverside"; "…so listen… more"); dibangun persis sebagaimana ditampilkan.
- Saat halaman di-scroll, galeri meredupkan/memudarkan gambar layar dan pill "See similar" mengambang di atasnya; itu efek halaman, bukan konten layar — layar dibangun dengan warna penuh.
- Tidak ada notch/Dynamic Island; tidak ada home indicator; tidak ada waktu lain yang terlihat selain "9:41".
