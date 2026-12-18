# Spesifikasi — Lumen Craft Lab (batch 250, #1248)

Situs: https://lumencraftlab.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://lumencraftlab.example (tanpa redirect). Judul tab: "Lumen Craft Lab • Multi-level Palace of Surprise and Delight".
- Panel pemblokir: TANPA banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA di titik mana pun.
- Yang tetap menempel saat scrolling: bar header hitam (hamburger kiri, "Lumen Craft Lab" di tengah, ikon segitiga/trisula kecil kanan) + bar putih "WHAT'S ON | EAT & DRINK | BOOK" tepat di bawahnya, keduanya tetap terlihat selama scroll beranda dan di atas sub-halaman; tidak ada elemen lain yang fixed.
- Home bekerja; reload bekerja, atas/URL/judul yang sama, tanpa varian.
- H1: "Meet Me At Lumen Craft Lab" — level 1, SEEN (huruf kapital).
- Semua heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): H1 "Meet Me At Lumen Craft Lab" — SEEN; H2 "WHAT'S ON" — SEEN; H3 "SUNSET LATINO | NOVEMBER 29" — SEEN; H3 "THE PARALLAX" — SEEN; H3 "MILO E. WAKEFIELD" — SEEN; H3 "VITO ARDANE: YOU CAN'T SAY NOTHING ANY MORE (LATE SHOW)" — SEEN; H3 "VITO ARDANE: YOU CAN'T SAY NOTHING ANY MORE" (Sat 28 Nov), (Thu 3 Dec, 9:30 PM), "(EXTRA SHOW ADDED)" — listing-only; H3 "ANDRE ZELLER (CA) + COOL KID", "JUNIPER LOVELL (AU) + MISSBERRY", "TIDALBOY DIGITAL", "SUNSET LATINO | DECEMBER 6", "UNCLE OZONE AND THE DEADBEATS AUS / NZ TOUR" — listing-only; H3 "HEATWAVE: QUENCH YOUR THIRST THIS FRINGE" — SEEN; H3 "EAT AND DRINK" — SEEN; H3 "DOUBLE RAINBOW" — SEEN; H3 "HELLO ROOFTOP" — SEEN; H3 "SILLY SEASON IS ALMOST HERE" — SEEN; H4 "THE ROOFTOP BAR" — SEEN (panel ruang pertama); H4 "THE PERFORMANCE HALL" — SEEN (kedua); H4 "THE EATING HOUSE" — SEEN (ketiga); H4 "THE BASEMENT CLUB" — SEEN (keempat; copy menamainya "GOODWILL CLUB"); H4 "ABOUT US" — SEEN; H4 "FOUR FLOORS, ALL YOURS" — SEEN; H5 "NEWS, PRE-SALES, OFFERS ETC." — SEEN; H6 "CONTACT", "EVENTS", "SPACES", "EAT & DRINK", "ABOUT", "ACKNOWLEDGEMENT OF COUNTRY" — SEEN (footer). Catatan: heading ruang level-4 berada di carousel yang di-pin dan digerakkan scroll — hanya satu di listing pada satu waktu, tercantum sesuai urutan kemunculannya saat scroll.
- Sub-copy, DIRINGKAS: hero diikuti seksi acara, promosi minuman/fringe, seksi makan-minum, promosi fungsi Natal/"Silly Season", seksi spaces yang digerakkan scroll, seksi About (asal-usul gedung 1920-an, empat lantai), pendaftaran newsletter; copy About: venue lahir di era 1920-an, dulunya balai temperance, kini venue multi-level; copy spaces: rooftop bar, performance hall, eating house, basement club.
- Produk/layanan unggulan, nama persis: TANPA harga di mana pun; item unggulan adalah acara, bukan produk berharga: "SUNSET LATINO | NOVEMBER 29" (Sab 29 Nov, 4:00 PM), "THE PARALLAX" (Sab 29 Nov, 7:00 PM), "MILO E. WAKEFIELD" (Jum 12 Des, 7:30 PM), pertunjukan Vito Ardane, Andre Zeller, Juniper Lovell, Tidalboy Digital, Sunset Latino 6 Des, Uncle Ozone; "HEATWAVE: QUENCH YOUR THIRST THIS FRINGE"; venue "DOUBLE RAINBOW", "HELLO ROOFTOP"; empat ruang "THE ROOFTOP BAR", "THE PERFORMANCE HALL", "THE EATING HOUSE", "THE BASEMENT CLUB"/"GOODWILL CLUB". Kartu acara menampilkan kontrol "TICKETS HERE"/"BOOK" dan tanggal/jam, TANPA harga tiket.
- NAMA testimoni saja: tidak ada testimoni.
- Detail kontak footer, string persis: alamat pos "224 Wren Street, Northgate 6000"; email "hello@lumencraftlab.example"; TANPA telepon di footer; "LICENCE NUMBER: 000000000000 | CLASS OF LICENCE: TAVERN RESTRICTED | LICENSEE: BRIGHT HEARTH PTY LTD.", "© Lumen Craft Lab 2026", "Site by The Outset"; teks Acknowledgement dimulai "Lumen Craft Lab acknowledges the Traditional Custodians as the Traditional Owners of the land on which we work, live and play." — diringkas di build.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe. Video/iframe HTML mentah: 1 video (hero), 2 iframe.
- Gerakan/animasi: hero berubah dari versi ilustrasi hitam menjadi foto udara malam kota Harbourton selama scroll pertama; seksi spaces di-pin saat scroll, grafik besar/judul/copy berganti bergiliran melalui Rooftop Bar, Performance Hall, Eating House, Basement Club; "WHAT'S ON" berupa carousel horizontal; grafik crest besar di area About; tidak ada durasi yang dinyatakan/diestimasi.
- Kegagalan pemuatan: tidak ada yang teramati di beranda — seksi/gambar ter-render saat scroll; pemeriksaan gambar melaporkan 0 gambar HTML decoded di sebagian besar tampilan beranda (1 decoded di satu tampilan kemudian) meski gambar terlihat di screenshot — dilaporkan sebagai hasil pemeriksaan, bukan kegagalan yang terlihat.

