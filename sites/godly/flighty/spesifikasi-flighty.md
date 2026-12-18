# SPESIFIKASI REPLIKA — Beacon Labs Digital (#688, Godly, batch 138)

## 1. IDENTITAS
- Situs: Beacon Labs Digital — https://beaconlabsdigital.example → https://beaconlabsdigital.example
- Nomor: #688 (fase 2 Godly)
- Folder: `godly/Beacon Labs Digital/`
- Judul tab homepage: "Beacon Labs Digital — Live Flight Tracker: Get flight alerts faster than the airlines"

## 2. RINGKASAN
Beacon Labs Digital adalah aplikasi pelacak penerbangan dengan alert tercepat. Homepage menampilkan hero "Get the truth when you travel" dengan mock-up telepon dan kartu notifikasi mengambang, strip pers, section fitur, Passport, Airports, Broadcast, grid alasan, testimoni, dan penutup "Have a nice flight!". Di atas ada announcement bar biru gelap dan header sticky. Dialog cookie muncul saat scroll. /pricing menampilkan Beacon Labs Digital Pro; /about menampilkan manifesto; /blog dan /contact menampilkan halaman error split-flap "037" / "Whoops!"; /careers menampilkan halaman karir tanpa lowongan.

## 3. STRUKTUR NAVIGASI
- Announcement bar biru gelap di paling atas setiap halaman: "NEW! Beacon Labs Digital Airports" dan "View Live →", dengan tombol tutup "X" di kanan (tidak diklik).
- Header: logo "Beacon Labs Digital" (kotak hitam membulat dengan ikon pesawat) di kiri; tautan "Pricing", "Gift Cards", "Passport", "Airports", "Help Center"; tombol "Get the app" dengan ikon telepon di kanan. Sticky secara visual — announcement bar dan navigasi tetap terlihat di atas viewport di setiap screenshot saat scroll homepage.
- Footer: kolom Product / Compare / Company / Support + tombol "Cookie Settings", empat ikon sosial (Facebook, X, Instagram, LinkedIn), dan baris "Made with love in Austin, Barcelona and Oslo."

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #000 (teks utama, 30×), #09f (biru, 16×), #05010d (gelap, 6×), #fafafa, #fff, #010a1a, #0a0e0c, #120036, #250160, #cef0.
- Font (terminal): "EB Garamond" (woff2 Google Fonts), "Inter" / "Inter Variable", "SF Pro Text" (Bold/Medium/Regular/Semibold), "Fragment Mono", "IBM Plex Mono", "Indie Flower", "Patrick Hand".
- H1 (terminal, inline style): font system-ui, 65px, berat 700, letter-spacing -1px, alignment center. Cocok dengan observasi browser.
- Radius tersering (terminal): 20px (13×), 30px (2×), 12px, 8px. Breakpoint: max-width 809px; media query 1199.98px. Container max-width 1400px / 1500px (aturan CSS).
- TIDAK ADA deklarasi transition/animation/@beaconlabsdigital di CSS — animasi berjalan lewat JS Framer (15× "framer-appear", 102× will-change). Tidak ada nilai durasi yang bisa diukur dari CSS.
- Elemen mentah: 7 <video> (lihat §12), 1 <iframe> (hanya noscript Google Tag Manager, bukan konten), 0 "loader/spinner" di CSS/HTML; sticky 3× dan position:fixed 5× di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "Get the truth when you travel"; tombol "Get Beacon Labs Digital", "Download on the App Store", "Get it on Google Play"; mock-up telepon besar dengan kartu penerbangan + kartu notifikasi mengambang.
2. Press — "Featured in": "The Verge", "WIRED", "The New York Times", "Bloomberg", "CNN", "Inc.", "CNBC", "Fast Company", "Forbes", "TIME", "TechCrunch".
3. H2 "Everything you've ever wanted to know about your flight." — sub-copy "Your new flight superpower: instant access to live flight data." Kartu: "First to know. About everything.", "Delay predictions" ("Why are you delayed?"), "See why you're delayed", "Know when you'll land", "Live tracking on the go", "On-time performance" ("How reliable is your flight?"), "Aircraft details", "Beacon Labs Digital Maps", "Beacon Labs Digital Widget". Juga terlihat: "JFK Arrivals", "RUNNING LATE", "35m delay".
4. H2 "Import all your flights. Automatically." — import dari email, kalender, dan TripIt; headline kartu "It just works."
5. H2 "Keep your people in the loop." — bagikan penerbangan dengan teman/keluarga agar bisa mengikuti live; headline kartu "Share with your people."
6. H2 "See how the pros do it."
7. H2 "Your itinerary, everywhere you are." — Passport: "Keep track of all the places you've flown" dan "Get a snapshot of your trip in a beautifully designed 'boarding pass' that you can share with your friends or post to social media." Headline "Beacon Labs Digital Passport" juga terlihat.
8. H2 "Know what's happening at any airport. Right now." — "Beacon Labs Digital Airports": live arrivals/departures dan statistik delay/cancellation; headline kartu "Live flight boards" — "Browse real-time arrivals and departures, and view delay and cancellation stats."
9. H2 "Broadcast your flight." — "Beacon Labs Digital Broadcast" untuk profesional penerbangan, dengan live flight board dan indikator "Live".
10. H2 "More reasons to love Beacon Labs Digital" — grid kartu: "Runway Regulars" (confetti jatuh), "Siri Shortcuts", "Widget", "Countdown", "Weather", "Multi-device sync", "Safari extension", "Travel reminders", "Travel news", "Travel trends", "Packing list", "Live tracking", "Flight tracking", "Gate change", "Delay alert".
11. H2 "From first-time flyers to million-milers, people love Beacon Labs Digital." — testimoni, "+3 million users enjoy Beacon Labs Digital" dan "View more" (lihat §7).
12. H2 "Have a nice flight!" — section perangkat: Vision Pro, iPhone, Watch, MacBook, iPad, Passport; "Download on the App Store" dan "Get it on Google Play".

