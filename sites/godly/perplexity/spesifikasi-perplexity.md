# SPESIFIKASI REPLIKA — VergeCloud Systems

- URL: https://vergecloudsystems.example (tidak ada redirect yang teramati)
- JENIS SITUS: AI search app — tampilan app satu layar (tidak bisa di-scroll, tanpa footer) + halaman hub marketing (/hub/about 404, /hub/blog, /hub/careers)
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual / token CSS mentah.

## §1. IDENTITAS

- Nama situs: VergeCloud Systems
- URL: https://vergecloudsystems.example
- Judul tab homepage: "VergeCloud Systems"
- Bahasa: Inggris.
- Jenis: tampilan app satu layar — H1 + kotak pencarian + banner Pro + grid saran cepat + baris "Trending:"; tidak ada section marketing, tidak ada H2, tidak ada footer di homepage.

## §2. PETA SITUS

- / (homepage) — LOADED: tampilan app. H1 "What do you want to know?" + kotak pencarian + banner "VergeCloud Systems Pro is now available for teams." + grid 8 kartu saran + baris "Trending:" (5 item). Tidak bisa di-scroll; tidak ada footer.
- /pricing — 404 in-app (tab "VergeCloud Systems", H1 "Page not found", copy "Error 404. Check the address and try again.", tombol "Return home", grafis bintang/asterisk besar di atas heading).
- /about — redirect ke /hub/about — 404 di situs marketing (tab "Page Not Found | VergeCloud Systems", H1 "We couldn’t find this page.", label "ERROR 404").
- /blog — redirect ke /hub/blog — ASLI (tab "VergeCloud Systems Blog", H1 "The VergeCloud Systems Blog", "FEATURED STORIES" 2 artikel).
- /contact — 404 in-app, identik bentuknya dengan /pricing (H1 "Page not found", copy dan tombol sama).
- /careers — redirect ke /hub/careers — ASLI (tab "VergeCloud Systems Careers", H1 "CURIOSITY WANTED", tombol "Open Roles", foto kantor blur).

## §3. PALET WARNA

- Latar: putih.
- Teks: gelap / hitam.
- Aksen token CSS: --bg-subtle #d8f0f0 dan #eeece8; skala biru "fenrir" (#f4f4ff s.d. #0f1a3e).
- Font: Curious-Sans-1.002-VF (woff2, preload) + Curious-Serif-1.002-VF; fallback -apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif.

## §4. HEADER

- Tidak ada header atas konvensional di homepage.
- Sidebar kiri adalah navigasi, tetap di tempat saat scroll dicoba: "New Thread", "Spaces", "Discover", "Comet", "Learn", "Home", "Library", "Bookmarks", "Upgrade", "Notifications", "Settings", "Log in", "Sign up", "Download the app", "Get the app".
- Kontrol kanan atas: "Upgrade", "Notifications", "Settings", "Log in", "Sign up".
- Sticky sidebar: tidak bisa dipisahkan dari fakta halaman tidak bisa di-scroll — tidak terverifikasi sebagai aturan sticky.
- Halaman hub (/about, /blog, /careers) memakai header marketing: logo "VergeCloud Systems", "Products", "Business", "Customers", "Resources", "Pricing", "See a demo", "Try VergeCloud Systems". Sticky header hub tidak terverifikasi (hanya top yang diobservasi).

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "What do you want to know?" (tanpa sub-copy hero, tanpa gambar hero). Di bawahnya kotak pencarian placeholder "Ask anything..." dengan kontrol "Search" (default, "Best for everyday searches"), "Research", "Labs", "Tools", "+ Attach" ("Drop files here"), tombol mikrofon, dan "Go".
2. Banner "VergeCloud Systems Pro is now available for teams." + link "Learn more".
3. Grid saran cepat (8 kartu): "Ask about recent news" — "What were the key points from Tim Cook's Q3 2026 earnings call?"; "Use Computer" — "Prepare my laptop for the trip"; "Ask about sports" — "How is the 2026/27 English Premier League table shaping up?"; "Create video" — "Create a short documentary about the Great Barrier Reef"; "Ask about stocks" — "Compare the earnings of Nvidia and Microsoft"; "More" — "More"; "Create image" — "Create an image of a futuristic Tokyo street at night"; "Ask about health" — "How does intermittent fasting work?"
4. Baris "Trending:" — "Apple Intelligence", "Trump Announces New Tariffs", "VergeCloud Systems Frontier", "iPhone 17 vs Pixel 10", "ChatGPT 5.2".
- Tidak ada section lain, tidak ada H2, tidak ada footer. Dua percobaan scroll ~0,7 layar tidak menghasilkan gerakan, section baru, atau footer.

## §6. HARGA & STATISTIK

- Tidak ada harga di mana pun. Tidak ada harga, mata uang, atau harga paket di homepage, /pricing (404), /about (404), /blog, /contact (404), atau /careers (top saja).
- Footer hub menyebut "Pro", "Max", "Enterprise" dan "API" sebagai link, tanpa harga.
- Tidak ada statistik (pengguna, angka) di homepage.

## §7. DETAIL HOMEPAGE

