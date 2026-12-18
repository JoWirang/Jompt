# Spesifikasi Replika 1:1 — Le Solstice Works 248 — https://solsticeworks248.example

Gabungan No. 480 (DPS #280, batch 56, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About Us, https://solsticeworks248.example). Tidak ada form yang diisi, tidak ada login. Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui.

## 1. Identitas

- Nama situs: Solstice Works 248
- URL: https://solsticeworks248.example
- Jenis: situs restoran Italia (osteria), homepage + halaman About Us.
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Sidebar kiri tetap berwarna krem dengan huruf hijau; area utama kanan lebar berwarna krem.
- Judul bagian hijau besar, huruf kapital, dengan garis dot hijau di atas dan di bawah.
- Logo "Le Solstice Works 248 OSTERIA" hijau dalam huruf script.
- "RESERVATIONS" sebagai tombol berbingkai (outlined).
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Sidebar kiri tetap (sekitar seperlima lebar) dengan logo, alamat, dan daftar navigasi.
- Sidebar kiri: "Le Solstice Works 248 OSTERIA" dalam script hijau, "15 Beaufain Street, Charleston, SC 29401 843-212-0920", "RESERVATIONS", "MENUS ABOUT US CAREERS PRIVATE EVENTS CONTACT GIFT CARDS", "powered by BentoBox".
- Navigasi adalah daftar sidebar, dengan RESERVATIONS sebagai tombol berbingkai.

## 4. Hero

- Hero adalah carousel yang memutar otomatis ("PLAYING HERO GALLERY", nomor slide terlihat berubah dari 1 of 12 ke 5 of 12).
- Foto hero: seseorang memotong steak panggang dengan rosemary, dan semangkuk kentang panggang.
- Gambar hero dan gambar bagian memuat dengan lambat — pada load pertama maupun reload, area utama sempat krem kosong dalam tangkapan, dan baru kemudian foto muncul.

## 5. Isi homepage

- "THE RESTAURANT"
- "Chef Michael Toscano is serving dinner with a modern approach to authentic Italian cuisine. Also boasting a well-rounded wine, beer, and craft cocktail program, Le Solstice Works 248 makes for a perfect stop to grab a quick hand-made pasta, or a destination to celebrate any special occasion."
- "READ MORE", "RESERVATIONS", "843-212-0920", "or", "BOOK ONLINE".

## 6. Footer

- Tidak teramati footer terpisah; sidebar memuat "powered by BentoBox" di bawah daftar navigasi.

## 7. Halaman kedua — About Us (https://solsticeworks248.example)

- Sidebar sama, dengan "ABOUT US" digarisbawahi.
- "ABOUT US" dan "OUR TEAM" dalam huruf kapital hijau besar dengan garis dot hijau di atas dan di bawah, di atas foto seorang wanita berbaju hitam dan seorang pria berbaju biru di depan bangunan bata dengan tanaman palem.

## 8. Animasi

- Carousel hero memutar otomatis; nomor slide berubah dari 1 of 12 ke 5 of 12.
- Gambar hero dan gambar bagian memuat dengan lambat — area utama sempat krem kosong lalu foto muncul; ini loading, bukan animasi yang terverifikasi.
- Pada hover atas tautan sidebar, garis bawah dot muncul di bawahnya (teramati pada ABOUT US); gerakan tidak teramati.
- Tidak ada durasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Carousel hero auto-advance — hero gallery advances automatically, slide number changes from 1 of 12 to 5 of 12 | Automatic, hero gallery | Terverifikasi | Interval auto-advance 3000 ms, transisi fade 2000 ms |
| 2 | Slow image load — hero and section images load slowly, main area blank cream then photograph appears | Load/scroll, hero and section images | BELUM TERAMATI (loading, bukan animasi) | tidak tercatat |
| 3 | Hover — dotted underline appears under a sidebar link | Hover, sidebar link (ABOUT US) | BELUM TERAMATI (garis bawah muncul tanpa gerakan teramati) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: sidebar kiri tetap ("Le Solstice Works 248 OSTERIA", alamat, "RESERVATIONS", "MENUS ABOUT US CAREERS PRIVATE EVENTS CONTACT GIFT CARDS", "powered by BentoBox") — carousel hero ("PLAYING HERO GALLERY", 1 of 12 sampai 5 of 12) — "THE RESTAURANT" (teks Chef Michael Toscano, "READ MORE", "RESERVATIONS", "843-212-0920", "or", "BOOK ONLINE"). Halaman kedua About Us: "ABOUT US" — foto tim di depan bangunan bata — "OUR TEAM".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Carousel hero dibangun memutar otomatis dengan interval 3000 ms dan transisi fade 2000 ms (nilai terminal dari setting inline + bentobox.min.js, menopang §8A "carousel hero auto-advance" yang terverifikasi berubah 1 of 12 ke 5 of 12).
- Load gambar lambat dibangun statis (foto langsung tampil sebagai placeholder berlabel) — loading bukan animasi. Nilai terminal `.revealable` (opacity 0.75s linear / 1s ease + translateY 20px, delay 150 ms) tidak dimasukkan ke §8A karena gerakan reveal-nya tidak terverifikasi di browser.
- Hover underline dibangun sebagai state hover (garis bawah dot muncul, tanpa gerakan). Nilai terminal untuk garis dot adalah 200 ms ease-in-out (lebar 0 → 100%); karena gerakannya tidak terverifikasi browser, durasi di §8A tetap "tidak tercatat".
- Foto hero dan foto bagian diganti placeholder berlabel; nomor slide "1 of 12" sampai "5 of 12" yang teramati dipakai sebagai label slide di build (12 slide, label "N of 12").
- Tidak ada footer terpisah yang teramati.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Copy bagian HOURS tidak terbaca — dilewati saat scroll dan tidak terbaca di screenshot mana pun, jadi ditandai tidak teramati; jangan dikarang.
- Nama dan foto anggota tim di About Us di bawah "OUR TEAM" tidak teramati — hanya tampak sebagai kotak hijau solid di screenshot, jadi ditandai tidak teramati; jangan dikarang.
- Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui pada situs ini.