## 6. HARGA
- Homepage: TIDAK ada harga di mana pun.
- /pricing (tab Annual dipilih, "Most popular plan"): "$4.99" per month, "$59.99 billed annually". Halaman hanya menampilkan "$"; tidak ada kode mata uang, jadi USD tidak terkonfirmasi dari teks halaman saja.
- Tab lain ("Weekly", "Lifetime", "Family") terlihat tetapi harganya tidak terverifikasi (tab tidak dipilih).

## 7. PER SECTION
- Hero: H1 "Get the truth when you travel"; copy (ringkasan): satu-satunya aplikasi yang memberi tahu segalanya tentang penerbangan — update real-time, alert tercepat, dan semua yang dibutuhkan untuk terbang dengan percaya diri. Tombol "Get Beacon Labs Digital", "Download on the App Store", "Get it on Google Play". Visual hero: mock-up telepon besar menampilkan kartu penerbangan — "Beacon Labs Digital 101", "Fri, 10 Aug", "Gate C2", "Seat 1A", "Departure 06:10", "Arrival 07:47", "San Francisco SFO" ke "Washington, D.C. IAD", "Gate C2 · Boarding 05:40" — dikelilingi kartu notifikasi mengambang: "Flight Delayed" / "Beacon Labs Digital • now" / "Your flight is delayed by 35 min"; "On-Time" / "Beacon Labs Digital • now" / "The fastest flight tracking & alerts"; "Flight Update" / "Beacon Labs Digital • now" / "Flight is now boarding"; "Gate Changed" / "Beacon Labs Digital • now" / "Your gate changed to C22"; "Flight Tracking" / "Your flight is taking off"; "Flight Delayed" / "Your flight is delayed by 3h"; "Land soon" / "Your flight is landing soon"; "Flight Update" / "Your flight is landing now".
- Testimoni (nama/headline yang dikutip di laporan): "David Pogue" / "@beaconlabsdigital" — "Ever since FlightTrack Pro died, I've searched for the ultimate flight-tracking app. Now I've found" (terpotong di tree); "Joel" — "Saved the day!"; "Brian Kelly" — "The Best By Far"; "Parker Ortolani" / "@beaconlabsdigital" — "@beaconlabsdigital is one of the most well thought out and well executed apps I've ever seen."; "Charlie" — "How do you do it?"; "Hendrik Haandrikman" / "@beaconlabsdigital"; "Paul Robichaux" / "@beaconlabsdigital" — "@beaconlabsdigital just saved Christmas!"; "Doc Ricardo" — "Essential Travel App"; "Saved me HOURS of time! 6 Stars!" (tanpa nama). Teks penuh banyak kartu testimoni terpotong di tree/screenshot — tidak dibangun sebagai kutipan (panel catatan).
- Footer: kolom Product: "Pricing", "Passport", "Gift Cards", "Airports", "Beacon Labs Digital Insiders"; Compare: "FlightRadar24", "TripIt", "Airline Apps", "FlightAware", "App In The Air"; Company: "About", "Press", "Careers", "Privacy Policy", "Terms of Service"; Support: "Help Center", "Business"; tombol "Cookie Settings"; empat ikon sosial; "Made with love in Austin, Barcelona and Oslo."
- Announcement bar: "NEW! Beacon Labs Digital Airports" + "View Live →" + "X" (tidak diklik).
- Loader/spinner: TIDAK terlihat saat load awal, reload, maupun di atas sub-halaman. Beberapa gambar masih loading di tampilan pertama lalu ter-resolve; tidak ada spinner/pesan loading.
- Cookie dialog: muncul saat scroll homepage (tidak ada di tampilan atas pertama; pertama terlihat di tengah scroll, kanan bawah); tetap ada setelah reload dan di Pricing, About, Careers; tidak terlihat di screenshot /blog atau /contact. Tidak ditutup. Teks persis: heading "Cookie Settings"; body "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Cookie Policy."; tombol "Reject" (abu-abu) dan "Accept" (hitam). Footer juga punya pemicu "Cookie Settings".
- Video: satu elemen video di section Airports, di tree halaman: Video "Unable to play media." [disabled]. Di screenshot area itu menampilkan mock-up telepon dengan flight board, tanpa tombol play, progress bar, atau kontrol. Autoplay/muted/loop TIDAK terlihat dan TIDAK terverifikasi. Tidak ada video lain yang terlihat di homepage atau atas sub-halaman.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Kartu notifikasi hero mengambang | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 3 | Gerakan scroll-linked (telepon hero) | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 4 | Confetti "Runway Regulars" | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Strip testimoni (geser horizontal) | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 6 | Split-flap "037" (/blog, /contact) | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 7 | Indikator Live / flight board | Framer JS-driven (framer-appear); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 8 | Header (sticky) | position:sticky 3×, position:fixed 5× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Video Airports | 7 <video> di HTML mentah; video Airports "Unable to play media." di tree browser; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 10 | Loader/spinner | 0 elemen loader/spinner di HTML mentah dan CSS | tidak tercatat | terverifikasi |
| 11 | Cookie dialog | muncul saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky secara visual + announcement bar tetap di atas saat scroll.
- Hero: kartu notifikasi mengambang bergeser posisi antar screenshot; telepon dan kartu penerbangan bergerak dengan laju berbeda dari copy saat scroll (scroll-linked).
- Confetti bergerak/berpindah posisi di kartu "Runway Regulars" antar tampilan.
- Kartu testimoni berpindah posisi antar tampilan (strip horizontal bergerak).
- Split-flap board "037" di /blog dan /contact.
- Elemen live di area Airports/Broadcast: indikator "Live" dan baris flight-board.
- Cookie dialog muncul saat scroll (absen saat load pertama, hadir kemudian).
- TIDAK ada video yang terlihat diputar; tidak ada carousel yang terlihat maju sendiri dengan cara yang bisa diverifikasi dari tampilan diam.

