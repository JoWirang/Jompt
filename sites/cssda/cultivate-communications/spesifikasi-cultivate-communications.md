# Spesifikasi — Velora Works (batch 249, #1243)

Situs: https://veloraworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://veloraworks.example → https://veloraworks.example (redirect ke www). Judul: "Velora Works | Strategic and Creative Comms Agency".
- Panel pemblokir: hanya satu panel pemblokir/overlay yang terlihat, di setiap halaman: banner cookie gelap yang fixed di kanan bawah. Heading persis: "Cookie policy". Teks body persis: "We use cookies to improve user experience and analyse website traffic. By clicking “Accept”, you agree to our website’s cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking “Preferences”." Kontrol yang terlihat: "Preferences" (tautan bergaris bawah) dan "AGREE" (tombol). Perhatikan ketidaksesuaian: body menyebut "Accept", tombol sebenarnya bertuliskan "AGREE". Tidak ada modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang terlihat. Panel preferensi cookie dan iframe reCAPTCHA ada di listing halaman, tetapi panel preferensi tidak ditampilkan dan tidak ada tantangan CAPTCHA yang muncul. Banner cookie tetap fixed di kanan bawah sepanjang scrolling di beranda dan di semua sub-halaman, dan setelah Home dan reload; di footer ia menutupi sebagian tautan footer. Header TIDAK fixed: logo "Velora Works", WORK / SERVICES / INTELLIGENCE / ABOUT / INSIGHTS, dan tombol outline "CONTACT US" terlihat di atas, menghilang saat scrolling ke bawah, dan kembali setelah Home. Home bekerja: satu tekanan Home mengembalikan halaman ke atas, header dan hero yang sudah settle terlihat. Reload bekerja: halaman reload di atas pada URL dan judul yang sama; tidak ada varian konten yang terlihat setelah reload, kecuali screenshot reload menangkap animasi intro hero yang diputar ulang, dengan baris hero terakhir masih fading in. Seksi layanan pinned/sticky dan menghabiskan beberapa langkah 0,7 layar; scrolling melaluinya tidak merata dan pada satu kesempatan tampilan tampak kembali ke grid layanan setelah area kontak terlihat, tetapi langkah 0,7 layar yang berulang mencapai footer.
- H1: hanya ada satu H1 di listing halaman, dan itu BUKAN hero. H1 (SEEN — terbaca jelas di screenshot di seksi klien): "Our clients are changing the world". Pernyataan hero di atas adalah teks polos di listing, tanpa level heading.
- Semua heading dalam urutan halaman, dengan level dan SEEN/listing-only: H1 "Our clients are changing the world" — SEEN; H3 "We are curious communicators who always begin with understanding you and your needs." — SEEN; H3 kutipan testimoni, 9 unik (11 entri di listing, dua pertama diulang untuk loop carousel) — teks tidak dikutip di sini, sesuai instruksi; dicantumkan berdasarkan nama di bawah. Dari jumlah itu, kutipan untuk Roy Bealey dan Dharini Parthasarathy SEEN di screenshot; tujuh lainnya listing-only; H6 nama testimoni, dalam urutan yang sama — Roy Bealey dan Dharini Parthasarathy SEEN; tujuh lainnya listing-only; tidak ada H2, H4, atau H5 di listing.
- Sub-copy, DIRINGKAS: intro tentang komunikator yang penasaran yang selalu mulai dengan memahami klien; seksi "WHY CHOOSE US" / "SELECTED WORK"; intro layanan; intro klien; carousel testimoni "WHAT OUR CLIENTS SAY"; seksi kontak penutup "Ready to get started?" / "Interested in working together?" dengan formulir (Name, Organisation, Email Address, Message, "LET’S GO!") dan sign-up newsletter ("Join our mailing list", "Subscribe").
- Produk/layanan unggulan — tidak ada harga di mana pun di beranda: karya terpilih, nama persis seperti terdaftar: "American Heart Association • Video Documentary on Brazil’s National School Feeding Program"; "A Digital-First Annual Report for ICARDA"; "RAID Network • Video Inspiring future leaders through Indigenous knowledge"; "Colorado State University School of Sustainable Futures…" (terpotong di listing); "American Heart Association • Video Food Quality, Culture and Health in Ghana"; "American Heart Association • Video Reclaiming Traditional Foods for Health and Resilience in Fiji". Layanan, bernomor 01–08: STRATEGY, CONTENT, SOCIAL, DESIGN, VIDEO, WEB, EVENTS, TRAINING. Tidak ada harga produk yang ditampilkan.
- NAMA testimoni saja (teks testimoni tidak dikutip): Cathy Reade; Dharini Parthasarathy; Roy Bealey; James Pursey; Izabella Koziell; Sarah Fernandes; Fanny Thiên Nga Perdu; Laurie Vasily; Valerie Poire.
- Detail kontak footer, string persis: pos — "7 William Street / Coolum Beach, QLD / Australia 4573"; email — "hello@veloraworks.example"; telepon — "+61 7 5309 3946"; copyright — "© 2026 Velora Works Australia Pty Ltd". Footer juga membawa pengakuan terhadap Traditional Owners (orang Kabi Kabi dan Jinibara), diringkas di sini, dan tautan WORK, SERVICES, INTELLIGENCE, ABOUT, INSIGHTS, CONTACT, plus "Vacancies", "Privacy", "Terms" dan sign-up newsletter; sebagian footer tertutup banner cookie yang fixed di screenshot. Footer berisi wordmark "Velora Works" besar.
- Jumlah video dan iframe dari listing halaman: 0 elemen `<video>`; 1 iframe, berlabel "reCAPTCHA" ("protected by" di listing). Tidak ada pemutar video yang terlihat.
- Gerakan/animasi yang diamati, tanpa menebak durasi: saat dimuat huruf "Velora Works" arc/rise in dan huruf hero fade/slide in; baris "Ready to get started?" bergerak sebagai marquee horizontal (posisinya berbeda antar tampilan); carousel testimoni berubah antar tampilan (Roy Bealey, lalu Dharini Parthasarathy, dengan indikator dot berubah); sorotan melingkar merah besar muncul di atas baris layanan di grid layanan; di halaman 404 teks melingkar "PAGE NOT FOUND" berputar mengelilingi dot merah di antara kedua "4".
- Kegagalan pemuatan / area kosong: tidak ada yang dilaporkan pemeriksaan gambar browser (0 tidak tersedia di tampilan yang diperiksa; 0–4 gambar decoded per tampilan). Celah putih/krem besar antar seksi tampak sebagai spasi yang disengaja. Saat dimuat dan reload, baris hero dan, di halaman lain, item nav/field formulir tertangkap di tengah animasi dan samar pada saat capture, tetapi terbaca penuh saat sudah settle atau di listing.

