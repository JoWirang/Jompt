# Spesifikasi — Clearway 890 (#930, SiteInspire)

- Situs: Clearway 890 — https://clearway890.example
- Redirect: https://clearway890.example → https://clearway890.example (Environment 1) / https://clearway890.example (Environment 2) — lalu diblokir di kedua environment.
- Judul tab: "Access Denied" (halaman blok)
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 1, /careers 1 (H1 halaman blok "Access Denied", seperti dibangun di note page; sub-halaman tidak pernah tercapai live — lihat di bawah)
- Video per halaman (browser): halaman blok 0; sub-halaman tidak diketahui (tidak tercapai)
- Iframe per halaman (browser): halaman blok 0; sub-halaman tidak diketahui
- Gambar per halaman (browser): halaman blok 0 decoded, 0 pending, 0 unavailable; sub-halaman tidak diketahui

## Inspeksi terminal
BELUM TERAMATI — terminal diblokir (Akamai EdgeSuite "Access Denied", HTTP 403, 372 byte; percobaan ulang juga 403). Sama seperti blok di browser. Homepage mentah tidak bisa diambil, tidak ada file CSS yang bisa diunduh, tidak ada nilai CSS terukur. §8A memakai "tidak tercatat" / BELUM TERAMATI. Tanpa bypass.

## Halaman blok — Environment 1 (Sab 28 Nov 2026, 21:00 +03)
- URL awal: https://clearway890.example URL akhir: https://clearway890.example judul tab "Access Denied".
- H1: "Access Denied".
- Copy dikutip persis: "You don't have permission to access "https://clearway890.example" on this server."
- Nomor referensi per-kunjungan ditampilkan (TIDAK dicatat — nilai per-kunjungan, bukan untuk SPOT); tautan errors.edgesuite.net ditampilkan (nomor referensi per-kunjungan di dalam URL TIDAK dicatat).
- Tidak ada heading, navigasi, copy, gambar, tombol, form, atau kontrol lain yang terlihat. Halaman putih polos dengan teks hitam.
- Percobaan: load awal diblokir; agen bot-challenge reload (diblokir lagi, referensi baru); navigasi langsung ke https://clearway890.example redirect ke alamat www yang diblokir yang sama; setelah menunggu 30 detik dan reload lagi, tetap diblokir.

## Halaman blok — Environment 2 (Sab 28 Nov 2026, 21:01 +03)
- URL awal: https://clearway890.example URL akhir: https://clearway890.example judul tab "Access Denied". Berbeda sedikit dari Environment 1 (tanpa /en-ww/).
- H1: "Access Denied".
- Copy dikutip persis: "You don't have permission to access "https://clearway890.example" on this server."
- Nomor referensi per-kunjungan ditampilkan (TIDAK dicatat); tautan errors.edgesuite.net ditampilkan (nomor referensi per-kunjungan TIDAK dicatat).
- Tidak ada heading, navigasi, copy, gambar, tombol, form, atau kontrol lain yang terlihat. Halaman putih polos dengan teks hitam.

## Halaman utama (index.html) — NOTE PAGE
- Dibangun HANYA sebagai note page fakta terverifikasi (preseden Grok batch 136): konten halaman blok di atas + catatan bahwa tidak ada konten Clearway 890 yang teramati dan diperlukan penggantian penuh setelah observasi live berhasil. TIDAK ADA konten homepage Clearway 890 yang diinventarisasi.
- TIDAK ADA copy Clearway 890, ringkasan, atau paragraf yang lebih panjang yang terlihat. TIDAK ADA produk, harga, atau testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK TERAMATI. Blok homepage mencegah akses ke situs live, sehingga tidak satu pun URL ini dibaca; status live/404, heading, dan intro copy-nya tidak diketahui. Masing-masing file dibangun sebagai note page yang sama seperti homepage.

## Cookie / privacy banner
- Tidak ada di halaman yang benar-benar ditampilkan. Tidak ada teks atau tombol cookie banner yang terlihat.

## Gerakan
- Tidak ada gerakan yang teramati di halaman blok. Durasi tidak diukur.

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

## §12 — Catatan dan perbedaan mentah-vs-browser
- TIDAK ADA konten Clearway 890 yang teramati di kedua environment (browser maupun terminal) — situs diblokir Akamai EdgeSuite di semua percobaan. Halaman blok itu sendiri putih polos dengan teks hitam dan tidak menunjukkan gerakan, tetapi karena itu adalah halaman blok (bukan situs Clearway 890), tidak ada baris §8A yang diisi dari halaman blok; semua baris §8A BELUM TERAMATI.
- Nomor referensi per-kunjungan (Environment 1 dan 2) TIDAK dicatat di mana pun di build — hanya dicatat di laporan observasi sebagai nilai per-kunjungan; tautan errors.edgesuite.net dicatat tanpa nomor referensinya.
- Perbedaan Environment 1 vs 2 hanya pada URL akhir (/en-ww/); isi halaman blok sama.
- Percobaan ulang dari rute lain atau browser lain, atau akses setelah blok dicabut, diperlukan untuk melengkapi observasi replika.
- Situs ini masuk daftar wholesale replacement: perlu build pengganti penuh setelah observasi live berhasil.