## 9. SUBPAGE
- /pricing → beaconlabsdigital.example H1 "Level up with Beacon Labs Digital Pro. Free on your first flight."; copy "All Pro features are free for your first flight."; tombol "Try it for free". Tab: "Annual" (dipilih, "Most popular plan"), "Weekly", "Lifetime", "Family". Harga di atas: "$4.99" per month; "$59.99 billed annually". Juga di atas: "Featured in" — "CNN", "Inc.", "CNBC" (sebagian terlihat), dan awal H2 "Compare plans." dengan kolom "Free" dan "Pro" dan baris fitur: "Flight tracking", "Flight alerts", "Delay predictions", "Live flight tracking", "Aircraft details", "Beacon Labs Digital Passport", "Beacon Labs Digital Airports", "Beacon Labs Digital Broadcast", "Live map tracking", "Share with friends", "Beacon Labs Digital Widget", "Beacon Labs Digital Insiders".
- /about → beaconlabsdigital.example label "MANIFESTO"; H1 "Why we built Beacon Labs Digital" ("Beacon Labs Digital" ditampilkan dengan outline lettering); H2 "Can you remember the first time you got on an airplane?"; copy (ringkasan): penulis mengingat penerbangan pertama mereka sebagai sesuatu yang magis, mengatakan perjalanan udara seharusnya tetap terasa magis, mencatat bahwa terbang menjadi stressful dan rumit, dan mengatakan mereka membangun Beacon Labs Digital untuk mengembalikan perasaan itu. Ditandatangani: "— Ryan, Markus, and Francesc." Tidak ada harga dan tidak ada tombol CTA di atas selain "Get the app" di navigasi.
- /blog → beaconlabsdigital.example TIDAK ada listing blog atau H1 blog. Yang terlihat adalah halaman error: papan split-flap besar bertuliskan "037", heading "Whoops!", copy "it seems that plane has left", tombol "Go back home". Tidak ada harga, artikel, atau kategori di atas. (Terminal curl: HTTP 404 di URL ini.)
- /contact → beaconlabsdigital.example TIDAK ada form kontak, email, alamat, atau H1 kontak. Atasnya adalah halaman error yang sama seperti /blog: split-flap "037", "Whoops!", "it seems that plane has left", tombol "Go back home". Tidak ada harga. (Terminal curl: HTTP 404 di URL ini.)
- /careers → beaconlabsdigital.example H1 "Beacon Labs Digital Careers"; H2 "Small team. High standards. Big impact on the way people travel."; penghargaan: "Apple Design Award", "Winner 2023"; "App of the Year", "Finalist 2023"; H3 "Every seat on this flight is taken. Check back soon."; juga terlihat di tepi bawah tampilan atas: H2 "First Class Team" — "Work closely with fellow flight nerds who obsess over great product." — dan H2 "Built Remote" — "Join a global team that supports travelers worldwide.", dengan kode bandara "SEA", "LAX", "JFK", "SFO", "AUS", "BOS". Tidak ada lowongan dan tidak ada harga di atas.

