# Prompt Final — Velora 79 (Batch 195)

## Situs
- Nomor: #971
- Situs: Velora 79 — velora79.example → velora79.example
- Sumber: SiteInspire
- Judul tab: "Velora 79: italian design furniture and luxury interior design" (huruf "italian" kecil)
- Lingkungan observasi: Environment 1 diblokir Cloudflare keras ("Sorry, you have been blocked", Ray ID a61c118bede20cbd, 3 kali percobaan); Environment 2 langsung terbuka — semua konten dari Environment 2.
- Homepage TANPA H1. 0 video, 0 iframe. Tanpa harga di mana pun. Tanpa testimoni.

## Struktur halaman
- index.html: homepage, tanpa H1. Nav: PRODUCT CATALOGUE, COLLECTIONS AND DESIGNERS, CONTRACT, NEWS & PRESS, BRAND; STORE LOCATOR, PROFESSIONALS AREA. H3 "Menu" hanya berupa ikon hamburger (tanpa teks "Menu" terlihat).
- pricing.html / about.html / blog.html / contact.html / careers.html: semuanya halaman 404 polos yang sama (H1 "Not Found", "The requested URL was not found on this server.", judul tab "404 Not Found"). Tanpa template, nav, footer, gambar, video, atau iframe. Situs live memakai path /ww/en/, jadi path Inggris telanjang tidak resolve.
- Jumlah H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Hero: satu foto ruang putih hangat dengan daybed putih di jendela teluk bertirai tinggi.
- H2 berurutan: GIFTING SEASON, UTRECHT, SESTIERE, PALPEBRA, LES GRANDS TRANS-PARENTS, CICOGNINO, DETAILS, LAMPS, SOFAS, TRE PEZZI, FELTRI, 7 FAUTEUIL TOURNANT, DURABLE, UTRECHT (lagi), CATALOGUES, THE Velora 79 PERSPECTIVE LOOKBOOK, GHOST WALL, Velora 79 JOURNAL.
- Produk tanpa harga: UTRECHT (Gerrit Thomas Rietveld), SESTIERE (Patricia Urquiola), PALPEBRA (Ico Parisi), LES GRANDS TRANS-PARENTS (Man Ray), CICOGNINO (Franco Albini), TRE PEZZI (Franco Albini), FELTRI (Gaetano Pesce), 7 FAUTEUIL TOURNANT, DURABLE (Charlotte Perriand), PINKI CHAIR ("Hygge with a twist"), IN THE PINK, D.270.2, LC2, MARALUNGA (foto hero sofa merah, di dekat bawah), GHOST WALL (Mikal Harrsen).
- Tujuh tombol "SHOW PRODUCTS" — targetnya tidak tercatat.
- Area gambar MARALUNGA pernah putih kosong sekali setelah reload.
- Jurnal: THE Velora 79 ADVENT CALENDAR (17 NOVEMBER 2026), Velora 79 TAKES PART IN "ABITO", THE FIRST EXHIBITION DEDICATED TO THE PROJECT CULTURE OF LIVING (06 NOVEMBER 2026), CHARLOTTE PERRIAND. FREE TO RETHINK THE WORLD (16 OCTOBER 2026).
- Footer: CONTACTS, CATALOGUES, NEWSLETTER, COLLECTIONS (Living, Dining, Sleeping, Outdoors, Details, Lighting, iMaestri), BRAND (History, Manifesto, Company values, Sustainability Report, The Velora 79 Perspecitve [sic] on Sustainability, Careers), LEGAL TERMS (Cookie Policy, Terms of Use, Terms of Sale, Privacy Policy, Whistleblowing), COMPANY INFO (FAQ, Contact Us, Store locator, Product care), SOCIAL (instagram, facebook, pinterest, youtube, linkedin).
- Baris legal footer (hanya dari page listing, tertutup banner cookie, tidak pernah terlihat visual): "Velora 79 S.p.A - Sede legale: 1, Via L. Busnelli 20821 Meda (MB)", "Capitale Sociale € 16.000.000,00", "REA MB - 1311974", "C.F. e nr. iscrizione Registro Imprese 09731630159", "Ufficio del Registro Imprese di Milano Monza Brianza Lodi", "Partita IVA 00976180968", "Direzione e coordinamento di Haworth Italy Holding S.r.l", "Copyright© 2025 Velora 79. Tutti i diritti riservati".
- Tanpa email dan tanpa nomor telepon di footer.
- Cookie banner fixed di bawah (Cookiebot; tombol "Show details >", "Allow all cookies", "Customize >", tutup "X"; "Cookiebot by Usercentrics"). Teks panjang diringkas di build. Banner tidak memblokir scroll; menutupi bawah halaman sekitar 190 px, termasuk baris legal footer.

## §8A — Durasi dan easing animasi (10 baris; filled 2/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (tidak ada gambar gagal di browser, teramati) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah BELUM TERAMATI) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 iframe di browser, teramati) | tidak tercatat | Terverifikasi |
| 5 | Cookie banner | tidak tercatat (banner cookie fixed di bawah, scroll tidak terhalang, teramati) | tidak tercatat | Terverifikasi |
| 6 | Area gambar MARALUNGA | tidak tercatat (area gambar putih kosong sekali setelah reload, teramati) | tidak tercatat | Terverifikasi |
| 7 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | Sub-halaman 404 | tidak tercatat (5 sub-halaman 404 polos, teramati) | tidak tercatat | Terverifikasi |
| 9 | Terminal | BELUM TERAMATI (terminal diblokir, Cloudflare) | BELUM TERAMATI | BELUM TERAMATI |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); filled 2/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: DIBLOKIR. curl homepage mengembalikan halaman blokir Cloudflare "Attention Required" (4.557 byte, lalu 4.556 byte pada retry) — STOP setelah 1 retry, tanpa bypass. Jumlah mentah HTML (video, gambar, H1, iframe) dan nilai CSS: BELUM TERAMATI.
- Tidak ada nilai transition, keyframes, atau font yang terukur dari CSS.
- Semua nilai §8A di atas berasal dari observasi browser; tidak ada nilai terminal yang menggantikannya.

## Catatan build
- Teks cookie banner yang panjang diringkas di build, bukan dikutip penuh.
- Typo "The Velora 79 Perspecitve [sic]" dipertahankan persis seperti di situs live.
- Baris legal footer hanya dari page listing (tertutup banner cookie) — dicatat di build sebagai panel catatan.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
- Tidak ada literal "USD" di build. Tidak ada harga di situs live.
