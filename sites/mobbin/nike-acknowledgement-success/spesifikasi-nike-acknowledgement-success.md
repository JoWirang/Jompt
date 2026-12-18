# Spesifikasi — Beacon Labs 56 iOS Beacon Labs 56 & Success (batch 273, #1362, Mobbin)

- Mobbin: https://beaconlabs56.example
- Judul halaman Mobbin: "Beacon Labs 56 iOS Beacon Labs 56 & Success Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut membulat besar: latar hitam di atas, memudar ke abu-abu sangat gelap/charcoal di tengah dan bagian bawah. Di atas latar ada bercak-bercak buram hangat cokelat/emas yang samar, seperti bokeh tidak fokus — paling terlihat di sisi kanan sekitar tengah tinggi dan di area tengah-bawah. Tidak ada foto, orang, produk, ilustrasi, tanda logo Beacon Labs 56, atau logo yang jelas terlihat di latar; bercak-bercak itu buram dan abstrak.

## §2 Header & footer
- Status bar: TIDAK ADA yang terlihat di gambar sumber. Tidak ada waktu, tidak ada bar sinyal, tidak ada ikon Wi-Fi, tidak ada ikon baterai, tidak ada notch, dan tidak ada Dynamic Island. Atas gambar polos hitam.
- Detail atas: dekat atas, di tengah, ada satu garis horizontal putih tipis, kira-kira sepertiga lebar layar — terbaca sebagai drag handle sheet/modal. Garis berada di atas teks, dengan ruang hitam di atasnya. Tidak ada ikon atau teks lain di atas.
- Tidak ada tombol call-to-action, tidak ada tombol tutup (×), tidak ada panah kembali, tidak ada tautan, tidak ada ikon, dan tidak ada navigation bar bawah di layar itu sendiri.
- Home indicator (paling bawah): bar horizontal putih pendek dan tipis, di tengah, tepat di atas tepi bawah membulat layar.

## §3 Bagian layar
- Semua teks layar, sans-serif putih, rata kiri, di bagian atas layar, baris-barisnya putus persis sebagaimana dikutip:
  - H1: "Congrats!"
  - "You're now part of a" (apostrof curly)
  - "growing community of"
  - "Beacon Labs 56 Members helping"
  - "to build the future of"
  - "sport. Together."
- Teks menempati kira-kira seperempat atas layar, dengan margin kiri dan margin kanan. Tidak ada teks lain yang muncul di mana pun di layar.
- Di bawah teks ada area gelap kosong yang besar (sekitar dua pertiga layar, hanya dengan bercak hangat buram yang samar), lalu bar home indicator putih, lalu sudut bawah membulat.

## §4 Heading & teks (urutan baca, semua SEEN)
- H1: "Congrats!" (satu H1 — baris pertama blok teks).
- "You're now part of a growing community of Beacon Labs 56 Members helping to build the future of sport. Together." (apostrof curly di "You're").

## §5 Formulir
- Tidak ada kolom input, tombol, atau tautan.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Drag handle putih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Teks "Congrats!" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Teks "You're now part of a …" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Bercak hangat buram di latar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area gelap kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (bercak buram dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 56 iOS Beacon Labs 56 & Success Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Beacon Labs 56 & Success", "Creating Account", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (516.579 byte) — CSS-nya milik Mobbin, bukan layar Beacon Labs 56, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- TIDAK ADA status bar di gambar sumber (tidak ada waktu/sinyal/Wi-Fi/baterai/notch/Dynamic Island); TIDAK ADA logo atau tanda logo Beacon Labs 56 apa pun di layar; TIDAK ADA heading lain selain teks yang dikutip; TIDAK ADA tombol, tautan, kolom form, navigation/tab bar bawah, ilustrasi, foto, orang, atau gambar produk; TIDAK ADA teks tambahan di bawah "sport. Together.".
- Potongan di tampilan halaman saja (BUKAN di file sumber): di viewport pertama bawah ponsel — termasuk sudut bawah membulat dan bar home indicator putih — terpotong oleh tepi bawah viewport browser karena gambar ponsel lebih tinggi daripada viewport; setelah scroll ke bawah seluruh gambar ponsel terlihat. Pill mengambang putih Mobbin "See similar ↓" tumpang tindih dengan bagian bawah yang gelap dan kosong dari ponsel di viewport pertama; itu overlay viewport halaman, bukan bagian gambar sumber, dan tidak menutupi teks apa pun.