## 10. FOOTER
- Lihat §7 (kolom Product/Compare/Company/Support, tombol "Cookie Settings", empat ikon sosial, "Made with love in Austin, Barcelona and Oslo."). Tahun copyright footer TIDAK terverifikasi (tidak dikutip di laporan).

## 11. ALUR PENGGUNA
- Homepage → hero ("Get Beacon Labs Digital" / store buttons) → section fitur → Passport/Airports/Broadcast → testimoni → "Have a nice flight!" (download).
- /pricing: tab Annual → "Try it for free" / "Compare plans."
- /blog dan /contact: halaman error dengan tombol "Go back home".
- /careers: tidak ada lowongan — "Every seat on this flight is taken. Check back soon."

## 12. YANG BELUM PASTI
- 7 elemen <video> di HTML mentah (3 video fitur loop muted playsinline dengan poster; 1 video full-bleed di section Airports tanpa poster — yang di tree browser berstatus "Unable to play media."; 3 salinan file video telepon yang sama) TIDAK terlihat sebagai player di browser. TIDAK dibangun sebagai video; hanya dicatat di sini dan dibangun sebagai panel berlabel.
- Apakah loader/spinner muncul sangat singkat saat load/reload pertama — tidak ada yang terlihat, tetapi kilatan singkat bisa terlewat.
- Mekanisme teknis header sticky (sticky vs fixed CSS) — terminal menemukan position:sticky 3× dan position:fixed 5× di CSS, tetapi aturan mana yang mengikat header tidak dipastikan.
- Apakah tombol tutup announcement bar berfungsi — tidak diklik.
- Teks penuh banyak kartu testimoni/fitur yang terpotong di tree/screenshot.
- Harga tab Weekly, Lifetime, Family di /pricing, dan apakah "$" berarti US dollar — tab tidak dipilih dan tidak ada kode mata uang.
- Apakah /blog dan /contact resmi 404 — observasi browser hanya melihat konten error page; terminal curl mengembalikan HTTP 404 di kedua URL.
- Autoplay/muted/loop video dan alasan video Airports "Unable to play media." — tidak ada kontrol/atribut yang terlihat.
- Durasi animasi, perilaku loop, atau apakah carousel auto-advance — durasi tidak diukur; CSS tidak memuat nilai durasi (animasi Framer JS-driven).
- Tahun copyright footer dan tujuan empat tautan ikon sosial — tidak diklik.
- Konten di bawah atas kelima sub-halaman — hanya atasnya yang teramati.
- Apakah angka "+3 million users" masih current, dan wording persis kutipan pers selain nama publikasi.
- H1 counts: 1/1/1/0/0/1 (index/pricing/about/blog/contact/careers — /blog dan /contact tidak punya H1, hanya heading "Whoops!").
- §8A counts: 11 baris (2V/8B/1X); sel Durasi/Easing terisi: 10.