## §2 Struktur halaman
- `index.html` — beranda (header + hero teks polos + intro H3 + SELECTED WORK + layanan 01–08 + H1 klien + carousel testimoni nama saja + kontak/marquee + footer + banner cookie fixed + panel iframe reCAPTCHA; 0 video di listing, 1 iframe).
- `pricing.html` — halaman 404 ("4 4" + "PAGE NOT FOUND" berputar + "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE."; tanpa H1).
- `about.html` — halaman About (pernyataan hero versi pendek + lencana "ABOUT" berputar + "EXPERTISE" + intro tim global; tanpa H1).
- `blog.html` — halaman 404, identik dengan /pricing (tanpa H1).
- `contact.html` — halaman Contact dari /contact-us/ (heading teks polos "Interested in working together?" + formulir + checkbox layanan + "LET’S GO!"; tanpa H1).
- `careers.html` — halaman 404, identik dengan /pricing (tanpa H1).
- `style.css` — gaya (krem/off-white; hijau gelap; merah; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: halaman krem/off-white, wordmark "Velora Works" hijau gelap di kiri atas, navigasi WORK, SERVICES, INTELLIGENCE, ABOUT, INSIGHTS, dan "CONTACT US" outline merah di kanan atas. Pernyataan hero, terbaca jelas saat sudah settle (SEEN), dalam huruf hijau gelap besar sepanjang empat baris: "We are a Velora Works agency for organisations shaping a better future for people and the planet." Bentuk merah dekoratif menggantikan huruf: matahari di "Velora Works", bintang di "people", setengah lingkaran di "planet". Huruf vertikal "EXPLORE" membentang di tepi kanan. Baris intro singkat di bawah hero mengatakan agensi bekerja dengan organisasi yang membentuk masa depan yang lebih baik, dengan tautan "MORE ABOUT US".
- H1: "Our clients are changing the world" — SEEN (seksi klien). Pernyataan hero adalah teks polos, bukan heading.
- Heading dalam urutan halaman: H3 intro, H1 klien, 9 H3 kutipan testimoni (teks tidak dikutip), 9 H6 nama testimoni — lihat daftar lengkap di §1. Tidak ada H2, H4, atau H5 di listing.
- Sub-copy: lihat ringkasan di §1 (intro; WHY CHOOSE US / SELECTED WORK; layanan; klien; WHAT OUR CLIENTS SAY; kontak penutup).
- Produk/layanan: 6 karya terpilih (nama persis di §1) + layanan 01–08 (STRATEGY, CONTENT, SOCIAL, DESIGN, VIDEO, WEB, EVENTS, TRAINING); tidak ada harga.
- Testimoni: nama saja (9 nama di §1); teks tidak dikutip.
- Footer: pos "7 William Street / Coolum Beach, QLD / Australia 4573"; email "hello@veloraworks.example"; telepon "+61 7 5309 3946"; "© 2026 Velora Works Australia Pty Ltd"; pengakuan Traditional Owners (Kabi Kabi dan Jinibara) diringkas; tautan WORK, SERVICES, INTELLIGENCE, ABOUT, INSIGHTS, CONTACT, "Vacancies", "Privacy", "Terms"; newsletter; wordmark "Velora Works" besar; sebagian tertutup banner cookie.
- Varian setelah reload: tidak ada, kecuali animasi intro hero diputar ulang (baris terakhir masih fading in).

## §4 Sub-halaman
- /pricing: halaman 404. Tidak ada H1 di listing. Atas menampilkan "4 4" merah besar dengan teks melingkar "PAGE NOT FOUND" yang berputar dan dot merah di antara kedua 4, dan tautan pill: "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE." Band melengkung abu-abu duduk di bawah; tidak ada konten footer yang terlihat di atas. Banner cookie ada.
- /about: tidak ada H1 di listing. Atas menampilkan pernyataan hero yang sama seperti beranda, di listing: "A Velora Works agency for organisations shaping a better future for people and the planet." — tertangkap di tengah animasi di screenshot, dengan baris bawah masih fading in. Lencana "ABOUT" melingkar berputar dengan panah bawah ada di kiri. Di bawah hero, "EXPERTISE" dan intro bahwa tim global mendukung klien segala ukuran, di mana pun di dunia, berbasis proyek dan sebagai mitra jangka panjang. ABOUT ditandai aktif di navigasi.
- /blog: halaman 404, identik bentuknya dengan /pricing. Tidak ada H1 di listing. Atas menampilkan "4 4", "PAGE NOT FOUND" yang berputar, dan "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE." Banner cookie ada.
- /contact (redirect ke /contact-us/): tidak ada H1 di listing. Heading atas adalah teks polos, SEEN: "Interested in working together?" Di bawahnya, formulir kontak di atas: Name*, Organisation*, Email Address*, Message, checkbox layanan Strategy / Video / Events / Web / Social / Training / Content / Design / Not sure, dan tombol "LET’S GO!". Di screenshot field formulir samar/di tengah animasi dan WORK/SERVICES di header tidak terbaca pada saat capture, meskipun ada di listing. Banner cookie ada.
- /careers: halaman 404, identik bentuknya dengan /pricing dan /blog. Tidak ada H1 di listing. Atas menampilkan "4 4", "PAGE NOT FOUND" yang berputar, dan "OOPS! THE PAGE YOU REQUESTED IS NO LONGER AVAILABLE." Banner cookie ada.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 4 di HTML mentah (karya Brazil, RAID, Ghana, Fiji — autoplay loop muted, preload none — lihat §12). Iframe: 1 di listing (reCAPTCHA); 0 di HTML mentah (JS-injected — lihat §12). Gambar: 35 `<img>` di HTML mentah.
- Gerakan: huruf "Velora Works" arc/rise in dan huruf hero fade/slide in saat dimuat; marquee "Ready to get started?" bergerak horizontal; carousel testimoni berubah antar tampilan; sorotan melingkar merah di grid layanan; teks melingkar "PAGE NOT FOUND" berputar di halaman 404. Tidak ada durasi yang diperkirakan dari browser.
- Loading: tidak ada yang dilaporkan pemeriksaan gambar browser (0 tidak tersedia; 0–4 gambar decoded per tampilan). Celah putih/krem besar antar seksi tampak sebagai spasi yang disengaja.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Neue Montreal" (sans-serif, main) + "P22 Mackinac Pro" / "P22 Mackinac" (serif).
- Warna token: hijau gelap #1e363e (×88); merah #fc513f (×72); abu-abu #a7afb2 (×58); putih #fff.
- Elemen utama: `.header { position:fixed; z-index:100; left:0; top:0; width:100%; padding:8px 0; background:#fff }` — teramati menghilang saat scroll (kemungkinan disembunyikan JS); `.popup { position:fixed; bottom:80px; right:80px; width:564px; background:#1e363e; color:#fff; z-index:99; opacity:0; pointer-events:none; transition:.3s }` (banner cookie); breakpoint `@veloraworks(max-width: 1919px)` (×476), 640px (×419), 1080px (×363).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): circle-rotate 20s linear infinite; circle-rotate 60s linear infinite; circle-rotate-reverse 10s/20s/90s linear infinite; intel-logos-scroll 50s linear infinite; intel-tagbar-scroll 60s linear infinite; intel-dot-pulse 1.6s ease-in-out infinite; intel-link-underline .9s cubic-bezier(0.65,0,0.35,1) forwards; intel-modal-in .25s ease-out; trace-in/trace-out .25s cubic-bezier(0.3,0.45,0.5,1) forwards.
- Transisi: .1s–1.1s; tersering cubic-bezier(0.3,0.45,0.5,1) ×17, ease ×11, ease-in-out ×7, cubic-bezier(0.22,1,0.36,1) ×4; preloader .path transition .8s (path-10 delay 2.0s, inline `<style>`).
- Keyframes: 11 (circle-rotate, circle-rotate-reverse, circleFlashing, grain, intel-dot-pulse, intel-link-underline, intel-logos-scroll, intel-modal-in, intel-tagbar-scroll, trace-in, trace-out).
- Easing tersering: cubic-bezier(0.3,0.45,0.5,1) ×17.
- prefers-reduced-motion: ADA (2 aturan @veloraworks prefers-reduced-motion: reduce di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie fixed (.popup) | tidak berlaku (position:fixed, bottom:80px, right:80px, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header TIDAK tetap terlihat (teramati menghilang saat scroll) | tidak berlaku (header tidak tetap terlihat — teramati menghilang saat scroll, meskipun CSS memakai position:fixed) | tidak berlaku (tidak ada gerakan terukur) | Terverifikasi |
| 3 | Teks melingkar berputar circle-rotate 20s linear infinite | 20 detik (animation:circle-rotate 20s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi preloader .path .8s (delay 2.0s path-10) | 0,8 detik (transition:.8s, transition-delay 2.0s untuk path-10, terverifikasi di inline `<style>`) | ease (nilai default CSS) | Terverifikasi |
| 5 | Animasi trace-in/trace-out .25s | 0,25 detik (animation:.25s cubic-bezier(0.3,0.45,0.5,1) 0s trace-in/trace-out forwards, terverifikasi di CSS) | cubic-bezier(0.3,0.45,0.5,1) | Terverifikasi |
| 6 | Marquee "Ready to get started?" bergerak horizontal | tidak tercatat (gerakan marquee teramati, durasi tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 7 | Carousel testimoni berubah antar tampilan | tidak tercatat (pergantian slide teramati, interval tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 8 | 4 `<video>` di HTML mentah (autoplay loop muted) | tidak berlaku (4 video mentah autoplay loop muted preload none, terverifikasi di HTML mentah; listing 0 video) | tidak berlaku (autoplay, loop, muted) | Terverifikasi |
| 9 | 1 `<iframe>` di listing (reCAPTCHA) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (2 aturan @veloraworks prefers-reduced-motion: reduce di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 4 di HTML mentah (autoplay loop muted — lihat §12). Iframe: 1 di listing (reCAPTCHA); 0 di HTML mentah. Gambar: 35 `<img>` di HTML mentah.
- Area kosong: celah putih/krem besar antar seksi tampak sebagai spasi yang disengaja; tidak ada kegagalan pemuatan yang dilaporkan.

## §10 Testimoni
- Nama saja: Cathy Reade; Dharini Parthasarathy; Roy Bealey; James Pursey; Izabella Koziell; Sarah Fernandes; Fanny Thiên Nga Perdu; Laurie Vasily; Valerie Poire. Teks kutipan tidak dikutip — teks kutipan tidak terverifikasi.

## §11 Harga
- Tidak ada harga di mana pun; tidak ada produk berharga.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah ×4 (karya Brazil, RAID, Ghana, Fiji — `<video class="works__picture" preload="none" autoplay loop muted playsinline>`, sumber .webm) vs listing ×0 dan tidak ada pemutar video yang terlihat — build mengikuti listing (tanpa elemen video), video mentah dicatat di sini menunggu Moy.
- Raw vs browser — iframe: mentah ×0, listing ×1 (reCAPTCHA, "protected by" — JS-injected) — build mengikuti listing (panel iframe berlabel).
- Raw vs browser — H1: mentah ×1 "Our clients are changing the world", listing ×1 H1 yang sama — konsisten.
- Seksi layanan yang pinned/sticky secara visual tidak memiliki aturan position:sticky di CSS beranda (kemungkinan pin berbasis JS) — durasi pin tidak terukur.
- /contact dibangun dari /contact-us/ (tujuan redirect dari /contact).
