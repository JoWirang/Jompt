# Spesifikasi — Northbound 61 iOS Landing Page (batch 258, #1288, Mobbin)

- Mobbin: https://northbound61.example
- Judul halaman Mobbin: "Northbound 61 iOS Landing page". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar landing yang sangat minimal, di tengah, satu kolom, di atas latar putih polos. Ruang putih kosong besar di atas, burung hantu/logo/tagline berkelompok di tengah-atas, pita putih kosong besar kedua di tengah/setengah bawah, dan dua tombol lebar penuh bertumpuk di paling bawah, dengan home indicator di bawahnya. Tidak ada header, bar navigasi, tab bar, menu, pencarian, atau teks footer.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator.

## §3 Hero & bagian layar
- Status bar (tepi atas, hitam di atas putih): kiri: "9:41" hitam tebal. Kanan, berurutan: bar sinyal seluler, ikon kipas Wi-Fi, ikon baterai (penuh, outline/isi hitam). Tidak ada notch, Dynamic Island, detik jam, tanggal, atau nama operator yang terlihat.
- Ilustrasi (tengah-atas, di tengah, satu-satunya gambar di layar): Duo, burung hantu Northbound 61, berwarna hijau daun/limau terang, menghadap ke depan dengan badan sedikit miring. Sayap kanannya (kiri penonton) terangkat melambai. Dua mata putih yang sangat besar dengan pupil hitam besar yang melihat ke atas dan ke kanan penonton; paruh oranye kecil yang terbuka; dua kaki oval oranye kecil; bayangan elips horizontal abu-abu sangat pucat di bawah kaki. Perut burung hantu punya dua tanda melengkung hijau yang sedikit lebih gelap. Ilustrasinya besar — kira-kira sepertiga atas area konten layar. Dibangun sebagai bentuk CSS, tanpa gambar.
- Wordmark (tepat di bawah burung hantu, di tengah): "Northbound 61" — semua huruf kecil, tebal, sans-serif membulat, hijau daun/limau terang, hijau yang sama dengan burung hantu.
- Tagline (tepat di bawah wordmark, di tengah, dua baris, teks sans-serif abu-abu yang lebih kecil): baris 1: "The free, fun, and effective way to learn a" / baris 2: "language!" — dikutip lengkap: "The free, fun, and effective way to learn a language!"
- Celah putih kosong besar: kira-kira setengah tinggi layar antara tagline dan tombol; tidak ada apa pun di dalamnya.
- Tombol (bawah, bertumpuk, lebar penuh dengan margin samping kecil, persegi panjang membulat, teks sans-serif tebal huruf kapital):
  - Tombol atas: "GET STARTED" — teks putih di atas isi hijau daun/limau terang solid, dengan strip hijau yang sedikit lebih gelap di sepanjang tepi bawahnya yang memberi efek 3-D dangkal.
  - Celah vertikal kecil, lalu tombol bawah: "I ALREADY HAVE AN ACCOUNT" — teks hijau daun/limau terang di atas isi putih, dengan border/outline abu-abu pucat tipis.
- Home indicator (paling bawah, di tengah): bar horizontal hitam yang pendek dan tebal, tepat di atas tepi bawah layar ponsel.
- Warna: latar putih seluruhnya; hijau utama adalah hijau daun/limau terang yang dipakai untuk burung hantu, wordmark "Northbound 61", isi "GET STARTED", dan teks tombol kedua; oranye untuk paruh dan kaki; abu-abu sedang untuk tagline; hitam untuk teks/ikon status bar dan home indicator; abu-abu pucat untuk bayangan burung hantu dan border tombol kedua.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: wordmark layar "Northbound 61" (satu H1 — judul utama layar).
- Tagline: "The free, fun, and effective way to learn a language!"
- "GET STARTED".
- "I ALREADY HAVE AN ACCOUNT".
- Tidak ada kata, angka, atau label lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ilustrasi Duo (gambar statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Northbound 61" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tagline (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "GET STARTED" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "I ALREADY HAVE AN ACCOUNT" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (burung hantu Duo dibangun sebagai bentuk CSS, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 61 iOS Landing page", deskripsi "\"GET STARTED\" button on the landing page with the Northbound 61 logo.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Welcome & Get Started", "Illustration", "Button", "Creating Account", "Deleting & Deactivating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Panah kursor mouse hitam yang terlihat di atas ruang putih dalam screenshot adalah kursor browser, bukan bagian layar Northbound 61 — tidak dibangun.
- Terminal: halaman Mobbin terdownload (500.974 byte) — CSS-nya milik Mobbin, bukan layar Northbound 61, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada tombol kembali, tautan tutup/skip, pemilih bahasa, pilihan negara/bendera, ikon pengaturan, kolom teks, input email/password, tombol sign-in sosial, opsi "Continue with", teks syarat/privasi/usia/harga/langganan/"free trial", ilustrasi/foto/ikon/badge/notifikasi/titik navigasi/carousel/tab bar lain, halaman kedua, modal, keyboard, atau pop-up di layar.
