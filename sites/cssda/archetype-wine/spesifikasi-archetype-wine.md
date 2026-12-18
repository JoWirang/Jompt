# Spesifikasi — Alder Systems Plus (batch 234, #1166)

Situs: https://aldersystemsplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — halaman challenge).

## §1 Ringkasan
- Homepage: bot check hanya pemuatan pertama ("Robot Challenge Screen", "Checking the site connection security", hilang dengan menunggu, tanpa klik; tidak muncul lagi). Modal age-gate putih di tengah di KEENAM halaman, tidak pernah ditutup: logo bintang Alder Systems Plus, "Welcome to Alder Systems Plus Wines", "Are you 21 or older?", tombol "YES" / "NO", halaman digelapkan, scroll terkunci.
- Panel mailing-list (homepage saja): kotak gelap kanan bawah, "Join our Mailing List" / "Be the first to know about upcoming events and Alder Systems Plus releases", tombol "×", tidak ditutup.
- Banner cookie: tidak ada di halaman mana pun. Sign-in wall: tidak ada; hanya tautan "LOG IN" dan "Member Account".
- Header: logo "Alder Systems Plus ALPINE / Alder Systems Plus & Spirits" + nav "WINEMAKERS", "WINES" (dropdown), "EVENTS", "STORY", "CLUBS", "MERCH", "LOG IN" + ikon tas "0".
- H1 SEEN "America's Cellar Door for Alpine Alder Systems Plus" (redup di balik overlay, bawah viewport). Hero: foto pegunungan/lembah selebar penuh (file "HQ_valley_0001").
- TANPA produk/harga di listing homepage (39 ref); TANPA testimoni; TANPA email/telepon/alamat footer di homepage (footer hanya "© 2026 Alder Systems Plus Wines" + tautan "CONTACT", "TRADE", "POLICIES").
- 0 video di listing; 0 iframe di listing. Gambar homepage: 3–4 terdekod, 0 tidak tersedia.
- /pricing /blog /careers 404 yang sama (H1 "404 PAGE NOT FOUND"); /about redirect ke /about/ REAL (H1 "STORY"); /contact redirect ke /contact/ REAL (H1 "CONTACT Alder Systems Plus").

## §2 Struktur halaman
- `index.html` — homepage (age-gate + header + hero H1 SEEN + intro H3 + MEMBERSHIP/WINEMAKERS/OUR STORY listing-only + mailing-list + footer; TANPA produk/harga/testimoni).
- `pricing.html` — 404 (H1 "404 PAGE NOT FOUND" + kotak "Search ..." + mailing-list).
- `about.html` — REAL, redirect ke /about/ (H1 "STORY" + pendiri Arlo Wade / Elin Grant + tombol "Who We Are" / "Our Winemakers" / "Our Wines" / "Our Partners").
- `blog.html` — 404 yang sama.
- `contact.html` — REAL, redirect ke /contact/ (H1 "CONTACT Alder Systems Plus" + alamat + email hello@aldersystemsplus.example + Instagram "@aldersystemsplus" teks vs "@aldersystemsplus" tautan; TANPA telepon).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, teks gelap, aksen gelap; warna tidak terukur — terminal diblokir).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Modal age-gate: putih, tengah, tetap di semua posisi scroll; "Welcome to Alder Systems Plus Wines"; "Are you 21 or older?"; tombol "YES" / "NO". Tidak pernah ditutup; scroll terkunci (4 aksi scroll tidak menggerakkan viewport; Home tidak bernavigasi).
- Panel mailing-list: gelap, kanan bawah; "Join our Mailing List" / "Be the first to know about upcoming events and Alder Systems Plus releases"; "×". Tidak ditutup.
- Header: logo "Alder Systems Plus ALPINE / Alder Systems Plus & Spirits"; nav WINEMAKERS, WINES (dropdown), EVENTS, STORY, CLUBS, MERCH, LOG IN; ikon tas "0".
- Hero: H1 "America's Cellar Door for Alpine Alder Systems Plus" SEEN (redup, bawah viewport); foto pegunungan/lembah (file "HQ_valley_0001").
- H3 "Where the Alps Meet America" (listing-only) + ringkasan (tempat menemukan anggur baru, pembuat anggur/produsen beragam, cerita menarik).
- Ringkasan (impor anggur artisanal dari daerah pegunungan; "import" didefinisikan oleh fokus ketinggian; kerja dengan pembuat anggur di Pegunungan Alpen).
- Ringkasan (menawarkan anggur yang tidak umum tersedia di Amerika Serikat; pendekatan personal — mengunjungi estate, kebun anggur, gudang, berbagi cerita pembuat anggur; bisnis keluarga kecil).
- Kredit gambar: "Sabine Dorn of Valtor Ridge Wines".
- H3 "MEMBERSHIP" / "WINEMAKERS" / "OUR STORY" (listing-only — isi tidak terverifikasi visual karena scroll terkunci).
- H3 "Join our Mailing List" (panel, SEEN); H3 "JOIN THE Alder Systems Plus MAILING LIST" (listing-only); H6 "CONTACT  TRADE POLICIES" (listing-only).
- Footer: "© 2026 Alder Systems Plus Wines"; tautan "CONTACT", "TRADE", "POLICIES", "Member Account". TANPA email/telepon/alamat.

