# Spesifikasi Replika 1:1 — Alder Systems (aldersystems.example)

- **URL:** https://aldersystems.example
- **JENIS SITUS:** WebGL experience / dokumenter interaktif Selene 11
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Alder Systems
- URL: https://aldersystems.example
- Jenis situs: WebGL experience / dokumenter interaktif Selene 11
- Tanggal observasi: 27 Nov 2026
- Page title homepage: tidak tercatat di laporan inspeksi.
- Page title halaman kedua: "21 Hours on the Alder Systems".

## 2. PETA SITUS

- Banyak halaman (navigasi lewat scroll + klik).
- Halaman utama: homepage (https://aldersystems.example)
- Halaman kedua: overview map (https://aldersystems.example) — dicapai dengan scroll ke bawah dari hero.
- Halaman ketiga: story panorama (https://aldersystems.example) — dicapai dengan klik "PANORAMA 1" di peta overview.
- Tautan menu lain (tiga ikon bulat kiri atas dan "MENU" kanan atas): BELUM TERAMATI (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: hitam pekat (starfield), permukaan bulan abu-abu pucat dan putih.
- Aksen: garis dan bracket tipis warna emas.
- Teks: putih dan abu-abu pucat; label kecil monospace huruf kapital.
- Hero: "Alder Systems" perak-putih raksasa (serif).
- Peta overview: regolith abu-abu fotografis dengan label putih dan timeline emas tipis.

## 4. TIPOGRAFI

(described, no hex published — tidak ada nama font yang dipublikasikan)

- Hero "Alder Systems": serif raksasa, perak-putih.
- Label peta dan timeline: monospace kecil, huruf kapital semua.
- Subteks hero dan teks badan: sans-serif kecil, putih.
- Teks kapital ditulis literal huruf besar di HTML — JANGAN pakai CSS text-transform.

## 5. LAYOUT UMUM

- Full-screen hero hitam dengan starfield; bracket emas tipis membingkai viewport di keempat sudut.
- Kiri atas: tiga tombol ikon bulat kecil (menu, sound/waves, play). Kanan atas: "MENU" huruf kapital kecil.
- Hero: "21 HOURS ON THE" di atas "Alder Systems" raksasa; subteks di bawah; kiri "MISSION Selene 11", kanan "YEAR 1969"; tombol "SCROLL TO LAND" di tengah-bawah; di bawahnya "BEST EXPERIENCED WITH SOUND".
- Scroll ke bawah: transisi landing ke peta overview (permukaan bulan yang bisa di-drag) dengan timeline "0HR"–"21HR" di bawah.
- Peta overview: label-label putih tersebar di permukaan abu-abu; filmstrip thumbnail panorama di bawah pada halaman story.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://aldersystems.example)

1. Loader (layar hitam + ikon lander + ring progres melingkar).
2. Hero: "21 HOURS ON THE" / "Alder Systems", subteks, "MISSION Selene 11", "YEAR 1969", "SCROLL TO LAND", "BEST EXPERIENCED WITH SOUND", bracket emas.

### Overview (https://aldersystems.example)

1. Peta permukaan bulan yang bisa di-drag, dengan label-label (lihat §7.3).
2. Timeline bawah: "0HR" sampai "21HR" dengan handle yang bisa di-drag.

### Story panorama (https://aldersystems.example)

1. Panorama lebar permukaan bulan dalam strip (kaki lander "NORTHMERE", tas putih, jejak kaki, kawah).
2. Filmstrip thumbnail panorama kecil di bawah.

## 7. PER SECTION

### 7.1 Loader (load 2×)

- Kedua load: layar hitam polos dengan ikon garis putih kecil berbentuk lunar-lander di tengah, tanpa teks, tanpa persentase, tanpa progress bar.
- Kemudian muncul ring progres melingkar putih tipis di sekitar ikon, maju sangat pelan.
- Homepage baru terlihat setelah kira-kira 13 menit dengan tab dibiarkan terbuka di latar belakang selagi situs lain diobservasi; load kedua tidak lebih cepat dari yang pertama.
- Ini dicatat sebagai kegagalan loading di sesi browser ini yang akhirnya teratasi, BUKAN blokir bot — tidak ada blokir, captcha, atau layar login di titik mana pun.
- Build TIDAK BOLEH meniru loader 13 menit — percepat wajar (lihat laporan beda).

### 7.2 Homepage — teks verbatim (urut atas ke bawah)

- "MENU" (kanan atas, huruf kapital kecil).
- "21 HOURS ON THE" (di atas "Alder Systems" raksasa).
- "Alder Systems".
- "Navigate the lunar surface and explore the 21 hours that defined humanity's first lunar landing."
- "MISSION Selene 11" (kiri).
- "YEAR 1969" (kanan).
- "SCROLL TO LAND" (tombol tengah-bawah).
- "BEST EXPERIENCED WITH SOUND".
- Bracket emas tipis membingkai viewport.

### 7.3 Overview — teks verbatim

- Label di peta, verbatim: "LUNAR MODULE", "DOUBLE CRATER" (terpotong sebagian di tepi bawah, dicatat sampai titik potong), "GALLERY 01", "GALLERY 02", "GALLERY 03", "GALLERY 04", "GALLERY 05", "GALLERY 06", "GALLERY 07", "PANORAMA 1", "PANORAMA 2", "PANORAMA 3", "PANORAMA 4", "PANORAMA 5", "LUNAR SEISMOLOGY", "PRESIDENT CALL", "PLAQUE READING", "FLAG INSTALLMENT", "ONE SMALL STEP", "RANGING", "SOLAR WIND CAPTURE", "SOIL ANALYSIS", "DUST ANALYSIS", "LUNAR SEISMOLOGY AUDIO 5", "PRESIDENT CALL PRESIDENT CALL", "PLAQUE READING PLAQUE READING", "FLAG INSTALLMENT FLAG INSTALLMENT", "ONE SMALL STEP ONE SMALL STEP", "RANGING AUDIO 1", "SOLAR WIND CAPTURE AUDIO 2", "SOIL ANALYSIS AUDIO 3", "DUST ANALYSIS AUDIO 4".
- Timeline bawah: "0HR" sampai "21HR", dengan marka jam di antaranya dan handle yang bisa di-drag.
- Beberapa label peta terlihat di tengah efek scramble, menampilkan karakter acak seperti "PA^!" dan "P^®" sebagai pengganti huruf — itu efek scramble teks yang sedang berjalan, BUKAN teks final (jangan dikutip sebagai teks final).

### 7.4 Halaman story panorama — teks verbatim

- "TAP TO CONNECT IMAGES".
- "DRAG TO PAN".
- "PANORAMA 1".
- "LUNAR SEISMOLOGY".
- "AUDIO 5".
- "PRESIDENT CALL".
- "GALLERY 02".
- "PANORAMA 2".
- "0HR".
- "21HR".
- "21 Hours on the Alder Systems".
- Panorama: kaki lander bertanda "NORTHMERE", tas putih di regolith, jejak kaki dan kawah; filmstrip thumbnail panorama kecil di sepanjang bawah.

### 7.5 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)

- Beberapa label terduplikasi verbatim, misalnya "PRESIDENT CALL PRESIDENT CALL" dan "ONE SMALL STEP ONE SMALL STEP", sementara label lain muncul sekali.
- Hero menyebut pengalaman mencakup "the 21 hours" dan timeline berjalan "0HR" sampai "21HR", tetapi overview hanya mendaftar 7 galeri, 5 panorama, dan 5 audio tanpa 21 pemberhentian bernomor.

## 8. KOMPONEN & INTERAKSI

- Loader: layar hitam + ikon lander garis putih + ring progres melingkar putih tipis yang maju sangat pelan.
- Hero: "Alder Systems" + subteks fade-in setelah loading selesai; busur permukaan bulan naik di bawah hero.
- "SCROLL TO LAND": scroll memicu transisi landing ke peta overview.
- Peta overview: permukaan bulan bisa di-drag; label scramble huruf demi huruf saat muncul; timeline "0HR"–"21HR" dengan handle yang bergerak ikut scroll.
- Klik "PANORAMA 1" di peta membuka halaman story panorama.
- Tiga ikon bulat kiri atas (menu, sound/waves, play) dan "MENU" kanan atas: BELUM TERAMATI (tidak diklik).

### 8A. Tabel per-animasi

| No. | Animasi | Pemicu | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Ring loading melingkar pelan di sekitar ikon lander | Load — loader | Terverifikasi | tidak tercatat |
| 2 | Hero "Alder Systems" + subteks fade-in setelah loading selesai | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Busur permukaan bulan naik di bawah hero | Load — hero | Terverifikasi | tidak tercatat |
| 4 | Transisi landing saat scroll ke peta overview | Scroll — hero | Terverifikasi | tidak tercatat |
| 5 | Label peta scramble huruf demi huruf saat muncul | Scroll — overview | Terverifikasi | tidak tercatat |
| 6 | Handle timeline bergerak ikut scroll | Scroll — overview | Terverifikasi | tidak tercatat |
| 7 | Suara (tombol sound tidak diklik) | Klik tombol sound | BELUM TERAMATI | tidak tercatat |
| 8 | Efek hover pada label peta | Hover — overview | BELUM TERAMATI | tidak tercatat |
| 9 | Klik tombol MENU / ikon kiri atas | Klik — header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Load: layar hitam + ikon lander + ring progres melingkar (sangat lambat di situs asli, ~13 menit di sesi ini).
2. Hero muncul: "21 HOURS ON THE" / "Alder Systems" fade-in, busur bulan naik.
3. Scroll (atau klik "SCROLL TO LAND"): transisi landing ke peta overview.
4. Di overview: drag peta, label scramble saat muncul, handle timeline bergerak ikut scroll.
5. Klik "PANORAMA 1": halaman story panorama terbuka ("TAP TO CONNECT IMAGES", "DRAG TO PAN").

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.

## 11. YANG TIDAK ADA

- Tidak ada loader teks/persentase (hanya ikon + ring melingkar).
- Tidak ada login, captcha, atau layar blokir.
- Tidak ada 21 pemberhentian bernomor di overview (hanya 7 galeri, 5 panorama, 5 audio).
- Tidak ada form, tidak ada footer yang teramati.

## 12. YANG BELUM PASTI

- Judul tab homepage: tidak tercatat di laporan inspeksi.
- Suara: tombol sound tidak diklik — perilaku dan isi audio BELUM TERAMATI.
- Klik "MENU" dan tiga ikon kiri atas: BELUM TERAMATI (tidak diklik).
- Hover pada label peta: BELUM TERAMATI.
- Durasi persis tiap animasi: tidak tercatat (laporan menulis "not recorded").
- Waktu loading ~13 menit adalah fakta sesi browser ini (tab dibiarkan di latar belakang); load kedua tidak lebih cepat. Bukan blokir bot.
- Karakter acak "PA^!" dan "P^®" adalah efek scramble di tengah jalan, bukan teks final.
