# Spesifikasi — Meridian Studio 345 iOS Delete & Deactivate Account (batch 268, #1338, Mobbin)

- Mobbin: https://meridianstudio345.example
- Judul halaman Mobbin: "Meridian Studio 345 iOS Delete & Deactivate Account Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar menampilkan dua lapis — halaman "Delete your account" di bawah yang diredupkan oleh scrim gelap, dan bottom sheet putih yang menutupi kira-kira 45% bawah ponsel. Status bar di paling atas di atas latar areng/hitam gelap.

## §2 Header & footer
- Status bar (paling atas, putih di atas latar areng/hitam gelap): waktu "9:41" di ujung kiri berwarna putih; di ujung kanan, tiga ikon putih berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (persegi panjang membulat dengan tonjolan kecil). Tidak ada notch atau potongan Dynamic Island yang terlihat — strip antara waktu dan ikon polos gelap.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi, tidak ada tab bar, tidak ada home indicator.

## §3 Hero & bagian layar
- Halaman bawah (diredukan oleh scrim gelap, tetapi terbaca): chevron kembali "<" kecil di kiri atas, di bawah status bar. Lalu heading besar tebal, di tengah: "Delete your account". Di bawahnya, teks badan di tengah: "Deleting your account is permanent and means you won't be able to get your Pins or boards back. All your Meridian Studio 345 account data will be deleted." Lalu paragraf kedua, juga di tengah: "MobbinShop, if you're ready to leave forever, we'll send you an email with the final step to:" — diikuti, di tengah, alamat email "hello@meridianstudio345.example". Di bawahnya, tombol pill kecil yang tampak abu-abu dan dinonaktifkan, di tengah: "Continue". Latar halaman bawah berwarna abu-abu-hijau pucat/off-white, digelapkan oleh scrim.
- Bottom sheet (putih, sudut atas membulat, menempati kira-kira 45% bawah ponsel): heading-nya, tebal dan rata kiri: "Tell us why you're leaving". Di bawahnya, empat baris radio button, rata kiri, masing-masing lingkaran abu-abu kosong kecuali yang kedua: "I'm getting too many emails"; "I accidentally made another account" — terpilih, dengan lingkaran biru solid terisi dan titik tengah putih; "I'm concerned about privacy"; "Other".
- Di bawah radio, catatan tebal, rata kiri: "Don't worry about it! If you need it, here's more info on multiple accounts".
- Di paling bawah sheet, dua tombol pill berdampingan: "Cancel" di kiri (isian abu-abu muda/pucat, teks gelap) dan "Send email" di kanan (isian merah terang/merah muda-merah, teks putih).
- Warna: status bar areng/hitam gelap; halaman bawah abu-abu-hijau pucat/off-white dengan scrim gelap; sheet putih; tombol "Continue" abu-abu (tampak dinonaktifkan); radio terpilih biru solid; "Cancel" abu-abu muda; "Send email" merah terang.
- Tidak ada teks, ikon, foto, atau ilustrasi lain yang muncul di layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Delete your account" (satu H1).
- Paragraf badan: "Deleting your account is permanent and means you won't be able to get your Pins or boards back. All your Meridian Studio 345 account data will be deleted."
- Paragraf kedua: "MobbinShop, if you're ready to leave forever, we'll send you an email with the final step to:"
- Email: "hello@meridianstudio345.example".
- Tombol halaman bawah: "Continue".
- Heading sheet: "Tell us why you're leaving".
- Baris radio: "I'm getting too many emails", "I accidentally made another account", "I'm concerned about privacy", "Other".
- Catatan sheet: "Don't worry about it! If you need it, here's more info on multiple accounts".
- Tombol sheet: "Cancel", "Send email".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Empat baris radio button alasan meninggalkan akun; yang kedua terpilih. Tidak ada kolom input teks.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Halaman bawah "Delete your account" yang diredupkan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Delete your account" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Bottom sheet "Tell us why you're leaving" + baris radio (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Catatan sheet + tombol "Cancel" / "Send email" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Scrim modal di atas halaman bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>`.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 345 iOS Delete & Deactivate Account Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Delete & Deactivate Account", "Deleting & Deactivating Account", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (512.478 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 345, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Peredupan di atas halaman bawah adalah scrim modal milik aplikasi itu sendiri dan merupakan bagian dari screenshot yang ditangkap — dibangun sebagai lapisan redup di atas halaman bawah. Peredupan scroll Mobbin yang terpisah adalah efek halaman Mobbin dan bukan konten layar — tidak dibangun.
- Tombol "Continue" tampak abu-abu dan dinonaktifkan — dibangun sebagai tombol disabled.
- Email "hello@meridianstudio345.example" adalah alamat demo dari layar Mobbin — dibangun sebagaimana ditampilkan (preseden demo aplikasi lain).
- Di tampilan default yang tajam, pill "See similar" menutupi tengah tombol "Cancel" / "Send email" sehingga terbaca sebagai "Cance…" dan "…d email"; di tampilan yang di-scroll, kedua label terlihat penuh sebagai "Cancel" dan "Send email" — dibangun penuh.
- TIDAK ADA tab bar / navigation bar bawah, TIDAK ADA bar home indicator, TIDAK ADA "X" tutup di bottom sheet, TIDAK ADA kolom pencarian, TIDAK ADA foto profil, TIDAK ADA citra Pin/board.
- Tidak ada yang terpotong di file sumber itu sendiri: saat di-scroll, seluruh ponsel terlihat termasuk sudut bawah membulatnya dan baris "Cancel" / "Send email" penuh.
