# Spesifikasi Replika 1:1 — Arjun Mehta Nine

- **URL:** https://arjunmehtanine.example
- **JENIS SITUS:** Portofolio seniman / galeri lukisan interaktif (dunia lukisan, ruangan galeri 3D)
- **Tanggal observasi:** 30 Nov 2026, desktop, load 2x + scroll sampai bawah + hover 2x tiap elemen interaktif utama + halaman kedua + reload
- **Sumber:** laporan inspeksi DPS batch 191 (laporan-inspeksi-batch-191-dps.md) — bagian No. 1153; inspeksi terminal batch 191 (terminal-inspeksi-batch-191.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published). Nilai hex dan nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt final.

## 1. IDENTITAS

- Nama situs: Arjun Mehta Nine
- URL: https://arjunmehtanine.example
- Jenis situs: Portofolio seniman / galeri lukisan interaktif
- Tanggal observasi: 30 Nov 2026
- Bahasa halaman: Inggris

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://arjunmehtanine.example)
- Halaman kedua yang dibuka: gallery-room-1 (https://arjunmehtanine.example)
- Navigasi: tombol menu berupa lingkaran putih berisi grid titik-titik, di tengah atas, setengah terpotong di tepi atas. Isi menu tidak tercatat (menu tidak dibuka saat observasi).
- Tidak ada halaman di balik login / paywall yang tercatat.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hampir seluruhnya fotografis, full-screen: huruf kapital putih sangat besar di atas lukisan seascape pucat, lalu di atas latar hitam seperti marmer.
- Disc bundar besar mengikuti pointer dan menampilkan lukisan gelap di dalamnya, dengan teks putih di bagian yang ditutupinya.
- Section galeri dan "ART" minimal: lukisan potret di tengah dengan latar pucat polos dan sekelompok kecil tombol panah abu-abu di tengah bawah.
- Tombol menu lingkaran putih di tengah atas.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Huruf sangat besar, tebal, dan berjarak lebar untuk baris-baris scrolling, dan kecil serta ringan untuk baris instruksi pendek.
- Semua judul huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Full-screen fotografis, satu kolom, dengan teks sangat besar melintang di halaman.
- Disc bundar besar mengikuti pointer di atas konten.
- Section galeri minimal dengan lukisan potret di tengah dan tombol panah abu-abu di tengah bawah.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://arjunmehtanine.example)

1. Layar judul — "Arjun Mehta Nine" / "world of painting"
2. Baris scrolling — "HELLO, MY N" (terpotong di tepi kanan) / "E IS Arjun Mehta Nine AND I" (terpotong di kedua tepi) / huruf-huruf sangat besar "A" / "R" / "T" (huruf tengah di dalam disc bundar gelap) / "I INVITE YOU TO" (huruf pertama sebagian terpotong di tepi kiri)
3. Instruksi — "You can directly interact with the paintings." / "Use arrows to walk and turn."
4. "explore" — di dalam disc bundar di bawah homepage

### Halaman kedua (https://arjunmehtanine.example)

1. Ruangan galeri 3D putih dengan empat lukisan di dinding dan pintu ke ruangan kedua
2. Tombol menu lingkaran putih di tengah atas
3. Enam tombol panah abu-abu di tengah bawah

## 7. PER SECTION

### 7.1 Layar judul

- "Arjun Mehta Nine"
- "world of painting"
- Tampil sama pada load pertama dan kedua.
- Disc bundar mengikuti pointer; posisinya berbeda-beda dalam satu load (di atas judul, lalu di atas "HELLO", lalu di atas "Arjun Mehta Nine", lalu di tengah di atas "explore").

### 7.2 Baris scrolling

- "HELLO, MY N" — terpotong di tepi kanan sebagaimana terlihat.
- "E IS Arjun Mehta Nine AND I" — terpotong di kedua tepi sebagaimana terlihat.
- "A" / "R" / "T" — huruf-huruf sangat besar melintang di halaman, huruf tengah di dalam disc bundar gelap.
- "I INVITE YOU TO" — huruf pertama sebagian terpotong di tepi kiri sebagaimana terlihat.
- Baris-baris bergerak horizontal saat halaman di-scroll (scroll-driven).
- Kalimat intro yang panjang tidak terbaca di screenshot mana pun dan TIDAK dikutip (lihat §12).

### 7.3 Instruksi dan "explore"

- "You can directly interact with the paintings."
- "Use arrows to walk and turn."
- "explore" — di dalam disc bundar di bawah homepage.
- Saat hover, disc "explore" menjadi putih dengan kata "explore" di dalamnya; perubahan state instan, tidak ada slide atau fade yang tertangkap mid-transition.

### 7.4 Tombol menu

- Tombol menu di tengah atas berupa lingkaran putih berisi grid titik-titik, setengah terpotong di tepi atas.
- Tidak ada perubahan yang terlihat di screenshot setelah hover dua kali.
- Isi menu tidak tercatat (menu tidak dibuka).

### 7.5 Halaman kedua — gallery-room-1 (https://arjunmehtanine.example)

- Ruangan galeri tiga dimensi berwarna putih dengan empat lukisan di dinding dan pintu ke ruangan kedua.
- Tombol menu lingkaran putih di tengah atas.
- Enam tombol panah abu-abu di tengah bawah.
- Tidak ada teks yang terbaca di screenshot halaman ini; label kecil di bawah lukisan-lukisan terlalu kecil untuk dibaca.
- Halaman pertama menampilkan layar putih kosong, lalu ruangan muncul setelah sekitar 10 detik (loading state, tidak dibangun).

## 8. KOMPONEN & INTERAKSI

- Mouse move: disc bundar besar mengikuti pointer; disc berada di posisi yang berbeda-beda dalam screenshot yang berbeda pada satu load yang sama — di atas judul, lalu di atas "HELLO", lalu di atas "Arjun Mehta Nine", lalu di tengah di atas "explore"; disc menampilkan lukisan gelap di dalamnya dan membalik teks yang ditutupinya (Terverifikasi, r1).
- Load: tiga kotak hitam kecil di tengah sebelum judul muncul; indikator loading (BELUM, r2). Koreksi terminal: preloader berisi 4 elemen, bukan 3 (lihat §11).
- Scroll: baris "HELLO" / "ART" yang besar bergerak horizontal saat halaman di-scroll; perubahan scroll-driven (BELUM, r3).
- Hover: disc "explore" menjadi putih dengan kata "explore" di dalamnya setelah hover; perubahan state instan, tidak ada slide atau fade yang tertangkap mid-transition (BELUM, r4).
- Hover: tombol menu lingkaran putih di tengah atas — tidak ada perubahan yang terlihat di screenshot setelah hover dua kali (BELUM, r5).
- Load / klik: halaman gallery room 1 pertama menampilkan layar putih kosong, lalu ruangan muncul setelah sekitar 10 detik; loading state, bukan fade yang tertangkap mid-transition (BELUM, r6).

### 8A. Tabel per-animasi

| No. | Gerakan | Pemicu | Elemen | Efek | Status | Durasi |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Circular disc following the pointer | Mouse move | Large circular lens / cursor disc | Disc was in different positions in different screenshots in the same second load: over the title, then over "HELLO", then over "Arjun Mehta Nine", then centred over "explore"; it shows a dark painting inside and inverts the text it covers | Terverifikasi | follow tick 16 ms (lerp /5); transisi disc 0,4 detik, opacity 0,6 detik; disc 70 px, scale(2) saat hover |
| 2 | Loading dots | Load | Centre of the page on first load | Three small black squares in the centre before the title appeared; loading indicator | BELUM | tidak tercatat |
| 3 | Large "HELLO" / "ART" lines moving | Scroll | Oversized scrolling text lines | Lines move horizontally as the page scrolls; scroll-driven change | BELUM | tidak tercatat |
| 4 | "explore" disc turning white on hover | Hover | "explore" link and disc | Disc becomes white with the word "explore" inside it after hovering; instant state change, no slide or fade caught mid-transition | BELUM | tidak tercatat |
| 5 | Menu button hover | Hover | White circular menu button at top centre | No visible change in the screenshots after hovering twice | BELUM | tidak tercatat |
| 6 | Gallery room appearing after click | Load / click | Gallery room 1 page | Page first showed a blank white screen, then the room appeared after about 10 seconds; a loading state, not a fade caught mid-transition | BELUM | tidak tercatat |

Terverifikasi: 1 animasi. BELUM: 5 animasi.

Catatan baris §8A r1: disc mouse-follow Terverifikasi — follow tick 16 ms (lerp /5); transisi disc 0,4 detik, opacity 0,6 detik; disc 70 px, scale(2) saat hover. ScrollMagic membesarkan disc ke 500 px (scroll-driven, durasi dalam % scroll).

## 9. ALUR

1. Load homepage → layar judul "Arjun Mehta Nine" / "world of painting" (didahului indikator loading, tidak dibangun).
2. Gerakkan pointer → disc bundar mengikuti pointer ke berbagai posisi (di atas judul, "HELLO", "Arjun Mehta Nine", "explore").
3. Scroll → baris "HELLO, MY N" / "E IS Arjun Mehta Nine AND I" / "A" / "R" / "T" / "I INVITE YOU TO" bergerak horizontal; instruksi "You can directly interact with the paintings." / "Use arrows to walk and turn." tampil.
4. Hover "explore" → disc menjadi putih dengan kata "explore" di dalamnya.
5. Klik "explore" (atau navigasi) → halaman gallery-room-1: layar putih kosong, lalu ruangan galeri 3D muncul setelah sekitar 10 detik.
6. Di gallery-room-1: ruangan putih dengan empat lukisan dan pintu ke ruangan kedua, tombol menu di tengah atas, enam tombol panah abu-abu di tengah bawah.
7. Tidak ada form, keranjang, atau checkout di situs ini (tidak ada alur transaksi).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport: tidak tercatat di laporan.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Preloader / loading dots TIDAK dibangun; indikator loading hanya dicatat di §12.
- Layar putih kosong sebelum ruangan galeri muncul (loading state) TIDAK dibangun; ruangan dibangun dalam keadaan tampil penuh.
- Tidak ada banner cookie, popup, atau modal di halaman mana pun.
- Tidak ada form, keranjang, atau checkout.
- Kalimat intro yang panjang tidak terbaca dan TIDAK dikutip; tidak ada teks intro yang dikarang.
- Label kecil di bawah lukisan di gallery-room-1 tidak terbaca dan tidak dibangun sebagai teks.
- Disc mouse-follow DIBANGUN (r1 Terverifikasi) dengan follow tick 16 ms (lerp /5), transisi disc 0,4 detik, opacity 0,6 detik, disc 70 px, scale(2) saat hover; ScrollMagic membesarkan disc ke 500 px saat scroll (scroll-driven, durasi dalam % scroll) — build memakai disc 70 px yang membesar saat scroll, tanpa klaim durasi waktu untuk pembesaran scroll itu.
- Koreksi terminal (dicatat di sini, bukan diubah sepihak): preloader berisi 4 elemen, bukan 3 seperti dicatat observasi browser ("three small black squares").
- Nilai terminal-only (TIDAK masuk §8A, tapi dicatat di sini): baris "HELLO"/"ART" bergerak scroll-driven dengan durasi scene dalam % scroll, bukan detik; tombol "explore" memiliki transisi 0,4 detik dan klik memperbesar lingkaran lalu redirect setelah 600 ms; menu memiliki transisi 0,6 detik; preloader galeri fade 1000 ms setelah delay 200 ms. Semua itu terminal-only dan TIDAK mengisi kolom Durasi §8A (r2–r6 tetap "tidak tercatat").
- Tidak ada stand-in berangka lain di build ini.

## 12. YANG BELUM PASTI

- Baris §8A r2–r6 (BELUM): durasi "tidak tercatat" di §8A.
- Loading dots (r2): observasi menyebut tiga kotak hitam kecil di tengah sebelum judul muncul; inspeksi terminal menemukan preloader berisi 4 elemen (`preloader_element_1..4`) — jumlah yang benar adalah 4, observasi salah hitung. Preloader TIDAK dibangun.
- Kalimat intro yang panjang tidak terbaca sebagai teks yang bisa dibaca di screenshot mana pun; kalimat itu TIDAK dikutip dan tidak dikarang.
- Tampilan "lukisan gelap di dalam disc" di screenshot browser tidak dapat dijelaskan dari file CSS/JS yang diunduh terminal (tidak ada gambar atau blend mode di CSS disc) — disc dibangun sebagai lingkaran gelap, sesuai yang terlihat.
- Baris scrolling terpotong sebagaimana terlihat: "HELLO, MY N" terpotong di tepi kanan; "E IS Arjun Mehta Nine AND I" terpotong di kedua tepi; "I INVITE YOU TO" huruf pertamanya sebagian terpotong di tepi kiri.
- Halaman gallery-room-1: tidak ada teks yang terbaca; label kecil di bawah lukisan terlalu kecil untuk dibaca; ruangan muncul setelah sekitar 10 detik dari layar putih kosong.
- Isi menu (tombol lingkaran putih berisi grid titik-titik di tengah atas) tidak tercatat; menu tidak dibuka saat observasi.
- Foto/lukisan asli (seascape pucat, latar marmer hitam, lukisan potret, empat lukisan di ruangan galeri) hanya dideskripsikan; gambar asli tidak tersedia sebagai aset.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Cek silang curl parent: homepage HTTP 200 — "world of painting" 3x, "explore" 2x terkonfirmasi; "Arjun Mehta Nine" 0x (teks judul kanvas/gambar), "HELLO" 0x (teks scroll JS) — browser stands; tidak ada kontaminasi ditemukan.
