# Spesifikasi — Bramble Labs Prime (batch 253, #1261)

Situs: https://bramblelabsprime.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (OK).

## §1 Ringkasan
- Agensi event internasional berbasis di Barcelona; layanan Events, Exhibits, Congresses, Sports. Beranda: hero "Step into the Spotlight" + video showreel (muted), proyek highlight (UEFA Champions League Final 2026), logo klien, daftar kota, footer hitam.
- /pricing, /blog, /careers di-redirect ke /404 (H1 "404"). /about halaman nyata (grid tim 37 nama). /contact halaman nyata (formulir "Get a quote", 1 iframe reCAPTCHA).
- Tidak ada harga, tidak ada testimoni, tidak ada email di footer. Header TETAP fixed.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + overlay menu + hero + highlight projects + klien + layanan + kota + Quote/Contact + footer).
- `pricing.html`, `blog.html`, `careers.html` — halaman 404 identik (H1 "404" + H2 "This page could not be found." + header fixed + footer hitam).
- `about.html` — "SINCE 2010" + wordmark "IVE NTIONS" + showreel + H1 + "What we're made of" (1/2/3) + "Our secret? The people" (grid tim 37 H6) + "Join our team" + strip statistik listing-only + Quote/Contact + footer.
- `contact.html` — H2 "Get a quote" + H3 "Have a project in mind?" + formulir (Full name*, Email address*, Phone number, Company name*, PROJECT TYPE) + tombol "NEXT" + panel iframe reCAPTCHA + "OTHER INQUIRIES" listing-only + footer.
- Navigasi header: "MENU" (lime, kiri atas), "Bramble Labs Prime" (tengah), "GOT A PROJECT?" (lime, kanan atas). Overlay menu diagonal lime: "About", "Events", "Exhibits", "Congresses", "Sports", "Projects", "Insights", "Contact", kontrol "CLOSE", H6 "Have an event in mind?" / "Got a big vision? or a big idea?".

## §3 Homepage
- Atas seperti SEEN: header "MENU" / "Bramble Labs Prime" / "GOT A PROJECT?"; teks hero "Step into the Spotlight", "Where experiences take center stage", "Showreel", "MUTE".
- Heading dalam urutan halaman, semuanya SEEN kecuali yang ditandai listing-only: H1 "Step into the Spotlight"; H2 "We craft world-class spaces & events that create memories, initiate conversations and elevate ambitions."; H3 "UEFA Champions League Final 2026: Budapest. Nine spaces. One night to remember."; H3 "Highlight projects"; H4 "Events" / "Exhibits" / "Congresses" / "Sports"; H2 "We've produced events in Europe's most iconic cities."; H3 "Bringing together audiences, cultures and ideas. Boundless reach. Seamless delivery. We bring the spotlight anywhere you need it."; H3 "Quote" / "Contact"; H2 (footer) "Step into the Spotlight"; H3 "EXPLORE" / "CONNECT".
- Proyek: "UEFA Champions League Final 2026: Budapest. Nine spaces. One night to remember." + "Budapest" + "10,498 VIP guests. 9 distinct hospitality spaces. One city, one concept, one night that delivered it all."; kontrol "NEXT" / "PREVIOUS"; satu slide ber-caption "Master Makers" (heading lengkap tidak terbaca jelas).
- Klien: Qualimetrix, SGS, NL, UEFA, Turkish Airlines, Pfizer, FedEx, Adidas, Euroleague, Ribbon Communications, Centrient, Corden Pharma, Radisys, YPO, Menzies, Adevinta, European Commission, ISE, Fiat, VEEAM.
- Kota: London, Amsterdam, Madrid, Berlin, Vienna, Lisbon, Paris, Barcelona, Munich, Milan, Cardiff, Newcastle, Rotterdam, Vitoria, Riga, Sofia, Bratislava, Ljubljana, Bucharest, Helsinki, Athens, Kaunas, Prague, Budapest, Stockholm, Belgrade, Nicosia, Tallinn, Valletta, Vilnius, Warsaw, Abu Dhabi, Istanbul, Shanghai (daftar berulang). Wilayah: "Western Europe", "Eastern Europe", "Middle East & Asia".
- Footer: "Bramble Labs Prime International Events", "Av. Diagonal 433, 4-2", "Barcelona, Spain", "+34 933 028 640"; "19 Eastbourne Terrace,", "London W2 6LG.", "United Kingdom", "+44 (0)7563 453 763"; email TIDAK ADA. Copyright: "COPYRIGHT © Bramble Labs Prime 2026". Badge: "Great Place To Work. Certified AGO 2024-AGO 2025 SPAIN" dan "CSSDA WOTM". Navigasi footer: "Home", "About", "Events", "Exhibits", "Congresses", "Sports", "Work", "Insights", "Contact", "LinkedIn", "Instagram", "COOKIE POLICY", "LEGAL NOTICE & TERMS OF USE", "PRIVACY POLICY".

