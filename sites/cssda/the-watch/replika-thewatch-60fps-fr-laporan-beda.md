# Laporan Beda — Lumen Craft East (lumencrafteast.example)

- **Situs:** https://lumencrafteast.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber perbandingan:** replika-thewatch-60fps-fr-spesifikasi.md (ditulis ulang dari laporan inspeksi batch-19-cssda) vs index.html (build yang sudah ada)
- **Catatan:** spek dan prompt versi sebelumnya mengandung karangan dan sudah ditulis ulang total dari laporan inspeksi. Build TIDAK diubah dalam perbaikan ini — build sudah dibuat dari laporan dan sudah benar. Laporan beda ini membandingkan spek baru vs build yang ada.

## 1. Yang sama persis (cocok dengan spek)

- Semua teks verbatim ada di build: 49/49 string yang dicek (termasuk "A contemporary interpretation of the chronograph...", "Powered by a high-performance automatic calibre...", "The movement regulates the balance wheel for consistent and precise timing.", "Built to maintain steady performance in a variety of conditions.", "A timeless design combining elegance and precision for everyday wear.", "Durable and dynamic, crafted for active lifestyles without compromising style" — tanpa titik akhir, sesuai aslinya).
- Kedua fragmen terpotong tampil persis seperti di laporan, tanpa dilengkapi: "Case & Finishes — Crafted with meticulous attention to detail, the case alternates between polished and satin-brushed..." dan "Dial & Complications — The dial reveals a layered composition with refined textures and carefully balanced subdials. Each e..." — lengkap dengan catatan di build bahwa keduanya terpotong dan jangan dilengkapi.
- Urutan section di build sama dengan spek: loader → hero ("FS60P" + jam + "MODEL" / "146GR" + "Color" / "Silver Steel") → "FS 60P" / "THE TIMELESS AUTOMATIC 60MM WATCH" → "Chronograph" → "Automatic Movement" → "P 0 6 S F P 0 6 S F" → exploded view → "FS 60P" / "THE HIGHLY PRECISE AUTOMATIC MOVEMENT" + "MECHANICAL HEART" → "Self-Winding Movement" → "Reliability" → "Classic Edition" + "Sport Chronograph" → daftar parts "MODEL 146GR" → jam terakit kembali.
- Loader: layar abu-abu pucat, garis lingkaran tipis raksasa dengan busur, teks "Now loading" ("Now" abu-abu, "loading" hitam) — sesuai spek.
- Daftar parts lengkap 10/10 dengan berat yang benar: Dial 01 / 11 Gr, Hands 02 / 1 Gr, Crystal 03 / 12 Gr, Bezel 04 / 16 Gr, Lugs 05 / 18 Gr, Strap 06 / 34 Gr, Buckle 07 / 8 Gr, Crown 08 / 3 Gr, Caseback 09 / 14 Gr, Movement 10 / 29 Gr — berjumlah 146 Gr, cocok dengan "MODEL 146GR".
- Label exploded view lengkap: "Click to explore", "Tourbillon", "Mainplate", "Dial", "Barrel", "Backplate", "Weight", plus "60P" vertikal.
- TIDAK ADA header / nav / footer / copyright / link / tombol beli / harga di build — sesuai aslinya.
- Kontrol "SWAP", "HOLD TO EXPLORE", "SELECT MODEL" dan pemilih warna (Silver Steel / Deep Black / Pure Gold / Rose Gold) TIDAK ditampilkan sebagai kontrol yang terlihat di build — hanya disebut dalam catatan bahwa mereka ada di data halaman tapi tidak pernah tampil (BELUM TERAMATI). Sesuai spek.
- Judul tab build: "FS 60P - The timeless automatic watch by Lumen Craft East" (judul setelah loading). Defect judul awal "meta.title" didokumentasikan di spek, bukan direproduksi sebagai judul tab transien di build (lihat §2.5).
- Verifikasi teknis build: `node --check` lolos; nol kode hex; nol rgba/rgb; font-family hanya sans-serif generik.
- Satu "miss" semu saat pengecekan: "AUTOMATIC CHRONOGRAPH" di dial jam tertulis sebagai `AUTOMATIC<br>CHRONOGRAPH` — dua baris terpisah di dalam dial, tampil benar secara visual; pemeriksa teks yang menghapus tag tanpa spasi membacanya menyatu. Bukan cacat build.

## 2. Perbedaan / penyederhanaan (jujur)

### 2.1 Jam 3D diganti bentuk CSS datar
- Situs asli menampilkan jam 3D sungguhan (model tiga dimensi yang berputar, meledak, dan terakit kembali). Build memakai representasi datar dari bentuk-bentuk CSS: strap persegi, dial lingkaran hitam dengan border silver, subdial moon, tourbillon emas, jendela tanggal "26", jarum, dan teks "AUTOMATIC CHRONOGRAPH".
- Rotasi jam saat scroll di build hanya kemiringan 2D kecil mengikuti scroll (bukan rotasi 3D sungguhan, bukan ledakan parts yang sesungguhnya, bukan perakitan kembali yang sesungguhnya). Gerakan scroll-driven yang kontinu di situs asli diwakili fade/slide-in per section lewat IntersectionObserver di build.
- Ini penyederhanaan yang tidak bisa dihindari dalam satu file HTML tanpa aset eksternal — dicatat di sini, bukan disembunyikan.