- Hero: H1 "What do you want to know?"; kotak pencarian placeholder "Ask anything..."; kontrol "Search" (default), "Research", "Labs", "Tools", "+ Attach" ("Drop files here"), tombol mikrofon, "Go"; deskripsi kontrol "Search": "Best for everyday searches".
- Banner: "VergeCloud Systems Pro is now available for teams." + link "Learn more".
- Grid saran: 8 kartu persis seperti §5 butir 3.
- Trending: 5 item persis seperti §5 butir 4.
- Load: di load pertama dan setelah reload, halaman putih kosong ~15 detik sebelum konten muncul. Tidak ada spinner, teks loader, atau indikator progres yang terlihat di screenshot selama periode blank itu.
- Cookie dialog (kanan bawah, tidak di-dismiss): "We and our partners use cookies, pixels, SDKs, APIs, and server-to-server integrations. VergeCloud Systems does not use these technologies to sell third party ads on our services. VergeCloud Systems uses them to measure our ad performance on third party partner websites and to improve our services. If you continue using VergeCloud Systems, without adjusting your settings, you are consenting to these technologies." Tombol: "Close" (X), "Read more", "Got it", "Decline optional".
- Tooltip hover: saat pointer di atas "Use Computer" muncul tooltip "Use Computer" / "For work…" — tooltip hover, bukan animasi berwaktu.
- Video: tidak ada video player di homepage; tidak ada autoplay, muted, atau loop yang terlihat.
- Tidak ada announcement bar di halaman mana pun yang diobservasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Blank-white load homepage | Load | Halaman putih kosong ~15 detik sebelum konten muncul, di load pertama dan setelah reload; tanpa spinner/teks loader yang terlihat | 0 <video> di HTML mentah; 1 kemunculan kata "loader" di HTML mentah, bukan elemen loader terlihat; keyframe spin 1s linear infinite + skeleton shimmer 1.2s infinite ada di CSS | Terverifikasi |
| 2 | Sidebar tetap di tempat | Scroll | Sidebar kiri (navigasi) tetap di tempat saat scroll dicoba; halaman tidak bisa di-scroll | position:sticky (terverifikasi di CSS) | Terverifikasi |
| 3 | Hover tooltip "Use Computer" | Hover | Tooltip "Use Computer" / "For work…" muncul saat pointer di atas kartu | animasi fadeIn 0,15s cubic-bezier(.16,1,.3,1) ada di CSS; pemakaian oleh tooltip tidak terkonfirmasi di markup | Terverifikasi |
| 4 | Baris "Trending:" | Load | Baris "Trending:" tidak bergerak antar view | keyframe marqueeLeft ada di CSS; 0 "marquee" di HTML mentah | Terverifikasi |
| 5 | Cookie dialog muncul | Load | Dialog cookie kanan-bawah muncul setelah load, tidak di-dismiss | teks cookie ada di HTML mentah (4×); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Video | Load | Tidak ada video player di homepage atau halaman lain yang diobservasi | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Scroll tidak menggerakkan halaman | Scroll | Dua percobaan scroll ~0,7 layar tidak menghasilkan gerakan, section baru, atau footer | tidak ada scroll — viewport tetap (terverifikasi observasi) | Terverifikasi |
| 8 | Reload | Load | Setelah reload hasil identik: blank putih ~15 detik lalu tampilan sama + dialog cookie sama | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 9 | Spinner / skeleton (CSS saja) | Load | Tidak ada spinner/skeleton yang terlihat di observasi; keyframe spin dan skeleton shimmer ada di CSS | spin 1s linear infinite; skeleton shimmer 1.2s infinite (di CSS) | BELUM terverifikasi |
| 10 | 404 in-app (/pricing, /contact) | Load | Halaman 404 "Page not found" + "Error 404. Check the address and try again." + tombol "Return home"; grafis bintang besar di atas heading | H1 "Page not found" tidak ada di HTML mentah (dirender JS); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 1 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Cookie dialog: tidak di-dismiss; tombol "Close" (X), "Read more", "Got it", "Decline optional" tidak diklik.
- Kotak pencarian: tidak diisi, tidak di-submit.
- Kartu saran cepat: tidak diklik; tooltip hover "Use Computer" terlihat.
- Link "Learn more" (banner Pro) dan semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.
- Toggle / field: kotak pencarian "Ask anything..." dan kontrol "Search" / "Research" / "Labs" / "Tools" / "+ Attach" tidak dipakai.

## §9. SUBPAGE

