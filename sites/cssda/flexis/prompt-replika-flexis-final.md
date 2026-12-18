# PROMPT FINAL — REPLIKA Clearway Studio

Bangun ulang website Clearway Studio (https://clearwaystudio.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli ("E-mail adress" tetap "E-mail adress"). Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video — video hero direplika sebagai panel berlabel animasi, bukan tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Clearway Studio

- URL: https://clearwaystudio.example
- Jenis situs: company profile / landing page (logistik urban last-mile — van listrik, layanan, manajemen operasi armada)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Clearway Studio
- URL: https://clearwaystudio.example
- Jenis situs: company profile / landing page (logistik urban last-mile — van listrik, layanan, manajemen operasi armada)
- Tanggal observasi: 26 Nov 2026, 14:31–14:35 UTC — observasi visual live desktop oleh Agot sendiri via browser; homepage di-reload dua kali
- Judul halaman: "Clearway Studio - Revolutionising last mile urban logistics"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /about/ + /our-vehicles/ + /newsroom-en/ + /fr/contact-fr/; halaman 404 untuk /pricing, /blog, /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| About | /about/ | Menu "ABOUT Clearway Studio"; /about di-redirect ke /about/ |
| Our vehicles | /our-vehicles/ | Menu "OUR VEHICLES"; tombol hero "OUR VEHICLES" |
| Newsroom | /newsroom-en/ | Menu "NEWSROOM"; padanan live terdekat /blog |
| Contact (Prancis) | /fr/contact-fr/ | /contact di-redirect ke /fr/contact-fr/ (versi Prancis) |
| Pricing | /pricing | Diketik langsung — 404 (H1 "Error 404", "This page does not exist", "BACK TO HOMEPAGE"); padanan live terdekat: /our-vehicles/ (spesifikasi kendaraan, tanpa harga) dan form kontak |
| Blog | /blog | Diketik langsung — 404 yang sama; padanan live terdekat: /newsroom-en/ |
| Careers | /careers | Diketik langsung — 404 yang sama; tidak ada padanan careers live yang terkonfirmasi ("JOIN US!" di About — tujuan tidak diketahui) |

Catatan peta situs:

- Halaman "OUR SERVICES" dan "FLEET OPERATIONS MANAGEMENT" terlihat di menu tetapi tidak dibuka/diuji.
- Bahasa: EN, FR, DE, ES (switcher tidak diklik/diuji).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Hitam | #111111 | Teks utama, header |
| Abu-abu gelap | #333333 | Teks sekunder |
| Abu-abu terang | #E5E5E5 | Garis pemisah, latar kartu |
| Hijau gelap | #1E3D2F | Aksen (perkiraan visual dari tema keberlanjutan) |

## §4. TIPOGRAFI

- Font sans-serif untuk teks isi dan heading (teramati).
- Logo "Clearway Studio" huruf kapital.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: logo Clearway Studio, "MENU", "EN", "CONTACT US".
- Menu overlay full-screen saat "MENU" diklik.
- Hero: video background full-screen (van melaju di jalan kota), H1 di atasnya.
- Section konten berurutan seperti §6; footer dengan form newsletter.
- Catatan: di beberapa screenshot belakangan (404, About, Newsroom) label header "MENU", "EN", "CONTACT US" ter-render sebagai simbol kacau, sementara teks halaman (DOM) terbaca benar; header homepage ter-render benar di load pertama. Ini anomali rendering browser, bukan konten situs.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://clearwaystudio.example):

1. Header — logo Clearway Studio, "MENU", "EN", "CONTACT US".
2. Hero — video background full-screen (van melaju di jalan kota); H1 "Electrify your fleet, transform your city"; subtext "The next generation of electric vans for urban logistics."; tombol "OUR VEHICLES", "DISCOVER OUR SERVICES", "Scroll to discover".
3. "Our vans, built for the city" — "Discover the range that's redefining urban delivery." (Cargo / "MODULAR", Step-in / "ICONIC", Panel Van / "AGILE", "LEARN MORE").
4. "Ready to electrify your fleet?" — "Services that power your fleet".
5. "FLEET OPERATIONS MANAGEMENT" — "Simplify fleet management".
6. "THEY TRUST US" — baris logo statis.
7. "CITY-POSITIVE LOGISTICS" — "THE BIG PICTURE" — "Clearway Studio: your partner for a cleaner, smarter, more efficient city" — "Clearway Studio is a game-changer for urban logistics." — "LEARN MORE ABOUT Clearway Studio".
8. "NEWSROOM" — "What drives Clearway Studio".
9. CTA — "READY TO TRANSFORM YOUR FLEET?" — "CONTACT US".
10. Footer — "LINKEDIN", "YOUTUBE", "The future of urban delivery starts here.", "Get updates in your mailbox", "E-mail adress", "I agree to receive the newsletter and communications from Clearway Studio.*", "SEND", "DATA PRIVACY", "COOKIE POLICY", "COOKIE CONSENT", "© 2026 Clearway Studio", "WEBSITE CREATED BY ADVERIS". Tidak ada email, telepon, atau alamat pos di footer.

Menu overlay (dibuka): "ABOUT Clearway Studio", "OUR VEHICLES", "OUR SERVICES", "FLEET OPERATIONS MANAGEMENT", "NEWSROOM", "READY TO TRANSFORM YOUR FLEET?", "YOUTUBE", "LINKEDIN", "SWITCH MODE", "CLOSE"; opsi bahasa "EN", "FR", "DE", "ES".

About (/about/): H1 "Clearway Studio electrifies urban logistics"; subtext "We redefine urban logistics with sustainable delivery solutions."; perusahaan induk "Renault Group", "Volvo Group", "CMA CGM"; "JOIN US!" (tujuan tidak diketahui).

Our vehicles (/our-vehicles/): H1 "Electric, connected and built to perform"; subtext "— Our vans combine comfort, safety and real-world efficiency."; model "Step-in" ("Flexible cargo, built to adapt"), "Cargo" ("Agile and compact, built to hustle"), "Panel" ("High-tech and practical, built to perform"); tabel spesifikasi (lihat §7).

Newsroom (/newsroom-en/): H1 "Newsroom"; filter "ALL CONTENT", "PRESS RELEASE", "UNCATEGORIZED".

Contact (/fr/contact-fr/): H1 "Contact"; subheading "Développez votre business avec Clearway Studio"; field form (lihat §7).

Halaman 404: H1 "Error 404"; "This page does not exist"; tombol "BACK TO HOMEPAGE".

## §7. PER SECTION

- Header: logo Clearway Studio, "MENU", "EN", "CONTACT US".
- Hero: video background full-screen, diputar otomatis (frame berbeda di tiap reload, van melaju di jalan kota; load pertama menampilkan frame gelap, load berikutnya menampilkan van bergerak). Tidak ada kontrol player, tombol play, progress bar, atau durasi yang terlihat. Citra full-bleed bergerak juga muncul di About, Our Vehicles, dan Contact. Tidak ada player YouTube embedded yang terlihat. Apakah videonya elemen video, muted, atau loop, dan durasinya, tidak dapat diverifikasi secara visual — durasi: tidak tercatat.
- "Our vans, built for the city": Cargo / "MODULAR", Step-in / "ICONIC", Panel Van / "AGILE", "LEARN MORE".
- "Ready to electrify your fleet?": "Services that power your fleet".
- "FLEET OPERATIONS MANAGEMENT": "Simplify fleet management".
- "THEY TRUST US": baris logo statis.
- "CITY-POSITIVE LOGISTICS": "THE BIG PICTURE", "Clearway Studio: your partner for a cleaner, smarter, more efficient city", "Clearway Studio is a game-changer for urban logistics.", "LEARN MORE ABOUT Clearway Studio".
- "NEWSROOM": "What drives Clearway Studio".
- CTA: "READY TO TRANSFORM YOUR FLEET?", "CONTACT US".
- Footer: lihat §6. Form newsletter — "E-mail adress" (dieja seperti aslinya), "CONSENT*", "I agree to receive the newsletter and communications from Clearway Studio.*", "SEND", plus widget Cloudflare "Verify you are human". Tidak ada yang diisi atau dikirim.
- Our vehicles — tabel spesifikasi: jarak "270 - 355 km" / "330 - 450 km", kargo "9 m³" / "up to 17 m³" / "5.1 - 5.8 m³", payload "1000 kg" / "up to 1500 kg" / "1260 kg", "DC charging up to 80% in ~20 min", "AC charging overnight".
- Form kontak (/fr/contact-fr/) — field verbatim: "PRÉNOM*", "NOM*", "E-MAIL*", "TÉLÉPHONE", "POSTE*", "ENTREPRISE*", "TAILLE DE LA FLOTTE" ("1-10", "11-50", "51-100", "100+"), "PAYS*", "CODE POSTAL*", "VILLE*", "MESSAGE", "J’accepte la collecte et le traitement de mes données comme décrit ci-dessous.*", submit: "SOUMETTRE". Teks consent menyebut "hello@clearwaystudio.example". Widget Cloudflare "Verify you are human" yang sama. Tidak ada yang diisi atau dikirim.
- Harga: tidak ada harga, plan, atau mata uang pembelian yang ditampilkan di mana pun yang diamati. Satu-satunya angka uang yang terlihat: "720M€" ("Investment through 2026 approved by shareholders"). Angka lain bukan uang: "Created in 2024", "Production scheduled to start in 2026", "CAGR" "30%", pengurangan "TCU" "more than 20%".
- Loader: tidak ada yang teramati. Di load awal dan kedua reload video hero langsung muncul, tanpa spinner, layar logo, atau indikator progres yang terlihat. Durasi: tidak berlaku / tidak tercatat.
- Video: lihat di atas (hero).
- Cookie banner / pop-up / modal: tidak ada banner cookie, pop-up, atau modal yang muncul di halaman mana pun yang dibuka. Link footer "COOKIE CONSENT" ada tapi tidak diklik, sesuai instruksi.

## §8. KOMPONEN & INTERAKSI

- Video hero full-screen diputar otomatis (gerakan van melaju); tidak ada kontrol player yang terlihat.
- Konten ter-reveal saat scroll.
- Overlay menu full-screen membuka/menutup saat "MENU" diklik.
- Indikator "Scroll to discover".
- Tidak ada carousel, marquee, counter animasi, efek typing, atau slider auto-rotasi yang teramati; logo "THEY TRUST US" adalah baris statis.
- Form newsletter footer dan form kontak (tidak diisi/dikirim).
- Tidak ada loader, cookie banner, pop-up, atau modal.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gerakan video hero (van melaju) | Page load | Video background hero full-screen diputar otomatis; frame berbeda di tiap reload, van melaju di jalan kota | tidak tercatat | V |
| 2 | Konten ter-reveal saat scroll | Scroll masuk viewport | Konten ter-reveal saat scroll | 600ms ease (kata, [data-reveal=words] .word) / 300ms ease (opacity, [data-reveal=opacity]) | V |
| 3 | Overlay menu full-screen membuka/menutup | Klik "MENU" | Menu overlay membuka dan menutup | 600ms ease (translate, .header-nav-wrapper) | V |
| 4 | Indikator "Scroll to discover" | Page load | Indikator terlihat di hero | 2.6s ease infinite (homeHeroArrow) | V |
| 5 | Elemen video / mute / loop / durasi | Page load | Apakah videonya elemen video, muted, atau loop, dan durasinya, tidak dapat diverifikasi secara visual | autoplay + muted + loop + playsInline (terverifikasi di HTML — heroajuste.webm); durasi klip tidak tercatat | B |
| 6 | "JOIN US!" di About | Klik | Tujuan tidak diketahui; tidak diklik/diuji | tidak tercatat | B |
| 7 | Halaman "OUR SERVICES" | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 8 | Halaman "FLEET OPERATIONS MANAGEMENT" | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 9 | Artikel kendaraan individual | Klik | Artikel tidak dibuka/diuji | tidak tercatat | B |
| 10 | Artikel berita individual | Klik | Artikel tidak dibuka/diuji | tidak tercatat | B |
| 11 | Link "COOKIE CONSENT" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 12 | Link "DATA PRIVACY" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 13 | Link "COOKIE POLICY" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 14 | Pergantian bahasa (EN/FR/DE/ES) | Klik | Switcher tidak diklik/diuji | tidak tercatat | B |
| 15 | Link sosial (LINKEDIN, YOUTUBE) | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 16 | "[ COPY EMAIL ]" / "hello@clearwaystudio.example" | Klik | Tidak diklik/diuji | tidak tercatat | B |
| 17 | State hover | Hover | Hover tidak diuji | 300ms ease (tautan nav, .header-nav-link); transisi hover umum 200–400ms ease | B |
| 18 | Pencarian | Klik | Pencarian tidak diuji | tidak tercatat | B |
| 19 | Pengiriman form | Isi + kirim | Form tidak diisi/dikirim | tidak tercatat | B |
| 20 | Penyebab rendering header kacau | Page load | Label header "MENU", "EN", "CONTACT US" ter-render sebagai simbol kacau di screenshot belakangan; penyebab persis tidak terverifikasi | tidak tercatat | B |
| 21 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 22 | Loader / preloader | Page load | TIDAK ADA loader yang terlihat di load awal dan kedua reload | tidak tercatat | X |
| 23 | Cookie banner | Page load | TIDAK ADA banner cookie yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |
| 24 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 25 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 26 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 27 | Marquee | Page load | TIDAK ADA marquee yang teramati; logo "THEY TRUST US" adalah baris statis | tidak tercatat | X |
| 28 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 29 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 30 | Slider auto-rotasi | Page load | TIDAK ADA slider auto-rotasi yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 26 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwaystudio.example — dicek terminal 27 Nov 2026, homepage 90.500 byte, CSS 1 file (app.css, 83.749 karakter) + 2 blok <style> inline (9.011 karakter), total 92.763 karakter.
- Font: Britti Sans (judul/body; woff2 ../fonts/brittisans/400.woff2 dan 500.woff2) + Geist Mono.
- Warna token: --black #0A0B19, --darkblue #011844, --orange #FF8731, --thm-acnt #00B7B5 / #1B9A98, --thm-acnt-2 #97E87D / #6478B6, --white #FFF.
- Prompt box / elemen utama: tidak ada form prompt; H1 `<h1 class="home-hero-title title-2xl md-title-xl" data-reveal="words">` — title-2xl clamp(3.33rem, 5.56vw + .5rem, 5rem) = 53–80px desktop, md-title-xl (≤768px) clamp(2rem, 2.78vw + .5rem, 2.5rem) = 32–40px; teks H1 di-render JS (data-reveal words), tidak ada sebagai teks biasa di HTML mentah.
- Durasi & easing: | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Scroll-reveal kata | 600ms | ease | [data-reveal=words] .word, app.css |
  | Scroll-reveal opacity | 300ms | ease | [data-reveal=opacity], app.css |
  | Overlay menu (translate) | 600ms | ease | .header-nav-wrapper, app.css |
  | Indikator "Scroll to discover" | 2.6s | ease, infinite | homeHeroArrow (.home-hero-scroll-up/down), app.css |
  | Strip logo "THEY TRUST US" (marquee) | 10s | linear, infinite | .logos-list (pause saat hover), app.css |
  | Hover tautan nav | 300ms | ease | .header-nav-link (scale/translate), app.css |
  | Transisi umum | 200–400ms | ease | app.css |
  | Video hero | — | — | <video autoplay loop muted playsinline>, heroajuste.webm; durasi klip tidak tercatat |
- Layout & mobile: breakpoint max-width 63.98rem (1024px) / 47.98rem (768px) / 35.98rem (576px); container max-width 75rem (1200px); radius tersering .25rem (4px); prefers-reduced-motion: reduce ada (1 aturan).
- Yang BELUM TERAMATI: durasi klip video hero; durasi carousel/slider (tidak ada); durasi lain yang digerakkan JS.
- Catatan: `.logos-list` di CSS ternyata menganimasikan strip logo "THEY TRUST US" (10s linear infinite, pause saat hover) — berbeda dari observasi browser batch 46 yang mencatat baris logo statis; §8A baris 27 dibiarkan "tidak tercatat", perlu verifikasi ulang saat observasi berikutnya, bukan keputusan sepihak di sini.

## §9. ALUR

- Menjelajah kendaraan: homepage → "OUR VEHICLES" → /our-vehicles/ → model Step-in / Cargo / Panel (artikel individual tidak dibuka).
- Menghubungi: header "CONTACT US" / CTA "READY TO TRANSFORM YOUR FLEET?" → /contact → redirect /fr/contact-fr/ → isi form → "SOUMETTRE" (tidak diuji).
- Berita: menu "NEWSROOM" → /newsroom-en/ → filter "ALL CONTENT" / "PRESS RELEASE" / "UNCATEGORIZED" (artikel individual tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing/plans; tidak ada blog (padanan live: /newsroom-en/); tidak ada halaman careers yang terkonfirmasi; tidak ada loader; tidak ada cookie banner, pop-up, atau modal; tidak ada carousel, marquee, counter animasi, efek typing, atau slider auto-rotasi.

## §12. YANG BELUM PASTI

- "JOIN US!" di About (kemungkinan padanan careers — tujuan tidak diketahui), halaman "OUR SERVICES" dan "FLEET OPERATIONS MANAGEMENT", artikel kendaraan dan berita individual, link "COOKIE CONSENT", "DATA PRIVACY", "COOKIE POLICY", pergantian bahasa (EN/FR/DE/ES), link sosial (LINKEDIN, YOUTUBE), "[ COPY EMAIL ]" / "hello@clearwaystudio.example" di Newsroom, state hover, pencarian, pengiriman form apa pun, elemen/durasi/mute state video, dan penyebab persis rendering label header yang kacau yang dicatat di §1.
- CATATAN REPLIKA: video hero full-screen autoplay direplika sebagai panel berlabel animasi, BUKAN tag video. "E-mail adress" dieja seperti aslinya (typo situs). Label header yang ter-render kacau di screenshot belakangan dicatat sebagai anomali rendering browser, bukan konten situs.