## §2 Struktur halaman
- `index.html` — beranda (header fixed hitam + bar putih + hero "Meet Me At Lumen Craft Lab" + marquee + seksi WHAT'S ON (12 kartu acara) + HEATWAVE + EAT AND DRINK + seksi spaces di-pin (4 H4) + ABOUT US + newsletter + footer; 0 video, 0 iframe di listing).
- `pricing.html` — 404 (H1 "PAGE NOT FOUND" + "Please navigate to another page or return home." + header + grafis ilustrasi).
- `about.html` — H1 "About" di atas foto band live; 4 kartu di bawah atas "WHO WE ARE", "VENUE HIRE", "ACCESSIBILITY", "PLAN YOUR VISIT" (tidak diamati di atas).
- `blog.html` — 404, identik dengan /pricing (H1 "PAGE NOT FOUND").
- `contact.html` — H1 "Contact", foto hero pending/hitam saat capture; "GENERAL ENQUIRIES" form + seksi "ADDRESS" di bawah atas (tidak diamati di atas).
- `careers.html` — 404, identik dengan /pricing (H1 "PAGE NOT FOUND").
- `style.css` — gaya (header fixed; marquee 30s; panel video).
- `script.js` — catatan (tidak ada logika JS yang diperlukan).

## §3 Homepage
- Atas seperti SEEN: latar hitam dengan grafis ilustrasi burung/sarang lebah warna-warni, header fixed hitam + bar putih, teks putih sangat besar "MEET ME AT Lumen Craft Lab", "EST" kiri, "2019" kanan; saat scroll sedikit, hero berubah menjadi foto udara malam jalanan/gedung kota Harbourton, crest kecil di tengah bawah.
- H1: "Meet Me At Lumen Craft Lab" — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Sub-copy: lihat ringkasan di §1 (acara, minuman/fringe, makan-minum, "Silly Season", spaces, About 1920-an, newsletter).
- Produk/layanan: acara (lihat §1), TANPA harga tiket. Tidak ada testimoni.
- Footer: lihat §1 (alamat, email, TANPA tel, lisensi, ©, "Site by The Outset", Acknowledgement diringkas).
- Varian setelah reload: tidak ada.

## §4 Sub-halaman
- /pricing: H1 "PAGE NOT FOUND", level 1, SEEN, halaman hitam, header yang sama + grafis ilustrasi burung/sarang lebah; "Please navigate to another page or return home."
- /about: H1 "About", level 1, SEEN, teks putih di atas foto lebar penuh band live di atas panggung (dua musisi dengan gitar, drum, pencahayaan panggung biru); tidak ada heading/copy lain di atas; listing di bawah hero menamai empat kartu — "WHO WE ARE", "VENUE HIRE", "ACCESSIBILITY", "PLAN YOUR VISIT" — tidak diamati di atas.
- /blog: H1 "PAGE NOT FOUND", level 1, SEEN, 404 yang sama seperti /pricing.
- /contact: H1 "Contact", level 1, SEEN, teks putih di tengah area hero hitam; foto hero TIDAK ter-render — area hitam, gambar dilaporkan pending saat capture — sementara heading "Contact" terbaca; listing di bawah atas menamai formulir "GENERAL ENQUIRIES" dan seksi "ADDRESS", tidak diamati di atas.
- /careers: H1 "PAGE NOT FOUND", level 1, SEEN, 404 yang sama seperti /pricing.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (hero, autoplay playsinline loop muted). Iframe: 0 di listing; 2 di HTML mentah (widget booking BookWidget + tag-manager noscript). Gambar: 2 `<img>` di HTML mentah (listing 0 decoded di sebagian besar tampilan).
- Gerakan: hero berubah ilustrasi→foto saat scroll (penyebab tidak terkonfirmasi); seksi spaces di-pin dan berganti saat scroll; carousel WHAT'S ON horizontal; tidak ada durasi yang dinyatakan/diestimasi.
- Loading: tidak ada kegagalan yang teramati di beranda; foto hero /contact pending/hitam saat capture.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Foundry Grotesk / Condensed / Medium, Gala Sans, Parabola Display.
- Warna: black #000, white #fff, light-black #0f0f0f, red-hot #fe2902, peachy #ff8f5f, light-purple #9947b7, witchy-purple #813d9a, dark-purple #2e093c.
- Elemen utama: header `pointer-events-none fixed top-0 z-50 w-full pt-4` — FIXED (konsisten dengan browser).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): marquee 30s linear infinite (`--animate-marquee`); icon-burst-slide 3s linear infinite; transisi max-height .4s var(--ease-fancy) = cubic-bezier(.87,0,.13,1); keyframes 2 (icon-burst-slide, marquee).
- Seksi spaces di-pin dan berganti saat scroll (terikat posisi scroll).
- prefers-reduced-motion: ADA (1 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (header fixed top-0) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Hero berubah ilustrasi hitam menjadi foto udara malam saat scroll | tidak tercatat (penyebab perubahan visual tidak terkonfirmasi — video/slideshow/efek scroll — durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 3 | Seksi spaces di-pin, grafik/judul/copy berganti saat scroll | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | Marquee 30s infinite (--animate-marquee) | 30 detik (animation:marquee 30s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi icon-burst-slide 3s infinite | 3 detik (animation:icon-burst-slide 3s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Transisi max-height .4s | 0,4 detik (transition:max-height .4s var(--ease-fancy) = cubic-bezier(.87,0,.13,1), terverifikasi di CSS) | cubic-bezier(.87,0,.13,1) | Terverifikasi |
| 7 | 1 `<video>` di HTML mentah (hero) vs listing 0 | tidak berlaku (video hero autoplay playsinline loop muted — mekanisme terverifikasi di HTML mentah) | tidak berlaku (tidak ada easing video) | Terverifikasi |
| 8 | 2 iframe di HTML mentah vs listing 0 | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Carousel "WHAT'S ON" horizontal | tidak tercatat (auto-advance tidak diketahui, durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (hero, autoplay playsinline loop muted). Iframe: 0 di listing; 2 di HTML mentah (BookWidget + tag-manager noscript).
- Gambar: 2 `<img>` di HTML mentah; 0 decoded di sebagian besar tampilan listing.
- Hero /contact: foto pending/hitam saat capture — dibangun sebagai panel catatan.

## §10 Testimoni
- Tidak ada nama testimoni. Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun; kartu acara tanpa harga tiket.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1, listing ×1 — konsisten ("Meet Me At Lumen Craft Lab").
- Raw vs browser — H2: mentah ×1, listing ×1 — konsisten ("WHAT'S ON").
- Raw vs browser — H3: mentah ×22, listing H3 acara ×12 + H3 promosi ×4 — build mengikuti listing.
- Raw vs browser — H4: mentah ×6, listing H4 ruang ×4 + "ABOUT US" + "FOUR FLOORS, ALL YOURS" — konsisten.
- Raw vs browser — video: mentah 1 (hero, autoplay playsinline loop muted), listing 0 — build mengikuti listing (tanpa elemen `<video>`; video hero dibangun sebagai panel video berlabel).
- Raw vs browser — iframe: mentah 2 (BookWidget + tag-manager noscript), listing 0 — build mengikuti listing (tanpa iframe).
- Raw vs browser — gambar: mentah 2 `<img>`, listing 0 decoded di sebagian besar tampilan — build memakai panel berlabel, tanpa `<img>`.
- Raw vs browser — header: browser "fixed", mentah `position:fixed top-0` — konsisten.
- Penyebab perubahan visual hero (ilustrasi hitam menjadi foto udara malam saat scroll) tidak terkonfirmasi — video/slideshow/efek scroll — dicatat di sini, tidak dibangun sebagai `<video>`.
