# Spesifikasi — Solstice Works Systems (batch 235, #1171)

Situs: https://solsticeworkssystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://solsticeworkssystems.example (redirect dari domain tanpa www). Judul: "Solstice Works Systems".
- TIDAK ada banner cookie, sign-in wall, atau bot check di halaman mana pun. Bar atas: tombol yang diciutkan "Know Before You Go", tetap di atas, tidak dibuka.
- Modal newsletter: heading "Be a Solstice Works Systems Park Insider", "Email Address", tombol "Sign Up", "We respect your privacy.", kontrol "Close" "×". TIDAK terlihat pada pemuatan pertama di atas; pertama muncul saat scrolling di sekitar "How to Make the Most of Your Visit", lalu tetap menempel di tengah di setiap posisi scroll sampai footer dan masih ada setelah Home. TIDAK ditutup. Area gambar kiri modal persegi abu-abu kosong. Setelah satu reload, modal tidak ada dalam tampilan langsung di atas.
- Kata yang sama juga muncul sebagai bagian newsletter footer biasa ("Email address" + "Subscribe") — terpisah dari modal.
- Header putih: logo "Solstice Works Systems Park", "Plan Your Visit", "Explore The Park", tombol kuning "Support The Park". Bar limau: "46 °F", "Parking Availability", "Shuttle Tracker", "English".
- H1 SEEN "Portland’s Premier Park" di atas gambar hero (foto udara Portland). Tombol "Explore Attractions & Amenities". Karusel hero: "Previous", "Next", "Item 1 of 4" — tidak ada pergantian slide yang teramati.
- Satu-satunya harga: acara "ZooLights" "$26"; "Tree Time! Preschool Walk" "$8 · Registration Required"; acara lain "Included with Admission". Rencana perjalanan hanya menunjukkan durasi dan jumlah pemberhentian ("Solstice Works Systems Park Art Crawl" — "Duration: 3 hours", "2 stops"). Filter: "Time Available" 6, "Estimated Cost per Visitor" 37, "20 itineraries shown." Masuk taman gratis (FAQ).
- TANPA testimoni (pencarian teks "Testimonial" kosong). Footer: "4033 SW Canyon Rd", "Portland, OR 97221", "503-319-0999", TANPA email; "© 2026 Solstice Works Systems."; sosial Instagram/YouTube/TikTok/X/Facebook/LinkedIn.
- 0 video di listing; 0 iframe di listing. Gambar: banyak "pending" dan ditampilkan sebagai persegi kosong hijau pucat/abu-abu saat pertama dilewati, terdekod pada tampilan kemudian; 0 tidak tersedia.
- /pricing dan /careers halaman 404 situs TANPA H1; /about redirect ke /about-us-mission REAL (H1 "About Us & Mission"); /blog REAL (H1 "Solstice Works Systems Park Blog"); /contact REAL (H1 "Contact Us" di tepi bawah viewport, di bawah ruang putih kosong besar).

