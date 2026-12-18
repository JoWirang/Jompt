# Spesifikasi Replika 1:1 — Aurelia Lab Plus — https://aurelialabplus.example

Gabungan No. 633 (DPS batch 87, CSSDA; DPS #433). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh turun dan kembali, hover 2×, halaman kedua "View portfolio →" (klik, tanpa password). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login/sign-in yang dicoba. Tidak ada cookie banner terlihat.

## 1. Identitas

- Nama situs: Aurelia Lab Plus
- URL: https://aurelialabplus.example
- Jenis: portfolio pribadi satu halaman pendek (hero + carousel peer-feedback), halaman portfolio terproteksi password.
- Bahasa: Inggris.
- Portfolio terproteksi password; tidak ada cookie banner terlihat.

## 2. Struktur

- Hero di atas: foto portrait bulat kecil, heading besar, subheading, paragraf, field password putih + tombol "View portfolio →".
- Di bawah hero: section peer-feedback "From the people I've worked with" dengan carousel kartu.
- Halaman pendek; scroll hanya menampilkan section peer-feedback lalu berhenti.
- Tidak ada footer terlihat.
- Urutan halaman: hero (portrait — heading — subheading — paragraf — field password + tombol) — section peer-feedback (carousel).

## 3. Warna

- Latar belakang oranye-merah terang.
- Huruf heading besar gelap tebal.
- Field password putih.
- Tombol "LinkedIn ↗" gelap berbentuk pill di kanan atas.
- Animasi intro memakai bentuk-bentuk pink pucat, lingkaran biru, kotak kuning, dan segitiga hijau.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini. Inspeksi terminal situs ini diblokir (lihat §11).

## 4. Tipografi

- Heading "Hi, I'm Aurelia Lab Plus." memakai huruf tebal besar gelap.
- Subheading dan paragraf memakai huruf gelap biasa.
- Teks kartu carousel memakai huruf gelap biasa dengan label kecil "peer approved".
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini. Inspeksi terminal situs ini diblokir (lihat §11).

## 5. Layout

- Hero satu kolom di tengah, teks rata kiri.
- Foto portrait bulat kecil di atas heading.
- Tombol "LinkedIn ↗" di kanan atas.
- Field password putih dan tombol "View portfolio →" di bawah paragraf hero.
- Section peer-feedback di bawah hero dengan carousel kartu horizontal.
- Tidak ada footer; halaman berhenti setelah section peer-feedback.

## 6. Komponen

- Portrait bulat kecil di atas heading.
- H1: "Hi, I'm Aurelia Lab Plus."
- Subheading: "Product design leader & builder in San Diego."
- Paragraf: "I turn complex consumer problems into clear products. Sometimes that means shaping the direction. Sometimes it means getting into the details and building it."
- Field password putih: "Please enter the password".
- Tombol: "View portfolio →".
- Tombol kanan atas: "LinkedIn ↗".
- Section: "From the people I've worked with".
- Carousel peer-feedback: kartu 1–2 lengkap, kartu 3 terlihat sebagian di tepi kanan; kontrol "1/9" dengan tombol previous, pause, dan next.
- Heading juga merupakan kontrol "Replay animation".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Hi, I'm Aurelia Lab Plus."
- Subheading: "Product design leader & builder in San Diego."
- Paragraf: "I turn complex consumer problems into clear products. Sometimes that means shaping the direction. Sometimes it means getting into the details and building it."
- Field password: "Please enter the password"
- Tombol: "View portfolio →"
- Tombol kanan atas: "LinkedIn ↗"
- Section: "From the people I've worked with"
- Kartu 1: "peer approved" / "It's not often VPs are openly influenced by the suggestions of ICs, but I've seen it many times when Aurelia Lab Plus's in the room." / "Anonymous cross-functional peer" / "Credit Karma"
- Kartu 2: "peer approved" / "Aurelia Lab Plus is a force of nature. He delivers designs more quickly than any other designer I've worked with at Credit Karma." / "Anonymous cross-functional peer" / "Credit Karma"
- Kartu 3 (tampil sebagian di tepi kanan): "peer approved" / "Aurelia Lab Plus is probably t" / "influential designer" / "hope to work with a" / "Karma."
- Kontrol carousel: "1/9"
- Kontrol heading: "Replay animation"

## 8. Animasi

- Animasi intro saat load pertama dan reload: bentuk-bentuk besar pink pucat dan bentuk-bentuk berwarna (lingkaran biru, kotak kuning, segitiga hijau) menutupi sebagian heading, sehingga mula-mula hanya "Hi, I'm Be" lalu hanya "H" yang terbaca; setelah beberapa detik bentuk-bentuk itu bergeser dan "Hi, I'm Aurelia Lab Plus." terbaca penuh.
- Hover 1 — "View portfolio →": tidak ada perubahan terlihat di screenshot.
- Hover 2 — "LinkedIn ↗": tidak ada perubahan terlihat di screenshot — hanya kursor berubah jadi pointer.
- Carousel: rotasi otomatis tidak teramati.

### 8A. Daftar per-animasi

1. Load — hero — animasi intro, bentuk-bentuk menutupi heading lalu bergeser hingga "Hi, I'm Aurelia Lab Plus." terbaca penuh — Terverifikasi — tidak tercatat — Tertangkap dua keadaan (heading tertutup sebagian, lalu terbaca penuh); durasi perkiraan pengamatan layar dinyatakan di §11 sebagai stand-in
2. Carousel — peer-feedback — rotasi kartu (1/9, pause/next) — BELUM — tidak tercatat — Rotasi otomatis tidak teramati
3. Hover — tombol — "View portfolio →" — BELUM — tidak tercatat — Tanpa perubahan terlihat
4. Hover — tombol — "LinkedIn ↗" — BELUM — tidak tercatat — Tanpa perubahan terlihat

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- "View portfolio →" — diklik sebagai halaman kedua, dengan field password dibiarkan kosong dan tidak ada form yang diisi.
- Tidak bernavigasi; URL tetap https://aurelialabplus.example dan pesan kecil browser muncul di bawah field password: "Please fill out this field."
- Portfolio tidak bisa dibuka tanpa password.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "View portfolio →" menampilkan pesan "Please fill out this field." di bawah field password).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Animasi intro (§8A baris 1, Terverifikasi): STAND-IN — nilai "≈5 detik" adalah perkiraan pengamatan layar (bukan nilai CSS terukur); §8A tetap "tidak tercatat". Build memakai durasi ≈5 detik untuk intro ini sebagai stand-in, dan kontrol "Replay animation" mengulang intro tersebut.
- Kartu carousel 3 tampil sebagian di tepi kanan dengan teks yang tampil sebagian ("Aurelia Lab Plus is probably t" / "influential designer" / "hope to work with a" / "Karma.") — tampilkan apa adanya, JANGAN dilengkapi. Hanya kartu 1–3 yang tertangkap; kartu 4–9 tidak terlihat di screenshot.
- Portfolio terproteksi password — JANGAN pernah coba sign-in atau menebak password; halaman kedua hanyalah pesan "Please fill out this field." (§12).
- Tidak ada footer terlihat — JANGAN karang footer.
- Inspeksi terminal situs ini DIBLOKIR: curl HTTP 000, 0 byte — `curl: (52) Empty reply from server`, STOP tanpa retry/bypass. Tidak ada HTML/CSS yang bisa diunduh dan dibedah, jadi tidak ada nilai terminal untuk situs ini. Catatan: cek silang curl di laporan observasi (28 Nov, browser UA) mendapat HTTP 200 / 33.700 byte untuk situs ini — blokir terjadi pada saat inspeksi terminal, bukan kondisi permanen yang terverifikasi.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Isi portfolio — terproteksi password, tidak dibuka — tidak dibangun; yang dibangun hanya pesan "Please fill out this field." saat "View portfolio →" diklik dengan field kosong.
- Kartu carousel 4–9 — tidak terlihat di screenshot — tidak dibangun.
- Footer — tidak terlihat di screenshot — tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Situs ini DIBLOKIR TERMINAL.

- Homepage: curl HTTP 000, 0 byte — `curl: (52) Empty reply from server`. STOP, tanpa retry/bypass, sesuai aturan.
- Alasan: server mengembalikan balasan kosong (empty reply), bukan 200. Tidak ada HTML/CSS yang bisa di-download dan dibedah.
- Catatan: cek silang curl di laporan observasi (28 Nov, browser UA) mendapat HTTP 200 / 33.700 byte untuk situs ini — jadi blokir ini terjadi pada saat inspeksi terminal, bukan kondisi permanen yang terverifikasi. Tetap dicatat sebagai diblokir terminal; JANGAN retry.
- Pemetaan §8A (1/4): tidak ada nilai terminal — r1 intro ≈5 detik tetap perkiraan pengamatan layar sesuai laporan (stand-in, §11); r2/r3/r4 BELUM tetap BELUM.
- CATATAN PEMETAAN §8A: TERPETAKAN: 0 — tidak ada satu pun nilai CSS/HTML yang cocok dengan baris §8A yang Terverifikasi, karena tidak ada data terminal sama sekali.