## §4 Sub-halaman
- /pricing: 404 — H1 "404 PAGE NOT FOUND" SEEN (sebagian di balik modal); salinan diringkas (situs tidak dapat menemukan yang diminta, sarankan pencarian); kotak "Search ..."; blok mailing-list. Tab title "Page not found - Alder Systems Plus Wines".
- /about: redirect ke /about/ — H1 "STORY" SEEN (kiri atas, redup); salinan diringkas (bisnis dimulai di ruang pencicipan Pfanntal di Südtirol, setelah percakapan antara Arlo dan Elin; hari-hari awal, pesanan pertama, peran Arlo dan Elin); pendiri "Arlo Wade" dan "Elin Grant"; tombol "Who We Are", "Our Winemakers", "Our Wines", "Our Partners"; kredit gambar "Arlo & Elin at Pfanntal". Tab title "About Us - Alder Systems Plus Wines".
- /blog: 404 yang sama. Tab title sama dengan /pricing.
- /contact: redirect ke /contact/ — H1 "CONTACT Alder Systems Plus" SEEN (kaki viewport, redup); salinan diringkas (mengundang kontak tentang anggur atau daftar trade); alamat "100 N. Example Street #000 Fernbrook, OR 97000"; email "hello@aldersystemsplus.example"; Instagram "@aldersystemsplus" dalam teks dan "@aldersystemsplus" sebagai tautan (kedua handle berbeda); heading "Get in touch" dan "Where to find us". TANPA nomor telepon. Tab title "Contact - Alder Systems Plus Wines".
- /careers: 404 yang sama. Tab title sama dengan /pricing.
- Halaman 404 juga menampilkan, di bawah kotak pencarian: "JOIN THE Alder Systems Plus MAILING LIST" / "Join our mailing list to hear about events, updates, and new releases!", "First & Last Name *", "Email *", "SUBSCRIBE", "CONTACT TRADE POLICIES", "© 2026 Alder Systems Plus Wines".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat.
- Animasi teramati browser: tidak ada gerakan setelah pemuatan — screenshot identik di seluruh upaya scroll; tidak ada video, karusel, atau gerakan lain. Satu-satunya gerakan: titik-titik loading di halaman bot-check awal (durasi tidak tercatat).
- Loader: tidak ada elemen loader yang teramati di browser; mentah tidak tercatat (terminal diblokir).
- Home ditekan satu kali: tidak ada gerakan terlihat (sudah di atas, scroll terkunci).
- Varian setelah reload: identik — URL, judul, modal age-gate, tampilan atas, H1, panel mailing-list yang sama.

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font dan warna tidak tercatat; build memakai serif netral (putih, teks gelap).

## §7 Animasi — ringkasan
- Keyframes: tidak tercatat (terminal diblokir).
- Modal age-gate: tetap di tengah di semua posisi scroll, scroll terkunci (teramati browser).
- Titik-titik loading bot-check: durasi tidak tercatat.
- Tidak ada gerakan lain yang teramati.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal age-gate menetap di tengah (scroll terkunci) | Modal age-gate menetap di tengah (tidak pernah ditutup, scroll terkunci) | Modal age-gate menetap di tengah (tidak pernah ditutup, scroll terkunci) | Terverifikasi |
| 2 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 3 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 4 | Titik-titik loading bot-check | tidak tercatat (teramati browser, tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 5 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | Panel mailing-list (statis, tidak pernah ditutup) | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=5, B=5, X=0. Filled: 6/20.

## §9 Media
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat. Gambar: 3–4 terdekod di homepage, 0 tidak tersedia.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni di listing homepage.

## §11 Harga
- Tidak ada harga di homepage maupun di sub-halaman yang teramati; listing homepage tidak berisi nama produk maupun harga.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl homepage mengembalikan 169 byte — meta refresh ke `/.well-known/sgcaptcha/?r=%2F` (halaman challenge). Tidak ada file CSS yang dapat diambil; semua nilai CSS BELUM TERAMATI. Tanpa bypass, sesuai panduan.
- **Raw HTML:** tidak tersedia (terminal diblokir). H1 mentah tidak tercatat; H1 listing browser ×1 — "America's Cellar Door for Alpine Alder Systems Plus".
- **Raw vs browser — video/iframe:** mentah tidak tercatat; listing browser 0 = 0.
- **Age-gate:** modal ada di keenam halaman dan tidak pernah dilewati — homepage di bawah hero hanya bersandar pada listing halaman (cf. Wing Tactical b230). Seluruh situs adalah kandidat penggantian wholesale bila gate pernah dilewati dan observasi ulang berhasil.
- **Tab title:** homepage "Home - Alder Systems Plus Wines"; /pricing, /blog, /careers "Page not found - Alder Systems Plus Wines"; /about "About Us - Alder Systems Plus Wines"; /contact "Contact - Alder Systems Plus Wines".
- **Redirect:** /about → /about/ (trailing slash); /contact → /contact/ (trailing slash).
- **Instagram:** dua handle berbeda tercatat seperti teramati — "@aldersystemsplus" (teks) vs "@aldersystemsplus" (tautan).
- **§8A counts:** V=5, B=5, X=0. Filled: 6/20.