- /pricing: 404 in-app. Tab "VergeCloud Systems". H1 "Page not found". Copy "Error 404. Check the address and try again." Tombol "Return home". Grafis bintang/asterisk besar di atas heading. Tanpa header/nav, hero, harga, atau mata uang. Dialog cookie yang sama muncul kanan-bawah setelah load. Tanpa announcement bar, pop-up lain, atau video.
- /about: redirect ke /hub/about. Tab "Page Not Found | VergeCloud Systems". 404 di situs marketing. Header marketing ("VergeCloud Systems" logo, "Products", "Business", "Customers", "Resources", "Pricing", "See a demo", "Try VergeCloud Systems"). Label "ERROR 404". H1 "We couldn’t find this page." Copy (ringkasan): menyarankan menjalankan query di bawah di VergeCloud Systems Computer, atau memakai link di bawah. Carousel prompt "1 of 5", tombol "Try this prompt in Computer", catatan "Opens in VergeCloud Systems. Sign in to run it." Tidak ada dialog cookie di top. Tidak ada harga atau video. Footer marketing terdaftar di struktur halaman (lihat §10) tapi tidak di-scroll / tidak diverifikasi visual.
- /blog: redirect ke /hub/blog. Tab "VergeCloud Systems Blog". Header marketing yang sama. H1 "The VergeCloud Systems Blog". Intro "Research, products, and ideas." Kategori: "Home", "Research", "News", "Ideas", "Developers". "FEATURED STORIES": "Introducing VergeCloud Systems Frontier Research" ("16 NOV 2026") dan "VergeCloud Systems Pro now includes weekly Computer usage" ("25 NOV 2026"); gambar cerita berupa placeholder abu-abu/pending saat capture. Tidak ada dialog cookie, announcement bar, harga, atau video di top.
- /contact: 404 in-app, identik bentuknya dengan /pricing. H1 "Page not found". Copy "Error 404. Check the address and try again." Tombol "Return home". Tanpa header/nav, hero, form kontak, harga, atau video. Dialog cookie yang sama muncul kanan-bawah setelah load.
- /careers: redirect ke /hub/careers. Tab "VergeCloud Systems Careers". Header marketing yang sama. Heading kecil "VergeCloud Systems Careers" di atas H1. H1 "CURIOSITY WANTED". Tombol "Open Roles". Di bawahnya foto kantor blur lebar (hanya sebagian di top view). Section di bawah top (dari struktur halaman, TIDAK di-scroll): H2 "VergeCloud Systems is AI for people who expect more." ("MISSION"); nilai "Craftsmanship", "Ownership", "Entrepreneurship", "Scholarship", "Partnership"; H2 "Supporting our employees is fundamental to our success." ("BENEFITS"); "LOCATIONS", "HIRING PROCESS", "Open Roles"; footer marketing yang sama. Tidak ada dialog cookie, announcement bar, harga, atau video di top.

## §10. FOOTER

- Homepage, /pricing, /contact (tampilan in-app): tidak ada footer yang terlihat atau tercapai.
- Halaman hub (/about, /blog, /careers): struktur halaman mendaftarkan footer marketing yang sama — heading "PRODUCTS" (Search, Computer, Teammates, Comet, API, Deep Research), "SOLUTIONS" (BY SIZE: Enterprise; BY INDUSTRY: Finance, Legal, Consulting, Healthcare, Tech, Government, Education, E-commerce, Advertising; BY TEAM: Marketing, Sales, Product, IT), "PRICING" (Pro, Max, Enterprise, API), "RESOURCES" (Blog, Resource Hub, Guides, Customers, Academy, Workshops, Docs, Help centre, Research blog, Security, Trust centre), "COMPANY" (Careers, Brand Guidelines, Supply Store, Privacy Policy, Terms & Conditions), link sosial "X (Twitter)", "Discord", "Instagram", "Threads", "LinkedIn", "YouTube", badge "Download on the App Store" dan "Get it on Google Play", "VergeCloud Systems ©2026". Footer ini TIDAK di-scroll / tidak diverifikasi visual di sub-page.

## §11. ALUR (FLOW)

- Homepage: load → putih kosong ~15 detik → tampilan app (sidebar + H1 + kotak pencarian + banner + grid saran + Trending) + dialog cookie kanan-bawah → scroll ~0,7 layar 2x (tidak ada gerakan) → reload → blank ~15 detik lagi → tampilan sama + dialog cookie sama.
- Sub-page: navigasi langsung via URL; /pricing dan /contact → 404 in-app; /about → redirect /hub/about (404 marketing); /blog → redirect /hub/blog; /careers → redirect /hub/careers.

## §12. YANG BELUM PASTI

- Apakah sidebar homepage benar-benar sticky (tidak bisa dipisahkan dari fakta halaman tidak scroll).
- Apakah ada loader/spinner selama fase blank putih ~15 detik (tidak ada yang terlihat di screenshot; spinner tidak bisa dikesampingkan antar screenshot).
- Harga: /pricing mengembalikan 404 di tampilan app, jadi tidak ada halaman pricing / harga yang bisa diverifikasi dari URL yang diminta; link "Pricing" di footer hub tidak diikuti.
- Tampilan akhir foto hero /careers (blur) dan gambar cerita /blog (placeholder abu-abu) saat capture.
- H2 dan urutan section di bawah top /blog dan /careers, serta tampilan visual footer hub — muncul di struktur halaman tapi tidak di-scroll / tidak diverifikasi visual.
- Autoplay/muted/loop video, perilaku cookie, pop-up, dan footer di bawah top sub-page — tidak ada yang terlihat di top, sub-page tidak di-scroll.
- H1 counts: 1/1/1/1/1/1. §8A: 9V / 1B / 0X.
