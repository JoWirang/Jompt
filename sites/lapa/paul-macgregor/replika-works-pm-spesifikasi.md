# Spesifikasi Replika 1:1 — Forma Studio Craft (formastudiocraft.example)

- Nomor gabungan: 425 (DPS-500 #225)
- Sumber: Lapa
- Jenis: Portofolio personal seorang desainer berbasis UK ("Works — Forma Studio Craft").
- URL: https://formastudiocraft.example
- Diobservasi live: 27 November 2026 (batch 45, 19:11–19:31 UTC / 22:11–22:31 Asia/Riyadh). Homepage dimuat 2× (load awal + reload), di-scroll dari atas ke bawah dan kembali, hover 2× pada elemen kunci, satu halaman kedua dibuka (About — https://formastudiocraft.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie yang diterima atau ditutup.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Forma Studio Craft
- Deskripsi: portofolio personal yang sangat minimal; homepage berupa satu kolom panjang berisi foto-foto proyek yang sangat besar, hampir tanpa teks di antaranya.
- Bahasa tampilan: Inggris.
- Judul halaman: "Works — Forma Studio Craft" (dari `<title>` yang terkonfirmasi di terminal; judul ini tidak dikutip dalam laporan observasi).

## 2. Peta Situs

- Homepage: https://formastudiocraft.example
- Halaman kedua yang dibuka: About — https://formastudiocraft.example
- Navigasi: "Works" (kiri), "Index / About" (kanan).

## 3. Header & Navigasi

- Top bar: "Works" di kiri; "Index" dan "About" di kanan.
- Hover (masing-masing 2×): hover "About" memunculkan garis bawah; hover "Index" tidak menunjukkan perubahan yang jelas.

## 4. Hero

- Tidak ada hero teks di homepage. Viewport pertama menampilkan kolom putih kosong yang besar di kiri (teks intro dan gambar pertama sedang dimuat) dan foto-foto proyek besar.
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" ada di teks halaman menurut laporan, tetapi TIDAK terlihat di tangkapan layar atas (tampaknya berada di luar viewport pertama / di luar layar). Baris ini TIDAK dibangun di homepage — baris ini milik halaman About (lihat §11 dan §6).

## 5. Bagian Homepage

- Homepage adalah satu kolom panjang berisi foto-foto proyek yang sangat besar, satu demi satu, hampir tanpa teks di antaranya: sebuah potret hitam-putih, sebuah foto "Polaroid", sebuah foto billboard Linear, sebuah foto mobil, sebuah foto Tumblr, dan seterusnya.
- Judul proyek homepage BUKAN teks halaman (judul-judul itu ada di dalam foto, sebagian besar tidak terbaca) — tidak ada satu pun judul proyek yang dikarang (lihat §12).
- Teks yang terlihat DI DALAM foto proyek (verbatim, hanya yang terbaca):
  - "Polaroid"
  - "Catherine Losing 01 28"
  - "Fix bugs. Ship code. Zero issues."
  - "Linear"
  - "API auth error" (di dalam layar yang difoto)
  - "Tumblr"
  - "We Are"
  - "S E [terpotong]" — sisa teks di dalam foto tidak terbaca dan tidak dikutip.
- Tidak ada harga, jumlah, atau nama proyek lain yang terlihat selain yang di atas.
- Tombol lingkaran hitam (panah, tanpa label) yang menempel di kanan bawah; panahnya berubah dari mengarah ke bawah menjadi mengarah ke atas setelah scroll.

## 6. About (Halaman Kedua)

- URL: https://formastudiocraft.example
- Layout: top bar yang sama, lalu layout dua kolom — kolom kiri putih kosong yang sempit dan kolom kanan lebar berisi bagian-bagian teks polos.
- Teks terlihat, verbatim:
  - "Works", "Index", "About"
  - "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies"
  - "Clients"
  - "Airbnb, Banked, Citi, DeepMind, F37, Google, Linear, Microsoft, SuperHi, Tumblr, Twitter."
  - "Studios"
  - "Design Studio, Eight Inc, Koto, Nomad, R/GA."
  - "Books"
  - "Counterprint – Abstract Logos"
  - "Counterprint – Nature Logos"
  - "Gestalten – Dataflow"
  - "Laurence King – Numbers in Design"
  - "Visuelle – Edition 3"
  - "Shows"
  - "Aram Gallery – Unread Messages"
  - "Kemistry – US Election"
  - "Featured"
  - "Apple, Awwwards, BBC, Computer Arts, Design Week, Dezeen, Form Fifty Five, Hover States, It's Nice That, Offscreen, Site Inspire, The Guardian, US Senate, Visuelle, Wired."
  - "Contact"
  - "hello@formastudiocraft.example"
  - "Follow"
  - "Instagram, Savee, Threads, Twitter."
  - "Products"
  - "Easings, OnSite, RollCall."
- Animasi: tidak ada yang teramati di halaman About selain panah tombol scroll yang sama; durasi tidak tercatat.

## 7. Footer

- TIDAK ada teks footer yang terlihat di homepage — footer tidak dibangun (lihat §12). Halaman About juga tidak menampilkan footer dalam laporan.

## 8. Animasi & Interaksi

- Scroll / lazy loading: setiap foto proyek besar muncul/fade in saat masuk viewport; foto-foto di bawah halaman muncul saat di-scroll ke arahnya (lazy loading); durasi tidak tercatat.
- Scroll: tombol lingkaran hitam di kanan bawah — panahnya berubah dari mengarah ke bawah menjadi mengarah ke atas saat scroll; ini ganti ikon, tanpa gerakan terukur; durasi tidak tercatat.
- Hover (masing-masing 2×): "About" memunculkan garis bawah; "Index" tidak menunjukkan perubahan yang jelas; perubahan instan, tanpa gerakan terukur; durasi tidak tercatat.
- Load: kedua load instan — halaman putih, navigasi, dan foto-foto pertama muncul segera pada load awal maupun reload, tanpa preloader atau layar kosong.
- Tidak ada animasi looping, berurutan, atau mikro yang teramati selain yang di atas.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Scroll: foto proyek besar muncul/fade saat masuk viewport (lazy loading) | Scroll, tiap foto proyek | TERVERIFIKASI | tidak tercatat |
| 2 | Scroll: tombol bulat hitam kanan bawah — panah berubah bawah→atas saat scroll (ganti ikon, tanpa gerakan terukur) | Scroll ke bawah lalu ke atas, tombol kanan bawah | BELUM TERAMATI (ganti ikon, tanpa gerakan terukur) | tidak tercatat |
| 3 | Hover "About": garis bawah muncul; "Index": tidak ada perubahan jelas (perubahan instan, tanpa gerakan terukur) | Hover 2×, navigasi | BELUM TERAMATI (perubahan instan, tanpa gerakan terukur) | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 2.

## 9. Warna & Tipografi

- Latar putih polos; teks hitam; foto hitam-putih dan foto berwarna penuh; tombol scroll lingkaran hitam di kanan bawah.
- Sans-serif bersih berbobot regular untuk navigasi dan baris intro; teks di dalam foto adalah bagian dari gambar.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — About

- URL: https://formastudiocraft.example (lihat §6 untuk seluruh teks).
- Animasi di sana: tidak ada yang teramati selain panah tombol scroll yang sama.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" dibangun HANYA di tampilan About, BUKAN di homepage. Alasannya (terkonfirmasi terminal): string itu TIDAK ADA di kode homepage (`home.html`, `js/works.js`, `js/views/index.js`) — string itu ada di `js/views/about.js` (view halaman About). Laporan sendiri mencatat baris itu "tidak terlihat di screenshot atas" dan "tampaknya di luar viewport pertama". Di homepage baris itu hanya dicatat §12.
- Judul proyek homepage BUKAN teks halaman — hanya teks yang ada di dalam foto yang dibangun, dan hanya yang terbaca ("Polaroid", "Catherine Losing 01 28", "Fix bugs. Ship code. Zero issues.", "Linear", "API auth error", "Tumblr", "We Are", "S E [terpotong]"). Sisa teks di dalam foto yang tidak terbaca tidak dikarang.
- Foto-foto proyek di build berupa placeholder netral (blok abu-abu) tanpa foto asli; homepage asli me-render 39 section gambar (terkonfirmasi di `js/views/index.js`), sedangkan build menampilkan kolom perwakilan berisi 7 placeholder foto — jumlah placeholder bukan klaim jumlah proyek asli.
- Tombol scroll di build: lingkaran hitam tetap di kanan bawah; panah mengarah ke bawah saat di atas halaman dan berubah menjadi panah ke atas setelah scroll; klik saat panah ke atas kembali ke atas halaman, klik saat panah ke bawah menggulir ke bawah. Perubahan panah instan (tanpa gerakan), sama seperti yang teramati.
- Scroll reveal di build memakai animasi fade 0,6 detik sebagai stand-in simulasi — nilai asli tidak tercatat (transisi opacity generik 200–600ms ada di CSS tapi tidak terikat spesifik ke foto proyek — lihat section INSPEKSI TERMINAL).
- Elemen screensaver melayang (`.screensaver`, `MoveLeftRight` 20000ms + `MoveUpDown` 16500ms — terukur di CSS) TIDAK dibangun di build, karena elemen itu tidak teramati dalam laporan observasi; hanya dicatat di section INSPEKSI TERMINAL dan §12.
- Tidak ada footer di build (tidak ada footer yang terlihat di homepage).
- Tautan "Index" adalah tautan data-dead di build (halaman Index tidak dibuka saat observasi — lihat §12).
- Tidak ada banner cookie di build (tidak ada yang teramati di situs asli).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- TIDAK ada footer yang terlihat di homepage — jangan dikarang.
- Judul proyek homepage BUKAN teks halaman (hanya teks di dalam foto, sebagian besar tidak terbaca) — jangan dikarang. Hanya teks di dalam foto yang terbaca yang dibangun (§5).
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" tidak terlihat di tangkapan layar atas homepage (di luar viewport pertama) — baris itu dibangun sebagai teks di tampilan About saja; di homepage hanya dicatat di sini.
- Halaman Index tidak dibuka (hanya di-hover, tidak dibuka) — BELUM TERAMATI.
- TIDAK ada banner cookie yang teramati — jangan dibangun.
- Screensaver melayang (`.screensaver` 192×54px, `MoveLeftRight` 20s/siklus + `MoveUpDown` 16.5s/siklus, linear infinite) terukur di CSS situs tapi tidak teramati dalam laporan observasi — kemungkinan tidak terlihat/aktif saat observasi, atau hanya muncul saat idle. Tidak dibangun di build.
- Teks di dalam foto selain yang tercantum di §5 tidak terbaca di tangkapan layar — BELUM TERAMATI, tidak dikarang.
- Tidak ada harga, jumlah, atau nama proyek lain yang terlihat selain yang tercantum di §5.
