# Prompt Final — Stüssy (#933, SiteInspire)

Replikakan situs Stüssy (https://bramblelabs75.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Stüssy".

## Halaman utama
- TIDAK ADA heading sama sekali (no H1/H2/H3) — JANGAN bangun H1 di halaman ini.
- Konten utama: SATU video fullscreen (panel berlabel — video tidak diputar). Kontrol tercatat: "0:00 — Buffering". Catatan: video menunjukkan spinner buffering, waktunya tetap di "0:00" sepanjang sesi; frame berubah antar observasi (interior mobil gelap, lalu tangan bertato di setir).
- Top bar: "HOLIDAY SHIPPING GUIDE" + tombol "HIDE". Kanan atas: "SEARCH", "BAG".
- Menu kiri tetap: NEW ARRIVALS, TEES, OUTERWEAR, BEANIES, HEADWEAR, KNITS, SWEATS, TOPS & SHIRTS, BOTTOMS, DENIM, SUNGLASSES, ACCESSORIES, ARCHIVE, CHAPTERS, SUPPORT, ACCOUNT, NEWSLETTER, LEGAL, "US / US dollar" (deskriptif), "© 2026 STÜSSY".
- Halaman setinggi satu viewport, tanpa section lain di bawah video dan tanpa footer terpisah.
- Cookie banner (panel, tidak didismiss): teks persis (lihat spesifikasi) + tombol "PREFERENCES", "ACCEPT".
- TIDAK ADA harga di mana pun. TIDAK ADA testimoni.

## Sub-halaman
- /pricing (pricing.html): Stüssy 404 yang sama. H1 "404 PAGE NOT FOUND" — ada di struktur halaman tetapi TIDAK terlihat di screenshot; bangun sebagai H1 dengan panel catatan. Copy "THE PAGE YOU REQUESTED DOES NOT EXIST. CLICK BELOW TO CONTINUE SHOPPING." Foto bulldog sebagai panel berlabel. Menu kiri, top bar, cookie bar sama seperti homepage.
- /about (about.html): Stüssy 404 yang sama seperti /pricing.
- /blog (blog.html): live di /blogs/news. H2 "NEWS" — TIDAK ADA H1 di halaman ini. Lima item berita dari yang terbaru (lihat spesifikasi).
- /contact (contact.html): halaman error polos tanpa branding ("Something went wrong." / "404 Not Found") — tanpa branding Stüssy, tanpa menu, tanpa cookie bar. Bangun sebagai halaman catatan polos.
- /careers (careers.html): Stüssy 404 yang sama seperti /pricing.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — H1 per halaman: homepage 0, /pricing 1, /about 1, /blog 0, /contact 0, /careers 1.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- Selektor "US / $" ditulis deskriptif "US / US dollar"; TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs75.example — dicek terminal 28 Nov 2026: homepage DIBLOKIR Cloudflare 403 (dua percobaan, halaman "Verifying your connection...") — BELUM TERAMATI, tidak ada bypass. §8A dari observasi browser.
- Yang BELUM TERAMATI: semua nilai CSS (durasi, easing, font, warna token), hitungan mentah <video>/<img>/<h1>/<iframe>.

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
