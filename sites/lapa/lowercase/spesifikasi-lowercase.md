# SPESIFIKASI REPLIKA — Lowercase (#728, Lapa, batch 146)

## 1. IDENTITAS
- Situs: Lowercase — https://beaconlabs34.example
- Nomor: #728 (fase 2 Lapa)
- Folder: `lapa/lowercase/`
- Judul tab homepage: "lowercase - the technical design studio"
- Meta description (terminal): "lowercase is the technical design studio. we build distinctive brands and impossible websites."

## 2. RINGKASAN
Lowercase adalah technical design studio: hero dengan H1 huruf kecil, 9 proyek Work, Services, 11 testimoni, 9 prinsip "hills we'll die on", CTA penutup, marquee "book a call", footer minimal. TIDAK ADA cookie dialog, loader, video, atau harga di mana pun. Sub-halaman /pricing, /about, /blog, /contact semuanya 404 polos; /careers ada.

## 3. STRUKTUR NAVIGASI
- Header sticky/fixed: terlihat di atas di setiap screenshot scroll. Logo kiri: "lowercase" serif biru. Nav kanan: "Careers," dan "Deck," (dengan koma di akhir). Tombol "Book a call" latar biru dengan gambar telepon merah model lama.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #1A62ED (biru, 5×), #ef4444 (merah, 3× — telepon), #f1f1f1, #AAC5F9, #80abff, #e1e1e1.
- Font (terminal): Editorial Old + Mondwest + Neue Montreal + Neue Montreal Mono.
- Ukuran teks tersering (terminal): 12px, 1.125rem, 1.3125rem, 2.25rem, 16px, 27px, 21px, 36px, 47px, 48px. Radius tersering: 8px (.5rem), 9999px, 6px (.375rem), 2px (.125rem). Breakpoint: 640 / 768 / 1024 / 1280 / 1536 px (plus 1440 dan 1836).

