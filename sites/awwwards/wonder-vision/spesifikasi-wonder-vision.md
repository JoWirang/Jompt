# SPESIFIKASI REPLIKA — Tamarind House

- URL: https://tamarindhouse.example
- Jenis situs: Studio CGI kreatif global (VFX, motion) — produk + brand, food + drink
- Tanggal observasi: 27 Nov 2026 (~03:00–03:10 UTC), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh observer via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Tamarind House
- URL: https://tamarindhouse.example
- Jenis situs: Studio CGI kreatif global — VFX, motion, creative CGI production
- Tanggal observasi: 27 Nov 2026 (~03:00–03:10 UTC), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing dan /careers 404. /about redirect ke /about/ (trailing slash). /blog redirect ke /insights/ lalu 404 di sana. /contact redirect ke /contact/ (trailing slash).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 ("Page not found \| Tamarind House") |
| About | /about | Redirect ke /about/ (trailing slash), termuat |
| Blog | /blog | Redirect ke /insights/ lalu 404 di sana |
| Contact | /contact | Redirect ke /contact/ (trailing slash), termuat |
| Careers | /careers | 404 (sama dengan /pricing) |

- TIDAK ADA layar loader atau spinner di kedua load homepage.
- TIDAK ADA banner cookie atau dialog yang terlihat di titik mana pun; hanya tautan "Cookies" di footer.
- TIDAK ADA harga, jumlah mata uang atau statistik di mana pun di homepage, kecuali "100% Independent" (di About) dan rentang tanggal 2010–2026 — JANGAN tampilkan harga.

## §3. PALET WARNA

