# PROMPT FINAL — Halcyon Co Plus (#735, Lapa, batch 147)

Replika 1:1 situs Halcyon Co Plus (https://halcyoncoplus.example) — homepage + 5 sub-halaman (4 halaman 404 dengan template yang sama; /contact redirect ke /contacts/). Tulis SEMUA copy dari spesifikasi `spesifikasi-mun-rooftop.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Loader: overlay full-screen navy gelap + bintang putih empat titik, hilang setelah beberapa detik (hanya di homepage).
- Cookie dialog di semua halaman, fixed tengah atas: heading "Notice", teks persis sesuai spesifikasi §7, tombol "Learn more and customize", "Reject", "Accept", link inline "privacy policy", "cookie policy".
- Header: fixed/sticky. Kiri: tombol hamburger. Tengah: logo "MÙN". Kanan: "CONTACT US". Menu hamburger: "1. SIGNATURE", "2. MENU", "3. SPACES", "4. DOUBLETREE", "5. EVENTS".
- Hero: langit malam berbintang + bulan besar. H1 "WHERE DRINKING IS OUT OF THIS WORLD" (2 baris, letter-spacing lebar). Teks: "Halcyon Co Plus COCKTAIL BAR IS AN ENCHANTING LOCATION WITH A PANORAMIC TERRACE." Panel video berlabel "Unable to play media." (BUKAN video). Badge melingkar "RESERVE NOW RESERVE NOW …" di kanan bawah.
- Intro/marquee: huruf besar parsial ("FTOP", "R") + panel foto kubah Santa Maria Maggiore + tombol "CLOSE".
- Signature cocktail list: H2 "TEN DISTRICTS, TEN STORIES, TEN COCKTAILS. SPIRITS OF ROME, THE NEW SIGNATURE COCKTAIL LIST, IS OUR LIQUID INTERPRETATION OF THE HISTORIC HEART OF THE CITY." + tombol "CHOOSE YOUR DISTRICT" + panel distrik "Rione Monti" (panah kiri/kanan) + panel gambar broken berlabel (BUKAN gambar).
- List: "01 SIGNATURE", "02 MENU", "03 SPACES".
- "ENJOY ROMA MONTI": marquee line "ENJOY ROMA MONTI ENJOY ROMA MONTI" + copy teras sebagai teks deskriptif mengikuti ringkasan spesifikasi §5 + H2 "THE VIEW OVER RIONE MONTI AND THE DOMES OF SANTA MARIA MAGGIORE IS BREATHTAKING, AND FROM SUNSET ONWARDS IT BECOMES MAGICAL."
- Spaces/Events: "01 SPACES", "02 EVENTS" + "DISCOVER THE MAGIC OF THE NIGHT FROM THE TOP OF RIONE MONTI".
- Reservations (panel hijau): "RESERVATIONS" + "BOOK YOUR PLACE AT MÙN" + tombol "RESERVE NOW".
- Contact form: "CONTACT US" + "We'd love to hear from you" + field "FULL NAME", "E-MAIL", "YOUR MESSAGE" + consent "I agree to the processing of my personal data for the purposes set out in the privacy policy." + tombol "Contact us" (disabled).
- Footer: "MÙN" besar + "P.za dell'Esquilino, 1, 00185 Roma RM" + "+39 06 4577 4508" + link "Cocktail List", "Spaces", "Double Tree", "Events", "Contacts", "PRIVACY POLICY", "COOKIE POLICY", "COOKIE PREFERENCES" + Instagram + badge "VISITROME.COM AWARDS HIGHLY COMMENDED 2026", "DOUBLETREE by Hilton ROME MONTI", "ENJOY ROMA MONTI".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, careers.html — SEMUA template 404 yang sama: judul tab "Page Not Found - Mùn", TIDAK ADA H1, H2 "Errore 404: pagina non trovata", link "TORNA ALLA HOME PAGE", footer terlihat. Cookie dialog ada. TIDAK ADA loader.
- contact.html: konten /contacts/ (redirect). Judul tab "Contact us | Halcyon Co Plus cocktail bar Rome". TIDAK ADA H1. H2 "CONTACT US" + H2 "Halcyon Co Plus COCKTAIL BAR IS AN ENCHANTING LOCATION WITH A PANORAMIC TERRACE." Panel hijau "RESERVATIONS" di atas panel kontak krem dengan form "Modulo di contatto" (field + consent + tombol "Contact us" disabled). TIDAK ADA loader atau video di atas.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Video hero TIDAK dibangun sebagai video; gambar broken TIDAK dibangun sebagai gambar.
- Copy teras "ENJOY ROMA MONTI" dibangun sebagai ringkasan, BUKAN kutipan verbatim.
- Logo tengah header dibangun sebagai wordmark "MÙN" (tidak jelas terbaca di observasi).
- TIDAK ADA harga di situs ini.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (bintang 4 titik) | terlihat di browser; durasi tidak tercatat di CSS (terminal diblokir) | tidak tercatat | BELUM terverifikasi |
| 2 | Hero (video tidak bisa diputar) | video hero "Unable to play media." (teramati di browser) | tidak tercatat | tidak terverifikasi |
| 3 | Header (fixed/sticky) | header fixed/sticky (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 4 | Marquee "ENJOY ROMA MONTI" | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Duplikasi teks H1 (animation layer) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Cookie dialog | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Panel distrik (panah kiri/kanan) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Badge "RESERVE NOW" melingkar | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Gambar pending/broken | gambar pending teramati di browser | tidak tercatat | tidak terverifikasi |
| 10 | Transisi hover tombol/link | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- **TERMINAL DIBLOKIR — BELUM TERAMATI.** Sumber: https://halcyoncoplus.example — dicek terminal 28 Nov 2026: curl mengembalikan (52) Empty reply from server pada percobaan pertama DAN pada 1 retry yang diizinkan. HEAD mengembalikan 200 OK via nginx, body GET kosong. TIDAK ADA bypass yang dilakukan. Tidak ada nilai CSS terukur (durasi, easing, font, warna, breakpoint, radius, ukuran teks, class H1/container/grid) — semua "tidak tercatat". §8A di atas hanya dari observasi browser yang terverifikasi, sesuai aturan Moy.
- Folder /tmp/mun-rooftop-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
