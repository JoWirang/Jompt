# Spesifikasi — Cinder Works 92 iOS Account Cinder Works 92 (batch 267, #1332, galeri)

- galeri: https://cinderworks92.example
- Judul halaman galeri: "Cinder Works 92 iOS Account Cinder Works 92 Screen". Breadcrumb: "Explore › Mobile › Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar putih di bagian atas; keyboard iOS abu-abu muda di sepertiga bawah; gambar berakhir di keyboard (tidak ada area layar di bawah keyboard).

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9.41" (TITIK PENUH, bukan titik dua) di ujung kiri; di ujung kanan, tiga ikon berjajar — sinyal seluler, Wi-Fi, dan ikon baterai (tampak sebagian besar penuh). Tidak ada notch atau Dynamic Island; tepi atas adalah sudut membulat polos.
- Header (di bawah status bar): "×" (tutup) hitam di dalam lingkaran abu-abu sangat muda di kiri; di tengah dengan teks hitam tebal: "Create a Workspace". Di bawah header ada garis pembagi horizontal abu-abu muda tipis, dengan segmen progres ungu gelap pendek di ujung kiri garis (kira-kira seperenam kiri lebar) — satu-satunya indikator progres yang terlihat.
- Tidak ada footer aplikasi; tidak ada home indicator.

## §3 Hero & bagian layar
- Heading utama (di tengah, hitam tebal, huruf lebih besar): "Hi there! What's your name?"
- Foto avatar (di tengah, di bawah heading): foto persegi sudut membulat menampilkan pemuda tersenyum berambut pirang pendek memakai polo abu-abu muda, dengan latar terang yang buram dan cerah — dibangun sebagai panel warna CSS. Tumpang tindih di sudut kanan bawahnya adalah lencana persegi membulat hijau gelap berisi ikon pensil/edit putih diagonal.
- Kolom teks (di bawah foto): kolom persegi panjang putih membulat dengan border abu-abu sedang tipis; di dalamnya teks gelap rata kiri "Sam Lee"; di ujung kanan di dalam kolom ada lingkaran abu-abu dengan "×" putih (tombol hapus teks).
- Tombol utama (di bawah kolom, lebar penuh): persegi panjang membulat teal/hijau gelap dengan teks putih di tengah: "Next".
- Celah: ruang putih kosong besar antara tombol "Next" dan keyboard.
- Keyboard iOS (bawah layar, latar abu-abu muda dengan sudut atas membulat): baris q w e r t y u i o p / a s d f g h j k l (menjorok) / shift + z x c v b n m + hapus/backspace / "123" + space bar kosong lebar + return; baris bawah: ikon wajah tersenyum/emoji di kiri bawah dan ikon mikrofon di kanan bawah, dengan ruang abu-abu kosong di antaranya.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9.41".
- Header: "Create a Workspace".
- H1: "Hi there! What's your name?" (satu H1 — heading utama layar).
- Kolom teks: "Sam Lee".
- Tombol: "Next".
- Tombol keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Satu kolom teks nama ("Sam Lee", dengan tombol hapus "×"); satu tombol "Next". Tidak ada kolom email, password, atau nama workspace.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9.41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Hi there! What's your name?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Foto avatar + lencana edit (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom "Sam Lee" + tombol "Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Segmen progres ungu di bawah header (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto avatar dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works 92 iOS Account Cinder Works 92 Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", tag "Account Cinder Works 92", "Progress", "Progress Indicator", "Avatar", "Creating Account", "Onboarding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (550.936 byte) — CSS-nya milik galeri, bukan layar Cinder Works 92, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- TIDAK ADA home indicator: gambar sumber galeri sendiri berakhir di keyboard — tepi bawahnya adalah sudut membulat lengkap yang berakhir di keyboard. Apakah home indicator ada di bawahnya di aplikasi Cinder Works 92 live TIDAK bisa ditentukan dari gambar ini — tidak diklaim.
- Status bar "9.41" memakai TITIK PENUH (berbeda dengan "9:41" bertitik dua di layar #1331 dan #1335).
- Tidak ada tombol "Continue", "Skip", "Sign in", atau tombol sekunder; tidak ada teks pendukung/subtitle di bawah heading.
