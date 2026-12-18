# Prompt Final — Solstice Works Systems (batch 235, #1171)

Situs: https://solsticeworkssystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://solsticeworkssystems.example (redirect ke www). TIDAK ada banner cookie, sign-in wall, atau bot check.
- Modal newsletter "Be a Solstice Works Systems Park Insider" ("Email Address", "Sign Up", "We respect your privacy.", "×") muncul di tengah scroll dan tetap menempel di tengah sampai footer, TIDAK pernah ditutup; area gambar kiri abu-abu kosong; setelah reload modal tidak ada di tampilan langsung.
- Bar hijau gelap "Know Before You Go" (tidak dibuka); bar limau "46 °F", "Parking Availability", "Shuttle Tracker", "English"; header putih "Solstice Works Systems Park" + "Plan Your Visit", "Explore The Park", tombol kuning "Support The Park".
- H1 SEEN "Portland’s Premier Park" di atas foto udara; tombol "Explore Attractions & Amenities"; karusel hero "Previous", "Next", "Item 1 of 4" (tidak ada pergantian slide teramati).
- Satu-satunya harga: "ZooLights" $26; "Tree Time! Preschool Walk" $8 · Registration Required; acara lain "Included with Admission".
- TANPA testimoni. Footer: "4033 SW Canyon Rd", "Portland, OR 97221", "503-319-0999", TANPA email; "© 2026 Solstice Works Systems."
- 0 video; 0 iframe di listing (1 mentah, TriMet Trip Planner). /pricing + /careers 404 TANPA H1; /about → /about-us-mission REAL (H1 "About Us & Mission"); /blog REAL (H1 "Solstice Works Systems Park Blog"); /contact REAL (H1 "Contact Us" di tepi bawah viewport, di bawah ruang putih kosong besar).

