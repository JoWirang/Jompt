# Spesifikasi — Northbound North iOS Signup (batch 262, #1308, Mobbin)

- Mobbin: https://northboundnorth.example
- Judul halaman Mobbin: "Northbound North iOS Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan berbentuk iPhone tinggi dan tegak dengan sudut membulat, di tengah halaman Mobbin putih. Latar layar putih polos di seluruh layar; tidak ada foto, ilustrasi, gambar logo, atau header berwarna di dalam layar. Baris navigasi di bawah status bar; heading rata kiri; subteks dua baris; empat kolom teks kosong bertumpuk; baris legal dua baris; tombol utama "Continue"; tombol sekunder "Continue with SSO"; teks "or"; baris tiga tombol lingkaran sosial; home indicator di paling bawah.

## §2 Header & footer
- Status bar (tepi atas layar): "9:41" hitam tebal di kiri atas; di kanan atas, berwarna hitam, bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (tampak hampir penuh). Tidak ada notch dan tidak ada Dynamic Island — tepi atas bersih putih tanpa potongan hitam.
- Baris navigasi tepat di bawah status bar: chevron kembali "<" hitam tipis di ujung kiri. Di ujung kanan, teks abu-abu kecil "Already have an account?" diikuti "Log in" biru tebal.
- Tidak ada header aplikasi lain, tidak ada footer aplikasi. Home indicator hitam — bar horizontal hitam pendek dan tebal di tengah di tepi paling bawah layar.

## §3 Hero & bagian layar
- Tidak ada hero, foto, ilustrasi, atau grafik dekoratif di layar.
- Empat kolom teks kosong bertumpuk, putih, dengan border persegi panjang membulat abu-abu muda tipis, lebar penuh, masing-masing dengan teks placeholder/label abu-abu kecil di kiri di dalam kotak, berurutan: "First name*", "Last name*", "Email address*", "Password (8+ characters)*". Keempatnya kosong — tidak ada nilai yang dimasukkan, tidak ada kursor, dan tidak ada ikon tampil/sembunyikan (mata) yang terlihat di kolom Password.
- Tombol utama: pill membulat penuh biru terang lebar penuh dengan teks putih di tengah: "Continue".
- Tombol sekunder: pill membulat penuh off-white/krem yang sangat pucat lebar penuh dengan teks gelap di tengah: "Continue with SSO".
- Teks abu-abu kecil di tengah di bawahnya: "or" (tanpa garis pembagi yang terlihat).
- Baris sign-in sosial, di tengah, tiga tombol lingkaran terpisah berdampingan: lingkaran hitam dengan logo Apple putih; lingkaran biru dengan "f" Facebook putih; lingkaran putih dengan "G" Google multicolor. Logo dibangun sebagai bentuk/huruf CSS.
- Warna: latar putih; teks gelap; subteks abu-abu gelap; placeholder abu-abu; tombol biru terang; tombol sekunder krem pucat.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Baris navigasi: "Already have an account? Log in".
- H1: "Welcome to Northbound North" (satu H1 — rata kiri, teks gelap tebal).
- Subteks (teks abu-abu gelap reguler dalam dua baris): "Create an account to access meditations, sleep sounds, music to help you focus, and more."
- Empat kolom: "First name*", "Last name*", "Email address*", "Password (8+ characters)*".
- Baris legal (teks abu-abu kecil yang membungkus dalam dua baris): "By continuing, you agree to Northbound North's Terms & Conditions and Privacy Policy." — "Terms & Conditions" dan "Privacy Policy" berwarna biru (tautan); sisanya abu-abu.
- Tombol: "Continue", "Continue with SSO".
- Teks: "or" (plus logo Apple / Facebook / Google, yang tidak punya teks pendamping).

## §5 Formulir
- Empat kolom teks kosong (lihat §3): "First name*", "Last name*", "Email address*", "Password (8+ characters)*". Semuanya kosong di tangkapan layar; tidak ada nilai yang dibangun ke dalam kolom.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris navigasi "<" + "Already have an account? Log in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Welcome to Northbound North" + subteks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Empat kolom teks kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris legal "By continuing..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" + "Continue with SSO" + "or" + sosial (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (logo sosial dibangun sebagai bentuk/huruf CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound North iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Creating Account", "Onboarding", "Subscribing & Upgrading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (524.531 byte) — CSS-nya milik Mobbin, bukan layar Northbound North, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Pill "See similar" Mobbin menutupi dan sebagian menyembunyikan tiga lingkaran sosial di bawah pada posisi scroll awal, dan tepi bawah/home indicator berada di bawah viewport; setelah scroll ~0,6–0,7 layar, seluruh bawah gambar sumber terlihat lengkap — pemotongan hanya viewport halaman plus pill mengambang, bukan file sumber Mobbin. Layar dibangun lengkap.
- Overlay peredupan saat scroll Mobbin memudarkan bagian bawah gambar ponsel (terutama area "Continue" / "Continue with SSO") saat scroll; itu efek halaman, bukan konten layar — tombol-tombol itu biru solid / krem pucat di tampilan tanpa peredupan.
- Tidak ada wordmark/logo Northbound North, ilustrasi, foto, atau grafik dekoratif; tidak ada navigation/tab bar bawah; tidak ada indikator progres atau penghitung langkah; tidak ada checkbox; tidak ada tautan "forgot password"; tidak ada keyboard; tidak ada pesan error; tidak ada teks harga, trial, atau langganan; tidak ada tombol tutup (X) selain chevron kembali.