## 5. URUTAN SECTION HOMEPAGE
1. Hero — eyebrow/H2 "THE TECHNICAL DESIGN STUDIO"; H1 "we make brands and websites for technology companies"; "you might know us as:" + "the ones behind some of the internet's favourite sites." + "what we do for technology companies, we do better than anyone else."; link "Our Work" dan "Book a call"; deretan thumbnail proyek kecil yang sangat blur di kanan.
2. Work — TIDAK ADA H2 seksi di page text. 9 proyek: Build Club Accelerator (Website, Brand), Redactive (Website, Brand, Product), Alta (Product), BookClub (Website, Brand), SimConverse, Build Club, Million, Superpower, Krazam.
3. Services — H2 "we only do what we’re best at". DESIGN: visual brand identity, website design, social assets, motion design. DEVELOPMENT: full-service websites, design engineering, animations + motion, one-off marketing pages.
4. Testimonials — heading "kind words from the best in the game."; 11 nama (lihat §7).
5. Principles — H2 "hills we'll die on"; 9 item bernomor.
6. Closing CTA — heading "now that you know our vibes"; "so if our approach resonates with you, we should talk."; link "book a call", "get your free deck", "tell us about your project", "view all work", "view all services".
7. Footer — marquee "book a call" berulang di area bawah + gambar pola biru besar; link "careers", "deck", "services". TIDAK ADA copyright line, alamat, email, telepon, atau social link di footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- Testimoni: 11 orang, urut: aiden bai @ million, hannah ahn @ superpower, ben burke @ krazam, aiden roberts @ simconverse, annie liao @ build club, sam zheng @ curiousthing, alex valente @ redactive, dan farahani @ bookclub, jenny wang @ alta, shiva kilaru @ krazam, luke langford @ userflux. Teks kutipan TIDAK dibangun verbatim — hanya nama + panel catatan "quote text not verified".
- Prinsip (9): "1. WE DON'T DO REVISIONS", "2. WE DON'T DO MEETINGS", "3. WE DON'T DO DEADLINES", "4. WE DON'T DO CLIENTS WHO DON'T CARE", "5. WE DO QUALITY OVER QUANTITY", "6. WE DO SMALL TEAMS WITH BIG TALENT", "7. WE DO DESIGN AS A COMPETITIVE ADVANTAGE", "8. WE DO CARE ABOUT PEOPLE", "9. WE DO HAVE FUN". Supporting copy tiap item hanya diringkas di laporan (mis. item 1: revisi membuang waktu semua orang) — tidak dibangun verbatim.
- Thumbnail proyek: sangat blur/pixelated di screenshot; saat load pertama browser melaporkan 0 decoded dan 46 pending HTML images; setelah reload 2 decoded. Ini mungkin gaya blurred-placeholder situs, dicatat sebagai teramati, BUKAN gambar rusak terkonfirmasi.
- Gambar footer: 2 gambar HTML unavailable dilaporkan di bawah halaman; gambar pola biru besar tetap terlihat di screenshot.
- Cookie dialog: TIDAK ADA. Loader: TIDAK ADA. Video: TIDAK ADA.
- Reload: kembali ke posisi footer, judul dan URL sama, konten tidak berubah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Header (sticky) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 2 | Marquee footer "book a call" | 60s linear infinite (footer-marquee-forward/backward di CSS) | linear | terverifikasi |
| 3 | Heart pulse | 1s var(--ease-out-quad) infinite (heart-pulse di CSS) | ease-out-quad | terverifikasi |
| 4 | Pulse | 2s cubic-bezier(.4,0,.6,1) infinite (pulse di CSS) | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 5 | Hover / transisi | transition-duration .15s (5×), .2s (2×), .3s (1×) di CSS; duration classes 150/200/300ms | ease-out (11×) tersering | terverifikasi |
| 6 | Thumbnail proyek (blur) | tidak tercatat (46 gambar pending saat load pertama; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 7 | Testimoni | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |
| 9 | Video | 0 <video> di HTML mentah; tidak ada video teramati | tidak tercatat | tidak terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Marquee footer "book a call" (60s linear infinite dari CSS).
- Header sticky.
- Thumbnail blur (placeholder style, bukan gambar rusak).

## 9. SUBPAGE
- /pricing — 404. Judul tetap "lowercase - the technical design studio". TIDAK ADA redirect. Teks persis: "404" dan "This page could not be found." TIDAK ADA header, footer, H1, H2, tombol, atau harga.
- /about — 404, sama seperti /pricing.
- /blog — 404, sama seperti /pricing.
- /contact — 404, sama seperti /pricing.
- /careers — ada. Judul: "lowercase - the technical design studio". Header seperti homepage. Eyebrow: "FOR THE PLAYFUL AND CURIOUS". H1: "we look for people who take every opportunity to create something better than their last." TIDAK ADA H2 di atas. Job: "BRAND/WEB DESIGNER sydney (or remote with timezone overlaps)" dan "CREATIVE DEVELOPER sydney (or remote with timezone overlaps)". H3: "we aim to be the best, not the biggest. so when it comes to hiring we select carefully. you’ll find yourself at home if you..." Lalu H3: "OBSESS OVER THE DETAILS", "EXPERIMENT, PLAY", "SEEK DISCOMFORT", "LIVE, LOVE, AND HEHE".

## 10. FOOTER
- Marquee "book a call" berulang + gambar pola biru besar; link "careers", "deck", "services". TIDAK ADA copyright line, alamat, email, telepon, atau social link.

## 11. ALUR PENGGUNA
- Hero → Work → Services → Testimonials → Principles → CTA → Marquee → Footer.
- /pricing, /about, /blog, /contact → halaman 404 polos yang sama; /careers halaman nyata.

## 12. YANG BELUM PASTI
- Apakah thumbnail blur adalah placeholder atau gambar gagal load — dicatat sebagai teramati, bukan rusak terkonfirmasi.
- Supporting copy tiap prinsip — hanya ringkasan di laporan, tidak dibangun verbatim.
- H1 counts: 1/0/0/0/0/1 (index/pricing/about/blog/contact/careers — 404 tanpa H1).
- §8A counts: 10 baris (4V/1B/5X); sel Durasi/Easing terisi: 12.
