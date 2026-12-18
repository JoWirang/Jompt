# PROMPT FINAL — Beacon Labs Digital (#688, Godly, batch 138)

Replika 1:1 situs Beacon Labs Digital (https://beaconlabsdigital.example → https://beaconlabsdigital.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-flighty.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Announcement bar biru gelap: "NEW! Beacon Labs Digital Airports" + "View Live →" + "X" (statis, tidak diklik).
- Header putih STICKY (visual): logo "Beacon Labs Digital" (kotak hitam membulat + ikon pesawat); nav "Pricing", "Gift Cards", "Passport", "Airports", "Help Center"; tombol "Get the app" dengan ikon telepon.
- Hero: H1 "Get the truth when you travel" (tengah, 65px, berat 700); copy ringkasan spesifikasi §7; tombol "Get Beacon Labs Digital", "Download on the App Store", "Get it on Google Play"; panel berlabel mock-up telepon (kartu "Beacon Labs Digital 101", "Fri, 10 Aug", "Gate C2", "Seat 1A", "Departure 06:10", "Arrival 07:47", "San Francisco SFO" → "Washington, D.C. IAD", "Gate C2 · Boarding 05:40") + kartu notifikasi mengambang (8 kartu persis di spesifikasi §7).
- Press: "Featured in" — "The Verge", "WIRED", "The New York Times", "Bloomberg", "CNN", "Inc.", "CNBC", "Fast Company", "Forbes", "TIME", "TechCrunch".
- H2 "Everything you've ever wanted to know about your flight." — sub-copy "Your new flight superpower: instant access to live flight data." Kartu: "First to know. About everything.", "Delay predictions" ("Why are you delayed?"), "See why you're delayed", "Know when you'll land", "Live tracking on the go", "On-time performance" ("How reliable is your flight?"), "Aircraft details", "Beacon Labs Digital Maps", "Beacon Labs Digital Widget"; juga "JFK Arrivals", "RUNNING LATE", "35m delay".
- H2 "Import all your flights. Automatically." — import email/kalender/TripIt; headline kartu "It just works."
- H2 "Keep your people in the loop." — headline kartu "Share with your people."
- H2 "See how the pros do it."
- H2 "Your itinerary, everywhere you are." — Passport: "Keep track of all the places you've flown" + "Get a snapshot of your trip in a beautifully designed 'boarding pass' that you can share with your friends or post to social media." Headline "Beacon Labs Digital Passport".
- H2 "Know what's happening at any airport. Right now." — "Beacon Labs Digital Airports"; kartu "Live flight boards" — "Browse real-time arrivals and departures, and view delay and cancellation stats." Video Airports diganti PANEL BERLABEL dengan anotasi "Unable to play media." (bukan video).
- H2 "Broadcast your flight." — "Beacon Labs Digital Broadcast" + indikator "Live".
- H2 "More reasons to love Beacon Labs Digital" — kartu: "Runway Regulars" (catatan confetti), "Siri Shortcuts", "Widget", "Countdown", "Weather", "Multi-device sync", "Safari extension", "Travel reminders", "Travel news", "Travel trends", "Packing list", "Live tracking", "Flight tracking", "Gate change", "Delay alert".
- H2 "From first-time flyers to million-milers, people love Beacon Labs Digital." — "+3 million users enjoy Beacon Labs Digital" + "View more"; testimoni HANYA nama/headline yang dikutip di spesifikasi §7 (David Pogue, Joel, Brian Kelly, Parker Ortolani, Charlie, Hendrik Haandrikman, Paul Robichaux, Doc Ricardo, "Saved me HOURS of time! 6 Stars!"); teks penuh yang terpotong jadi PANEL CATATAN "quote text not verified".
- H2 "Have a nice flight!" — panel berlabel perangkat: Vision Pro, iPhone, Watch, MacBook, iPad, Passport; "Download on the App Store" + "Get it on Google Play".
- Cookie dialog (panel statis kanan bawah, di index/pricing/about/careers): heading "Cookie Settings"; body "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Cookie Policy."; tombol "Reject" (abu-abu) dan "Accept" (hitam).
- Footer: 4 kolom (Product/Compare/Company/Support) + tombol "Cookie Settings" + 4 ikon sosial + "Made with love in Austin, Barcelona and Oslo."

## SUB-HALAMAN
- pricing.html: H1 "Level up with Beacon Labs Digital Pro. Free on your first flight."; copy "All Pro features are free for your first flight."; tombol "Try it for free"; tab "Annual" (dipilih, "Most popular plan"), "Weekly", "Lifetime", "Family"; harga "$4.99" per month, "$59.99 billed annually"; "Featured in" — "CNN", "Inc.", "CNBC"; H2 "Compare plans." dengan kolom "Free"/"Pro" dan baris fitur di spesifikasi §9. Harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).
- about.html: label "MANIFESTO"; H1 "Why we built Beacon Labs Digital" ("Beacon Labs Digital" dengan outline lettering); H2 "Can you remember the first time you got on an airplane?"; copy ringkasan spesifikasi §9; tanda tangan "— Ryan, Markus, and Francesc."
- blog.html, contact.html: halaman error yang sama — papan split-flap besar "037", heading "Whoops!", copy "it seems that plane has left", tombol "Go back home". TIDAK ada H1 di kedua halaman ini.
- careers.html: H1 "Beacon Labs Digital Careers"; H2 "Small team. High standards. Big impact on the way people travel."; penghargaan "Apple Design Award" / "Winner 2023" dan "App of the Year" / "Finalist 2023"; H3 "Every seat on this flight is taken. Check back soon."; H2 "First Class Team" — "Work closely with fellow flight nerds who obsess over great product."; H2 "Built Remote" — "Join a global team that supports travelers worldwide."; kode bandara "SEA", "LAX", "JFK", "SFO", "AUS", "BOS".

