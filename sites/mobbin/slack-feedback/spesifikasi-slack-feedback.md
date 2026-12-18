# Spesifikasi — Harbor Craft 30 iOS Harbor Craft 30 (batch 267, #1333, galeri)

- galeri: https://harborcraft30.example
- Judul halaman galeri: "Harbor Craft 30 iOS Harbor Craft 30 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut yang sangat membulat: strip atas abu-abu muda di belakang status bar; bottom sheet putih dengan sudut atas membulat menempati sisa layar; kira-kira 40% bawah sheet adalah ruang putih kosong besar.

## §2 Header & footer
- Status bar (atas layar, di atas latar abu-abu muda): waktu "9.41" (TITIK PENUH, bukan titik dua) hitam di kiri; di kanan, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai (tampak hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island — pita abu-abu berjalan tanpa putus di seluruh atas.
- Header sheet (tiga kolom, satu baris): kiri, "Cancel" biru; tengah, "AI Harbor Craft 30" hitam tebal; kanan, "Send" biru. "Send" adalah satu-satunya kontrol kirim/submit layar dan berada di header ini, bukan di bawah.
- Tidak ada footer aplikasi; tidak ada home indicator.

## §3 Hero & bagian layar
- Teks badan, berurutan: "Thanks for letting us know! Your Harbor Craft 30 helps us keep the good stuff coming." (teks gelap berat reguler, dua baris, tepat di bawah header); heading hitam tebal "What was good about the AI-generated content?"; teks hitam tebal lebih kecil "You can select multiple. (optional)".
- Tiga baris opsi, berjarak merata di bagian atas-tengah sheet, masing-masing dengan teks rata kiri dan lingkaran di ujung kanan sheet, dipisahkan garis pembagi abu-abu muda tipis:
  1. "Information was accurate, up to date or clear" — lingkaran biru terisi berisi tanda centang putih (TERPILIH).
  2. "Citations were helpful and relevant" — lingkaran kosong ber-outline abu-abu (tidak terpilih).
  3. "Summary was returned quickly" — lingkaran kosong ber-outline abu-abu (tidak terpilih).
- Heading hitam tebal "Anything else you want to add? (optional)" dengan garis pembagi abu-abu muda di bawahnya; placeholder abu-abu muda "I was expecting to see..." di kolom teks, diikuti garis pembagi abu-abu muda; tidak ada teks yang dimasukkan pengguna.
- Heading hitam tebal "Send additional info (optional)"; baris "Include the summary in your Harbor Craft 30 to Harbor Craft 30." (teks reguler, membungkus dua baris) dengan lingkaran biru terisi berisi tanda centang putih di kanan (TERPILIH).
- Warna: strip status-bar/abu-abu abu-abu muda; sheet putih; teks badan hitam/abu-abu gelap; placeholder dan pembagi abu-abu muda; "Cancel" dan "Send" biru sedang; lingkaran terpilih biru solid dengan tanda centang putih; lingkaran tidak terpilih putih dengan outline abu-abu tipis.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9.41".
- H1: "AI Harbor Craft 30" (satu H1 — judul sheet).
- "Cancel", "Send".
- "Thanks for letting us know! Your Harbor Craft 30 helps us keep the good stuff coming."
- "What was good about the AI-generated content?"
- "You can select multiple. (optional)"
- "Information was accurate, up to date or clear" (terpilih).
- "Citations were helpful and relevant" (tidak terpilih).
- "Summary was returned quickly" (tidak terpilih).
- "Anything else you want to add? (optional)".
- "I was expecting to see..." (placeholder).
- "Send additional info (optional)".
- "Include the summary in your Harbor Craft 30 to Harbor Craft 30." (terpilih).
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tiga opsi checkbox lingkaran (satu terpilih, dua tidak terpilih); satu kolom teks dengan placeholder "I was expecting to see..." (kosong); satu opsi checkbox lingkaran "Include the summary in your Harbor Craft 30 to Harbor Craft 30." (terpilih); kontrol "Send" di header.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9.41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header sheet "AI Harbor Craft 30" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris opsi checkbox (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom teks "I was expecting to see..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Opsi "Include the summary..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang putih kosong bawah sheet (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (semua ikon dibangun sebagai teks/simbol CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 30 iOS Harbor Craft 30 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Harbor Craft 30", "Bottom Sheet", "Checkbox", "Giving Harbor Craft 30", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (483.521 byte) — CSS-nya milik galeri, bukan layar Harbor Craft 30, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- State aktif/nonaktif kontrol header "Send" TIDAK bisa ditentukan selain dari warna birunya — tidak diklaim.
- Apakah strip abu-abu muda di atas adalah layar aplikasi yang diredupkan di belakang bottom sheet atau sekadar latar status bar TIDAK bisa ditentukan hanya dari gambar diam ini.
- Status bar "9.41" memakai TITIK PENUH (berbeda dengan "9:41" bertitik dua di layar #1331 dan #1335).
- Tidak ada navigation bar bawah, tab bar, panah kembali, bar home indicator, keyboard, tombol "Submit"/"Send" bawah, tombol tutup (×), indikator progres, branding/logo Harbor Craft 30, ilustrasi, atau foto di layar.
