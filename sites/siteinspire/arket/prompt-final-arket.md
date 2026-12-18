# Prompt Final — Clearway 890 (#930, SiteInspire)

Replikakan situs Clearway 890 (https://clearway890.example) sebagai NOTE PAGE fakta terverifikasi (preseden Grok batch 136) — situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab semua halaman: "Access Denied".

## Halaman blok (semua halaman)
- TIDAK ADA observasi live homepage atau sub-halaman Clearway 890 yang dimungkinkan: situs mengembalikan halaman blok Akamai EdgeSuite "Access Denied" di setiap percobaan di KEDUA environment, dan agen bot-challenge tidak bisa melewatinya.
- H1: "Access Denied".
- Copy halaman blok, dikutip persis: "You don't have permission to access "https://clearway890.example" on this server." (Environment 1) dan "You don't have permission to access "https://clearway890.example" on this server." (Environment 2).
- Catatan: tautan errors.edgesuite.net ditampilkan; nomor referensi per-kunjungannya TIDAK dicatat di mana pun di build. Tidak ada heading, navigasi, copy, gambar, tombol, form, atau kontrol lain yang terlihat. Halaman putih polos dengan teks hitam.
- Percobaan yang dilakukan: load awal diblokir; reload oleh agen bot-challenge (diblokir lagi); navigasi langsung ke https://clearway890.example redirect ke alamat www yang diblokir yang sama; setelah menunggu 30 detik dan reload lagi, tetap diblokir.
- 0 video, 0 iframe, 0 gambar decoded/pending/unavailable di halaman blok. Tidak ada gerakan yang teramati. Durasi tidak diukur. Cookie banner TIDAK ADA di halaman yang ditampilkan.
- TIDAK ADA konten homepage Clearway 890 yang diinventarisasi. Halaman ini memerlukan build pengganti penuh setelah observasi live berhasil.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html, about.html, blog.html, contact.html, careers.html): TIDAK TERAMATI — blok homepage mencegah akses ke situs live, sehingga tidak satu pun URL ini dibaca; status live/404, heading, dan intro copy-nya tidak diketahui. Masing-masing dibangun sebagai note page yang sama seperti homepage.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — script eksternal saja.
- JANGAN invent konten homepage, produk, harga, testimoni, atau teks Clearway 890 apa pun — hanya konten halaman blok yang tercatat di observasi.
- JANGAN mencatat nomor referensi per-kunjungan di mana pun di build (nilai per-kunjungan).
- TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway890.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (Akamai EdgeSuite "Access Denied", HTTP 403, 372 byte; percobaan ulang juga 403). Homepage mentah tidak bisa diambil, tidak ada file CSS yang bisa diunduh, tidak ada nilai CSS terukur. Tanpa bypass.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (terminal diblokir).
- Layout & mobile: tidak tercatat (terminal diblokir).
- Hitungan mentah: BELUM TERAMATI — 0 `<video>` / `<img>` / `<h1>` / `<iframe>` mentah tidak bisa diambil.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir Akamai 403); semua konten Clearway 890 (situs diblokir di kedua environment).

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Animasi homepage Clearway 890 | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Video homepage Clearway 890 | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 3 | Header / navigasi homepage Clearway 890 | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Loader / spinner | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | Transisi CSS | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Sub-halaman /pricing | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | Sub-halaman /about | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Sub-halaman /blog | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Sub-halaman /contact | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Sub-halaman /careers | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: 10 baris (0V/10B/0X); sel Durasi/Easing terisi: 0/20.