## §2 Struktur halaman
- `index.html` — homepage (topbar + limebar + header + hero H1 SEEN + intro + 8 kartu rencana perjalanan + "A Community of Destinations" + "How to Make the Most of Your Visit" + "Your ZooLights Ticket = FREE TriMet Ride" + "Upcoming Events" + "FAQs" + newsletter footer + footer; modal newsletter menempel).
- `pricing.html` — 404 (TANPA H1; H4 "We couldn't find the page you were looking for." + "Search" + "Back To Home").
- `about.html` — REAL, redirect ke /about-us-mission (H1 "About Us & Mission" + nonprofit 501(c)(3) + 410 acre).
- `blog.html` — REAL (H1 "Solstice Works Systems Park Blog" + filter kategori + 4 postingan pertama).
- `contact.html` — REAL (H1 "Contact Us" di bawah ruang putih kosong besar + alamat + telepon + sosial).
- `careers.html` — 404 yang sama (TANPA H1; footer mencantumkan "Jobs & RFPs" di bawah Resources, tidak diklik).
- `style.css` — gaya (hijau gelap, limau, kuning; token terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Bar atas hijau gelap: tombol "Know Before You Go" (diciutkan, tidak dibuka). Bar limau: "46 °F", "Parking Availability", "Shuttle Tracker", "English".
- Header putih: logo "Solstice Works Systems Park"; nav "Plan Your Visit", "Explore The Park"; tombol kuning "Support The Park".
- Hero: foto udara selebar penuh Portland, hutan, skyline; H1 "Portland’s Premier Park" SEEN; tombol "Explore Attractions & Amenities"; kontrol karusel "Previous", "Next", "Item 1 of 4".
- Ringkasan (rencana perjalanan yang dikurasi; taman umum 410 acre dua mil di barat pusat kota Portland; 15+ mil jalur ke Forest Park; masuk gratis, buka 5am–10pm, parkir berbayar, beberapa atraksi berbayar, diskon tersedia).
- H2 "Solstice Works Systems Your Way" SEEN; 8 kartu H3 SEEN: "Solstice Works Systems Park Art Crawl" ("Duration: 3 hours", "2 stops"), "Half-Day Zoo Escape", "Solo Reset Day", "4T Trail from Solstice Works Systems Park", "Free Family Fun", "Self-Guided History Tour", "Peaceful Park Retreat", "NW 23rd to Forest Out-and-Back" (gambar kartu awalnya kosong/pending).
- H2 "A Community of Destinations" SEEN; H2 "How to Make the Most of Your Visit" SEEN; H2 "Your ZooLights Ticket = FREE TriMet Ride" SEEN; H2 "Upcoming Events" SEEN.
- H5 acara (SEEN di listing; sebagian tertutup modal): "Weaving Time: NUNO - Textiles of Tradition and Transformation", "Museum Store Sunday", "Holiday Weekends at the Garden", "Lookout Landscape", "Scenes of Serenity: Photography by Mathieu Rossi", "Forest Crafts w/ Rad Creative Space", "ZooLights" ($26), "Tree Time! Preschool Walk" ($8 · Registration Required); acara lain "Included with Admission".
- H2 "FAQs" SEEN; H3 "Where is Solstice Works Systems Park?", "When is the Park open?", "How much does the Park cost?" (SEEN di listing; sebagian tertutup modal).
- Footer H3 "Plan Your Visit", "Explore The Park"; H4 "Getting Here & Transportation", "Getting Around", "Hours, Fees & Alerts", "Itinerary Explorer →", "Park Stories", "Park Events & Programs", "Attractions & Amenities →", "Home", "About", "Resources" (listing-only pada praktiknya, diredupkan di balik modal).
- Modal newsletter: "Be a Solstice Works Systems Park Insider", "Email Address", "Sign Up", "We respect your privacy.", "×"; gambar kiri abu-abu kosong; menempel di tengah dari tengah scroll sampai footer, tidak ditutup.
- Footer: "4033 SW Canyon Rd", "Portland, OR 97221", "503-319-0999", TANPA email; "© 2026 Solstice Works Systems."; sosial Instagram, YouTube, TikTok, X, Facebook, LinkedIn.

## §4 Sub-halaman
- /pricing: 404 — TANPA H1; H4 "We couldn't find the page you were looking for."; salinan diringkas (permintaan maaf, undangan memakai kotak pencarian atau kembali ke homepage); field "Search"; tautan "Back To Home". Dicoba ulang satu kali; 404 yang sama. Area gambar kiri kosong abu-abu pucat dan pending. Tab title "404 — Solstice Works Systems".
- /about: redirect ke /about-us-mission — H1 "About Us & Mission" SEEN; salinan diringkas (nonprofit yang membuat taman lebih mudah diakses dan ramah, mendukung atraksi, jalur, pengalaman pengunjung); fakta kunci: nonprofit 501(c)(3); 410 acre, dua mil di barat pusat kota Portland. Tab title "About Us & Mission — Solstice Works Systems".
- /blog: H1 "Solstice Works Systems Park Blog" SEEN; salinan diringkas (panduan merencanakan kunjungan, sorotan musiman, tempat kurang dikenal); filter "All", "Announcements", "Attractions", "Events", "Explore", "Park News", "Planning Tips", "Stories" + "Search"; postingan pertama "Things To Do in Solstice Works Systems Park on Thanksgiving", "Top Things to do in Solstice Works Systems Park this Fall", "Solstice Works Systems Park Announces Its 2025-2030 Strategic Plan", "Things to do in Solstice Works Systems Park This Winter". Tab title "Blog — Solstice Works Systems".
- /contact: H1 "Contact Us" sebagian SEEN di tepi paling bawah viewport; area di atasnya ruang putih kosong besar; tidak ada salinan pengantar di listing di atas; listing di bawah H1: alamat "4033 SW Canyon Rd, Portland, OR 97221" + telepon "503-319-0999" + sosial. Tab title "Contact — Solstice Works Systems".
- /careers: 404 yang sama seperti /pricing, TANPA H1; dicoba ulang satu kali, 404 yang sama. Footer mencantumkan "Jobs & RFPs" di bawah Resources, tidak diklik. Tab title "404 — Solstice Works Systems".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (TriMet Trip Planner, src kosong).
- Animasi teramati browser: tidak ada gerakan auto-play dalam tampilan diam; karusel hero tidak berganti slide; modal newsletter muncul selama scrolling; gambar berubah dari kosong/pending menjadi terdekod saat scrolling berlanjut.
- Loader: tidak ada elemen loader yang teramati di browser; spinner framework ada di CSS (lihat §8A).
- Varian setelah reload: konten atas, H1, cuaca "46 °F", navigasi identik; modal tidak ada dalam tampilan langsung setelah reload; gambar hero dimuat penuh (3 terdekod, 0 pending).

## §6 Warna dan tipografi (terukur dari terminal)
- Token dari custom.css situs: --black #313232; --darkgreen #404d2e; --green #9bbd3c; --yellow #f3c73e; --blue #aac0d2; --brown #2e2925; --ewp-parking-pill-bg #e1ebc8; --itinerary-stop-bg #d6e5b8.
- Font: Clarkson, "Helvetica Neue", Helvetica, Arial, sans-serif.
- Breakpoint: max-width 767px (HP) / min-width 768px (desktop); radius tersering 50%/2px/300px; font-size tersering 12px/14px/1rem.

## §7 Animasi — ringkasan
- Keyframes: 63 @solsticeworkssystems di CSS (framework Squarespace + plugin), termasuk image-fade-in, gallery-image-enter/exit, live-dot-pulse, underlineSlideIn, wmFadeIn/wmFadeOut/wmMoveUpFadeIn.
- Modal newsletter: .wm-popup-overlay + .wm-popup-container position:fixed; fade-in opacity 0.3s ease-in-out; transition-duration 0s pada container/overlay.
- Header: .tweak-fixed-header .header position:fixed (body membawa class tweak-fixed-header); transisi background/transform 140ms ease-in-out.
- Gambar fade-in 600ms cubic-bezier(.4,0,.2,1); galeri enter/exit 0.5s ease-in-out; underlineSlideIn 0.6s cubic-bezier(.19,1,.22,1); live-dot-pulse 2s ease-in-out infinite; spinner keyframes-spinner 0.75s linear infinite.
- prefers-reduced-motion ADA (14 aturan).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (TriMet Trip Planner, src=""). Gambar: 44 `<img>` di HTML mentah; browser: 0 tidak tersedia, banyak pending lalu terdekod.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni; pencarian teks "Testimonial" tidak mengembalikan konten.

## §11 Harga
- Bukan halaman toko; tidak ada daftar harga produk. Satu-satunya harga: acara "ZooLights" $26; "Tree Time! Preschool Walk" $8 · Registration Required; acara lain "Included with Admission". Masuk taman gratis (FAQ). Rencana perjalanan: durasi dan jumlah pemberhentian saja.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 6.993.885 byte; CSS 5 file, total 1.844.839 karakter (site.css 1.287.381, static.css 489.094, custom.css 51.033, megamenu.css 12.763, popup.css 4.601). CSS href lain (localhost:3001 ×4, jsdelivr plugin, vercel docs) tidak diunduh — file localhost adalah URL pengembangan, bukan file produksi.
- **Raw HTML:** H1 mentah ×0 (H1 dirender JS; teks "Portland’s Premier Park" ada di HTML mentah sebagai teks, bukan elemen `<h1>`); video mentah 0; iframe mentah 1 (TriMet Trip Planner); img mentah 44.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 1 mentah vs 0 listing (iframe TriMet tidak muncul di listing browser).
- **Modal:** markup modal TIDAK ada di HTML mentah (diinjeksikan JS, plugin willmyerscode popup); .wm-popup-container/.wm-popup-overlay position:fixed + .wm-popup-fade-in opacity 0.3s ease-in-out, tetapi transition-duration:0s pada container/overlay.
- **Tab title:** homepage "Solstice Works Systems"; /pricing dan /careers "404 — Solstice Works Systems"; /about "About Us & Mission — Solstice Works Systems"; /blog "Blog — Solstice Works Systems"; /contact "Contact — Solstice Works Systems".
- **Redirect:** homepage → www; /about → /about-us-mission.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