## ATURAN
- 0 video, 0 gambar, 0 inline script. 7 <video> di HTML mentah TIDAK dibangun sebagai video — semua visual diganti panel berlabel.
- JANGAN mengarang testimoni — hanya nama/headline yang dikutip di spesifikasi yang dibangun; sisanya panel catatan "quote text not verified".
- JANGAN membangun <h1> di /blog dan /contact (tidak ada H1 live — hanya heading "Whoops!").
- "Whoops!" di /blog dan /contact adalah H2 di build (level heading tidak dipastikan di laporan).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabsdigital.example → https://beaconlabsdigital.example — dicek terminal 28 Nov 2026, homepage 885,399 byte. Situs Framer: TIDAK ADA file CSS eksternal; 5 blok <style> inline (192,897 karakter gabungan).
- Font: "EB Garamond" (woff2 Google Fonts), "Inter" / "Inter Variable", "SF Pro Text" (Bold/Medium/Regular/Semibold), "Fragment Mono", "IBM Plex Mono", "Indie Flower", "Patrick Hand".
- Warna token: #000, #09f, #05010d, #fafafa, #fff, #010a1a, #0a0e0c, #120036, #250160, #cef0.
- H1 (HTML mentah, inline style): "Get the truth when you travel" — font system-ui, 65px, berat 700, letter-spacing -1px, alignment center. Cocok dengan observasi browser.
- Container: max-width 1400px / 1500px (aturan CSS); grid layout kustom (display:grid 3×, display:flex 148×).
- Durasi: TIDAK ADA deklarasi transition/animation/@beaconlabsdigital di CSS — animasi berjalan lewat JS Framer (15× "framer-appear", 102× will-change). Tidak ada nilai durasi/easing yang bisa diukur dari CSS.
- Breakpoint: max-width 809px; media query 1199.98px. Radius tersering: 20px (13×), 30px, 12px, 8px. Ukuran teks tersering: 16px, 12px, 24px.
- Elemen mentah: 7 <video> (3 video fitur loop muted playsinline dengan poster; 1 video full-bleed section Airports tanpa poster; 3 salinan file video telepon yang sama), 1 <iframe> (hanya noscript Google Tag Manager), 0 "loader/spinner" di CSS/HTML; sticky 3× dan position:fixed 5× di CSS.
- Status HTTP (terminal curl): /blog 404, /contact 404, /pricing 200.
- Yang BELUM TERAMATI: durasi semua animasi (Framer JS-driven, tidak ada di CSS); mekanisme sticky header yang mengikat; teks penuh kartu testimoni/fitur yang terpotong; harga tab Weekly/Lifetime/Family; tahun copyright footer.
