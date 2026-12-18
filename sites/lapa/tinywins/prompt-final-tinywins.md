# PROMPT FINAL — Velora 97 (#726, Lapa, batch 146)

Replika 1:1 situs Velora 97 (https://velora97.example) — homepage + 5 sub-halaman (3× 404, /about dan /careers halaman nyata). Tulis SEMUA copy dari spesifikasi `spesifikasi-tinywins.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header pill abu-abu muda: logo "SHIPYARD Velora 97", nav Work, Approach, About, Careers, News, Contact; tombol "Latest Wins" dengan titik merah. Header sticky, bersembunyi saat scroll ke bawah (sticky tidak diklaim penuh).
- Loader: layar hitam dengan logo putih "TW®" yang hilang setelah load.
- Hero: H1 "The only thing that matters is how you make them feel" (huruf kapital besar, dua baris); "We build brands that triumph with emotion."; stats "357% average client value growth", "7 unicorns and counting", "$10B+ raised by Velora 97 portfolio companies"; tombol "Play reel"; pita hitam dengan wordmark putih "Velora 97".
- Emotional spectrum: H2 "LET’S MAKE THEM FEEL SOMETHING"; galeri horizontal 16 case-study (Joby, Halo, Cottonball, Amesa, Axum Capital, Shield AI, Mienne, Azione, FreeGame, Keyes, Hallandale, Tony Robbins, Supergut, Veritas, Noble Machines, Albertsons); garis "Make them feel …" (elevated, radiant, fortified, turned on, healthy, steady, purposeful, at home, alive, bold, transformed, seen); dotted progress bar.
- Brand statement: H2 "Velora 97 is a global feelings studio that builds obsession-worthy brands for the modern age."
- Services: Strategy (Platform, Positioning, Brand Architecture, Naming), Verbal Identity, Visual Identity, Digital Experience, Go to Market Strategy, Future Evolution; logo klien Samsung Ads, Joby, Hoka, Budweiser, Disney, Hyundai.
- Selected Work: Cottonball — "Cultivating a couture skincare experience"; Amesa — "Pioneering engineered intelligence"; Shield AI — "Building the future of defense"; FreeGame — "Redefining representation for a new era of athletes"; Mienne — "Awakening the senses"; link "↳ All Work ⁵⁶". Area FreeGame tampil sebagai kotak hitam (catatan).
- Shipyard (latar biru): H2 "Independent by nature. Backed by Shipyard."; "An independent creative studio within Shipyard, crafting thoughtful identities, campaigns, and experiences for ambitious brands."; link "↳ Explore Shipyard".
- Feeling Vital: H2 "Feeling Vital"; "Beauty. Wellness. Healthy living. We turn differentiation into desire and brands into category leaders."; Cottonball, Mienne, ReSpin, Hallandale, Hydrinity, Senté.
- Feeling Future-proof: H2 "Feeling Future-proof"; "Industrial. Intelligence. Defense. We turn market-edge technology into clarity, credibility, and narrative power."; Shield AI, Noble Machines, Field AI, Halo, Amesa, Outpost, Neros, Scout AI.
- Approach: "From machines powered by code to beauty powered by culture, the starting point never changes: define the feeling first."; link "Learn More".
- News: H2 "Dollars raised. Accolades earned. horizons conquered." (huruf "horizons" kecil seperti aslinya); "Latest partnerships, launches, recognition, and press"; 5 artikel sesuai spesifikasi; link "See more".
- Footer: "Let’s win together"; "hello@velora97.example"; nav Work, About, Approach, News, Careers; "Connect On": Instagram, LinkedIn, X; wordmark besar "SHIPYARD Velora 97". TIDAK ADA copyright line.

## SUB-HALAMAN
- pricing.html, blog.html, contact.html: 404 identik. Judul "404 — Page Not Found | Velora 97 | Velora 97". H1 "404". Teks: "This page doesn't exist. If you followed a link here, it's stale — everything that does exist is one hop away below." H2 "WHERE TO LOOK NEXT" (6 link + deskripsi) dan "MACHINE-READABLE INDEXES" (sitemap.xml, llms.txt, llms-full.txt, openapi.json). Header seperti homepage. TIDAK ADA harga, cookie dialog, loader, atau video.
- about.html: TIDAK ADA H1 — hero adalah teks kutip "‘BUT IT WAS / ONLY A / TINY WIN’" sebagai teks display besar, BUKAN H1. TIDAK ADA H2 di atas. Header dengan "About" aktif.
- careers.html: hero kuning terang. H1 "GLOBAL MINDS AT WORK". Teks: "Coast to coast and across continents, our around-the-clock creative team builds irrational love for brands everywhere." Link "↳ Jump to open roles".

## ATURAN
- 0 video, 0 gambar, 0 inline script. 3 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 di about.html (tidak punya H1 live).
- JANGAN mengarang testimoni atau teks apa pun. Panel catatan bila perlu.
- TIDAK ADA cookie dialog di situs ini — jangan bangun.
- TIDAK ADA harga layanan — jangan bangun harga.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader (black screen, TW®) | 0 "loader" di HTML mentah; loader teramati di browser (black screen, TW®); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 2 | Header hide/show saat scroll | tidak tercatat (sticky/fixed tidak terkonfirmasi penuh) | tidak tercatat | BELUM terverifikasi |
| 3 | Hero pinned (scroll-driven) | sticky top-0, height 250vh di HTML mentah; durasi scroll tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Galeri "Emotional spectrum" (horizontal scroll) | tidak tercatat (galeri bergerak horizontal saat scroll; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 5 | Case-study fade-in | 0.32s (animation .32s cubic-bezier(.23,1,.32,1) case-study-fade-in-only di CSS) | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 6 | Tombol "Play reel" | transition-colors di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Stats hero | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Dotted progress bar (galeri) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Video (hero + 2×) | 3 <video> di HTML mentah (hero autoplay muted loop playsinline; 2× mp4 sama, preload none); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | Gambar FreeGame (kotak hitam) | gambar pending teramati di browser (area hitam solid); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora97.example — dicek terminal 28 Nov 2026, homepage 373.087 byte, CSS 1 file, total 119.538 karakter.
- Font: ABC Gramercy (Regular + Italic) + Suisse Intl (Book, Medium, SemiBold). File: ABCGramercy_Regular-s.p.aea47275.woff2, ABCGramercy_RegularItalic-s.p.fd9f9ce9.woff2, SuisseIntl_Book-s.p.846f2a52.otf, SuisseIntl_Medium-s.p.5b8a0702.otf, SuisseIntl_SemiBold-s.p.191fa830.otf.
- Warna token: --color-tiny-blue #00b5fb, --color-tiny-green #35a755, --color-tiny-light-blue #b3d9fe, --color-tiny-light-green #c2ebc3, --color-tiny-light-orange #feeadb, --color-tiny-light-pink #ffaed7, --color-tiny-light-purple #e1e7ff, --color-tiny-light-yellow #faff89, --color-tiny-orange #ff6f0a, --color-tiny-pink #ff70a7, --color-tiny-purple #b58df0, --color-tiny-yellow #ffff47, --color-tiny-white #fff, --color-tiny-black #000.
- Durasi & easing: duration classes 500ms (3×), 300ms (2×), 75/150/200/600/700ms (1× tiap); satu-satunya animation: .32s cubic-bezier(.23,1,.32,1) case-study-fade-in-only; satu-satunya @velora97: case-study-fade-in-only. Easing tersering: ease (27×), ease-out (10×), cubic-bezier(.33,1,.68,1) (6×), ease-in-out (4×).
- Layout & mobile: grid 1 kolom HP / md:2 / md:6; breakpoint 640 / 768 / 1024 / 1280 / 1536 px; radius tersering 4px, 6px; ukuran teks tersering .75rem, 1.125rem, .875rem, 1rem, 2rem, 18px, 24px. prefers-reduced-motion: 2 aturan.
- H1 di HTML mentah: ADA (1×, class sr-only): "The only thing that matters is how you make them feel". Hero pinned: sticky top-0, height 250vh. Tombol "Play reel": transition-colors (durasi tidak tercatat di class).
- 3 elemen <video> di HTML mentah (hero autoplay muted loop playsinline; 2× mp4 sama, preload none, poster) TIDAK dibangun sebagai video.
- 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah; "TW®" tidak ada di HTML mentah (loader digerakkan JS).
- Meta description: "We design for feelings - brand, digital, and campaign work that makes people remember, trust, and choose."
- Folder /tmp/tinywins-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
