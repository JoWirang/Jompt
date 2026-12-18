# Spesifikasi — Beacon Labs 661 iOS Email Beacon Labs 661 (batch 267, #1331, galeri)

- galeri: https://beaconlabs661.example
- Judul halaman galeri: "Beacon Labs 661 iOS Email Beacon Labs 661". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: pita status gelap hampir hitam di atas; bottom sheet putih dengan sudut atas membulat mulai kira-kira seperempat jalan ke bawah; keyboard iOS abu-abu muda di bagian bawah; home indicator hitam di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, pita gelap hampir hitam, teks/ikon gelap di atasnya — kontras rendah): waktu "9:41" (TITIK DUA) di ujung kiri; di ujung kanan, tiga ikon berjajar — sinyal seluler, Wi-Fi, dan ikon baterai. Tidak ada notch atau potongan Dynamic Island yang terlihat; tepi atas datar dan status bar membentang selebar penuh. Pita gelap dibaca sebagai latar belakang yang diredupkan di balik bottom sheet.
- Tidak ada header aplikasi selain baris atas sheet; tidak ada footer aplikasi selain home indicator.

## §3 Hero & bagian layar
- Bottom sheet (konten utama, putih, sudut atas membulat, lebar penuh di bawah status bar): baris atas dengan ikon tutup "×" hitam di ujung kiri dan heading "Sign in with email" di tengah; label tebal "Enter your email address"; kolom teks berisi placeholder "hello@beaconlabs661.example" dengan kursor biru tipis sebelum "n"; teks bantuan "We'll send you an email to confirm your address."; tombol lebar penuh hijau sage gelap "Next"; hamparan besar ruang putih kosong polos (kira-kira sepertiga tinggi ponsel) sampai keyboard.
- Keyboard iOS (latar abu-abu muda): strip atas dengan ikon kunci kecil dan teks "Passwords" di tengah; baris huruf q w e r t y u i o p / a s d f g h j k l (menjorok) / shift + z x c v b n m + hapus; baris 4 "123", "space" lebar, "@", ".", "go" (abu-abu); ikon emoji/wajah tersenyum abu-abu kecil di kiri bawah; home indicator hitam — bar horizontal pendek, tebal, membulat, di tengah, tepat di atas tepi bawah.
- Warna: pita status gelap hampir hitam; sheet putih; border kolom abu-abu pucat, placeholder abu-abu; tombol "Next" hijau gelap yang diredamkan dengan teks putih; keyboard abu-abu muda dengan tombol huruf putih dan tombol fungsi abu-abu.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Sign in with email" (satu H1 — heading sheet).
- Label: "Enter your email address".
- Placeholder kolom: "hello@beaconlabs661.example".
- Teks bantuan: "We'll send you an email to confirm your address."
- Tombol: "Next".
- Strip keyboard: "Passwords".
- Tombol keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "@", ".", "go".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Satu kolom teks email (placeholder "hello@beaconlabs661.example", kursor biru sebelum "n"); satu tombol "Next". Tidak ada kolom password.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Sign in with email" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom email + placeholder "hello@beaconlabs661.example" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 661 iOS Email Beacon Labs 661", subtitle "Email address text field with a \"Next\" button.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Login", "Button", "Bottom Sheet", "Text Field", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (507.350 byte) — CSS-nya milik galeri, bukan layar Beacon Labs 661, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Placeholder email: pada skala halaman, kursor biru sebelum "n" membuat huruf pertama bisa salah dibaca "hello@beaconlabs661.example"; saat diperbesar teks terbaca "hello@beaconlabs661.example" — dibangun sebagai "hello@beaconlabs661.example" dengan kursor biru tipis sebelum "n".
- Strip hitam tambahan di bawah home indicator pada file sumber WebP (logo hash Beacon Labs 661 + "Beacon Labs 661" di kiri, "curated by" + logo galeri di kanan) TIDAK terlihat di tampilan halaman galeri dan BUKAN bagian layar Beacon Labs 661 — tidak dibangun.
- Tidak ada "Continue with provider lain", kolom password, "Forgot password", tautan syarat/privasi, atau pesan error di layar.
- Status bar "9:41" memakai TITIK DUA (berbeda dengan "9.41" bertitik di layar #1332–#1334).
