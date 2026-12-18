# Spesifikasi Replika 1:1 — Cinder Press 63 STUDIO — https://cinderpress63.example

Gabungan No. 371 (DPS batch 35, Godly). Diobservasi live 27 Nov 2026 (Environment 1). Homepage dimuat 2× (load awal + reload), seluruh homepage di-scroll, hover 2× pada ubin proyek dan pada "INFO", satu halaman kedua dibuka (INFO). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Cinder Press 63
- URL: https://cinderpress63.example
- Jenis: portofolio / situs studio (desain industrial / furnitur, Oslo).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih di seluruh halaman; teks hitam; abu-abu sangat muda untuk beberapa tautan di halaman INFO.
- Hurufnya sans-serif yang ringan, polos, spasi lebar, semua huruf kapital, ukuran kecil; nama studio lebih besar dan bertumpuk.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header tetap: nama studio bertumpuk dalam 5 baris di kiri atas, satu kata per baris — "ÁNGEL" / "Cinder Press 63" / "STUDIO" / "FOR" / "DESIGN" — dan "INFO" di kanan atas.
- Tidak ada menu yang terlihat.
- Ikon amplop kecil di kiri bawah dan ikon kamera kecil di kanan bawah, keduanya fixed di sudut footer.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah grid proyek di bawah header.

## 5. Isi homepage

- Grid 3 kolom berisi 12 ubin proyek berbentuk persegi, lalu satu baris footer.
- Urutan bagian homepage: header (nama + INFO) — grid proyek 12 ubin (baris berisi 3) — baris footer "© ÁNGEL Cinder Press 63 ALL RIGHTS RESERVED".
- Judul proyek, dalam urutan grid, masing-masing terlihat di tepi bawah ubinnya:

1. "NORMAL SHELF"
2. "SOFTO"
3. "SOFIA"
4. "ONDE"
5. "KOLUM"
6. "NOMADE"
7. "KUBO"
8. "ARCO"
9. "DINO"
10. "NORMAL"
11. "BIRD & BEE"
12. "TESSA"

- Tidak ada harga, tidak ada angka lain di homepage.
- Gambar proyek TIDAK PERNAH render di browser ini: di tengah scroll, browser melaporkan 6 gambar tertunda dan 0 ter-decode; ubin-ubin tetap putih dan hanya judul masing-masing ubin yang terlihat di tepi bawahnya saat di-scroll ke dalam tampilan. Ini adalah pemuatan gambar yang lambat/gagal, bukan animasi.

## 6. Footer

- Baris footer: "© ÁNGEL Cinder Press 63 ALL RIGHTS RESERVED".
- Sudut footer tetap: ikon amplop kecil di kiri bawah (email) dan ikon kamera kecil di kanan bawah (Instagram).

## 7. Halaman kedua — INFO (https://cinderpress63.example)

- Header/footer sama seperti homepage.
- Semua teks terlihat, verbatim:

- "CONTACT"
- "→ hello@cinderpress63.example"
- "ADDRESS"
- "SOFIENBERGGATA 57A, 0563 / OSLO (NORWAY)"
- "SOCIAL"
- "→ INSTAGRAM"
- "→ LINKEDIN"
- "ABOUT"
- "ÁNGEL Cinder Press 63 IS AN INDUSTRIAL DESIGNER BASED IN OSLO (NORWAY), WORKING IN THE FIELD OF FURNITURE, PRODUCT AND LIGHTING DESIGN."
- "HE IS CURRENTLY WORKING AS SENIOR PRODUCT DESIGNER AT SNØHETTA AND LECTURING AT ELISAVA SCHOOL OF DESIGN AND ENGINEERING." (sumber halaman menggabungkan ini menjadi "ANDLECTURING" tanpa spasi; di layar terbaca "AND LECTURING")
- "© ÁNGEL Cinder Press 63 ALL RIGHTS RESERVED"

- Tautan: SNØHETTA, ELISAVA SCHOOL OF DESIGN AND ENGINEERING, INSTAGRAM, LINKEDIN, alamat email.
- Animasi di halaman ini: tidak ada yang teramati; halaman muncul seketika saat diklik, tanpa loader, fade, atau slide.

## 8. Animasi

