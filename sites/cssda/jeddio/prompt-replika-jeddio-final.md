# PROMPT FINAL — REPLIKA Stackline 49

Bangun ulang website Stackline 49 (https://stackline49.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Redirect /about → /about-us/ direplika dengan halaman redirect (meta-refresh); /contact adalah halaman live (/contact/).

# SPESIFIKASI REPLIKA — Stackline 49

- URL: https://stackline49.example
- Jenis situs: studio/perusahaan teknologi (Stackline 49 Technologies — SaaS tools + investasi)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stackline 49
- URL: https://stackline49.example
- Jenis situs: studio/perusahaan teknologi (Stackline 49 Technologies — SaaS tools + investasi)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Stackline 49 Technologies - Empowering ambitious companies and professionals"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /about-us/ + /contact/ live; halaman 404 untuk /pricing, /blog, /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| About us | /about-us/ | Nav "ABOUT US" / tombol hero "About us" |
| Contact | /contact/ | Footer "Contact" |
| Pricing | /pricing | Diketik langsung — 404 (judul "Page Not Found - Stackline 49 Technologies", H1 "404", H2 "Ooops, page not found", teks "Sorry, but the requested page is not found. You might try a search below.", field "Search …") |
| About (lama) | /about | Redirect ke /about-us/ (live) |
| Blog | /blog | Diketik langsung — 404; padanan live terdekat: section "Latest news" homepage |
| Contact (lama) | /contact | Redirect ke /contact/ (live) |
| Careers | /careers | Diketik langsung — 404; padanan live terdekat: tidak ada — tidak ditemukan halaman careers/jobs; halaman live terdekat adalah "About us" |

Catatan peta situs:

- Redirect: /about → /about-us/; /contact → /contact/.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Hitam | #111111 | Teks utama |
| Abu-abu | #6B7280 | Teks sekunder |
| Biru | #2563EB | Aksen tombol/link |

## §4. TIPOGRAFI

- Font sans-serif untuk headline dan isi (teramati).
- H1 besar "Empowering ambitious companies and professionals".
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: logo "Stackline 49" (kiri), "ABOUT US", ikon pencarian ("Search") (kanan).
- Hero: H1 + subtext + 2 tombol.
- Section: "Developing the simplest and most effective solutions…", "What's new at Stackline 49", "Latest news".
- Footer: "Additional links" ("Contact", "Privacy Policy"), "©2026 Stackline 49 Technologies – All rights reserved", "Follow us on Linkedin", tombol back-to-top.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://stackline49.example):

1. Header — logo "Stackline 49" (link "Stackline 49 Technologies | Empowering ambitious companies and professionals"), "ABOUT US", ikon pencarian ("Search").
2. Hero — H1 "Empowering ambitious companies and professionals"; subtext "Through innovation, Stackline 49 Technologies empowers companies with simple tools to help them grow, as well as providing professionals with opportunities to do the same."; tombol "Our products" / "About us".
3. "Developing the simplest and most effective solutions to help businesses grow" — copy "What drives us forward"; tombol/link "Discover our story".
4. "What's new at Stackline 49" — kartu "Stackline 49 Investment" / "What are our latest investments" / "Learn more"; "Sequence-R" / "Our latest emailing solution will soon be available" / "Learn more".
5. "Latest news" — tiga artikel: "Stackline 49 Investment" / "What are our latest investments" / "Stackline 49 Launches Investment Arm to Support Innovative Startups"; "Sequence-R" / "Our latest emailing solution will soon be available" / "Sequence-R: The Future of Cold Emailing Is Here"; "Stackline 49 Technologies" / "The story behind Stackline 49 Technologies" / "From Idea to Innovation: The Story Behind Stackline 49 Technologies".
6. Footer — "Additional links" ("Contact", "Privacy Policy"); "©2026 Stackline 49 Technologies – All rights reserved"; "Follow us on Linkedin"; tombol back-to-top. Tidak ada alamat email atau nomor telepon yang terlihat di footer.

About us (/about-us/): H1 "About us"; copy kunci "Stackline 49 Technologies", "Performance, adaptability and simplicity.", "Sequence-R is the easiest and most intuitive B2B Sales emailing platform.", "Discover our SaaS solutions", "Learn More"; statistik "2023" / "Year founded", "1200+" / "active users", "2" / "New projects in the pipeline".

Contact (/contact/): H1 "Contact Stackline 49"; subtext "Links and details"; embed yang dikunci consent "Click to accept marketing cookies and enable this content"; form (field di §7). Tidak ada alamat email atau nomor telepon yang terlihat di halaman.

## §7. PER SECTION

- Produk/konten: studio/perusahaan teknologi ("Stackline 49 Technologies") yang membangun SaaS tools sederhana untuk bisnis dan peluang untuk profesional; produk bernama "Sequence-R", platform cold-emailing B2B sales, plus lengan investasi "Stackline 49 Investment".
- Form kontak (field verbatim): "First Name*" (placeholder "E.g. John"), "Email Address*" ("E.g. hello@stackline49.example"), "Phone Number" ("E.g. +1 3004005000"), "Message" ("Enter your message…" / "0/180"), tombol "Send Message". Form tidak diisi atau dikirim.
- Cookie banner: ada di setiap halaman (kanan bawah), TIDAK diklik. Heading "Manage Cookie Consent". Teks (pendek): "To provide the best experiences, we use technologies like cookies to store and/or access device information. Consenting to these technologies will allow us to process data such as browsing behaviour or unique IDs on this site. Not consenting or withdrawing consent, may adversely affect certain features and functions." Tombol "Accept" / "Deny" / "View preferences"; link "Cookie Policy"; tutup "Close dialogue".
- Embed halaman kontak yang dikunci consent: "Click to accept marketing cookies and enable this content" (tidak diklik).
- Harga: tidak ada — tidak ada harga, plan, mata uang, atau jumlah uang yang terlihat di homepage, /about-us/, /contact/, atau halaman 404. Satu-satunya angka yang terlihat adalah statistik: "2023", "1200+", "2".
- Loader: tidak ada yang teramati. Homepage di-reload dua kali; di kedua reload halaman langsung memuat ke hero.
- Video: tidak ada elemen video atau video embedded yang teramati di homepage, /about-us/, /contact/, atau halaman 404. Gambar hero dan artikel adalah gambar statis.
- Form lain yang terlihat: pencarian 404 ("Search …"). Tidak ada form newsletter atau form lain yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Scroll halaman menampilkan section bawah; tidak ada animasi yang teramati atau di-timing secara pasti.
- Cookie banner kanan bawah ("Accept" / "Deny" / "View preferences" / "Cookie Policy" / "Close dialogue").
- Embed kontak yang dikunci consent.
- Form kontak dengan counter karakter "0/180" pada field Message.
- Pencarian 404 ("Search …").
- Tidak ada carousel, marquee, animasi counter, efek typing, atau fade yang terlihat di screenshot. Efek hover tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll halaman menampilkan section bawah | Scroll | Section bawah tampil saat di-scroll; tidak ada animasi yang teramati secara pasti | tidak tercatat | V |
| 2 | Nav "ABOUT US" | Klik | Nav tidak diklik/diuji | 0.3s ease (color, a; underline .nav__title:before, CSS) | B |
| 3 | Tombol hero "Our products" / "About us" | Klik | Tombol tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 4 | Link "Discover our story" | Klik | Link tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 5 | Link "Learn more" (kartu "What's new") | Klik | Link tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 6 | Link artikel "Latest news" (3 artikel) | Klik | Link tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 7 | Halaman produk "Sequence-R" | Klik | Halaman produk tidak dibuka/diuji | tidak tercatat | B |
| 8 | Konten "Stackline 49 Investment" | Klik | Konten tidak dibuka/diuji | tidak tercatat | B |
| 9 | Footer "Contact" / "Privacy Policy" / "Follow us on Linkedin" | Klik | Link footer tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 10 | "Cookie Policy" / "View preferences" | Klik | Link tidak diklik/diuji | 0.3s ease (color, a, CSS) | B |
| 11 | Fungsi pencarian ("Search …") | Ketik + submit | Fungsi pencarian tidak diuji | transform 0.35s ease-in-out, height 0.25s, background-color 0.45s (.czr-search-expand-inner, CSS) | B |
| 12 | Isi/submit form kontak | Isi + klik "Send Message" | Form tidak diisi atau dikirim saat observasi | 0.2s ease-in-out (all, button, CSS); field border-color 0.15s (input, CSS) | B |
| 13 | Embed halaman kontak yang dikunci consent | Klik "Click to accept marketing cookies and enable this content" | Embed tidak diklik/diuji | 600ms (cmplz-fadein, .cmplz-blocked-content-container, CSS) | B |
| 14 | Tombol "Accept" / "Deny" / "View preferences" cookie banner | Klik | Tombol tidak diklik (sesuai tugas) | tidak tercatat | B |
| 15 | Loader / preloader muncul | Page load | TIDAK ADA loader — kedua reload homepage langsung memuat ke hero | tidak tercatat | X |
| 16 | Video muncul | Page load / scroll | TIDAK ADA video — gambar hero dan artikel statis | tidak tercatat | X |
| 17 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 18 | Marquee bergerak | Otomatis | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 19 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 20 | Fade ber-timing | Page load / scroll | TIDAK ADA fade ber-timing yang teramati | tidak tercatat | X |
| 21 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 1 movement(s). Not observed: 20 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stackline49.example — dicek terminal 27 Nov 2026, homepage 81.635 byte, CSS 6 file, total 225.225 karakter (sek-base-light.min.css 20.883; cookieblocker.min.css 2.782; customizr-main style.min.css 190.875; jeddio_theme/style.css 1.640; skp__home.css 7.677; customizr/style.css 1.368) + 11 blok `<style>` inline, total 22.437 karakter.
- Font: "Source Sans Pro", Arial, sans-serif; ikon customizr.woff2. Tidak ada woff2 font teks di HTML mentah.
- Warna token: #fff (90×), #313131 (62×), #777, #3b3b3b, #eceeef, #f7f8f9, aksen #006799.
- Prompt box / elemen utama: H1 di HTML mentah hanya satu: `<h1 class="sek-heading">Take a look at what is currently being discussed at Stackline 49,</h1>` — BERBEDA dari H1 hero observasi browser ("Empowering ambitious companies and professionals"), yang tidak ada sebagai tag `<h1>` di HTML mentah (di-render JS Nimble Builder); heading hero .sek-heading font-size 55px, weight 300 (skp__home.css); tombol hero .sek-btn background #020202 → hover #282828 (tanpa transisi background di CSS); container max-width 540/720/960/1140px (Bootstrap).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Tautan umum a (color) | 0.3s | ease | customizr-main.css |
  | Tombol/button (all) | 0.2s | ease-in-out | customizr-main.css |
  | Field form input/select/textarea (border-color + box-shadow) | 0.15s | ease-in-out | customizr-main.css |
  | Pencarian expand .czr-search-expand-inner (transform + height + background-color) | 0.35s / 0.25s / 0.45s | ease-in-out | customizr-main.css |
  | Overlay .czr-overlay (visibility + opacity) | 0.3s | cubic-bezier(.19,1,.22,1) | customizr-main.css |
  | Submenu .czr-submenu-fade | 0.25s | ease-in-out | customizr-main.css |
  | Ikon hamburger .ham__toggler-span-wrapper .line | 0.35s | ease | customizr-main.css |
  | Konten terblokir consent .cmplz-blocked-content-container (cmplz-fadein) | 600ms | — | cookieblocker.css |
  | Loader mobile czr-mr-loader | 1.25s infinite | cubic-bezier(.21,.53,.56,.8) | customizr-main.css |
  | Ikon Nimble .sek-icon | 0.15s | ease-in-out | skp__home.css |
  | Gambar Nimble figure img | 0.2s | ease-out | skp__home.css |
- Layout & mobile: breakpoint min-width 576/768/992/1200px (Bootstrap, mobile-first); radius tersering 3px / 50%; font-size tersering 1em / 1.2em / 0.9em; tidak ada prefers-reduced-motion di CSS.
- Yang BELUM TERAMATI: animasi scroll-reveal section (tidak ada di CSS); durasi tampil cookie banner dan tombol Accept/Deny/View preferences (CSS Complianz tanpa transisi); durasi tampil loader (loader mobile 1.25s hanya putaran spinner, bukan durasi tampil); H1 hero observasi tidak ada sebagai tag `<h1>` di HTML mentah.

## §9. ALUR

- Melihat perusahaan: klik "ABOUT US" → /about-us/ → baca statistik dan produk.
- Menghubungi: footer "Contact" → /contact/ → isi form (tidak diuji) → klik "Send Message" (tidak diuji).
- Mencari: halaman 404 → ketik di "Search …" (tidak diuji).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing, blog, atau careers live (semua 404); tidak ada harga/plan/mata uang; tidak ada loader; tidak ada video; tidak ada carousel, marquee, animasi counter, efek typing, atau fade; tidak ada form newsletter; tidak ada alamat email atau nomor telepon yang terlihat di footer maupun halaman kontak.

## §12. YANG BELUM PASTI

- Nav "ABOUT US", tombol hero "Our products" / "About us", "Discover our story", semua link "Learn more", ketiga link artikel "Latest news", halaman produk "Sequence-R", konten "Stackline 49 Investment", footer "Contact" / "Privacy Policy" / "Follow us on Linkedin", "Cookie Policy" / "View preferences", fungsi pencarian, form kontak, dan embed di halaman kontak yang dikunci tidak diklik/dibuka/diuji.
- Tombol cookie banner tidak diklik (sesuai tugas).
- Durasi animasi tidak dicatat.
- Tampilan mobile/responsive tidak terverifikasi.
