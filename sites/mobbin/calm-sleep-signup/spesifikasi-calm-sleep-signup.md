# Spesifikasi — Velora 73 iOS Signup (batch 257, #1285, Mobbin)

- Mobbin: https://velora73.example
- Judul halaman Mobbin: "Velora 73 iOS Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar signup Velora 73 iOS. Atas: status bar putih di atas strip hitam, lalu bar browser di dalam aplikasi tepat di bawahnya, heading dan subheading di tengah di tengah-atas, tiga kolom berlabel bertumpuk di tengah, lalu kotak aturan password, tombol pill putih lebar penuh di tengah-bawah, baris "Already have a Velora 73 account? Log in" di bawahnya, dan hamparan besar ruang navy kosong sampai sudut bawah.
- Spasi lega dan sama antara kolom, kotak aturan, dan tombol. Tidak ada logo, ilustrasi, foto, avatar, atau gambar latar di layar.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan bar browser di dalam aplikasi.

## §3 Hero & bagian layar
- Latar: biru navy gelap solid di seluruh layar; tiga kolom formulir dan kotak aturan password berwarna navy yang sedikit lebih gelap, masing-masing dengan outline membulat abu-abu pucat/putih tipis. Semua teks isi berwarna putih atau off-white.
- Bar browser di dalam aplikasi (bagian dari layar yang ditangkap, tepat di bawah status bar): bar biru yang sedikit lebih muda dengan sudut atas membulat. Kiri: "×" (tutup) putih di dalam lingkaran ber-outline biru tipis. Tengah, teks gelap/hitam: "oneid.Velora 73.com". Kanan: ikon jendela/monitor kecil di dalam lingkaran ber-outline biru tipis.
- Formulir, bertumpuk vertikal dengan celah yang sama, lebar penuh dengan margin samping (label mengambang yang berada di / memotong border atas kolom, teks putih):
  1. "First Name*" — nilai kolom, teks putih: "Alex"
  2. "Email address*" — nilai kolom, teks putih: "hello@velora73.example"
  3. "Password*" — nilai kolom: baris 11 titik masking putih besar; di kanan dalam kolom, ikon mata putih kecil (tampilkan password). Nilai password tidak terbaca/ter-mask — tidak diisi nilai apa pun.
- Kotak aturan password, di bawah kolom password, outline pucat tipis, teks putih: "Your password must contain:" pada baris pertama, lalu "✓ At least 8 characters" pada baris kedua. Ini satu-satunya aturan password yang ditampilkan, dan tampak terpenuhi/tercentang.
- Tombol, di bawah kotak aturan: tombol pill/membulat putih lebar penuh dengan teks abu-abu gelap, di tengah: "Sign Up". Teksnya tampak abu-abu sedikit redup, seolah tombol dalam keadaan yang tampak nonaktif, tapi tidak ada label nonaktif yang ditampilkan — dibangun apa adanya.
- Baris bawah, di tengah, teks putih yang lebih kecil: "Already have a Velora 73 account? Log in" — "Log in" bergaris bawah dan merupakan tautan.
- Di bawah baris itu: hamparan besar biru navy gelap kosong sampai sudut bawah ponsel yang membulat. Tidak ada bar home-indicator yang terlihat.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41" (putih di atas hitam), ikon sinyal seluler, Wi-Fi, baterai (putih).
- Bar browser: "×", "oneid.Velora 73.com", ikon jendela.
- Heading (di tengah, teks putih besar): "Create your Velora 73 account".
- Subheading (di tengah, teks putih lebih kecil): "Continue below".
- Kolom: "First Name*" / "Alex"; "Email address*" / "hello@velora73.example"; "Password*" / 11 titik masking.
- Kotak aturan: "Your password must contain:" / "✓ At least 8 characters".
- Tombol: "Sign Up". Baris bawah: "Already have a Velora 73 account? Log in".
- H1: heading layar "Create your Velora 73 account" (satu H1).
- TIDAK ada logo/wordmark Velora 73 di layar ini.

## §5 Formulir
- Tiga kolom: "First Name*" (nilai "Alex"), "Email address*" (nilai "hello@velora73.example"), "Password*" (nilai ter-mask, 11 titik). Tidak ada placeholder yang terlihat (kolom sudah terisi). Tidak ada kolom Last Name, username, tanggal lahir, nomor telepon, atau kolom lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kolom formulir (statis; animasi label mengambang tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Create your Velora 73 account" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kotak aturan password (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Sign Up" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bar browser "oneid.Velora 73.com" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon "×"/jendela/mata dibangun sebagai bentuk CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 73 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Browser", "Creating Account", kontrol overlay viewer Mobbin (chevron kembali, pill "See similar", pill share/refresh — hanya menutupi area navy kosong), bagian "Explore similar screens".
- TIDAK ada logo/wordmark Velora 73 di layar ini — thumbnail pertama "Explore similar screens" (tangkapan Velora 73 yang berbeda) memang menampilkan logo "Velora 73" tulisan putih di atas heading yang sama; logo itu tidak ada dalam tangkapan #1285 itu sendiri dan TIDAK dibangun.
- Nilai hex warna yang persis tidak dipublikasikan Mobbin di halaman — warna di build dijelaskan berdasarkan penampilan di laporan (biru navy gelap, putih, outline abu-abu pucat/putih), bukan kode yang dikarang.
- Terminal: halaman Mobbin terdownload (509.795 byte) — CSS-nya milik Mobbin, bukan layar Velora 73, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