### 2.2 Latar gradien diwakili latar section diskrit
- Situs asli: latar memudar secara kontinu dari abu-abu pucat ke hitam lalu kembali ke abu-abu muda mengikuti scroll.
- Build: latar section diskrit (abu-abu muda → hitam di bagian movement → abu-abu muda di akhir). Efek memudarnya tidak kontinu.

### 2.3 Daftar parts ditampilkan sebagai tabel terlihat (penyajian disengaja)
- Di situs asli, tabel daftar parts TIDAK PERNAH terlihat sebagai tabel yang ter-render (hanya ada di data halaman, tampaknya di belakang canvas 3D) — BELUM TERAMATI sebagai tampilan.
- Build menampilkan daftar parts sebagai tabel HTML yang terlihat, DENGAN catatan eksplisit di atasnya: "Daftar parts di bawah ini tercatat dari data halaman. Tabel daftar parts tidak pernah terlihat sebagai tabel yang ter-render di screenshot mana pun (tampaknya berada di belakang canvas 3D) — BELUM TERAMATI sebagai tampilan."
- Ini satu-satunya penyajian yang sengaja menyimpang dari tampilan asli: isi data halaman dibuat terlihat agar terdokumentasi, dengan label jujur bahwa ia tidak pernah terlihat di situs asli. Jangan dibaca sebagai klaim bahwa tabelnya terlihat.

### 2.4 Waktu loader di build adalah pilihan representasi, bukan observasi
- Build menyembunyikan loader setelah timeout tetap 1600ms + fade 0.8s.
- Laporan tidak mencatat durasi loader (durasi "tidak tercatat"). Angka 1600ms/0.8s di build adalah pilihan representasi agar loader terlihat lalu hilang — bukan durasi yang teramati di situs asli.

### 2.5 Defect "meta.title" tidak direproduksi sebagai judul tab transien
- Spek mendokumentasikan judul tab awal yang harfiah "meta.title" sebelum loading selesai.
- Build memakai judul akhir "FS 60P - The timeless automatic watch by Lumen Craft East" sejak awal. Defect-nya dicatat di spek (§1, §7.1, §12) dan di laporan beda ini, tapi tidak ditiru sebagai pergantian judul tab di build.

### 2.6 Kata raksasa tidak bergeser saat scroll
- Di situs asli, kata raksasa ("FS—60P", "THE TIMELESS", "AUTOMATIC", "60P" vertikal) bergeser mengikuti scroll.
- Di build, kata-kata itu tampil sebagai teks statis yang fade-in saat section masuk viewport. Gerakan gesernya tidak direplikasi.

### 2.7 Handler data-dead tanpa elemen data-dead
- Script build berisi handler untuk elemen `[data-dead]`, tapi tidak ada elemen dengan atribut data-dead di build (situs asli tidak punya link sama sekali, jadi tidak ada link mati untuk ditandai). Handler itu tidak berpengaruh apa-apa.

## 3. Yang BELUM TERAMATI (tidak ada di spek, tidak ada di build)

- Kontrol "SWAP" (×4), "HOLD TO EXPLORE", "SELECT MODEL", pemilih warna (Silver Steel / Deep Black / Pure Gold / Rose Gold): ada di data halaman, tidak pernah tampil — BELUM TERAMATI.
- Tabel parts "MODEL 146GR" sebagai tampilan ter-render: BELUM TERAMATI (hanya data halaman).
- Perilaku klik "Click to explore": label tampil, klik TIDAK diuji — BELUM TERAMATI.
- Isi lengkap paragraf "Case & Finishes — ..." dan "Dial & Complications — ...": terpotong di tengah kalimat — BELUM TERAMATI, jangan dilengkapi.
- Durasi / easing semua animasi: tidak tercatat.
- Tablet dan mobile: not verified (hanya desktop yang teramati).

## 4. Ringkasan

- Teks: 49/49 verbatim cocok antara spek dan build (1 miss semu dijelaskan di §1 — `<br>` di dalam dial).
- Angka: 10/10 berat parts cocok, total 146 Gr cocok dengan "MODEL 146GR".
- Struktur: urutan section cocok; tanpa header/nav/footer/harga — cocok.
- Perbedaan nyata: jam 3D → bentuk CSS datar; gerakan scroll-driven kontinu → fade-in per section; latar gradien kontinu → latar section diskrit; tabel parts (tidak pernah ter-render) → ditampilkan sebagai tabel berlabel; waktu loader 1600ms adalah pilihan representasi; defect "meta.title" didokumentasikan, tidak direproduksi; kata raksasa statis, tidak bergeser.
- Tidak ada konten karangan di spek, prompt, maupun build — semua teks berasal dari laporan inspeksi batch 19.
