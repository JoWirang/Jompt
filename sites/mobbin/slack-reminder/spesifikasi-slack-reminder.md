# Spesifikasi — Alder Systems 26 iOS Alder Systems 26 (batch 267, #1335, galeri)

- galeri: https://aldersystems26.example
- Judul halaman galeri: "Alder Systems 26 iOS Alder Systems 26 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar channel Alder Systems 26 dalam light mode, diredupkan di belakang bottom sheet putih di bagian bawah layar; sheet putih menempati kira-kira 40% bagian bawah, membentang dari tepi kiri ke tepi kanan dan sampai ke tepi bawah gambar. Tidak ada header aplikasi, header sistem, tombol, atau elemen lain di bawah sheet.
- Peredupan di atas channel di belakang sheet adalah scrim modal milik Alder Systems 26 (tampak seperti overlay abu-abu tua transparan di atas seluruh channel di belakang sheet) — bagian dari layar yang ditangkap.

## §2 Header & footer
- Status bar (paling atas): waktu "9:41" (TITIK DUA) di kiri atas hitam, dan di kanan atas, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (outline hitam, tampak hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada potongan Dynamic Island — waktu dan ikon berada langsung di atas latar putih.
- Header channel (di bawah status bar): dari kiri ke kanan: chevron kiri ("<") gelap; "# product-team" hitam tebal; di kanannya, "10 members" abu-abu dengan opasitas rendah (samar); di kanan, dua ikon — satu tampak seperti handset telepon (receiver mengarah ke atas) dan yang kedua tidak terbaca jelas dalam tangkapan (kemungkinan huruf atau ikon, tidak terbaca).
- Tidak ada footer aplikasi; tidak ada home indicator.

## §3 Hero & bagian layar
- Daftar pesan (di bawah header channel, di belakang scrim): dari atas ke bawah:
  - Fragmen pesan paling atas — "so far ..." — terpotong di tepi atas gambar sumber (bagian atas pesan tidak terlihat; yang terbaca hanyalah ujungnya).
  - "Alex Smith" (nama tebal, kiri) "10:33 AM" (waktu abu-abu kecil, di bawah nama) dan "Here's the recording from today (passcode: ...)" (teks pesan reguler, dua baris — passcode TIDAK terbaca; dibangun "(passcode: ...)" sebagaimana ditampilkan).
  - Kartu pratinjau tautan: bingkai persegi panjang sudut membulat dengan border abu-abu muda tipis; di dalamnya, thumbnail gelap yang hampir hitam dengan tombol play StreamTube merah di tengahnya; di kanannya, "StreamTube" abu-abu kecil, di bawahnya "https://aldersystems26.example" (biru, terpotong dengan elipsis setelah "Ru"), lalu "Product Team Meeting Recording" tebal, lalu "streamtube.example" abu-abu kecil.
  - "Jane Doe" (nama tebal, kiri) "10:42 AM" (waktu abu-abu kecil, di bawah nama) dan "Here are a few links to the product launch pages, so you can check them out as soon as they're ready:" (teks pesan reguler, dua baris) dan di bawahnya hyperlink biru "https://aldersystems26.example" (URL lengkap TIDAK terbaca — dibangun "https://aldersystems26.example" sebagaimana ditampilkan).
- Bottom sheet: di atas, pegangan drag horizontal abu-abu kecil (tanda panah / pill abu-abu) di tengah; di bawahnya, judul hitam tebal "Remind me about this message"; di bawah judul, subtitle abu-abu "You'll be notified at the time you choose."; di bawahnya, lima baris opsi dengan separator garis abu-abu muda antar baris:
  - "In 20 minutes" (teks hitam, tidak ada nilai kanan);
  - "In 1 hour" (teks hitam, tidak ada nilai kanan);
  - "In 3 hours" (teks hitam, tidak ada nilai kanan);
  - "Tomorrow" (kiri) dan "9:00 AM" (kanan, abu-abu);
  - "Next week" (kiri) dan "Monday 9:00 AM" (kanan, abu-abu);
  - "Custom date and time" (kiri) dan chevron kanan (">") di kanan.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header channel: "# product-team" / "10 members".
- "so far ..." (fragmen pesan, terpotong).
- "Alex Smith" / "10:33 AM" / "Here's the recording from today (passcode: ...)".
- "StreamTube" / "https://aldersystems26.example" / "Product Team Meeting Recording" / "streamtube.example".
- "Jane Doe" / "10:42 AM" / "Here are a few links to the product launch pages, so you can check them out as soon as they're ready:" / "https://aldersystems26.example".
- H1: "Remind me about this message" (satu H1 — judul sheet).
- "You'll be notified at the time you choose."
- "In 20 minutes" / "In 1 hour" / "In 3 hours" / "Tomorrow" / "9:00 AM" / "Next week" / "Monday 9:00 AM" / "Custom date and time".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir — lima baris opsi waktu pengingat di sheet.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header channel "# product-team" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pesan Alex Smith + kartu pratinjau (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pesan Jane Doe (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Sheet "Remind me about this message" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris opsi waktu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (thumbnail pratinjau dibangun sebagai panel warna CSS dengan tombol play).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 26 iOS Alder Systems 26 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Alder Systems 26", "Setting a Alder Systems 26", "Bottom Sheet", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (466.128 byte) — CSS-nya milik galeri, bukan layar Alder Systems 26, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- URL CDN gambar .webp sumber yang dibuka langsung gagal dengan browser DNS "name_not_resolved" — tidak relevan: gambar terlihat utuh di halaman galeri.
- Status bar "9:41" memakai TITIK DUA (sama dengan layar #1331, berbeda dengan "9.41" bertitik penuh di layar #1332, #1333, #1334).
- Baris "Custom date and time" sebagian tertutup pill "See similar" galeri di tampilan halaman, tetapi labelnya terbaca — dibangun baris penuh.
- Tidak ada home indicator, tab bar, composer (kolom tulis pesan), keyboard, atau tombol lain di layar.
