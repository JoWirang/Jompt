# Spesifikasi — Stüssy (#933, SiteInspire)

- Situs: Stüssy — https://bramblelabs75.example
- Redirect: homepage https://bramblelabs75.example → https://bramblelabs75.example /pricing tanpa redirect (live 404); /about tanpa redirect (live 404); /blog → https://bramblelabs75.example (live); /contact tanpa redirect (plain error); /careers tanpa redirect (live 404)
- Judul tab: homepage "Stüssy"; /pricing, /about, /careers "Stüssy - 404 Page Not Found"; /blog "News – Stüssy"; /contact "404 Not Found"
- H1 per halaman: homepage 0, /pricing 1, /about 1, /blog 0, /contact 0, /careers 1
- Video per halaman (browser): homepage 1, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): semua halaman 0
- Gambar per halaman (browser): homepage 0; /pricing, /about, /careers 1 decoded, 0 pending, 0 unavailable; /blog 2 decoded, 1 pending (600×0), 0 unavailable; /contact 0

## Inspeksi terminal
DIBLOKIR — curl homepage Cloudflare 403, dua percobaan ("Verifying your connection...", 6.408 byte lalu 934 byte). §8A dari observasi browser. Hitungan mentah `<video>`/`<img>`/`<h1>`/`<iframe>` BELUM TERAMATI; tidak ada bypass.

## Halaman utama (index.html)
- TIDAK ADA heading sama sekali (no H1/H2/H3) — tidak ada H1 yang dibangun di halaman ini.
- Konten utama: SATU video fullscreen yang mengisi area utama. Video pertama load menunjukkan spinner buffering dan waktunya tetap di "0:00" sepanjang sesi; frame berubah antar observasi (interior mobil gelap, lalu tangan bertato di setir), sehingga video tidak sepenuhnya ter-render/memutar sebagai hero normal dalam sesi ini. Kontrol video tercatat: "0:00 — Buffering".
- Top bar: "HOLIDAY SHIPPING GUIDE" + tombol "HIDE". Kanan atas: "SEARCH", "BAG".
- Menu kiri tetap: "NEW ARRIVALS", "TEES", "OUTERWEAR", "BEANIES", "HEADWEAR", "KNITS", "SWEATS", "TOPS & SHIRTS", "BOTTOMS", "DENIM", "SUNGLASSES", "ACCESSORIES", "ARCHIVE", "CHAPTERS", "SUPPORT", "ACCOUNT", "NEWSLETTER", "LEGAL", "US / $" (di build ditulis deskriptif "US / US dollar"), "© 2026 STÜSSY".
- Halaman tampak setinggi satu viewport, tanpa section lain di bawah video dan tanpa footer terpisah.
- Cookie banner: teks persis: "This website uses cookies, pixels, software, and similar technologies for advertising, analytics, and to otherwise help us better understand how visitors use and navigate our site, so that we may improve and personalize your experience. We share information about your use of our site with third parties, including analytic, social media, and advertising companies we work with. By making a selection (including closing this banner) and continuing to use our website, you agree our Terms and PRIVACY POLICY." Tombol: "PREFERENCES", "ACCEPT".
- TIDAK ADA harga di mana pun. TIDAK ADA testimoni.
- Gerakan: tidak ada gerakan/animasi lain yang teramati selain video hero yang buffering; durasi tidak diukur dari browser.

## Sub-halaman
- /pricing (pricing.html): Stüssy 404 yang sama. H1 "404 PAGE NOT FOUND" — ada di struktur halaman tetapi TIDAK terlihat di screenshot (viewport pertama tampak putih kosong di ketiga pengambilan gambar) — dibangun sebagai H1 dengan panel catatan. Copy: "THE PAGE YOU REQUESTED DOES NOT EXIST. CLICK BELOW TO CONTINUE SHOPPING." Foto bulldog sebagai panel berlabel. Menu kiri, top bar, dan cookie bar sama seperti homepage.
- /about (about.html): Stüssy 404 yang sama seperti /pricing.
- /blog (blog.html): live di /blogs/news. H2 "NEWS" — TIDAK ADA H1 di halaman ini. Lima item berita, dari yang terbaru: "2026-NOVEMBER-26" — "T-BONE: IN THE HOOD | STÜSSY WORLDWIDE" — "VIDEO: T-BONE"; "2026-NOVEMBER-20" — "STÜSSY ARCHIVE SEATTLE" — "SHOP THE DROP …"; "2026-NOVEMBER-19" — "STÜSSY x DENIM TEARS" — "SHOP THE COLLECTION …"; "2026-NOVEMBER-14" — "STÜSSY x DENIM TEARS" — "SHOP THE LOOKBOOK …"; "2026-NOVEMBER-06" — "L.A. STAY GOLD" — "SHOP THE LOOKBOOK …". Hanya lima item ini yang terdaftar (paginasi "1 of 1"). Teks tautan "SHOP THE DROP …" dan "SHOP THE COLLECTION …" terpotong di aslinya ("…"). Satu gambar item berita pending (600×0).
- /contact (contact.html): halaman error polos tanpa branding ("Something went wrong." / "404 Not Found") — tanpa branding Stüssy, tanpa menu, tanpa cookie bar. Dibangun sebagai halaman catatan polos.
- /careers (careers.html): Stüssy 404 yang sama seperti /pricing.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video hero buffering, total 0:00 | video hero buffering, total 0:00 | tidak tercatat | Terverifikasi |
| 2 | Frame video berubah antar observasi | tidak tercatat (frame berubah antar observasi, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | 1 video di homepage (browser) | 1 video di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 video di sub-halaman (browser) | 0 video di sub-halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 6 | 1 gambar pending di /blog | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 7 | Tidak ada gerakan/animasi teramati (selain video) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | Terminal diblokir (Cloudflare 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 9 | Cookie banner di semua halaman (kecuali /contact) | tidak tercatat (cookie banner ada di semua halaman kecuali /contact) | tidak tercatat | Terverifikasi |
| 10 | H1 404 structure-only (tidak terlihat di screenshot) | tidak tercatat (H1 ada di struktur, tidak terlihat di screenshot) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 4/20.

## §12 Catatan lain
- Selektor menu "US / $" ditampilkan situs secara literal; per keputusan Jo, build menulisnya deskriptif sebagai "US / US dollar"; literal dicatat di sini dan di laporan beda saja. TIDAK ADA token "USD" di HTML/CSS/JS build.
- Hitungan mentah `<video>`/`<img>`/`<h1>`/`<iframe>` BELUM TERAMATI (terminal diblokir).