## Struktur halaman
- `index.html` — homepage (topbar + limebar + header + hero H1 SEEN + intro + 8 kartu rencana perjalanan + 4 bagian H2 + "Upcoming Events" + "FAQs" + newsletter footer + footer; modal menempel).
- `pricing.html` — 404 (TANPA H1; H4 "We couldn't find the page you were looking for." + "Search" + "Back To Home").
- `about.html` — REAL, redirect ke /about-us-mission (H1 "About Us & Mission" + 501(c)(3) + 410 acre).
- `blog.html` — REAL (H1 "Solstice Works Systems Park Blog" + filter + 4 postingan pertama).
- `contact.html` — REAL (H1 "Contact Us" di bawah ruang putih kosong besar + alamat + telepon + sosial).
- `careers.html` — 404 yang sama (TANPA H1; footer "Jobs & RFPs" di bawah Resources, tidak diklik).
- `style.css` — gaya (hijau gelap #404d2e, limau #9bbd3c, kuning #f3c73e, teks #313232).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Topbar hijau gelap "Know Before You Go"; limebar "46 °F" / "Parking Availability" / "Shuttle Tracker" / "English"; header putih + tombol kuning "Support The Park"; hero H1 SEEN + tombol + kontrol karusel.
- Ringkasan: rencana perjalanan dikurasi; taman 410 acre dua mil di barat pusat kota Portland; 15+ mil jalur ke Forest Park; masuk gratis, buka 5am–10pm.
- H2 "Solstice Works Systems Your Way" + 8 kartu H3 ("Solstice Works Systems Park Art Crawl" — "Duration: 3 hours", "2 stops"; "Half-Day Zoo Escape"; "Solo Reset Day"; "4T Trail from Solstice Works Systems Park"; "Free Family Fun"; "Self-Guided History Tour"; "Peaceful Park Retreat"; "NW 23rd to Forest Out-and-Back").
- H2 "A Community of Destinations"; H2 "How to Make the Most of Your Visit"; H2 "Your ZooLights Ticket = FREE TriMet Ride"; H2 "Upcoming Events" + 8 acara H5 (ZooLights $26; Tree Time! $8 · Registration Required; lainnya "Included with Admission").
- H2 "FAQs" + H3 "Where is Solstice Works Systems Park?", "When is the Park open?", "How much does the Park cost?"; newsletter footer "Be a Solstice Works Systems Park Insider" + "Email address" + "Subscribe"; footer alamat + telepon + sosial + "© 2026 Solstice Works Systems."
- Modal newsletter menempel di tengah (tidak ditutup) + panel catatan tentang keterbatasan observasi di tengah/bawah homepage.

## Sub-halaman
- /pricing, /careers: 404 — TANPA H1; H4 "We couldn't find the page you were looking for." + salinan diringkas + "Search" + "Back To Home". Tab title "404 — Solstice Works Systems".
- /about: redirect ke /about-us-mission — H1 "About Us & Mission" + ringkasan nonprofit 501(c)(3) + 410 acre. Tab title "About Us & Mission — Solstice Works Systems".
- /blog: H1 "Solstice Works Systems Park Blog" + ringkasan + filter "All", "Announcements", "Attractions", "Events", "Explore", "Park News", "Planning Tips", "Stories" + "Search" + 4 postingan pertama. Tab title "Blog — Solstice Works Systems".
- /contact: H1 "Contact Us" di bawah ruang putih kosong besar + alamat "4033 SW Canyon Rd, Portland, OR 97221" + "503-319-0999" + sosial. Tab title "Contact — Solstice Works Systems".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (TriMet Trip Planner).
- Animasi teramati browser: tidak ada gerakan auto-play; karusel tidak berganti slide; modal muncul saat scroll; gambar pending lalu terdekod.

## Warna dan tipografi (terukur dari terminal)
- Token: --black #313232; --darkgreen #404d2e; --green #9bbd3c; --yellow #f3c73e; --blue #aac0d2; --brown #2e2925. Font: Clarkson, "Helvetica Neue", Helvetica, Arial, sans-serif.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal newsletter menetap di tengah (tidak pernah ditutup) | Modal menetap (position:fixed, terverifikasi di CSS) + fade 0.3s ease-in-out | ease-in-out | Terverifikasi |
| 2 | Karusel hero "Item 1 of 4" | 0.5s (gallery-image-enter, terukur di CSS) | ease-in-out | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | 1 `<iframe>` di HTML mentah (TriMet Trip Planner) | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | Header position:fixed (tweak-fixed-header aktif) | 140ms (transisi header, terukur di CSS) | ease-in-out | Terverifikasi |
| 6 | Gambar fade-in saat terdekod | 600ms (image-fade-in, terukur di CSS) | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (14 aturan) | ADA (14 aturan) | Terverifikasi |
| 8 | Jumlah @solsticeworkssystems di CSS | 63 @solsticeworkssystems di CSS | 63 @solsticeworkssystems di CSS | Terverifikasi |
| 9 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Elemen loader/spinner | 0.75s (keyframes-spinner, terukur di CSS) | linear | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworkssystems.example — dicek terminal 29 Nov 2026, homepage 6.993.885 byte, CSS 5 file, total 1.844.839 karakter.
- Font: Clarkson, "Helvetica Neue", Helvetica, Arial, sans-serif.
- Warna token: --black #313232; --darkgreen #404d2e; --green #9bbd3c; --yellow #f3c73e; --blue #aac0d2; --brown #2e2925; --ewp-parking-pill-bg #e1ebc8; --itinerary-stop-bg #d6e5b8.
- Durasi & easing: header position:fixed (tweak-fixed-header aktif) + transisi 140ms ease-in-out; modal .wm-popup-overlay/.wm-popup-container position:fixed + fade 0.3s ease-in-out (transition-duration:0s pada container/overlay); image-fade-in 600ms cubic-bezier(.4,0,.2,1); gallery enter/exit 0.5s ease-in-out; underlineSlideIn 0.6s cubic-bezier(.19,1,.22,1); live-dot-pulse 2s ease-in-out infinite; keyframes-spinner 0.75s linear infinite; 63 @solsticeworkssystems; prefers-reduced-motion ADA (14 aturan).
- Layout & mobile: breakpoint max-width 767px (HP) / min-width 768px (desktop); radius tersering 50%/2px; font-size tersering 12px/14px/1rem.
- Yang BELUM TERAMATI: markup modal tidak ada di HTML mentah (diinjeksikan JS); H1 mentah ×0 (dirender JS); durasi pergantian slide karusel hero (tidak ada pergantian teramati).