- Putih (#FFFFFF), hitam (#111111), abu-abu (#888888 perkiraan)
- Aksen warna produk: merah/oranye STRIDA, hijau Zesto, pink FIZZWELL, ungu FROYA, teal gelap

## §4. TIPOGRAFI

- Heading: sans-serif hitam besar ("A global creative CGI studio for future-facing brands and agencies.", "PUSH BEYOND REALITY®")
- Label section: sans-serif uppercase kecil ("RECENT WORK", "OUR EXPERTISE", "OUR SERVICES", "PHOTOGRAM")

## §5. LAYOUT UMUM

- Header putih, teks hitam; TIDAK sticky/fixed — menghilang setelah scrolling ke bawah, muncul kembali hanya setelah scrolling kembali ke atas.
- Hero headline besar di atas video showreel full-width; teks raksasa "PUSH BEYOND REALITY®" mengisi viewport; grid 2 kolom untuk RECENT WORK; footer hitam dengan jam live.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header putih → hero (headline 3 baris + showreel full-width + tombol "Play Showreel" + panah bawah) → Intro ("PUSH BEYOND REALITY®" raksasa + 2 paragraf) → RECENT WORK (4 kartu) → OUR EXPERTISE (2 kartu besar) → OUR SERVICES (daftar 2×2) → Showreel 2026 (still + tombol "Play Showreel") → CTA ("Have a project in mind?" / "Get in touch.") → Photogram (11 tile) → footer hitam (jam live + alamat + marquee + bar bawah).
- About (about.html): Heading abu-abu besar "About" → foto gedung bekas brewery → intro → OUR CLIENTS → OUR MISSION → INSIGHTS → KIND WORDS (testimoni 1/5–5/5) → OUR VALUES → RECOGNITION → SELECTED AWARDS → GIVING BACK.
- Contact (contact.html): Heading "Get in touch to discuss how we can push your project beyond reality." → form → footer (JOIN + PRESS/MEDIA/LICENSING + FOLLOW US).
- 404 (404.html): "404" besar + "Oops, the page you are looking for does not exist." + tautan "Go back to the homepage" + header/footer yang sama.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Header: kiri "Tamarind House" (huruf kecil, teks saja); kanan "Work", "About", "Expertise", "TamarindLab®", "More +". Menu "More" tercantum di konten halaman (WORK / EXPERTISE / ABOUT / TAMARINDLAB® / CAREERS / CONTACT + kontrol "Close") tetapi TIDAK dibuka — tampilan terlihatnya TIDAK terverifikasi (catat di §12).
- Hero: headline hitam besar 3 baris "A global creative CGI studio for future-facing brands and agencies."; video showreel autoplaying full-width (panel berlabel + animasi CSS berganti frame, BUKAN video) — frame teramati: close-up sepatu STRIDA merah/oranye terang dengan tali; rangka motor chrome di atas hitam; sepatu STRIDA ungu/pink/hijau di atas oranye-merah dengan marka tracking CGI dan koordinat "x: 530 y: 169", "x: 955 y: 223"; close-up kain lime-green; sepatu STRIDA "FlowSupport" putih/hijau di atas biru-abu-abu. Kiri bawah tombol putih "Play Showreel" dengan segitiga play; kanan bawah panah bawah tipis. TIDAK ADA subheadline atau tombol hero lain.
- Intro: teks hitam raksasa "PUSH BEYOND REALITY®" yang mengisi viewport, tumbuh/mengisi saat di-scroll; di bawahnya "Driven by design and obsessed with detail, we turn product innovation into distinctive visual stories." dan "Bringing together creative direction, CGI and technology, we push the craft, solve complex production challenges and build visual worlds beyond reality – with outcomes that are very real."
- Carousel "Latest": tercantum di konten halaman di setiap halaman sebagai 1/4 "Vinora Ocean Blue", 2/4 "STRIDA SKYBOUND™ 6", 3/4 "NEWS Creative Circle Awards 2026", 4/4 "STRIDA AIRWEAVE™", dengan "Next slide" dan "Previous slide" yang disabled — TIDAK terlihat sebagai section yang berbeda di screenshot mana pun, posisi di layarnya TIDAK terverifikasi (lihat §12).
- RECENT WORK: heading "RECENT WORK" + tautan "View all work"; 4 kartu: "STRIDA SKYBOUND™ 6" (close-up sepatu neon-green di atas teal gelap); "ZESTO Global Rebrand CGI Toolkit" (kaleng Zesto hijau dengan tetesan kondensasi dan lemon); "STRIDA VELOCITA™" (close-up sepatu merah/oranye); "FROYA Asset Toolkit" (potongan frozen-yoghurt berlapis cokelat jatuh ke cokelat leleh di atas ungu). Layout berubah dengan posisi scroll (grid dua kolom vs gambar full-width bertumpuk dengan kotak label putih kecil di kiri bawah) — kedua tampilan teramati; mekanismenya TIDAK terverifikasi — replika pakai grid dua kolom + catatan.
- OUR EXPERTISE: heading "OUR EXPERTISE"; 2 kartu besar: "CGI Production" — "PRODUCT + BRAND" (sepatu STRIDA pucat dengan sol kuning/oranye di atas bentuk seperti gelembung oranye); "FIZZWELL Drink CGI VFX Hero Visual" — "FOOD + DRINK" (latar pink, kaleng "FIZZWELL Crisp Apple" menyeimbangkan di atas apel merah).
- OUR SERVICES: heading "OUR SERVICES" dengan bullet persegi hitam; daftar 2×2 tanpa deskripsi: "Creative Direction", "CGI + Motion", "Content Systems", "Creative Technology".
- Showreel: heading "Showreel" / "2026", still video blur pink/ungu pucat (panel berlabel), tombol putih kedua "Play Showreel" di kiri bawah.
- CTA: "Have a project in mind?" (hitam), "Get in touch." (abu-abu), rata kanan di atas putih.
- Photogram: "PHOTOGRAM" / "A glimpse into our world"; 11 tile (panel berlabel): Vinora underwater, maskot anjing laut, Zesto, STRIDA CloudRun 27/28 dan FlexAdapt, FIZZWELL Dollhouse, post 2026 Violet Design Awards Gold, post Cola brand (caption di konten halaman terpotong).
- Footer hitam: "UK" dengan jam live (waktu berubah di berbagai tampilan: 03:03:00, 03:09:01, 03:09:16, 03:09:39, 03:10:01, 03:10:07 — berdetak, TIDAK ditiming); "LONDON — 1 Example Road, London, EX1 0AA, +44 (0) 0000 000 000"; "RIVERSIDE — 2 Brewery Lane, Riverside, EX2 0AA, +44 (0)0000 000 000"; "hello@tamarindhouse.example"; tagline "Design-led CGI to craft otherwise impossible stories."; "Linkline" dan "Photogram"; baris marquee berulang "PUSH BEYOND REALITY®" ×3, terpotong di tepi; bar bawah "↑ Back to top" dan "© Tamarind House 2010-2026" + "Cookies", "Privacy Policy", "Terms".
- About: heading abu-abu besar "About"; foto besar gedung bekas brewery bata merah bertanda "W. H. BRACKWELL & SONS LD." / "BREWERS • BEER BOTTLERS • WINE & SPIRIT MERCHANTS" (panel berlabel); intro diringkas (studio CGI kreatif bermitra dengan tim in-house dan agensi di seluruh dunia, bekerja dari bekas brewery); "OUR CLIENTS" — "Brands" / "Agencies", logo hitam STRIDA, Zesto, Kitchenly, Uniway, Trident Motors, Fizzwell (teks saja); "OUR MISSION" — "To blur the lines between reality and imagination to craft otherwise impossible stories®."; "INSIGHTS" — "Our Team", "Detail Obsessed", "100% Independent", "Creative ServiceCo", "Founder-led and independent since 2010" + "View open positions" (tidak diklik); "KIND WORDS" testimoni 1/5–5/5 dari FIZZWELL (Creative Director), STRIDA (Global Marketing Manager, Performance Running Division), BREWKIT (Brand Director), FROSTY BOTTLES (Founder), ROYAL ANVIL (Group Manager) — diringkas, JANGAN karang isi testimoni; "OUR VALUES" — Quality, Craftsmanship, Exploration, Collaboration; "RECOGNITION" — Red Dot, Creative Circle, German Design Awards, Awwwards, The Drum Awards (gambar award, panel berlabel); "SELECTED AWARDS" — Creative Circle, The Drum Design, LeBook, IDEA, German Design; "GIVING BACK" — magang dan penempatan.
- Contact: heading "Get in touch to discuss how we can push your project beyond reality."; form (TIDAK diisi/dikirim): "NAME*" (required), "EMAIL*" (required), "PHONE", "COMPANY" (label tanpa *, tercantum required di konten halaman), dropdown "SECTOR" ("Please choose:", "Food + Drink CGI", "Product + Brand CGI"), dropdown "HOW DID YOU HEAR ABOUT US?" ("Choose:", "Recommendation", "Search engine", "Event", "Email Marketing", "Article/ Blog Post", "AI"), area teks besar "HOW CAN WE HELP?" placeholder "Please provide as much detail as possible..." (required), checkbox "Subscribe to our newsletter", tombol hitam "Submit enquiry" dengan panah (tombol non-fungsional); teks consent "By clicking on submit enquiry you give consent to Tamarind House Limited storing and handling your data. Please read our privacy policy for more information."; iframe reCAPTCHA tercantum di konten halaman tetapi TIDAK ter-render secara terlihat di screenshot (catat di §12). Footer di sini juga mencantumkan "JOIN — hello@tamarindhouse.example" dan "PRESS / MEDIA / LICENSING — hello@tamarindhouse.example" + "FOLLOW US — Linkline / Photogram".

## §8. FORMULIR

- Contact: form lengkap di atas — tampilkan terlihat saja, tombol non-fungsional, TIDAK dikirim.
- TIDAK ADA form lain (404 dan about tanpa form).

## §9. POPUP / OVERLAY

- TIDAK ADA banner cookie, TIDAK ADA pop-up, TIDAK ADA widget chat yang teramati. Hanya tautan "Cookies" di footer.

## §10. PERILAKU / INTERAKSI

- Header hide-on-scroll-down / show-on-scroll-top.
- Video hero/showreel bermain dan berganti frame saat load dan saat scroll (panel berlabel + animasi CSS).
- Teks raksasa "PUSH BEYOND REALITY®" mengisi viewport saat scrolling.
- Gambar work berubah antara grid dan presentasi full-width saat scrolling (mekanisme tidak terverifikasi).
- Jam footer berdetak (live clock JS).
- TIDAK ADA animasi hover yang diuji. TIDAK ADA durasi yang ditiming.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Insiden: tab homepage pertama tertutup tak terduga sekitar 06:06 saat scrolling ke Services; homepage dibuka ulang di tab baru, di-reload sekali, dan di-scroll ulang seluruh halaman; konten setelahnya cocok dengan pass pertama.
- Satu posisi scroll di About ter-render sebagai screenshot putih kosong sementara gambar besar masih tercantum sebagai pending/loading — observasi capture/loading, BUKAN blank situs yang terkonfirmasi.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Carousel "Latest" (1/4 Vinora Ocean Blue, 2/4 STRIDA SKYBOUND™ 6, 3/4 NEWS Creative Circle Awards 2026, 4/4 STRIDA AIRWEAVE™) tercantum di konten halaman tetapi TIDAK terlihat sebagai section di screenshot mana pun — posisi di layarnya TIDAK terverifikasi; replika TIDAK membangun carousel yang ditempatkan sembarangan; daftar dicantumkan di sini saja.
- Menu "More" (WORK / EXPERTISE / ABOUT / TAMARINDLAB® / CAREERS / CONTACT + "Close") TIDAK dibuka — tampilan terlihatnya TIDAK terverifikasi.
- /blog redirect ke /insights/ lalu 404 di sana; /careers 404 (tautan "View open positions" di About TIDAK diklik, jadi destinasi careers lain TIDAK terverifikasi).
- Iframe reCAPTCHA di form contact tercantum di konten halaman tetapi TIDAK ter-render secara terlihat di screenshot.
- Satu posisi scroll di About ter-render putih kosong saat gambar masih pending/loading — observasi capture/loading, BUKAN blank situs yang terkonfirmasi.
- TIDAK ADA harga di halaman mana pun yang teramati — replika tidak menampilkan harga.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Showreel hero autoplay berganti frame | Load halaman | Frame showreel berubah seiring waktu dan saat scroll (sepatu STRIDA, rangka motor, kain lime-green) | 0 <video> di HTML mentah; showreel video host dimuat via JS (app.js) | Terverifikasi |
| 2 | Teks raksasa PUSH BEYOND REALITY tumbuh saat scroll | Scroll | Teks mengisi viewport, tumbuh/mengisi saat di-scroll | fade-in 1500ms (AOS, data-aos-duration=1500 di HTML); pertumbuhan skala digerakkan JS, durasi tidak ada di CSS | Terverifikasi |
| 3 | Layout RECENT WORK berubah grid/full-width | Scroll | Kartu work tampak grid 2 kolom di satu titik, full-width bertumpuk di titik lain | Tidak ditiming | Terverifikasi |
| 4 | Jam live footer berdetak | Load halaman | Waktu footer berubah di berbagai tampilan (03:03:00 → 03:10:07) | 1 detik (setInterval 1000ms di app.js) | Terverifikasi |
| 5 | Marquee PUSH BEYOND REALITY bergerak | Load halaman | Baris marquee ×3 terpotong di tepi; gerakan tidak terverifikasi dari stills | scroll-x 20s linear infinite (.marquee__content) | BELUM terverifikasi |
| 6 | Carousel Latest autoplay/rotasi | Load halaman | Carousel tercantum di konten halaman tapi tidak terlihat sebagai section; rotasi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Efek hover (kartu/tautan) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | underline hover transition-width 500ms (duration-500) | BELUM terverifikasi |
| 8 | Loader / spinner | Load halaman | Tidak ada loader atau spinner di kedua load | Tidak ada | TIDAK ada |
| 9 | Dialog cookie muncul | Load halaman | Tidak ada banner/dialog cookie; hanya tautan Cookies di footer | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.