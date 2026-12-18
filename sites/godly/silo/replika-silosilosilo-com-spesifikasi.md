# Spesifikasi Replika — Harbor Craft East (harborcrafteast.example)

## 1. Identitas Situs

- Nama situs: Harbor Craft East
- URL: https://harborcrafteast.example
- Judul halaman: "Harbor Craft East"
- Jenis: situs produk (wadah tumpuk silinder) dengan configurator harga, homepage adalah seluruh situs seperti teramati
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (browser Environment 1, homepage dimuat 2x, scroll, hover 2x)
- Nomor gabungan: 330 (DPS batch 26, Godly)

## 2. Struktur Halaman

- Video/foto hero layar penuh: tangan memegang wadah tumpuk silinder perak, dengan logo persegi putih kecil "S" di tengah atas.
- Di bawah hero: configurator tiga kolom di latar putih (ALUMINUM, BRASS, TITANIUM), dengan bar bawah sticky abu-abu gelap.
- Tidak ada teks footer, menu navigasi, dan cookie banner yang terlihat.
- Tidak ada halaman kedua terpisah di situs ini; homepage adalah seluruh situs seperti teramati.

## 3. Warna

- Described, no hex published.
- Latar putih; perak/aluminium, emas/kuningan, dan abu-abu titanium gelap; teks hitam dalam sans-serif tipis ringan; bar checkout abu-abu gelap dengan teks putih.

## 4. Tipografi

- Described, no font names published.
- Huruf sans-serif tipis ringan; ukuran besar untuk nama material, ukuran kecil untuk harga per potongan.

## 5. Teks dan Konten (Verbatim)

- Hero: tidak ada teks headline yang terlihat; hanya logo mark "S".
- Configurator:
  - "ALUMINUM", "6061-T6"
  - "LID $9", "15 MM $19", "30 MM $29", "60 MM $39", "90 MM $49", "STACK", "$100"
  - "INSERTS", "30mm Aluminum Insert 30 MM $19", "60mm Aluminum Insert 60 MM $19"
  - "BRASS", "C360"
  - "LID $29", "15 MM $59", "30 MM $89", "60 MM $119", "90 MM $149", "STACK", "$299"
  - "TITANIUM", "WAITLIST"
  - "LID 15 MM 30 MM 60 MM 90 MM STACK $1,000 WAITLIST"
  - "INSERTS", "15mm Titanium Insert 15 MM $19"
  - "$0 CHECKOUT CLICK A PIECE TO ADD IT", "CLICK THE STACK TO ADD IT", "CLICK A PIECE TO ADD IT", "$0", "CHECKOUT"
- Tidak ada teks footer yang terlihat.

## 6. Tombol, Tautan, dan Menu

- Satu-satunya tautan di homepage: "$0 CHECKOUT CLICK A PIECE TO ADD IT".
- Tiap potongan stack dan insert adalah elemen configurator yang bisa diklik (ALUMINUM, BRASS, TITANIUM, beserta INSERTS).
- Tidak ada menu terpisah, footer, atau tautan halaman kedua.
- Tidak ada cookie banner yang terlihat; tidak ada yang ditambahkan ke cart dan tidak ada checkout yang dimulai saat observasi.

## 7. Gambar dan Media

- Hero adalah video (tangan merakit stack perak); frame berubah antar load/pengamatan.
- Tidak ada video situs yang direplika sebagai aset; build memakai placeholder diam (blok abu-abu netral dengan logo mark "S") untuk area hero.
- Tidak ada gambar produk lain yang direplika sebagai aset; potongan configurator direplika sebagai elemen teks/tombol.
- Tidak ada audio yang teramati; build tidak mengandung audio.

## 8. Animasi

### 8A. Tabel Per-Animasi

| No. | Animasi | Pemicu | Status | Durasi / Easing |
|---|---|---|---|---|
| 1 | Video hero diputar saat load dan loop: frame berubah antar load/pengamatan (tangan memegang stack perak, lalu tangan menaruh tutup di atas stack) | Load | Terverifikasi | tidak tercatat |
| 2 | Section configurator muncul saat scroll | Scroll | BELUM TERAMATI | tidak tercatat |
| 3 | Hover "LID $9" (Aluminium) | Hover, 2x | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 2 (No. 2 dan No. 3).

Catatan §8A: durasi loop video hero tidak tercatat — tidak ada panjang loop yang terukur dari tangkapan dan tidak ada nilai di CSS. Nama file poster video menyebut "20SEC" (petunjuk panjang video sekitar 20 detik) — itu BUKAN nilai terukur dan TIDAK dipakai sebagai durasi (lihat section INSPEKSI TERMINAL di prompt). Baris No. 2: tidak ada gerakan fade/slide yang terukur secara visual saat scroll. Baris No. 3: tidak ada highlight, tooltip, pembesaran, atau gerakan terlihat saat hover.

## 9. Interaksi dan Perilaku

- Video hero diputar saat load dan loop.
- Klik "$0 CHECKOUT" dengan $0 / tanpa tambahan tidak bernavigasi dan URL tetap https://harborcrafteast.example — dicatat sebagai inert pada $0.
- Tiap potongan stack dan insert adalah elemen configurator yang bisa diklik; perilaku klik (menambah ke cart) tidak dijalankan saat observasi, jadi di build klik pada potongan hanya menampilkan keadaan terpilih (outline) dan tidak mengubah total atau bernavigasi.
- Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima.

## 10. Responsif

- Tidak terverifikasi: hanya ukuran desktop yang diobservasi.
- Nilai breakpoint CSS terukur ada di section INSPEKSI TERMINAL di prompt (bukan hasil observasi browser).

## 11. Batasan dan Catatan Build

- Hero video direplika sebagai placeholder diam (blok abu-abu netral dengan logo mark "S" di tengah atas) karena tidak ada aset video; dicatat juga di laporan-beda.
- Bar bawah sticky direplika persis seperti teramati: "$0 CHECKOUT CLICK A PIECE TO ADD IT" — inert, tidak bernavigasi, total tetap "$0" karena perilaku tambah-ke-cart tidak terverifikasi saat observasi.
- Klik potongan configurator hanya menandai potongan sebagai terpilih (outline); tidak ada total yang dihitung dan tidak ada navigasi — perilaku ini didokumentasikan, bukan dikarang sebagai perilaku situs yang terverifikasi.
- Teks kapital di build ditulis literal huruf besar, bukan dengan CSS text-transform.
- Build tidak mengandung audio.

## 12. Yang Tidak Terverifikasi / Page-Data Only

- Durasi loop video hero: tidak tercatat (nama file poster "20SEC" hanya petunjuk, bukan pengukuran).
- Durasi interaksi configurator (klik potongan stack/insert): SiteBuilder IX2 via JS, tidak ada nilai CSS — tidak tercatat.
- Durasi reveal section saat scroll: tidak ada nilai CSS — tidak tercatat.
- Durasi hover potongan "LID $9": tidak ada nilai CSS untuk potongan itu (hanya transisi tombol umum 0.45s) — tidak tercatat.
- Tidak ada halaman kedua: satu-satunya kandidat adalah CHECKOUT via tautan "$0 CHECKOUT", yang inert pada $0.
- Tidak ada teks lain yang hanya berasal dari page data yang dimasukkan ke build; seluruh teks build berasal dari teks yang terlihat di layar.
