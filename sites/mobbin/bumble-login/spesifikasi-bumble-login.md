# Spesifikasi — Meridian Studio 95 iOS Login (batch 281, #1404, Mobbin)

- Mobbin: https://meridianstudio95.example
- Judul halaman Mobbin: "Meridian Studio 95 iOS Login Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar putih seluruhnya. Status bar di atas; chevron kembali di kiri; judul 2 baris; kalimat pengantar; label field; baris input nomor; kalimat penjelasan; baris gembok + tombol lingkaran hitam; keypad abu-abu muda di separuh bawah; home indicator di bawah keypad.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan; terverifikasi 2×). Kanan: bar sinyal seluler, Wi-Fi, baterai (hitam di atas putih). Tidak ada notch dan tidak ada Dynamic Island: tengah status bar adalah ruang putih kosong.
- Di bawah status bar, chevron kembali "<" kiri atas.
- Home indicator: ADA — bar horizontal gelap pendek di tengah di area abu-abu muda di bawah keypad (terungkap setelah scroll; tanpa scroll di tangkapan pertama, area di bawah tombol "0" tampak kosong).
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Chevron kembali "<".
- Judul (H1, 2 baris): "Can we get your number," / "please?" — bold besar, hitam.
- Kalimat pengantar: "We only use phone numbers to make sure everyone on Meridian Studio 95 is real."
- Label field: "Country" (kiri) / "Phone number" (kanan) — kecil abu-abu.
- Baris input: pemilih negara "US" + "+1" + chevron bawah, lalu nomor "6502137379" (digit hitam besar). Ikon kecil di kiri "US" tidak terverifikasi (tampak seperti bendera kecil, TIDAK ditegaskan — dibangun sebagai ikon placeholder kecil).
- Kalimat penjelasan: "We'll text you a code to verify you're really you. Message and data rates may apply. What happens if your number changes?" — bagian terakhir ("What happens if your number changes?") berwarna biru (tautan). Apostrof lurus.
- Baris gembok: "We never share this with anyone and it won't be on your profile." (didahului ikon gembok kecil); tombol lingkaran hitam dengan chevron ">" putih di kanannya (satu-satunya tombol aksi, tanpa label teks).
- Keypad 4 baris × 3 kolom (tombol datar tanpa border, latar abu-abu sangat muda): "1" | "2 ABC" | "3 DEF"; "4 GHI" | "5 JKL" | "6 MNO"; "7 PQRS" | "8 TUV" | "9 WXYZ"; "+ * #" | "0" | tombol hapus (ikon ⌫).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Can we get your number," / "please?"
- "We only use phone numbers to make sure everyone on Meridian Studio 95 is real."
- "Country" / "Phone number".
- "US" / "+1".
- "6502137379".
- "We'll text you a code to verify you're really you. Message and data rates may apply. What happens if your number changes?"
- "We never share this with anyone and it won't be on your profile."
- Keypad: "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "+ * #" / "0" / hapus (⌫).

## §5 Formulir
- Satu field nomor telepon: pemilih negara "US" + "+1", nomor "6502137379" terisi.
- Tidak ada tombol teks "Next"/"Continue"/"Verify"/"Send code" — satu-satunya tombol aksi adalah tombol lingkaran hitam dengan ">".

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Can we get your number, please?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kalimat pengantar + label field (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris input nomor "6502137379" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kalimat penjelasan + baris gembok (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran hitam ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keypad 4×3 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon gembok dan chevron dibangun sebagai karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 95 iOS Login Screen" (teks heading DOM dirangkai "Meridian Studio 95 iOSLogin Screen"), breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Login", "Signup", "Text Field", "Creating Account", "Logging In", "Onboarding".
- Terminal: halaman Mobbin terdownload (500.567 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 95, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nomor "6502137379" adalah nomor telepon yang tampil di sumber, dibangun sebagaimana ditampilkan.
- Ikon kecil di kiri "US" tidak terverifikasi — tampak seperti bendera kecil, TIDAK ditegaskan sebagai bendera; dibangun sebagai ikon placeholder kecil.
- Anomali thumbnail kartu Tinder di carousel: gelap/dimmed, menampilkan konten identik dengan layar utama Meridian Studio 95 termasuk "Can we get your number?" dan "6502137379" padahal URL gambarnya berbeda — penyebab tidak ditentukan, JANGAN dibangun sebagai thumbnail carousel; kartu Rappi TIDAK punya thumbnail di DOM.
- Tidak ada potongan file sumber; semua baris teks lengkap dan terbaca.
- Tidak ada tombol teks "Next"/"Continue"/"Verify"/"Send code", tombol tutup, kolom pencarian, atau tab bar di layar.