## §4 Sub-halaman
- /pricing, /blog, /careers: ketiganya 404 — H1 "404", H2 "This page could not be found.", halaman putih sebagian besar kosong, header fixed biasa, footer hitam di bawah fold. Judul tab ketiganya: "Bramble Labs Prime Event Architects - International Event Agency based in Barcelona".
- /about: "SINCE 2010", wordmark besar berbasis gambar "IVE NTIONS", "Showreel", "MUTE", gambar performer bertopeng/event. H1 "The global event agency behind powerful brand moments and events". H3 "Beyond flawless execution, it's our mindset that makes the difference. As a global event agency, we" [teks berlanjut di luar heading seperti yang ditampilkan]. H2 "What we're made of", "Our secret? The people", "Join our team", "Step into the Spotlight" (footer). H5 "1", "2", "3". H3 "Apply here", "Quote", "Contact", "EXPLORE", "CONNECT". Tim H6 (37 nama): Alise Grota, Ana Oma, Anci Hammerstein, Beatriz Cordero, Beatriz García-Tapia, Benita Lileikytė, Bruna Camaroti, Carla Cusell, Catalina Bayona, Catalina Cardona, Catalina Salamanca, Cathleen Rodriguez, Célia Bernazzani, Chris Goundrill, Constanza Chicco, David Atkinson, Elisa Gazzola, Ezgi Alioglu, Flor Rodríguez, Inés Villalonga, Jennifer Simionato, Juanita Benavides, Kaytee Marsh, Kerstin Schuster, Lara Cellini, Lillian Marbaise, Lisa Bilman, Manuela Reyes, Mar Ortega, Melanie León, Olive Bychkova, Pascal Jorritsma, Robert McDonald, Sarah von Aspern, Sela Britton, Stephanie Weber, Van Skaribas. Peran yang terlihat di samping beberapa nama termasuk "CEO & Founder", "Creative Director", "Commercial Director", "Finance Director" dan "Head of People & Culture" — pasangan peran-nama lengkap tidak semuanya terbaca jelas. Statistik (listing-only): "270+ Projects Delivered", "90% Loyal Clients", "22 Team Nationalities", "31 Countries Reached", "~1.2K Lightbulb Moments".
- /contact (URL akhir /contact?form=quote): H2 "Get a quote", H3 "Have a project in mind?", formulir (Full name*, Email address*, Phone number, Company name*, PROJECT TYPE, …) + tombol "NEXT"; formulir kedua "OTHER INQUIRIES" listing-only; 1 iframe (reCAPTCHA). Formulir tidak dikirim.
- Judul tab: beranda "International Event Agency | Events, Exhibits & Sports | Bramble Labs Prime"; /about "About - Bramble Labs Prime About Bramble Labs Prime | Global Event Agency"; /contact "Contact - Bramble Labs Prime".

## §5 Media dan animasi — ringkasan
- Video: 1 di beranda (showreel, diputar muted, kontrol "Showreel"/"MUTE"/play-pause); 1 di /about (showreel yang sama). 0 `<video>` di HTML mentah (video di-inject JS). Iframe: 1 di /contact (reCAPTCHA); 0 `<iframe>` di HTML mentah. Gambar: 115 `<img>` di HTML mentah.
- Gerakan: load pertama layar putih polos beberapa detik sebelum hero (durasi tidak tercatat); reload memutar ulang animasi intro (wordmark + bentuk diagonal berwarna + kartu lime "Where experiences take center stage"). Carousel proyek NEXT/PREVIOUS; auto-advance tidak terkonfirmasi. Scroll-triggered fade terlihat saat scrolling (tidak di-timing). Tidak ada counter beranimasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: ABCArizonaMix (heading) + Soehne (body), via variabel --font-abc-arizona-mix / --font-soehne.
- Warna: teks utama #1e1e1e; latar #f3efeb / #f3efe9; lime #e0ff98; ungu #9c93e8; putih #fff.
- Ukuran teks tersering di CSS: 2.4rem (11×), 1.8rem (9×), 1.6rem (4×), 1.2rem (3×).