- Load (load 1 dan load 2 identik): halaman terbuka sebagai halaman putih yang hampir seluruhnya kosong. Tidak ada loader, tidak ada pop-up, tidak ada banner cookie. Tidak ada fade, slide, rotasi, atau loop yang terlihat pada kedua load — halaman begitu saja muncul putih kosong.
- Scroll naik-turun: judul dan ubin muncul seketika saat masuk viewport, tanpa gerakan fade atau slide yang teramati; header dan ikon sudut footer tetap menempel (sticky, yang tidak dihitung sebagai animasi).
- Hover (ubin proyek dan "INFO", masing-masing 2x): tidak ada perubahan yang terlihat sama sekali — tidak ada gerakan, tidak ada perubahan warna, tidak ada garis bawah.
- Tidak ada yang bergerak di halaman ini pada titik mana pun; setiap perubahan bersifat instan. Durasi: tidak tercatat (tidak ada yang bergerak untuk diukur waktu).
- Nilai CSS dari inspeksi terminal (opacity 100–333ms, panel 450ms, fade-pulse-in .5s, spin-loading 12s, transisi gambar transform 1s / opacity 800ms) hanya ada di section INSPEKSI TERMINAL pada prompt.md — tidak ada satu pun yang jelas milik keempat baris §8A, jadi tidak dipetakan ke baris mana pun dan tidak direplika sebagai animasi di build.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: halaman muncul putih kosong, tanpa fade, slide, rotasi, atau loop | Load, homepage | BELUM TERAMATI (tidak ada gerakan yang terlihat pada kedua load) | tidak tercatat |
| 2 | Scroll: judul dan ubin muncul seketika saat masuk viewport, tanpa fade atau slide | Scroll naik-turun, homepage | BELUM TERAMATI (perubahan instan; header dan ikon sudut tetap menempel = sticky, bukan animasi) | tidak tercatat |
| 3 | Hover ubin proyek: tanpa perubahan — tidak ada gerakan, perubahan warna, atau garis bawah | Hover, ubin proyek di grid homepage | BELUM TERAMATI (tidak ada perubahan yang terlihat, di-hover 2x) | tidak tercatat |
| 4 | Hover "INFO": tanpa perubahan — tidak ada gerakan, perubahan warna, atau garis bawah | Hover, "INFO" kanan atas | BELUM TERAMATI (tidak ada perubahan yang terlihat, di-hover 2x) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: grid 12 ubin proyek — tiap ubin adalah tautan ke halaman proyek (halaman proyek tidak dibuka di sesi ini) — klik "INFO" (halaman INFO) — ikon amplop (email) dan ikon kamera (Instagram) di sudut bawah. Halaman INFO: kembali ke homepage lewat nama studio.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gambar proyek tidak pernah render di browser — build memakai kotak putih kosong netral + judul di tepi bawah tiap ubin, sesuai yang terlihat di browser; bukan gambar, bukan placeholder berlabel.
- Nilai CSS dari inspeksi terminal (opacity 100–333ms, panel 450ms, fade-pulse-in .5s + 12s, spin-loading 12s, transisi gambar transform 1s / opacity 800ms) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Halaman proyek tidak dibuka di sesi observasi — ubin di build adalah tautan data-dead.
- Varian "ANDLECTURING" (page source, tanpa spasi) vs "AND LECTURING" (layar) — build memakai bentuk layar, varian source dicatat di §12.
- Ikon amplop dan ikon kamera di sudut bawah digambar sebagai ikon garis sederhana (tanpa aset eksternal); bentuk pastinya tidak terekam lebih detail dari "ikon amplop kecil" dan "ikon kamera kecil".

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Di page source, kalimat INFO tertulis "ANDLECTURING" tanpa spasi; di layar terbaca "AND LECTURING" — build memakai bentuk layar.
- Nilai CSS dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md): opacity 100ms ease-in-out, 200ms, 222ms cubic-bezier(.4,0,.22,1), 300ms linear, 333ms cubic-bezier(.4,0,.22,1); panel following 450ms; loading fade-pulse-in 500ms delay .1s + 12s infinite ease-in-out; spin-loading 12s infinite ease-out; transisi elemen gambar transform 1s, opacity 800ms ease-in-out. Browser tidak melihat gerakan apa pun — nilai ini tidak direplika sebagai animasi di build.
- Di tengah scroll, browser melaporkan 6 gambar tertunda dan 0 ter-decode.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
