# SPESIFIKASI REPLIKA — Pica Collective 99 (#785, Lapa, batch 157)

## 1. IDENTITAS
- Situs: Pica Collective 99 — https://picacollective99.example
- Nomor: #785 (fase 2 Lapa)
- Folder: `lapa/kins-agency/`
- Judul tab homepage: "Pica Collective 99 ✦ Global Branding Agency for Startups & Challenger Brands"

## 2. RINGKASAN
Pica Collective 99 adalah konsultan branding global untuk startup. Homepage: hero raksasa "BE THE ONLY", proyek featured, partner, 3 cara, awards, testimoni bernama (teks quote TIDAK tercatat), CTA penutup. TIDAK ADA H1 di halaman mana pun. Pola loading blank-putih-lalu-render di semua halaman. /pricing, /blog, /careers semuanya 404 "Page Not Found"; /about dan /contact live. TIDAK ADA cookie dialog, TIDAK ADA video yang teramati (21 &lt;video&gt; ada di HTML mentah).

## 3. STRUKTUR NAVIGASI
- Navigasi pill di tengah: link "Home", "Work", "Approach", "About", "Services", "Contact", "FAQ", "For AI Agents", "Fetus" (footer; nav header tidak dirinci di laporan — dibangun dari link footer yang tercatat).
- Kursor dengan sparkle kecil.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #f7f7f7, #d4d4d4, #fff2f2, #e6fff0, #faf2ff, #e6f3ff, #c2c2c2; desain: latar putih, tipe hitam sangat besar, tombol pill hijau mint dan aksen.
- Font (terminal): "Conduit ITC Pro Regular", "Geist", "Inter", "Manuka Black", "RX100", "Fragment Mono".
- Ukuran teks tersering (terminal, style blocks): 14px, 12px, 16px, 18px, 28px, 26px, 80px, 70px. Breakpoint Framer: 810 / 1200. prefers-reduced-motion: 0 aturan.
- Transisi (terminal): transition: opacity 1s ease, visibility 1s ease (1 aturan). Keyframe framerCursorPopAway ada di CSS; durasi tidak tercatat.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: "BE THE ONLY" raksasa (huruf chrome/mint cair, glow mint di bawah); sub-copy ringkasan (Pica Collective 99 adalah konsultan brand strategis yang menemukan ruang tak diklaim di pasar dan membangun brand di sekitarnya); tombol/link "View All Projects" dan "Find your Only".
2. "Featured Projects" + kartu proyek.
3. "Our Partners" (logo strip: PepsiCo, Mountain Dew, Die Antwoord, Chappie, Google, Namaha).
4. "Three ways we make you the Only" — brand strategy, branding, websites; layanan contoh "Brand Audit", "Positioning", "Visual Identity", "Design Systems", "Website Design", "Ecommerce"; link "The Only Way".
5. "Awards & Recognition" — daftar press/awards panjang seputar "Fetus" dan "Zerocircle" ("Honorable Mention", "Site of the Week").
6. "You might be ready for Pica Collective 99 if:" — 5 pernyataan (contoh: "Your brand looks like everyone else in the category.").
7. Testimoni "What leaders say about working with Pica Collective 99" — bernama: Die Antwoord x Chappie, Namaha Healthcare, Zerocircle, PepsiCo, Play It, Control Z; teks quote TIDAK tercatat — dibangun sebagai panel nama + catatan "quote text not verified".
8. Penutup "There's a space in your market that no one has claimed yet." + footer CTA "Let's find your only."
9. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga. Statistik /about: "2020", "8", "60+ projects", "40+ Awards", "2 Cities", "12+ clients".
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA di halaman mana pun. H2: satu level-2, "The work", di tampilan scroll. H3: "BE THE ONLY", "Stop competing. Start owning.", "Three ways we make you the Only", "What leaders say about working with Pica Collective 99", "Let's find your only."
- Kartu proyek: "Die Antwoord Website" (Music, South Africa), "Lore Website" (Fashion, Tech, India), "Zerocircle Website" (Tech, India), "Play It" (Consumer Goods, India), "Google Japan" (Technology), "Greed" (QSR, India), "Namaha Healthcare" (India), "Mountain Dew" (Beverages, India). Kutipan pendek: "We helped turn serious material science into a website people could actually act on."
- Marquee: "ONLY THE ONLY ✦ ONLY THE ONLY ✦" (scrolling).
- Animasi: scroll-triggered reveals — section dan gambar proyek muncul saat scroll; huruf hero dengan fill cair/chrome yang bergerak; TIDAK ADA video yang terlihat; gambar proyek berupa still images.
- Loading: load pertama screenshot hampir seluruhnya putih kosong, hanya sparkle hitam kecil di tengah; teks hero muncul setelah scroll / beberapa detik; pola blank-then-render yang sama di /about, /contact, dan halaman 404. Setelah reload, blank state yang sama terjadi lagi, lalu hero render. Selain itu homepage termuat penuh sampai footer; TIDAK ADA gambar rusak/error.
- Footer (homepage, /about, /contact): link "Home", "Work", "Approach", "About", "Services", "Contact", "FAQ", "For AI Agents", "Fetus"; "hello@picacollective99.example"; "+91 7838430665"; "Linkedin", "Instagram", "Start a project"; wordmark "Pica Collective 99" raksasa full-width.
- Cookie dialog: TIDAK ADA di halaman mana pun. Sign-in, form, video player, iframe: TIDAK ADA yang terdaftar di tampilan halaman.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero letters (liquid/chrome fill) | fill krom/cair pada huruf hero bergerak (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 2 | Blank-then-render | halaman mula-mula blank putih + sparkle, lalu render setelah beberapa detik/scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Scroll reveals | section dan gambar muncul saat scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 4 | Marquee "ONLY THE ONLY" | marquee bergerak (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Transisi opacity | transition: opacity 1s ease, visibility 1s ease ada di CSS inline | ease | terverifikasi |
| 6 | Cursor sparkle | keyframe framerCursorPopAway ada di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Video | 21 <video> di HTML mentah (loop, muted, playsinline, preload none); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Loader / preloader | loader ada di HTML mentah (div#framer-preloader + script) | tidak tercatat | terverifikasi |
| 9 | Gambar | semua gambar ter-decode; tidak ada pending/gagal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Scheduling /contact | "Loading" + spinner di area scheduling /contact setelah ~5 detik; kalender/form tidak tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Marquee "ONLY THE ONLY ✦ ONLY THE ONLY ✦".
- Testimoni: panel nama + catatan (tanpa teks quote).
- Kartu proyek sebagai panel berlabel (bukan gambar).
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404. TIDAK ADA H1/H2. Satu-satunya heading level 3: "Page Not Found" (tipe hitam condensed besar, tengah, halaman putih polos) + tombol pill mint "Go Back >". TIDAK ADA harga, plan, copy, navigasi, atau footer. Render setelah ~5 detik; dua tampilan pertama masih blank putih + sparkle.
- /about — TIDAK ADA H1/H2. H3: "STOP COMPETING. START OWNING.", "OUR WHY", "Our mission is simple.", "How we work", "People over Titles", "Why we're not for everyone", "The kind of clients we're built for", "Not for you, if", "Meet the humans behind Pica Collective 99", "Where We Stand", "We're Hiring", "Let's find your only." Copy ringkasan (dari laporan): hero "STOP COMPETING. START OWNING."; intro tentang Pica Collective 99 sebagai konsultan branding dan kreatif global yang menemukan ruang tak diklaim di pasar; misi tentang membangun brand yang "own the room" bukan membaur; "Our mission is simple."; proses "01 Discover", "02 Design", "03 Develop", "04 Deliver"; nilai "01 Make it Obvious", "02 Take Your Time, Not Ours", "03 Honest Conversations", "04 Care is Everything"; daftar "Not for you, if" termasuk "You want to look like everyone else." Statistik: "2020", "8", "60+ projects", "40+ Awards", "2 Cities", "12+ clients". Tim "Meet the humans behind Pica Collective 99": "Pranjal Kaila, Founder, Creative Director", "Parth Sharma, Co-founder, Creative Director", "Vanshika, Junior Creative Designer", "Sadhna, Junior Creative Designer", "Naman, Junior Designer", "Ishaan, Junior Designer", "Akshat, Junior Designer", "Niharika, Junior Visual Designer". Hiring: "We're hiring for:" (TIDAK ADA peran yang terdaftar di tampilan), "Send your porfolio" [ejaan seperti yang ditampilkan], "hello@picacollective99.example". Dua tampilan pertama blank putih + sparkle; hero render setelah ~5 detik.
- /blog — 404 identik dengan /pricing. TIDAK ADA H1/H2; H3 "Page Not Found" + "Go Back >". TIDAK ADA post blog, navigasi, atau footer.
- /contact — TIDAK ADA H1/H2. H3: "FIND YOUR ONLY", "Looking to be next of kin?", "Let's find your only." H5: "Or reachout to". Copy: hero "FIND YOUR ONLY"; "Ready when you are."; ringkasan: booking free 30-minute discovery call; "Or reachout to"; "hello@picacollective99.example" dan "+91 7838430665", tombol "COPY EMAIL" dan "COPY PHONE NUMBER"; "Linkedin" dan "Instagram"; "Schedule a call". TIDAK ADA field form yang terdaftar. Area scheduling masih "Loading" + spinner setelah ~5 detik; kalender/form tidak terlihat.
- /careers — 404 identik dengan /pricing. TIDAK ADA H1/H2; H3 "Page Not Found" + "Go Back >". TIDAK ADA peran/copy/navigasi/footer. (Halaman /about memuat copy hiring dan "hello@picacollective99.example", tapi /careers sendiri tidak termuat.)

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → proyek → partner → 3 cara → awards → kesiapan → testimoni → penutup → footer. /pricing, /blog, /careers → 404; /about dan /contact live.

## 12. YANG BELUM PASTI
- 0 H1 di HTML mentah; 0 H1 di observasi browser — konsisten. TIDAK ADA H1 yang dibangun di halaman mana pun.
- 21 &lt;video&gt; di HTML mentah (Framer, loop, muted, playsinline, preload none, dengan poster); TIDAK ADA video teramati di browser — TIDAK dibangun sebagai video.
- 0 "cookie" di HTML mentah; 15 hit "loader" (script + div#framer-preloader).
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 8.
