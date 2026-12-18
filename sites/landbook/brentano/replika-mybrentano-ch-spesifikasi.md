# Spesifikasi Replika 1:1 — Pebble Craft Group — https://pebblecraftgroup.example

Gabungan No. 778 (DPS batch 116, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× + di-scroll penuh + homepage di-reload 1×, satu halaman kedua dibuka, elemen interaktif utama di-hover 2×. Observasi PARTIAL (body homepage kosong). Teks HANYA dari screenshot (bukan page data); teks Jerman verbatim. Tidak ada form yang diisi (tidak ada email yang dimasukkan), tidak ada login yang dicoba, tidak ada cookie banner yang diklik.

## 1. Identitas

- Nama situs: Pebble Craft Group
- URL: https://pebblecraftgroup.example
- Jenis: situs merek/toko (Shop, Blog, Über uns) — Vue SPA.
- Bahasa: DE.
- Observasi PARTIAL: body homepage KOSONG di semua load (tanpa scrollbar, tanpa footer); draft hanya header + strip cookie (§12) + teks modal newsletter (§12).

## 2. Struktur

- Satu baris header tipis di atas halaman off-white pucat: "Hallo. Wir sind Pebble Craft Group" di kiri dengan huruf gaya mesin ketik berjarak lebar (huruf B digambar sebagai huruf bersilangan yang distilasi), lalu "DE" dalam lingkaran kecil, lalu "Shop", "Blog", dan "Über uns", masing-masing dengan lingkaran kecil berisi panah kanan, dan ikon tas belanja outline serta lingkaran kaca pembesar di ujung kanan.
- Di bawah header, body homepage sepenuhnya blank off-white pucat di semua load, tanpa scrollbar dan tanpa konten yang muncul saat scroll; tidak ada footer yang pernah terlihat.
- Strip cookie hitam kecil di bawah halaman (tidak menutupi halaman; tidak diklik, sesuai tugas).
- Pada load ke-2 muncul modal newsletter di tengah di atas halaman abu-abu yang diredupkan; lingkaran tutupnya diklik untuk menutupnya dan tidak ada email yang dimasukkan.
- Urutan halaman: header — (body kosong) — strip cookie.

## 3. Warna

- Latar off-white pucat; teks hitam; strip cookie hitam dengan teks putih; modal newsletter berlatar off-white pucat dengan bingkai hitam di atas halaman abu-abu yang diredupkan.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- "Hallo. Wir sind Pebble Craft Group" memakai huruf gaya mesin ketik yang lebar dan berjarak; tautan nav memakai huruf kecil.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris tipis: sapaan di kiri, pemilih bahasa "DE" dalam lingkaran, tautan "Shop" / "Blog" / "Über uns" masing-masing dengan lingkaran panah, ikon tas dan kaca pembesar di kanan.
- Body homepage kosong: tidak ada konten, tidak ada scrollbar, tidak ada footer.
- Strip cookie hitam kecil menempel di bawah halaman.
- Modal newsletter di tengah halaman (muncul pada load ke-2) di atas halaman yang diredupkan.

## 6. Komponen

- Header: "Hallo. Wir sind Pebble Craft Group" — "DE" — "Shop" — "Blog" — "Über uns" — ikon tas belanja outline — ikon kaca pembesar dalam lingkaran.
- Cookie strip: "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." — tombol "Akzeptieren" (tidak diklik).
- Newsletter modal: "Willst du immer auf dem neusten Stand sein?" — "Melde dich für unseren Newsletter an." — "Deine E-Mail-Adresse" (placeholder field; tidak diisi).
- Halaman Shop: hanya filter yang terlihat: "Zielgruppe" — "Alle" — "Anwendungsbereich" — "Alle"; tidak ada produk yang pernah termuat dan sisa halaman tetap blank.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "Hallo. Wir sind Pebble Craft Group" / "DE" / "Shop" / "Blog" / "Über uns"
- "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." / "Akzeptieren"
- "Willst du immer auf dem neusten Stand sein?" / "Melde dich für unseren Newsletter an." / "Deine E-Mail-Adresse"
- "Zielgruppe" / "Alle" / "Anwendungsbereich" / "Alle"

## 8. Animasi

- Tidak ada gerak yang tertangkap dalam dua keadaan (hover "Über uns" hanya fill swap tanpa gerak; modal muncul tanpa slide/fade teramati; scroll tidak menggerakkan apa pun).

### 8A. Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover ×2 | "Über uns" (juga "Shop", "Blog") | Lingkaran panah terisi hitam dengan panah putih | BELUM | tidak tercatat | Fill swap tanpa gerak; terminal: hover filter:invert(1) tanpa transisi (instant); "Shop" dan "Blog" tidak menunjukkan perubahan di screenshot |
| 2 | Load (ke-2) | Modal newsletter | Modal muncul di atas halaman yang diredupkan | BELUM | tidak tercatat | Dialog tanpa slide/fade teramati; pop-up §12; terminal: modal tanpa animasi/transisi, tampil pada kunjungan pertama (localStorage "firstTime") |
| 3 | Scroll | Body homepage | Tidak ada gerak; body tidak pernah bergerak atau menampilkan konten | BELUM | tidak tercatat | Terminal: tanpa animasi/keyframe scroll di CSS homepage |
| 4 | Load | Produk Shop | Produk tidak pernah termuat | BELUM | tidak tercatat | NOT YET — tidak teramati; terminal: setTimeout 600 ms sebelum getProducts() adalah jeda fetch, bukan animasi loading |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- "Shop" membuka https://pebblecraftgroup.example hanya filter yang terlihat ("Zielgruppe" / "Alle" / "Anwendungsbereich" / "Alle"); tidak ada produk yang pernah termuat di screenshot dan sisa halaman tetap blank. Halaman kedua didokumentasikan di sini, TIDAK dibangun sebagai view (produk tidak pernah load).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: body homepage KOSONG di semua load (tanpa scrollbar/footer) — draft hanya header + strip cookie (§12) + teks modal newsletter (§12). Di build, hanya header yang dibangun; body dibiarkan kosong seperti aslinya.
- Halaman Shop hanya filter yang terlihat, produk tidak pernah load — didokumentasikan di §9, bukan dibangun.
- KOREKSI TERMINAL (dua arah): homepage memang shell Vue kosong (1.060 B, `<div id="app"></div>`); meski body tampak kosong di browser, JS homepage merotasi gambar intro tiap 2 detik (`setInterval … 2e3`). Rotasi ini tidak terlihat di browser observasi (body kosong), jadi TIDAK dibangun dan TIDAK masuk §8A — dicatat di sini saja.
- Modal newsletter muncul pada load ke-2 dan ditutup via lingkaran X sendiri; tidak ada email yang dimasukkan. Teks modal dicatat di §12; modal TIDAK dibangun sebagai elemen interaktif (pop-up §12).
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, durasi "tidak tercatat").
- Tidak ada kontradiksi internal lain yang tercatat untuk situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie — teks yang terlihat di screenshot: "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." Tombol yang terlihat: "Akzeptieren" (tidak diklik). TIDAK dibangun; teksnya hanya dicatat di sini.
- Modal newsletter — teks yang terlihat di screenshot: "Willst du immer auf dem neusten Stand sein?" / "Melde dich für unseren Newsletter an." / "Deine E-Mail-Adresse" (placeholder field; tidak diisi). TIDAK dibangun; teksnya hanya dicatat di sini (pop-up §12).
- Body homepage — kosong di semua load; tidak ada konten yang bisa direplika.
- Halaman Shop — hanya filter yang terlihat; produk tidak pernah termuat.
- Footer — tidak pernah terlihat.
