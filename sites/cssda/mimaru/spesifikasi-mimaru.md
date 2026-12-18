# Spesifikasi — Harbor Craft Lab (batch 254, situs #1270, CSSDA)

- URL: https://harborcraftlab.example (redirect ke https://harborcraftlab.example)
- Judul tab: beranda "APARTMENT HOTEL Harbor Craft Lab"; /pricing, /blog, /contact, /careers "Not Found | APARTMENT HOTEL Harbor Craft Lab" (404); /about "Find Your Harbor Craft Lab | About Harbor Craft Lab | APARTMENT HOTEL Harbor Craft Lab" (nyata).
- Sumber: laporan inspeksi visual batch 254 (observasi browser 30 Nov 2026) + inspeksi terminal 30 Nov 2026.

## §1 Struktur halaman
- `index.html` — beranda (hero + Travel Style Finder + Experience at Harbor Craft Lab + Harbor Craft Lab Series + Stories + Special Offers + Travelers' Voices + FAQ + News + Find Harbor Craft Lab + footer).
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 identik (H1 "Not Found", header/footer lengkap).
- `about.html` — halaman About nyata (H1 "Our Inspiration").

## §2 Header & footer
- Header: bar pill putih — terlihat di atas saat tiba dan setelah Home, tetapi bersembunyi saat scroll ke bawah (bukan fixed persisten; class .is-hide di CSS). Isi: logo "APARTMENT HOTEL Harbor Craft Lab", "Menu", "About Harbor Craft Lab", "Find Harbor Craft Lab", "Search by List", "Search by Experiences", "Search by Destination", "Bookmark", "My Page", "Language English" (English, 中文, 日本語, 한국어, Deutsch, Bahasa Indonesia), "BOOK".
- Banner cookie FIXED kanan bawah di semua halaman: "This website uses cookies." + tautan "Details" + tombol "×" / "Close".
- Pop-up Black Friday FIXED tengah-kanan di beranda + About (TIDAK di 404): "BLACK FRIDAY SALE", "Now till Dec.3", "Click here for details", "Book now for the New Year holidays or cherry blossom season!", tombol "×" / "Close". Muncul setelah layar pertama / beberapa detik.
- Footer (sama di beranda, About, dan 404): TIDAK ada alamat pos, telepon, atau email. "COPYRIGHT © HARBOR HOTEL MANAGEMENT CO., LTD. ALL RIGHTS RESERVED.", "HARBOR HOTEL MANAGEMENT Example Group®"; tautan News, FAQ, Contact Us, Sustainability, Travel Agent, Instagram, Facebook, YouTube, Terms of Use, Global Privacy Policy, Membership Regulations, Social Media Terms of Use, Social Media Policy, Accommodation Contract, Specified Commercial Transactions Act, Operating Company, Recruit + tautan bahasa.

## §3 Hero & bagian beranda
- Hero: H1 "Stay Together, Feel at Home in Aoshima", sub-teks "Find Your Harbor Craft Lab", "Experience at Harbor Craft Lab Watch the video", "Scroll", tombol "Search"; tab pencarian "Search by List" (H2 + H3), "Search by Experiences" (H3), "Search by Destination" (H3).
- H2 "Travel Style Finder".
- "Experience at Harbor Craft Lab": H2 "Experience at Harbor Craft Lab The Family Trip" (video panel "Unable to play media."); H2 listing-only "Experience at Harbor Craft Lab The Couple's Trip", "Experience at Harbor Craft Lab The Friends' Trip" (masing-masing video panel).
- H2 "For a precious trip that makes you want to come back." + H3 "Unwind at Harbor Craft Lab like you would at home", "Together, let's create a trip that is uniquely "you"", "Travel effortlessly without the hassle of hotel searches".
- H4 listing-only: "Rooms varying in size from roughly 40 to 100 m2", "Comfortable living room and dining space", "Up to 10 guests can stay together depending on the room type", "Staff who feel like friends are here for your support", "Support for concerns and problems during travel", "29 locations in Eastport, Bayport, Old Capital", "Convenient location, close to the station".
- H2 listing-only: "Travel effortlessly with family and friends in your own style. Welcome to Harbor Craft Lab, the urban area apartment hotel."
- H2 "Harbor Craft Lab Series" + carousel manual (3 slide masing-masing, "Next slide", "Go to slide 1/2/3"; tidak auto-advance): H3 "Harbor Craft Lab SUITES Eastport Riverside" (SEEN, sebagian) + H3 listing-only "APARTMENT HOTEL Harbor Craft Lab -SUITES-", "APARTMENT HOTEL Harbor Craft Lab", "Harbor Craft Lab Eastport North Gate", "Harbor Craft Lab SUITES Eastport Bridge Ward", "Harbor Craft Lab Eastport East Canal", "Harbor Craft Lab Eastport Station East", "Harbor Craft Lab Eastport Hill Ward", "Harbor Craft Lab Eastport Park Ward Shrine Lane", "Harbor Craft Lab Eastport Park Ward North", "Harbor Craft Lab Eastport Park Ward East", "Harbor Craft Lab Eastport Park Ward Market Lane", "Harbor Craft Lab Eastport Gallery Ward East", "Harbor Craft Lab Eastport West Ward West", "Harbor Craft Lab Eastport Bridge Ward Water Gate", "Harbor Craft Lab Eastport Eight Bridges", "Harbor Craft Lab Eastport Riverside Station", "Harbor Craft Lab SUITES Old Capital Central", "Harbor Craft Lab Old Capital Kawaramachi Gojo", "Harbor Craft Lab Old Capital Station", "Harbor Craft Lab Old Capital Shinmachi Sanjo", "Harbor Craft Lab Old Capital Shijo West (Formerly Known as Harbor Craft Lab Old Capital Nishinotoin Takatsuji)", "Harbor Craft Lab Old Capital Nijo Castle", "Harbor Craft Lab SUITES Old Capital Shijo", "Harbor Craft Lab Bayport South Ward Station Annex (Opened on October 1, 2026)", "Harbor Craft Lab Bayport Canal Ward Central (Opened on September 1, 2026)", "Harbor Craft Lab Bayport Canal Ward North", "Harbor Craft Lab Bayport Canal Ward East", "Harbor Craft Lab Bayport South Ward Station", "Harbor Craft Lab Bayport Canal Ward West", "Harbor Craft Lab Bayport South Ward North".
- H2 "Stories".
- H2 "Special Offers" (tanpa harga): "BLACK FRIDAY SALE — Up to 60% OFF Stays from December 2025 to March 2026" (ditampilkan sebagai "2025.12.01 - 2026.03.31"), "New Hotel Openings — Enjoy Up to 30% OFF!", "Long Stay Discount", "Early Bird Discount — Stay for up to 4 nights with a 10% discount", "Harbor Craft Lab x Pocket Pals — Discover the Pocket Pals Room!", "The Best Time to Visit Eastport, Old Capital, and Bayport".
- H2 "Travelers' Voices" — nama saja: "Lena and family".
- H2 "FAQ" + H3: "Can I make a reservation with an early check-in or late check-out?", "Where can I park my car?", "Is breakfast included in the room rate?", "Can I send my luggage ahead to Harbor Craft Lab?", "Are there any rooms available for 5 or more people?", "What is the process for check-in and check-out?"
- H2 "News" + H2 "New Hotel Openings" + H3 "Notice of Temporary Suspension of Booking and Customer Service Phone Lines During the Year-End and New Year Holidays" + H3 listing-only "Harbor Craft Lab Bayport South Ward Station Annex and Harbor Craft Lab Bayport Canal Ward Central Open This Fall: Discover Two New Ways to Enjoy Bayport", "Now Open: Harbor Craft Lab SUITES Old Capital Central", "What's New".
- H2 "Find Harbor Craft Lab" + H3 "Search by List", "Search by Experiences", "Search by Destination", "Travel Style Finder" + daftar hotel "[Eastport]", "[Old Capital]", "[Bayport]".

## §4 Heading (urutan halaman, semua SEEN kecuali yang ditandai)
- Lihat §3 untuk daftar lengkap. Semua H2/H3/H4 di atas.

## §5 Formulir
- Tidak ada formulir yang terlihat (tab pencarian hero hanya tab, bukan formulir yang diisi).

## §6 Harga
- Tidak ada harga yang ditampilkan di beranda, About, atau 404. Penawaran hanya berupa persentase diskon.

## §7 Testimoni
- NAMA saja: "Lena and family" (di bawah "Travelers' Voices"). Tidak ada nama testimoni lain.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed + hide-on-scroll (.l-header position:fixed + .is-hide, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi transform 400ms (terverifikasi di CSS) | 0,4 detik (transition: transform 400ms) | cubic-bezier(0.215,0.61,0.355,1) | Terverifikasi |
| 3 | Transisi transform 850ms (terverifikasi di CSS) | 0,85 detik (transition: transform 850ms) | cubic-bezier(0.23,1,0.32,1) | Terverifikasi |
| 4 | Transisi warna/latar 200ms (terverifikasi di CSS) | 0,2 detik (transition: color 200ms, background-color 200ms) | cubic-bezier(0.25,0.25,0.75,0.75) | Terverifikasi |
| 5 | Reveal opacity 750ms + transform 1000ms (terverifikasi di CSS) | 1 detik (opacity 0,75 detik) | cubic-bezier(0.215,0.61,0.355,1) | Terverifikasi |
| 6 | Carousel "Harbor Craft Lab Series" (manual, "Next slide" / "Go to slide 1/2/3"; tidak auto-advance, teramati di browser) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | 4 `<video>` di HTML mentah (semuanya "Unable to play media.", terverifikasi di browser) | tidak berlaku (video tidak dapat diputar — "Unable to play media.", terverifikasi di browser) | tidak berlaku (tidak ada gerakan video) | Terverifikasi |
| 8 | Banner cookie + pop-up Black Friday fixed (terverifikasi di browser; aturan position:fixed bottom-right ada di CSS) | tidak berlaku (banner cookie + pop-up fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Loader/splash (tidak ada loader — halaman langsung ter-render, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 4 elemen video di beranda (hero + The Family Trip + The Couple's Trip + The Friends' Trip) — semuanya "Unable to play media" (still poster + tombol play, tidak diputar). 1 elemen video di About (The Family Trip). 0 iframe di listing dan di HTML mentah (1 iframe di HTML mentah beranda — lihat §12).
- Video dibangun sebagai panel berlabel (bukan pemutar video).

## §10 Testimoni
- Nama saja: "Lena and family". Teks kutipan tidak diverifikasi.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser H1: HTML mentah memuat 1 `<h1>` berisi tautan logo (gambar, tanpa teks); H1 browser "Stay Together, Feel at Home in Aoshima" BUKAN `<h1>` di HTML mentah. Build mengikuti listing browser (H1 = teks hero). Menunggu Moy.
- Raw vs browser video: 4 `<video>` di HTML mentah = 4 di listing browser. Raw iframe 1 vs 0 di listing browser.
- Terminal: homepage 127.201 byte; CSS 2 file 190.413 karakter (common.css + top.css). Font: a geometric sans, a serif / a mincho serif, a Aoshimaese sans. Warna: #222222, #eeebe9, #fcf6f4, #1c2a4e, #495571. Keyframes loop-slide / loop-slide-back / loop-slide-reverse ada tanpa durasi terpasang. Animasi loading 1.2s infinite paused (loading-circle, loading-container).
- /about: H1 "Our Inspiration"; ringkasan intro (perjalanan yang berkembang, kegembiraan bepergian bersama keluarga/teman tetap sama, menginap menengah-panjang); "Unwinding time. Endearing ties."; kartu video "Experience at Harbor Craft Lab The Family Trip"; pita biru gelap kosong besar di atas kartu Family Trip (panel catatan); statistik "Rooms varying in size from roughly 40 to 100 m2", "Up to 10 guests", "29 locations in Eastport, Bayport, Old Capital", staf "from 35 countries*" ("*As of January 2025.").
- 404: H1 "Not Found" + teks persis APA ADANYA termasuk spasi hilang "deletedor" ("The page you are looking for might have been deletedor its URL might have changed. Please return to the top page, or use the search.") + tombol "Back to Top Page".
