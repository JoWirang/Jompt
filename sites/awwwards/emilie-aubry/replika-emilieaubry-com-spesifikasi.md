# Spesifikasi Replika 1:1 — Iris Lindholm Lab — https://irislindholmlab.example

Gabungan No. 731 (DPS batch 107, Awwwards; DPS #531). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), tidak bisa scroll (satu layar penuh), hover 2×, halaman kedua /about. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. PENUH. Tidak ada modal cookie.

## 1. Identitas

- Nama situs: Iris Lindholm Lab
- URL: https://irislindholmlab.example
- Jenis: portofolio editor film (film editor portfolio, satu layar penuh).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Header atas: pill navigasi kecil berwarna pucat — "WORK", "ABOUT", "Iris Lindholm Lab · Emi", "PLAY".
- Hero: video/foto full-bleed memenuhi seluruh layar (tidak scroll).
- Daftar proyek di bagian bawah layar, teks putih kecil: 4 proyek bernomor 01–04.
- Layar loading: "LOADING" dengan persentase (terlihat saat load).
- Halaman kedua /about (internal, dibangun sebagai view kedua).
- Urutan halaman: header pill — video hero full-screen — daftar proyek bawah — (view kedua: /about).

## 3. Warna

- Video/foto full-bleed berwarna memenuhi layar; bagian atas pucat di atas gambar; daftar bawah teks putih di atas gambar; pill navigasi pucat.
- described, no hex published — tidak ada kode hex yang dicatat di observasi browser.

## 4. Tipografi

- Teks navigasi dan daftar proyek kecil, sans-serif, putih/pucat di atas gambar.
- described, no font published — tidak ada nama font yang dicatat di observasi browser.

## 5. Layout

- Satu layar penuh tanpa scroll; video hero memenuhi seluruh viewport.
- Navigasi pill kecil di atas; daftar proyek horizontal di bawah.
- Halaman /about: teks bio, daftar CLIENTS, daftar AWARDS, footer kontak.

## 6. Komponen

- Header: "WORK" / "ABOUT" / "Iris Lindholm Lab · Emi" / "PLAY".
- Hero: video full-screen, 3 adegan teramati — pria di kursi kuning di rooftop; wanita di kamar mandi bercermin; adegan jungle.
- Daftar proyek bawah: "01 Calvin Klein — Jeremy Allen White / Directed by Mat+Kat" — "02 The Girl Next Door — Nadia Lee Cohen / Directed by Daniel Sachon" — "03 Nowness — Makai / Directed by Loris Russier" — "04 Spotify — Today's Top Hits / Directed by Warren Fu".
- Layar loading: "LOADING" + persentase.
- /about: "BIO" / "Emi is a French, queer film editor." / "She moved to Paris where she was an Editor at Division before moving to the US. She is a partner & e[terpotong]" / "CLIENTS" / "AWARDS" / footer kontak.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "WORK" / "ABOUT" / "Iris Lindholm Lab · Emi" / "PLAY"
- Daftar proyek: "01 Calvin Klein — Jeremy Allen White / Directed by Mat+Kat" / "02 The Girl Next Door — Nadia Lee Cohen / Directed by Daniel Sachon" / "03 Nowness — Makai / Directed by Loris Russier" / "04 Spotify — Today's Top Hits / Directed by Warren Fu"
- Layar loading: "LOADING" + persentase
- /about: "BIO" / "Emi is a French, queer film editor." / "She moved to Paris where she was an Editor at Division before moving to the US. She is a partner & e[terpotong]" / "CLIENTS" — "Apple", "Meta", "Samsung", "Nike", "Google", "Coca-Cola", "Disney", "Calvin Klein", "McDonald's", "Puma", "Adidas", "KFC", "Spotify", "Chanel", "American Express", "YSL", "Pinterest", "Remy Martin", "Dolce & Gabbana", "Uber", "Smartwater", "Lyft", "Rihanna", "Cardi B", "Megan Thee Stallion", "Selena Gomez", "Drake", "Post Malone" / "AWARDS" — "CANNES", "D&AD", "MTV", "CLIO", "SHARKS", "WEBBYS", "TELLYS", "CICLOPE", "AICP", "EMMYS", "THE ONE SHOW", "UKMVA" / Footer: "hello@irislindholmlab.example", "hello@irislindholmlab.example", "IG: @irislindholmlab", "© 2026 Iris Lindholm Lab · EMI"

## 8. Animasi

- Video hero auto-advancing: 3 adegan berganti otomatis (pria kursi kuning rooftop → wanita kamar mandi cermin → jungle) — Terverifikasi.
- Layar "LOADING" %: persentase naik saat load — BELUM (loading indicator).
- Hover "WORK" / "CONTACT": tidak ada perubahan terlihat di screenshot (pill dan teks tidak berubah) — BELUM.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load/waktu | Video hero full-screen | Auto-advancing showcase — slide 1, pria di kursi kuning di rooftop; slide 2, wanita di kamar mandi bercermin; slide 3, adegan jungle | Terverifikasi | tidak tercatat | TIDAK ADA FILL terminal (Splide; interval autoplay ada di bundle JS eksternal, di luar cakupan inspeksi terminal). Stand-in §11: siklus 12 detik |
| 2 | Page load | Layar "LOADING" persentase | Persentase naik | BELUM | tidak tercatat | Loading indicator; TIDAK ADA FILL terminal (mekanisme terpetakan, durasi total tidak tercatat) |
| 3 | Hover | "WORK" / "CONTACT" | Tidak ada perubahan warna/gerak yang terlihat | BELUM | tidak tercatat | Terminal-only, jangan isi §8A |

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- /about — https://irislindholmlab.example
- "BIO" / "Emi is a French, queer film editor." / "She moved to Paris where she was an Editor at Division before moving to the US. She is a partner & e[terpotong]" / "CLIENTS" (29 nama, lihat §7) / "AWARDS" (12 nama, lihat §7) / footer "hello@irislindholmlab.example", "hello@irislindholmlab.example", "IG: @irislindholmlab", "© 2026 Iris Lindholm Lab · EMI".
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "ABOUT" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero (§8A baris 1, Terverifikasi): durasi siklus tidak terukur di observasi maupun terminal (interval autoplay Splide ada di bundle JS eksternal, di luar cakupan). Stand-in: showcase video siklus **12 detik** (preseden 610) — build mengganti 3 adegan teramati tiap 4 detik dalam siklus 12 detik. Markup Splide asli punya 4 slide `<li class="splide__slide">`; hanya 3 adegan yang teramati di screenshot, adegan ke-4 tidak teramati dan tidak dibangun.
- Layar "LOADING" % (§8A baris 2, BELUM): TIDAK dibangun (preseden 606/608/616 — layar loading tidak dibangun).
- Hover "WORK" / "CONTACT" (§8A baris 3, BELUM): tidak ada perubahan terlihat — build tanpa efek hover yang mencolok.
- Satu layar penuh, tidak scroll — build homepage setinggi viewport tanpa scroll.
- Tidak ada modal cookie di situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Layar "LOADING" % — terlihat saat load, TIDAK dibangun (preseden 606/608/616).
- "She is a partner & e[terpotong]" — ditampilkan terpotong, JANGAN dilengkapi.
- Adegan ke-4 slider Splide — tidak teramati di screenshot — tidak dibangun.
- Gambar/video asli hero — tidak ada aset; dibangun sebagai placeholder video berlabel.
- Tidak ada modal cookie di situs ini.
