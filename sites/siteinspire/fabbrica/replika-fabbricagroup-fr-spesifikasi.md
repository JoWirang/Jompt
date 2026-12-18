# Spesifikasi Replika 1:1 — Fieldnote Guild Systems — https://fieldnoteguildsystems.example

Gabungan No. 459 (DPS #259, batch 52, SiteInspire). Diobservasi live 28 Nov 2026 (batch 52, ~00:53–01:03 +03, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Belmonte). Tidak ada form yang diisi, tidak ada login. Cookie box Prancis terlihat dan dibiarkan apa adanya (tidak diklik).

## 1. Identitas

- Nama situs: Fieldnote Guild Systems
- URL: https://fieldnoteguildsystems.example
- Jenis: situs grup restoran Italia (Prancis), satu homepage + halaman kedua Belmonte.
- Bahasa: Prancis (nama restoran dan label) + Italia ("Bello. & Buono.", "Cosa si mangia", "Noi", "La Storia").
- Tidak ada login gate; cookie box Prancis terlihat setelah halaman ter-render (lihat bagian 12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hitam, krem/putih, merah (label kecil merah dan banquette kulit merah), dengan foto interior dan makanan hangat.
- Serif elegan besar untuk "Bello. & Buono." dan nama restoran; huruf monospace/typewriter kecil untuk judul footer dan label.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: hamburger di kiri atas, ikon sosial di kanan atas.
- Tombol hamburger "Menu" dan ikon sosial; hover pada menu dan logo tidak menghasilkan perubahan yang terlihat selama halaman masih hitam.
- Tautan restoran/footer: "Belmonte", "Terrasse", "Saint-Orvel", "Courvane", "Cosa si mangia", "Noi".

## 4. Hero

- Setelah layar hitam panjang, hero ter-render sebagai gambar terbagi dua: kiri interior restoran bata dengan banquette kulit merah; kanan meja beton dengan piring burrata, pesto, dan tomat.
- Serif putih di tengah: "Fieldnote Guild Systems" di atas dan "Bello. & Buono." di tengah.
- Pada load pertama dan momen awal load kedua, tidak ada teks sama sekali yang terlihat — tangkapan layar sepenuhnya hitam.

## 5. Isi homepage

### 5.1 "RESTAURANTS"

- Bagian hitam "RESTAURANTS" dengan serif putih raksasa "Belmonte" di tengah.
- Daftar entri restoran dengan foto: "Terrasse", "Saint-Orvel".
- "EN LIVRAISON UNIQUEMENT" — "Courvane".
- "LA STORIA" — "Cosa si mangia", "Noi".

## 6. Footer (hitam)

- Monogram "F" krem di kiri.
- Kolom "RESTAURANTS": "Belmonte", "Terrasse", "Saint-Orvel".
- Kolom "EN LIVRAISON UNIQUEMENT": "Courvane".
- Kolom "LA STORIA": "Cosa si mangia", "Noi".
- Baris bawah: "Mentions légales - Liste des allergènes" dan "Crédits" (sebagian tertutup cookie box).
- Pada satu tangkapan footer, "Terrasse" terpotong di atas: "Terrasse [terpotong]" pada posisi itu (terlihat penuh di tempat lain).

## 7. Halaman kedua — Belmonte (https://fieldnoteguildsystems.example)

- Judul halaman: "Fieldnote Guild Systems - Belmonte".
- Tangkapan pertama sepenuhnya putih/kosong; lalu layar hitam dengan tangan garis-putih kecil di tengah; lalu ter-reveal: panel kiri hitam dengan gambar garis putih basilika bukit dan "Belmonte" miring, kanan foto pelayan memegang dua pizza (tomat/mozzarella/rocket dan margherita).
- Header "Fieldnote Guild Systems", hamburger, ikon sosial.
- Cookie box yang sama ada di kanan bawah, tidak diklik.
- Bagian bawah halaman tidak teramati.

## 8. Animasi

- Intro hitam panjang / preloader: seluruh homepage hitam, lalu konten memudar/muncul; pemicu: load.
- Transisi halaman Belmonte: layar hitam dengan hanya tangan garis-putih kecil di tengah, lalu halaman ter-reveal; pemicu: navigasi/load.
- Tidak ada gerakan lain yang terukur dari tangkapan layar; semua durasi lain "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Black intro/preloader → reveal | Load, homepage | Terverifikasi | 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) |
| 2 | Transisi halaman Belmonte (layar hitam + tangan garis putih, lalu reveal) | Navigasi/load, halaman Belmonte | Terverifikasi | tidak tercatat |
| 3 | Lain (gerakan lain) | Halaman | BELUM (tidak ada gerakan lain yang terukur dari tangkapan layar) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: layar hitam panjang — hero gambar terbagi ("Fieldnote Guild Systems" / "Bello. & Buono.") — bagian hitam "RESTAURANTS" ("Belmonte" raksasa, "Terrasse", "Saint-Orvel") — footer hitam ("F" + tiga kolom + "Mentions légales - Liste des allergènes" / "Crédits"). Halaman kedua Belmonte: layar putih/kosong — layar hitam + tangan garis-putih — panel hitam basilika bukit + "Belmonte" miring / foto pelayan dengan dua pizza.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto interior bata/banquette merah, foto meja burrata, foto entri restoran, dan foto pelayan dengan pizza diganti placeholder berlabel (bukan gambar asli).
- Durasi layar hitam intro di build adalah placeholder implementasi (asli "panjang" tetapi tidak terukur sebagai satu angka); reveal memakai 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) sesuai INSPEKSI TERMINAL di prompt.
- Transisi halaman Belmonte di build: layar hitam + tangan garis-putih (statis), lalu reveal; durasi transisi "tidak tercatat".
- Terminal mencatat keyframes `hand 2s infinite cubic-bezier(0.455, 0.03, 0.515, 0.955)` untuk tangan garis-putih, tetapi browser tidak memverifikasi tangan itu bergerak (hanya terlihat statis di tangkapan layar) — kontradiksi ini dicatat dua arah; build menampilkan tangan statis dan §8A tetap "tidak tercatat" untuk transisi ini.
- Isi menu hamburger tidak teramati (hover tidak menghasilkan perubahan saat halaman masih hitam) — tombol hamburger ditampilkan tanpa isi menu yang dikarang.
- Bagian bawah halaman Belmonte tidak teramati; tidak dibangun.
- Cookie box Prancis tidak dibangun (hanya di bagian 12).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie box hitam di kanan bawah, muncul setelah homepage ter-render (dan lagi di halaman Belmonte), dalam bahasa Prancis, tidak diklik:
  - "Nous utilisons des cookies pour vous offrir la meilleure expérience possible et améliorer notre site. Afin de rendre votre navigation plus agréable, nous mémorisons également certaines de vos préférences."
  - "J'accepte", "Je refuse", "Changer mes préférences".
  - Cookie box menutupi area footer "Crédits".
- Homepage ter-render sebagai layar hitam sepenuhnya — tanpa teks, logo, atau gambar — pada load pertama, setelah scroll, di bawah (End), dan lagi di awal load kedua; baru ter-render setelah reload plus hover/waktu berlalu. Reload sendiri lambat (deadline tercapai). Keadaan hitam panjang yang sama terjadi di halaman kedua.
- Pada satu tangkapan footer, "Terrasse" terpotong di atas ("Terrasse [terpotong]"); terlihat penuh di tempat lain.
- Bagian bawah halaman Belmonte tidak teramati; tidak dibangun.
- Tidak ada harga yang terlihat di situs ini.
