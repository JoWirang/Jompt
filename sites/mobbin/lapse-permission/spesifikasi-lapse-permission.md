# Spesifikasi — Alder Systems 644 iOS Alder Systems 644 (batch 270, #1350, Mobbin)

- Mobbin: https://aldersystems644.example (redirect ke https://aldersystems644.example)
- Judul halaman Mobbin: "Alder Systems 644 iOS Alder Systems 644 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: foto latar full-bleed mengisi seluruh layar di belakang sheet + bottom sheet izin abu-abu sangat gelap/hitam. Foto menempati kira-kira 55% atas layar; bagian bawahnya tertutup bottom sheet.

## §2 Header & footer
- Status bar (di paling atas, di atas foto): kiri: "9:41" putih/abu-abu muda. Kanan: bar sinyal seluler, kipas Wi-Fi, dan ikon baterai, semuanya putih/abu-abu muda. Tidak ada Dynamic Island dan tidak ada notch yang terlihat — tepi atas datar dan tengah atas hanya menunjukkan foto; sudut atas file sumber persegi, jadi tidak ada cut-out di file sama sekali.
- "Help" — teks putih/abu-abu muda kecil di kanan atas, tepat di bawah status bar, di atas kaki orang.
- Home indicator: bar horizontal putih pendek dan tebal, di tengah, sangat dekat dengan tepi bawah layar, di bawah baris "Flash photography…".

## §3 Hero & bagian layar
- Foto latar (full-bleed, mengisi seluruh layar di belakang sheet): foto warna close-up yang disinari matahari dari seekor anjing cokelat muda dan putih yang menatap ke kamera, dengan satu stroberi merah utuh berdaun hijau yang seimbang di dahinya, hidung hitam, dan matanya sebagian menyipit (dibangun sebagai panel warna CSS). Di belakang anjing ada dek/papan kayu, kursi patio lipat yang tidak fokus (kiri atas), dan lutut/kaki bawah telanjang seseorang di sudut kanan atas.
- Pill "Taken on Alder Systems 644": pill membulat abu-abu gelap semi-transparan, di tengah dekat bawah foto, tepat di atas sheet. Pill berisi ikon flash/bintang kecil putih di kiri, lalu teks putih "Taken on Alder Systems 644".
- Bottom sheet (sheet izin): panel atas membulat abu-abu sangat gelap/hitam solid yang menutupi ~45% bawah layar, tanpa grabber/handle yang terlihat.
  - Heading, di tengah, kuning/emas: "Review these permissions to get started"
  - Baris 1 — Camera: kiri, ikon kamera kecil dengan flash/bintang kuning; judul putih tebal "Camera"; subtitle abu-abu sedang lebih kecil "To capture your memories". Kanan, tombol pill abu-abu gelap dengan teks putih "Select". Pembagi tipis samar memisahkan baris ini dari baris berikutnya.
  - Baris 2 — Contacts: kiri, ikon kontak/buku telepon vertikal kecil; judul putih tebal "Contacts"; subtitle abu-abu sedang lebih kecil "So you can share snaps with friends". Kanan, tombol pill abu-abu gelap dengan teks putih "Select". Tepat di bawah subtitle, menjorok, pill gelap lebih kecil berisi ikon "i" yang dilingkari dan teks "Why do you need this" abu-abu muda.
- Baris footer sheet: teks abu-abu sedang kecil, kira-kira di tengah, diawali ikon plus/target kecil yang dilingkari: "Flash photography, discretion advised" (glyph persis ikon kecil tidak sepenuhnya bisa diselesaikan bahkan diperbesar — dibangun generik).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Help".
- "Taken on Alder Systems 644".
- H1: "Review these permissions to get started" (satu H1 — heading sheet, kuning/emas, di tengah).
- "Camera", "To capture your memories", "Select".
- "Contacts", "So you can share snaps with friends", "Select", "Why do you need this".
- "Flash photography, discretion advised".

## §5 Formulir
- Tidak ada formulir (dua pill "Select" adalah tombol izin, bukan formulir).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" di atas foto (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Foto latar anjing + stroberi (statis, panel warna CSS) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill "Taken on Alder Systems 644" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading sheet "Review these permissions to get started" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris izin Camera + Contacts (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris footer "Flash photography, discretion advised" + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto anjing dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 644 iOS Alder Systems 644 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Alder Systems 644", "Photo", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (525.818 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 644, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Di halaman Mobbin, gambar ditampilkan di bawah selubung abu-abu/putih sehingga foto dan sheet tampak pudar dan rendah kontras — file sumber langsung (WebP 720×1680) jelas; warna dibangun sebagaimana di file sumber yang jelas, bukan versi yang pudar.
- Foto anjing dibangun sebagai panel warna CSS (gradasi cokelat hangat + wajah anjing + stroberi merah) — foto asli tidak bisa direproduksi tanpa `<img>`.
- Glyph persis ikon kecil sebelum "Flash photography, discretion advised" adalah tanda plus/target kecil yang dilingkari yang tidak sepenuhnya bisa diselesaikan bahkan diperbesar — dibangun generik, tidak ditebak.
- Strip abu-abu gelap di bawah home indicator di paling bawah file WebP ("Alder Systems 644" + "curated by [logo Mobbin] Mobbin") adalah footer/watermark file Mobbin, BUKAN konten layar Alder Systems 644 — TIDAK dibangun.
- Tidak ada tombol aksi utama "Continue", "Allow", "Deny", "Next", "Get started", atau lainnya — satu-satunya tombol adalah dua pill "Select" dan pill kecil "Why do you need this". Tidak ada navigation/tab bar bawah, panah kembali, tombol tutup (×), atau header/logo aplikasi di dalam layar (selain pill "Taken on Alder Systems 644"). Tidak ada baris izin lain: hanya Camera dan Contacts — tidak ada Notifications, Location, Photos, Microphone, atau lainnya.
