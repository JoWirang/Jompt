# Spesifikasi — ANZ Plus iOS Halcyon Co 64 (batch 257, #1283, Mobbin)

- Mobbin: https://halcyonco64.example
- Judul halaman Mobbin: "ANZ Plus iOS Halcyon Co 64 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar verifikasi ANZ Plus iOS. Atas: status bar iOS, lalu tombol kembali chevron dalam lingkaran putih di kiri atas, heading besar rata kiri, subteks dua baris, input kode satu baris di tengah, tombol utama lebar penuh, ruang kosong pucat besar, toast pill di tengah tepat di atas keypad, lalu keypad numerik yang mengisi bagian bawah.
- Konten rata kiri dengan margin samping; heading, kode, dan tombol berbagi inset kiri/kanan yang sama. Tidak ada ilustrasi, logo, foto, branding ANZ, indikator progres, timer, tautan "resend code", tautan "Didn't receive a code?", teks bantuan, pesan error, atau tombol sekunder di layar ini.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan keypad bawah.

## §3 Hero & bagian layar
- Latar layar abu-abu sangat pucat / off-white; panel keypad abu-abu muda yang sedikit lebih gelap dengan sudut atas membulat; tombol keypad putih; semua teks utama hitam atau abu-abu gelap, subteks abu-abu sedang.
- Input kode / OTP (tengah): satu baris entri tanpa border yang menampilkan enam digit yang sudah dimasukkan, dalam angka hitam besar: "[credential:d1e30ec5-60ad-4eea-a157-79484c82ffc4]" (digit demo yang terlihat di layar — dibangun apa adanya), dengan kursor teks vertikal biru tipis tepat setelah angka "7" terakhir. Tidak ada kotak digit terpisah, underline, label kolom, dan placeholder.
- Nomor tujuan: subteks "We've sent it to" lalu "+61" hitam/tebal, diikuti sisa nomor telepon yang sengaja di-blur / dipikselkan di gambar sumber — dibangun sebagai area blur tanpa digit, digit sisanya TIDAK dikarang.
- Tombol utama (di bawah kode, lebar penuh, persegi panjang membulat, biru royal terang dengan teks putih di tengah): "Continue".
- Toast / notifikasi (di tengah, tepat di atas keypad, pill membulat kecil abu-abu gelap / hampir hitam dengan teks putih kecil): "Your new code has been sent."
- Keypad numerik (bawah): keypad khusus di dalam layar di atas panel abu-abu pucat yang sedikit lebih gelap dengan sudut atas membulat. Tombol persegi panjang membulat putih dalam grid 3 kolom, dengan angka besar abu-abu/hitam dan huruf kecil abu-abu di bawahnya:
  - Baris 1: "1" (tanpa huruf), "2 / ABC", "3 / DEF"
  - Baris 2: "4 / GHI", "5 / JKL", "6 / MNO"
  - Baris 3: "7 / PQRS", "8 / TUV", "9 / WXYZ"
  - Baris 4: (posisi kiri kosong), "0" (di tengah), dan tombol hapus di kanan — ikon backspace outline: panah menunjuk ke kiri di dalam persegi panjang dengan "x" di dalamnya.
- Tepi bawah: panel keypad berakhir dengan pita abu-abu polos di bawah baris "0" / hapus, lalu sudut bawah layar yang membulat. Tidak ada bar home-indicator iOS, tab bar, tombol lain, tautan, atau teks lain yang terlihat di paling bawah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai hitam penuh (hitam di atas latar pucat).
- Heading (besar, tebal, hitam, rata kiri): "Enter your Halcyon Co 64 code".
- Subteks (abu-abu, dua baris): "We've sent it to" / "+61" [sisanya di-blur].
- Kode: "[credential:305cbf2d-322d-4bd0-ba0b-04849e715486]" (dengan kursor biru setelah "7").
- Tombol: "Continue".
- Toast: "Your new code has been sent."
- Keypad: "1", "2 ABC", "3 DEF", "4 GHI", "5 JKL", "6 MNO", "7 PQRS", "8 TUV", "9 WXYZ", "0".
- H1: heading layar "Enter your Halcyon Co 64 code" (satu H1).

## §5 Formulir
- Input kode verifikasi satu baris (tanpa border, tanpa label, tanpa placeholder) dengan nilai "[credential:50daefd5-cff7-46f2-9950-197257c37f46]" yang sudah dimasukkan. Tidak ada kolom lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Input kode "[credential:932b4706-8e0c-4c29-9348-3eedfc55f2f9]" + kursor biru (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Enter your Halcyon Co 64 code" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Continue" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Toast "Your new code has been sent." (statis; durasi tampil tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keypad numerik (statis; animasi tekan tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon kembali/hapus dibangun sebagai bentuk CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ANZ Plus iOS Halcyon Co 64 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 64", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin, sempat menutupi tepi tengah bawah gambar ponsel sebelum scroll), bagian "Explore similar screens".
- Nomor telepon tujuan setelah "+61" sengaja di-blur dalam tangkapan sumber dan tidak dapat dibaca — dibangun sebagai area blur, digit TIDAK dikarang. Digit kode "[credential:a8491989-a9fc-4acf-92f4-e522a18c1fb4]" sepenuhnya terbaca dan dibangun apa adanya.
- Terminal: halaman Mobbin terdownload (523.910 byte) — CSS-nya milik Mobbin, bukan layar ANZ Plus, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
