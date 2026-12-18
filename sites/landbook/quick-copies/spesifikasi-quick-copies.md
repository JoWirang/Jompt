# SPESIFIKASI REPLIKA — Kopi Senja Press

- URL: https://kopisenjapress.example
- JENIS SITUS: Layanan sewa/beli mesin fotokopi kantor (copier leasing)
- Tanggal observasi: 27 Nov 2026 (13:43–13:45 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kopi Senja Press (QCopies)
- URL: https://kopisenjapress.example (tidak ada redirect)
- Judul tab homepage: "Kopi Senja Press"
- Bahasa: Inggris.
- Jenis: landing page satu halaman untuk leasing/penjualan/sewa mesin fotokopi kantor.

## §2. PETA SITUS

- Satu halaman efektif. Halaman yang dibuka langsung: /pricing, /about, /blog, /contact, /careers.
- /pricing → 404 Netlify polos (judul tab "Page not found"; H1 "Page not found"; "Looks like you've followed a broken link or entered a URL that doesn't exist on this site.").
- /about → 404 Netlify polos identik dengan /pricing.
- /blog → 404 Netlify polos identik dengan /pricing.
- /contact → 404 Netlify polos identik dengan /pricing (detail kontak hanya ada di homepage).
- /careers → 404 Netlify polos identik dengan /pricing.

## §3. PALET WARNA

- Latar putih; header pill putih; tombol hijau lime dan hitam; teks hitam besar; banner footer merah/hitam "SHVDOW".
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif tebal; H1 hero besar "YOUR COPIER SEARCH ENDS HERE" ("ENDS HERE" abu-abu miring); heading section huruf besar.

## §5. LAYOUT UMUM

- TIDAK ada announcement bar.
- Header pill putih sticky: kiri "QCopies", tautan "Features", "Services", "About", "Pricing", "Copier Match™", lalu tombol pill hitam "(877) 884-2679" dengan ikon telepon, dan tombol pill hitam "Get My Perfect Copier".
- Loader putih polos saat load pertama dan reload: heading "LOADING ..." dengan teks redup "YOUR" dan tiga garis miring abu-abu; lalu hero muncul.
- Footer: heading "LET'S TALK", tautan/kantor, wordmark raksasa "QCopies", dan banner merah/hitam "SHVDOW". TIDAK ada baris copyright, navigasi footer, atau teks footer lain yang terlihat.
- TIDAK ada cookie dialog.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Loader "LOADING ..." (lalu hero)
2. Hero (H1 + "America's fastest copier leasing — from LA to NY." + logo klien)
3. Pinned scroll statement (kata per kata): "COPIER STRESS STOPS HERE. FOR GOOD." dst.
4. Machine carousel "WE HAVE HUNDREDS OF MACHINES. THOUSANDS OF SPECS. ONE PERFECT MATCH."
5. Client logos "FROM LA TO NEW YORK — TRUSTED BY REAL OFFICES WITH REAL DEADLINES."
6. Lease / Buy / Rent "LEASE IT. BUY IT. YOUR MOVE."
7. Pricing "WE PICKED 3. YOU CAN THANK US LATER FOR NOT SHOWING 100" (3 kartu: $189, $179, $199/bln)
8. Copier Match Guarantee "ALWAYS THE RIGHT MACHINE. ALWAYS PEACE OF MIND."
9. FAQ (7 pertanyaan; hanya yang pertama expanded)
10. Contact "LET'S GET IN TOUCH" (form)
11. Closing CTA "YOUR PERFECT COPIER. MADE SIMPLE."
12. Footer "LET'S TALK" + banner "SHVDOW"

/pricing, /about, /blog, /contact, /careers → SATU 404 Netlify polos identik.

## §7. PER SECTION

### Loader
- Layar loader putih polos saat load pertama dan reload: heading "LOADING ..." dengan teks redup "YOUR" dan tiga garis miring abu-abu; lalu hero muncul. Dibangun sebagai panel statis di atas hero + anotasi.

### Header
- Pill putih sticky: "QCopies", tautan "Features", "Services", "About", "Pricing", "Copier Match™", tombol pill hitam "(877) 884-2679" dengan ikon telepon, tombol pill hitam "Get My Perfect Copier".
- Sticky: ya — pill header tetap terlihat di atas di setiap screenshot scroll.

### Hero
- H1 (persis): "YOUR COPIER SEARCH ENDS HERE". "ENDS HERE" ditampilkan abu-abu miring. Di atas H1 ada tiga garis miring hitam (coretan dekoratif).
- Copy hero: "America's fastest copier leasing — from LA to NY."
- Tombol: hijau lime "Get My Perfect Copier" dan outline "Call Now, No Hold".
- TIDAK ada foto copier atau video yang terlihat di hero; di bawah garis pemisah ada baris logo klien abu-abu, pertama terlihat "LAKERS", "JETS", "Cedars Sinai", "NYU Langone Health", "SPACEX".

### Pinned scroll statement
- Statement panjang yang terungkap kata per kata saat scroll: "COPIER STRESS STOPS HERE. FOR GOOD.", lalu "LEASE, BUY, OR RENT — SAME-DAY DELIVERY + SETUP.", "NO BS. STRAIGHTFORWARD PRICING.", "GUARANTEED 1-YEAR WARRANTY.", "LOVE IT OR SWAP IT.", "SUPPORT THAT TREATS YOUR PROBLEM LIKE OURS.", "FROM SMALL OFFICES TO STADIUMS, WE'VE GOT YOU COVERED.", "FROM NEW YORK TO LOS ANGELES — SAME SPEED, SAME SERVICE, SAME STANDARD."
- Di satu langkah hanya "COPIER" dan "STRESS" yang terlihat, lalu kalimat penuh, lalu section berikutnya. Area putih kosong yang luas di antara frasa yang terlihat.

### Machine carousel
- Heading: "WE HAVE HUNDREDS OF MACHINES. THOUSANDS OF SPECS. ONE PERFECT MATCH."
- Filter merek: "Ricoh", "Canon", "Konica", "Sharp", "Xerox".
- Tujuh model, masing-masing tampil dua kali dalam carousel berulang, semuanya berlabel "Color":
  - "IM C2010" — "Gets more done than your whole Zoom call."
  - "IM C2510" — "Prints harder than your dad's expectations."
  - "IM C3010" — "Low key the GOAT."
  - "IM C3510" — "You really checking specs? Just get it."
  - "IM C4510" — "This thing would survive a zombie apocalypse."
  - "IM C550 F" — quip yang sama dengan IM C4510.
  - "IM C6510" — "Outperforms your overpaid coworker."
- Setiap kartu punya tombol "Get My Perfect Copier". TIDAK ada harga di kartu ini.

### Client logos
- Heading: "FROM LA TO NEW YORK — TRUSTED BY REAL OFFICES WITH REAL DEADLINES."
- Logo yang disebutkan di halaman termasuk "City of Philadelphia", "Jets", "Phillies", "Temple University", "Temple Health", "Nissan", "Hilton", "AT&T", "Ritz-Carlton", "FedEx", "Hyatt", "IHG", "Outward Bound", "Dodge", "Marriott", plus enam gambar lain yang hanya bernama "logo" (mereknya tidak dapat diidentifikasi dari screenshot — tidak dibangun namanya).
- Logo tampak tersebar di posisi/sudut berbeda antar screenshot.

### Lease / Buy / Rent
- Heading: "LEASE IT. BUY IT. YOUR MOVE." Intro terpotong di tampilan: "Every office runs different. We've got flexible options for every setup — without the pushy sales pi[truncated]". Tombol: "See Pricing Plans".
- Lease: "Here's how the copier game usually works:" — "Dealers unload whatever's collecting dust in their warehouse."; "Every extra copy costs you, and the overage rates are insane."; "Try to cancel early? You're chained to the contract for years."
- Counter-copy: "We're not that story." — "Copier Match Guarantee™ — the right fit, or we swap it free."; "Same-day delivery + setup so your office never slows down."; "Call before 1 PM, get same-day service, guaranteed."; "Transparent pricing — no surprise overage bills, ever."
- Buy: "Save up to 70% off MSRP (no fake "sale" stickers, real pricing)."; "1-Year warranty included — upgrades available anytime."; "Only certified rebuilds, never sketchy refurbs."
- Rentals: "Rent by the day, week, or month — whatever fits your schedule."; "Delivery, setup, and pickup included (no hidden nonsense)."
- Beberapa baris di section ini terpotong di tampilan page view — hanya dikutip sampai titik potong, tidak dilengkapi (lihat §12).

### Pricing
- Heading: "WE PICKED 3. YOU CAN THANK US LATER FOR NOT SHOWING 100". Intro terpotong di tampilan: "Most offices don't need 100 options. They need the right one. These are the three we recommend most[truncated]".
- Tiga kartu: "Ricoh IM C4500", "Popular", "$189", "per month", "Balanced performance and affordability"; "Konica Minolta bizhub C360i", "$179", "per month", "Sleek design with intuitive touchscreen"; "Canon RUNNER ADVANCE DX", "$199", "per month", "Quiet, ultra-reliable — built for busy offices".
- TIDAK ada harga atau statistik lain di section ini.

### Copier Match Guarantee
- Heading: "ALWAYS THE RIGHT MACHINE. ALWAYS PEACE OF MIND." Copy: "Forget the spec sheets. Forget the sales games. Forget the stress."
- Sub-heading: "Here's the truth: call another copier dealer and you'll get one of two games." — "01", "They'll shove whatever brand they're stuck with — whether it fits your office or not."; "02", terpotong di tampilan: "Or they'll bury you in hundreds of random options and 40-page spec sheets until you're too tired to[truncated]".
- Heading: "THAT'S WHY WE BUILT THE COPIER MATCH GUARANTEE™".
- Lima poin guarantee: "All top brands, no traps" — "Ricoh, Canon, Konica, Sharp, Xerox."; "No fine print games" — "What you see is what you pay, period."; "The right fit, not the wrong push" — "We match your needs, not our shelf."; "Love it or swap it" — "1-Year Warranty + Copier Match Guarantee™ means zero risk."; "One clear proposal" — "No homework, No headaches."
- Tombol: "Get My Perfect Copier", "Call Now, No Hold".
- Dua foto handshake di area ini terlihat di screenshot (panel berlabel); satu gambar dilaporkan pending pada satu langkah scroll — status akhirnya tidak terverifikasi.

### FAQ
- Heading: "FAQ". Pertanyaan yang tampil, tidak diklik: "Do you work with small offices too?" (tampil expanded, jawaban: "Yes — from startups to stadiums, we'll match the right fit."); "Do I have to choose a model before getting a quote?"; "How fast is delivery really?"; "What if I'm stuck in a current lease?"; "Is service or toner included?"; "Do you service machines you didn't sell?"; "Who do I talk to if something goes wrong?"
- Jawaban selain yang pertama tidak terverifikasi dan tidak dibangun isinya.

### Contact
- Heading: "LET'S GET IN TOUCH". Copy: "Tell us about your office. We'll recommend the right copier in under 15 minutes."
- Tautan kontak: "hello@kopisenjapress.example", "(877) 884-2679".
- Field form (tidak diisi): "Name" ("For ex. John Doe"), "Email" ("For ex. hello@kopisenjapress.example"), "Phone number" ("For ex. (123) 456-7890"), "Service Type" ("Select your service"), "Team Size" ("How many people will use this copier?"), "Color Preference" ("Do you need color or black & white?"). Tombol: "Get My Copier Match".
- Huruf heading tampak tersebar dan bergeser di screenshot tengah scroll, lalu rapi sebagai heading lurus.

### Closing CTA
- Heading: "YOUR PERFECT COPIER. MADE SIMPLE." Copy: "Lease or buy today — fast, easy, stress-free." Tombol: "Get My Perfect Copier".

### Footer homepage
- Heading: "LET'S TALK". Tautan/tombol: "hello@kopisenjapress.example", "(877) 884-2679", "Get My Perfect Copier".
- Kantor: "NYC Office", "85 Broad St", "New York, NY 10004"; "Philadelphia Office", "1900 Market St", "Philadelphia, PA 19103"; "Washington DC Office", "200 Massachusetts Ave", "Washington, DC 20001"; "Los Angeles Office", "10250 Constellation Blvd,", "Los Angeles, CA 90067".
- Wordmark raksasa "QCopies". Di bawahnya banner merah/hitam "SHVDOW": "WANT A SITE LIKE THIS?", "GET IN TOUCH WITH SHADOW", dengan teks berulang "(RESULTS) (THAT) (RESONATE)".
- TIDAK ada baris copyright, tautan navigasi footer, dan teks footer lain yang terlihat di page text maupun screenshot di bagian bawah.

### /pricing, /about, /blog, /contact, /careers — SATU 404 Netlify polos identik
- Judul tab: "Page not found". H1: "Page not found". Outcome: 404 — halaman error Netlify polos, bukan konten Kopi Senja Press.
- Teks: "Looks like you've followed a broken link or entered a URL that doesn't exist on this site." dan "If this is your site, and you weren't expecting a 404 for this path, please visit Netlify's "page not found" support guide for troubleshooting tips."
- TIDAK ada konten pricing/about/blog/contact/careers yang terlihat; satu-satunya detail kontak yang terlihat adalah yang ada di homepage.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader "LOADING ..." lalu hero muncul | Load | Load pertama dan reload sama-sama diawali layar loader putih polos "LOADING ..." lalu hero muncul | loader .overlay-black fixed, fade-out opacity 0.5 detik ease-out; titik loading dotBlink 1.4 detik infinite (delay .2/.4 detik) | Terverifikasi |
| 2 | Pinned statement berubah kata per kata saat scroll | Scroll | Section statement panjang berubah kata per kata antar langkah scroll 0,7 layar, dengan area putih kosong yang luas di antara frasa yang terlihat | teks statement tidak ada di HTML mentah (di-render JS React); tidak ada animation-timeline/scroll-driven di CSS | Terverifikasi |
| 3 | Logo klien tersebar berubah posisi/sudut | Scroll | Logo di section trusted-by tampak tersebar di posisi/sudut berbeda antar screenshot | .logoMarquee display:none di CSS; .rfm-marquee tidak ada di HTML mentah (di-render JS) | Terverifikasi |
| 4 | Heading "LET'S GET IN TOUCH" huruf tersebar lalu rapi | Scroll | Huruf heading tampak tersebar dan bergeser di screenshot tengah scroll, lalu rapi sebagai heading lurus | heading tidak ada di HTML mentah (di-render JS React) | Terverifikasi |
| 5 | Header pill sticky | Scroll | Header pill putih tetap terlihat di atas di setiap screenshot scroll | header .main-navbar position:fixed top:16px (bukan sticky); tautan nav inline transition:color 0.3s ease | Terverifikasi |
| 6 | Blok game "READY TO BREAK UP WITH YOUR COPIER?" muncul | Load | Blok game ada di page text ("READY TO BREAK UP WITH YOUR COPIER?", tombol "LET'S PLAY!", tombol "CLOSE") tapi tidak pernah terlihat di screenshot — kapan/bagaimana muncul tidak terverifikasi | blok game tidak ada di HTML mentah homepage | BELUM terverifikasi |
| 7 | Jawaban FAQ selain yang pertama | Klik | Pertanyaan FAQ selain yang pertama tidak diklik — jawabannya tidak terverifikasi | ikon accordion .uk-accordion-icon transition .3s transform; konten tanpa durasi transisi di CSS | BELUM terverifikasi |
| 8 | Tab Lease / Buy / Rent | Klik | Tab Lease/Buy/Rent tidak diklik — perilakunya tidak terverifikasi | 'LEASE IT' tidak ada di HTML mentah (tab di-render JS) | BELUM terverifikasi |
| 9 | Tujuan tautan header (Features, Services, About, Pricing, Copier Match™) | Klik | Tautan header tidak diklik — tujuannya tidak terverifikasi | tautan header inline transition:color 0.3s ease | BELUM terverifikasi |
| 10 | Gambar Guarantee pending lalu termuat | Load | Satu gambar di section Guarantee dilaporkan pending pada satu langkah scroll; dua foto handshake di area itu tetap terlihat di screenshot; status akhirnya tidak terverifikasi dari satu pengecekan itu | gambar section Guarantee loading='lazy' di HTML mentah; tanpa durasi animasi di CSS | BELUM terverifikasi |
| 11 | Cookie dialog | Load | Tidak ada cookie dialog yang terlihat | tidak ada elemen cookie di HTML mentah; 0 'cookie' di CSS | TIDAK ada |
| 12 | Video hero | Load | Tidak ada foto copier atau video yang terlihat di hero | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Header pill sticky; tombol "Get My Perfect Copier" dan "Call Now, No Hold" (tidak diklik).
- Loader "LOADING ..." saat load dan reload.
- Pinned statement kata per kata; logo tersebar yang bergerak; heading huruf tersebar.
- Carousel mesin (filter merek; kartu tidak diklik).
- Tab Lease/Buy/Rent (tidak diklik).
- FAQ (hanya pertanyaan pertama expanded).
- Form kontak (tidak diisi; selector Service Type / Team Size / Color Preference tidak diklik).
- Blok game "READY TO BREAK UP WITH YOUR COPIER?" / "LET'S PLAY!" ada di page text tapi tidak pernah terlihat di screenshot — tidak dibangun.
- TIDAK ada cookie dialog atau video hero.

## §9. ALUR

- Tidak ada alur yang terverifikasi (tautan header, tab, FAQ, selector form, dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /pricing, /about, /blog, /contact, atau /careers yang dimuat (semuanya 404 Netlify polos).
- Tidak ada foto copier atau video di hero; tidak ada harga di kartu carousel mesin.
- Tidak ada copyright, privacy, terms, atau navigasi footer.
- Tidak ada cookie dialog.

## §12. YANG BELUM PASTI

- Copy yang terpotong: beberapa baris terpotong di tampilan page view dan dikutip di atas hanya sampai titik potong; ujungnya tidak ditebak. Termasuk intro Lease/Buy/Rent, bullet "Flat, predictable pricing", intro Buy ("You're getting machines that were "new" when O[truncated]"), intro Rentals ("You'll wait days (som[truncated]"), intro Pricing, intro Guarantee ("With Kopi Senja Press, you don't just[truncated]" / "We fit you with th[truncated]"), dan baris "02" dealer-games.
- Elemen yang tidak diklik: tautan header (Features, Services, About, Pricing, Copier Match™), tab Lease/Buy/Rent, pertanyaan FAQ selain yang pertama, selector Service Type / Team Size / Color Preference, dan semua tombol "Get My Perfect Copier" / "Call Now, No Hold" — tujuannya dan jawaban FAQ yang collapsed tidak dapat diverifikasi.
- Blok "READY TO BREAK UP WITH YOUR COPIER?" / "LET'S PLAY!" dan tombol "CLOSE" ada di page text tapi tidak pernah terlihat di screenshot, jadi tidak dapat diverifikasi apakah, kapan, atau bagaimana game/pop-up itu muncul — tidak dibangun.
- Tidak ada cookie dialog yang terlihat, jadi tidak dapat diverifikasi apakah ada yang muncul pada kunjungan berikutnya atau setelah interaksi.
- Enam gambar yang hanya bernama "logo" di section logo klien tidak dapat diidentifikasi mereknya dari screenshot — namanya tidak dibangun.
- Loading gambar: satu gambar dilaporkan pending di section Guarantee pada satu langkah scroll; status akhirnya tidak dapat diverifikasi dari satu pengecekan itu saja.
- Tidak ada teks copyright, privacy, terms, atau navigasi footer yang terlihat, jadi tidak dapat diverifikasi apakah ada di tempat lain di situs.
- Semua lima sub-halaman yang diminta mengembalikan 404 Netlify yang sama, jadi tidak ada konten /pricing, /about, /blog, /contact, atau /careers sebagai halaman terpisah yang dapat diverifikasi; homepage secara efektif adalah satu halaman untuk konten yang teramati. Tidak ada retry di luar satu load langsung per URL, karena tugas meminta direct load saja dan homepage sendiri termuat normal.
- Durasi animasi tidak diukur.
