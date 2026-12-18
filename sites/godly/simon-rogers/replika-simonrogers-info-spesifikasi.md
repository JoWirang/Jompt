# Spesifikasi Replika 1:1 — Camille Laurent Digital — https://camillelaurentdigital.example

Gabungan No. 342 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Fenwick Mallory studio — situs eksternal). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Camille Laurent Digital
- URL: https://camillelaurentdigital.example
- Jenis: situs portofolio (satu viewport tetap, tanpa navigasi), satu homepage + halaman kedua eksternal (Fenwick Mallory studio).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; huruf serif miring biru terang, lebih besar untuk paragraf utama dan nama studio, lebih kecil untuk tanggal.
- Simbol "†", "@" dan "¶" memakai serif miring biru yang sama.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header, menu, footer, gambar, atau scrollbar.
- Satu blok teks serif miring biru terang, dipasang diagonal / dalam perspektif, memenuhi bagian tengah.
- Teks yang sama terulang tiga kali dalam struktur halaman, dan itulah yang memungkinkan loop.
- Teks terpotong di tepi atas dan bawah viewport saat bergerak.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah satu blok teks yang berputar terus-menerus (lihat §8).

## 5. Isi homepage

- Blok teks, berurutan (blok terulang identik tiga kali): "Camille Laurent Digital is a designer & developer who lives and works in London. Engaged in the fields of editorial, publishing, fashion, music and art, his work has been recognised by publications and institutions internationally…" ; "†" ; "Fenwick Mallory studio" ; "May 2019 – May 2022" ; "Margin Type Foundry" ; "July 2017 – April 2019" ; "AYE Studio" ; "July 2015 – December 2015" ; "@" ; "hello@camillelaurentdigital.example" ; "¶" ; "D&BD —" ; "April 2016 –" .
- Perhatikan kapitalisasi seperti ditampilkan: "Camille Laurent Digital" dalam huruf kapital, sisanya huruf kecil kecuali nama-nama; "recognised" dieja dengan "s".
- Email "hello@camillelaurentdigital.example" adalah tautan; tiap nama studio adalah tautan.
- Hover pada "Fenwick Mallory studio" dan "Margin Type Foundry" tidak menghasilkan perubahan terlihat (tidak ada underline, perubahan warna, atau ukuran yang teramati).

## 6. Footer

- Tidak ada footer; tidak ada teks footer.

## 7. Halaman kedua — Fenwick Mallory studio (https://camillelaurentdigital.example)

- Situs eksternal yang ditautkan dari homepage — situs Camille Laurent Digital tidak punya halaman kedua internal dan tidak punya menu navigasi.
- Header "Fenwick Mallory studio" di kiri atas; navigasi "Information" dan "Work" di atas; deretan gambar di latar putih, termasuk sampul buku hijau terang bertuliskan "Creative Writing" / "Daniel Shirley", interior galeri dengan karya berbingkai warna-warni, billboard jalanan bertuliskan "EDINBURGH'S NEW LOCAL" / "THE LYNX" / "OPENING 02/10/26" dan "The Northernness of Northern Type", dan sampul buku gelap bertuliskan "Lena Bourgault" / "In the Studio".
- Tautan terlihat: "Creative Writing" dan "Printwerk".
- Catatan: mengklik tautan "Fenwick Mallory studio" lewat referensi halamannya pertama ditolak sebagai "covered" karena teks berputar bergerak menutupinya, dan klik yang ditempatkan pada teks yang terlihat tidak bernavigasi; halaman kedua karenanya dibuka langsung di alamat tautan itu sendiri, https://camillelaurentdigital.example seperti ditampilkan di halaman.
- Halaman kedua eksternal ini didokumentasikan saja — tidak direplika sebagai bagian dari situs ini (§12).

## 8. Animasi

- Ini animasi yang menentukan situs ini. Saat load, dan terus-menerus tanpa input pengguna, seluruh blok teks berputar / bergerak seolah melilit roda atau silinder vertikal dalam perspektif: baris miring, mengecil ke arah tepi atas dan bawah, dan berjalan melewati viewport, dengan pengulangan teks yang sama masuk saat pengulangan sebelumnya keluar.
- Posisi terlihat berbeda setelah reload, dan terlihat maju lagi setelah menunggu 8 detik (kira-kira satu pengulangan blok sudah lewat dalam interval itu, tapi ini pengamatan, bukan waktu loop terukur).
- Scroll dua layar ke bawah dan kembali ke atas tidak mengubah posisi halaman — halaman tidak bisa di-scroll; gerakannya otomatis dan terus-menerus, yaitu loop.
- Tidak ada fade saat load, animasi hover, atau animasi klik yang teramati; hover tidak menghasilkan gerakan atau perubahan keadaan yang terlihat.
- Durasi satu loop dari inspeksi terminal: corkscrew 39s linear infinite (lihat section INSPEKSI TERMINAL pada prompt.md) — nilai ini jelas milik animasi loop yang terlihat di browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Whole text block rotates/moves as if wrapped around a vertical wheel or cylinder in perspective (lines tilt, shrink toward top and bottom edges, travel through viewport; next repeat enters as previous one leaves), continuous loop | Automatic on load, whole viewport | Terverifikasi | 39s, linear infinite |
| 2 | Hover on studio links ("Fenwick Mallory studio", "Margin Type Foundry") | Hover, text block links | BELUM TERAMATI (no visible change in screenshots: no underline, colour or size change) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: satu viewport tetap — blok teks biru miring berputar terus-menerus seperti roda/silinder; tidak ada scroll, tidak ada menu. Klik nama studio (bila berhasil) — situs eksternal Fenwick Mallory studio; klik email — "hello@camillelaurentdigital.example".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Geometri persis efek roda/silinder (corkscrew) tidak dapat disalin dari nilai CSS saja — build memakai aproksimasi silinder 3D dengan tiga pengulangan blok teks yang sama, berputar dengan loop 39s linear infinite. Keyframes CSS situs memakai rotateY + translateY + rotate (lihat section INSPEKSI TERMINAL) — build mengaproksimasi efek visualnya, bukan menyalin keyframes-nya.
- Perkiraan "kira-kira satu pengulangan blok sudah lewat" setelah menunggu 8 detik adalah pengamatan, bukan waktu loop terukur — durasi §8A yang dipakai adalah 39s dari CSS terminal.
- Halaman kedua adalah situs eksternal — tidak direplika di build; hanya didokumentasikan di §7 dan §12.
- Tidak ada fade saat load; tidak ada efek hover yang direplika (hover tidak menghasilkan perubahan terlihat).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Halaman kedua eksternal Fenwick Mallory studio (https://camillelaurentdigital.example): header "Fenwick Mallory studio"; navigasi "Information" dan "Work"; sampul buku hijau terang "Creative Writing" / "Daniel Shirley"; interior galeri dengan karya berbingkai warna-warni; billboard jalanan "EDINBURGH'S NEW LOCAL" / "THE LYNX" / "OPENING 02/10/26" dan "The Northernness of Northern Type"; sampul buku gelap "Lena Bourgault" / "In the Studio"; tautan "Creative Writing" dan "Printwerk".
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Kelas `corkscrew-*` tidak muncul di HTML mentah (inspeksi terminal) — animasi dipasang lewat JS/Vue, bukan class statis di HTML.