## §7 Animasi — ringkasan
- Keyframes: styles_wave__0LOc1 (1.5s ease-in-out infinite, delay .1s/.2s), link-underline-hover (1s linear).
- Easing: ease (64×); --easeOutQuart cubic-bezier(0.165,0.84,0.44,1); --easeInOutQuart cubic-bezier(0.76,0,0.24,1); --easeInQuart cubic-bezier(0.895,0.03,0.685,0.22).
- Transisi: opacity .2s ease; transform .3s var(--easeInOutQuart); opacity .4s/.5s/.6s/.8s; clip-path .6s/1.2s; all 1.2s ease; background .4s.
- Header: position:fixed (terverifikasi di CSS). prefers-reduced-motion TIDAK ADA (0 penyebutan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed, top:0, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi wave styles_wave__0LOc1 (terverifikasi di CSS) | 1,5 detik (animation: styles_wave__0LOc1 1.5s ease-in-out infinite) | ease-in-out | Terverifikasi |
| 3 | Animasi link-underline-hover (terverifikasi di CSS) | 1 detik (animation: link-underline-hover 1s linear) | linear | Terverifikasi |
| 4 | Transisi opacity .2s ease (terverifikasi di CSS) | 0,2 detik (transition: opacity .2s ease) | ease | Terverifikasi |
| 5 | Intro hero / layar putih load pertama (beberapa detik, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di listing (0 `<video>` di HTML mentah; showreel diputar muted, teramati di browser) | tidak berlaku (video di-inject JS, autoplay muted teramati di browser) | tidak berlaku (tidak ada gerakan video yang di-timing) | Terverifikasi |
| 7 | Carousel proyek NEXT/PREVIOUS (auto-advance tidak terkonfirmasi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | Scroll-triggered fade (tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 9 | Transisi clip-path overlay (terverifikasi di CSS) | 1,2 detik (transition: clip-path 1.2s var(--easeInOutQuart)) | easeInOutQuart (cubic-bezier(0.76,0,0.24,1)) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 1 di beranda + 1 di /about (showreel yang sama, muted); 0 `<video>` di HTML mentah. Iframe: 1 di /contact (reCAPTCHA); 0 `<iframe>` di HTML mentah. Gambar: 115 `<img>` di HTML mentah.
- Video showreel dibangun sebagai panel berlabel (bukan `<video>`); iframe reCAPTCHA dibangun sebagai panel berlabel.

## §10 Testimoni
- Tidak ada testimoni yang terlihat di halaman mana pun.

## §11 Harga
- Tidak ada harga di mana pun (layanan Events/Exhibits/Congresses/Sports tanpa harga; /pricing adalah 404).
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 0 `<video>` vs listing 1 (showreel di-inject JS) — build memakai panel berlabel; menunggu Moy.
- Raw vs browser — iframe: mentah 0 vs listing 1 (reCAPTCHA di-inject JS) — build memakai panel berlabel; menunggu Moy.
- Raw H1: 1 ("Step into the Spotlight", terbagi dua `<span>`) — sama dengan listing browser.
- Slide proyek "Master Makers": heading lengkap tidak terbaca jelas — hanya caption yang dibangun + panel catatan.
- Peran tim /about tidak dipasangkan dengan nama (pasangan lengkap tidak terbaca jelas) — hanya nama + panel catatan.
- Statistik /about adalah listing-only — dibangun sebagai strip statistik + panel catatan.
- Formulir kedua "OTHER INQUIRIES" di /contact adalah listing-only — tidak dibangun field-nya.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabsprime.example — dicek terminal 30 Nov 2026, homepage 257.602 byte, CSS 3 file, total 73.391 karakter (37682c6d324e11ab.css 49.263 + 82b5bde0e47ddccc.css 7.206 + 8fb42a0177568e49.css 16.919).
- Font: ABCArizonaMix + Soehne.
- Warna token: #1e1e1e, #f3efeb, #f3efe9, #e0ff98 (lime), #9c93e8.
- Durasi & easing: wave 1.5s ease-in-out infinite (delay .1s/.2s); link-underline-hover 1s linear; opacity .2s ease; transform .3s easeInOutQuart; clip-path 1.2s easeInOutQuart; all 1.2s ease; background .4s easeOutQuart; --easeOutQuart cubic-bezier(0.165,0.84,0.44,1); --easeInOutQuart cubic-bezier(0.76,0,0.24,1).
- Layout & mobile: header position:fixed (mix-blend-mode:difference, z-index:100); font-size tersering 2.4rem / 1.8rem / 1.6rem.
- Yang BELUM TERAMATI: durasi intro hero/layar putih load pertama; interval auto-advance carousel proyek; durasi scroll-triggered fade; 0 `<video>` dan 0 `<iframe>` di HTML mentah (keduanya di-inject JS).
