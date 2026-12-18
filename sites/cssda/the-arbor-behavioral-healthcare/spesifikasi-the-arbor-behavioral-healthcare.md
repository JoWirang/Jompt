# Spesifikasi — Equinox Care (batch 242, #1207)

Situs: https://equinoxcare.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://equinoxcare.example — tanpa redirect — judul "Addiction Treatment Cedar Hollow & Riverbend, TX | The Equinox Care".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman.
- Header — SEEN tetap di atas: bar hijau gelap "Family owned and operated since 2010", logo "Equinox Care", "START HERE TODAY", navigasi "WHAT WE TREAT", "TREATMENT PROGRAMS", "ABOUT US", "THE Equinox Care EXPERIENCE", "BLOG", "CONTACT US", "CALL FOR A CONFIDENTIAL CONSULTATION" dengan nomor telepon. Kontrol back-to-top SEEN di kanan bawah pada tampilan footer.
- H1 beranda: TIDAK ADA di listing halaman dan TIDAK ADA yang SEEN. Heading hero level 2: "Begin Your Journey" + "to Wellness.".
- TIDAK ADA harga di mana pun; TIDAK ADA testimoni; TIDAK ADA alamat email di footer.
- Footer: "CONTACT US", "555.010.1376", "1200 Example Ranch Road", "Cedar Hollow, TX 70000"; "© 2026", "Equinox Care", "Equinox Care Cedar Hollow, TX", "Privacy Policy", "Sitemap", sosial "Facebook", "Instagram", "Youtube", "Twitter".
- Jumlah video dan iframe dari listing halaman: 0 video, 1 iframe (human check di formulir kontak, kotak centang "I'm not a robot"); 2 video, 1 iframe di HTML mentah.
- /pricing, /about, /contact, /careers: halaman 404. /blog → /blog/ (H1 "Blog" SEEN).

## §2 Struktur halaman
- `index.html` — homepage (bar atas hijau gelap + header sticky + hero "Begin Your Journey / to Wellness." + panel video berlabel + "Real change begins here." + "How we treat." (3 kartu) + "The Equinox Care Experience" (3 kartu) + "Utilizing Insurance" + "We are here to help." (formulir kontak + human check) + footer + back-to-top).
- `pricing.html` — halaman 404 (H1 "Page Not Found" + H1 "Oops! That page can’t be found." + kotak pencarian).
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — /blog/ (H1 "Blog" SEEN; artikel 20 Nov 2026 "Equine-Assisted Therapy: Healing Through Horses" + artikel 14 Nov 2026 "Family Wellness Program: Supporting Families Through Addiction Recovery").
- `contact.html` — halaman 404 (sama seperti /pricing; formulir kontak beranda terpisah).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (hijau tua #224D28, oranye #DE9547, krem #FDF0CC / #FFE7C0; display serif + geometric sans; token terukur dari terminal).
- `script.js` — catatan + back-to-top (durasi scroll 0,5 detik) + formulir tidak benar-benar terkirim.

## §3 Homepage
- Atas: bar hijau gelap "Family owned and operated since 2010"; di bawahnya latar krem pucat: "START HERE TODAY" di kiri, logo bunga/bintang dengan "Equinox Care" di tengah, "CALL FOR A CONFIDENTIAL CONSULTATION" dengan nomor telepon di kanan; di bawahnya navigasi. Hero: foto besar seseorang di luar ruangan di ladang saat matahari terbenam.
- H1: TIDAK ADA. Heading hero: H2 "Begin Your Journey" SEEN + H2 "to Wellness." SEEN.
- Ringkasan: salinan hero mengatakan layanan ini menawarkan dukungan terstruktur untuk ketenangan yang bertahan lama. Bagian "Real change" mengatakan program ini dibangun dan dijalankan oleh orang-orang yang pernah mengalaminya sendiri, dan rehabilitasi melibatkan perubahan nyata. Salinan "How we treat" / "The Equinox Care Experience" mengatakan The Equinox Care menyediakan rangkaian perawatan penuh bagi orang yang berjuang dengan kecanduan dan masalah kesehatan mental. Bagian asuransi mengatakan banyak paket asuransi diterima untuk membantu menanggung biaya perawatan. Bagian penutup mengundang pengunjung menelepon atau mengisi formulir.
- Heading (semua SEEN): H2 "Begin Your Journey"; H2 "to Wellness."; H2 "Real change begins here."; H2 "How we treat."; H4 "Residential"; H4 "Intensive Outpatient"; H4 "Sober Living"; H2 "The Equinox Care Experience"; H3 "Family Support Program"; H3 "Equinox Care Alumni"; H3 "Outpatient & Follow-Up Care"; H2 "Utilizing Insurance"; H3 "We are here to help."; H4 "What We Treat", H4 "Treatment Programs", H4 "The Equinox Care Experience", H4 "About Us" (footer).
- Layanan unggulan: "Residential", "Intensive Outpatient", "Sober Living", "Family Support Program", "Equinox Care Alumni", "Outpatient & Follow-Up Care". Daftar program footer juga menamai: "Drug and Alcohol Addiction Treatment Programs", "Alcohol Addiction Treatment near Riverbend, TX", "Drug Addiction Treatment", "Heroin Addiction Treatment Program", "Meth Addiction Treatment Program", "Opioid Addiction Treatment Program", "Fentanyl Addiction Treatment Program", "Alumni Program", "Continuum of Care", "Family Wellness", "Gender-Specific Program", "Residential Care Program", "Evening Intensive Outpatient Program (IOP) in Riverbend, TX", "Mental Health Treatment", "Sober Living Program", "Advocacy Program", "12-Step Immersion", "Dual Diagnosis", "Equine Assisted Therapy", "Family Support Groups", "Personalized Treatment", "Trauma Therapy".
- Footer: string persis seperti §1.

## §4 Sub-halaman
- /pricing: H1 "Page Not Found" SEEN + H1 "Oops! That page can’t be found." SEEN + teks "It looks like nothing was found at this location. Maybe try one of the links below or a search?" + kotak pencarian. Tidak ada harga atau fakta pricing. Sama pada retry.
- /about: bagian atas 404 identik dengan /pricing. Tidak ada fakta about.
- /blog (URL akhir /blog/): H1 "Blog" SEEN. Artikel pertama: "Nov 20, 2026", "Equine-Assisted Therapy: Healing Through Horses", "by The Equinox Care" (area gambar kosong/abu-abu di screenshot); artikel kedua: "Nov 14, 2026", "Family Wellness Program: Supporting Families Through Addiction Recovery" (gambar pending saat sampling).
- /contact: bagian atas 404 identik dengan /pricing. Tidak ada formulir kontak atau fakta kontak di URL ini; formulir kontak beranda terpisah.
- /careers: bagian atas 404 identik dengan /pricing. Tidak ada fakta karier. ("Careers" hanya muncul sebagai nama tautan footer.)

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 2 di HTML mentah (keduanya video latar page builder, autoplay, muted, playsinline, loop). Iframe: 1 di listing (human check, formulir kontak); 1 di HTML mentah (tag manager noscript, src tag manager). Gambar: 22 `<img>` di HTML mentah.
- Animasi teramati browser: tidak ada video autoplay dan tidak ada pergantian slide yang terkonfirmasi. Karusel perawatan masih menampilkan slide 1/3 di atas setelah reload; slide yang berbeda hanya terlihat karena halaman telah di-scroll ke sana. Tidak ada durasi yang diukur dari browser.
- Kegagalan: hanya sementara. Saat scrolling beberapa gambar dilaporkan masih pending (ikon 78×78 dan logo asuransi). Di screenshot footer pertama keempat ikon sosial tampak sebagai lingkaran putih kosong; pada pengecekan ulang ter-render dengan glyph Facebook, Instagram, YouTube, dan Twitter. Setelah pemuatan penuh terakhir: 3 gambar ter-decode, 0 pending, 0 tidak tersedia di tampilan footer. Tidak ada area kosong yang persisten.
- Varian setelah reload: tata letak, heading, dan judul tab tidak berubah. Nomor telepon tidak stabil: "555.010.2690" pada pemuatan beranda pertama dan pemuatan segar berikutnya, "555.010.1376" setelah reload dan setelah scrolling pada pemuatan segar itu, termasuk di footer. Kedua nomor SEEN; tidak ada yang diklaim sebagai nomor kanonis.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: hijau tua #224D28; oranye #DE9547; teks badan #183819; krem muda #FDF0CC; krem tengah #FFE7C0.
- Font: display serif (serif, heading) + geometric sans (sans, badan) + icon font (ikon).

## §7 Animasi — ringkasan
- Keyframes di CSS (1): fa-spin (icon font).
- Durasi terukur: fa-spin 1s infinite steps(8) / 2s infinite linear; transisi .4s all (3×); transisi background-color .2s ease, color .2s ease; back-to-top scrolltop_duration 500 (0,5 detik, terverifikasi di HTML mentah).
- Easing: ease (2× di CSS); transisi .4s all tanpa easing tercatat.
- prefers-reduced-motion: ADA (1 penyebutan di CSS).
- Header: sticky "top" di data-settings page builder HTML mentah (sticky_on desktop/tablet/mobile, sticky_offset 0) + stylesheet sticky page builder Pro; build memakai position:sticky mengikuti observasi browser dan HTML mentah.
- Back-to-top: `scrolltop_duration: 500` di HTML mentah (theme JS).
- Video latar: 2× `<video class="elementor-background-video-hosted" autoplay muted playsinline loop>` di HTML mentah.
- Breakpoint: tidak ada @equinoxcare yang dominan tercatat dari CSS situs (CSS utama page builder inline, 17 blok `<style>`).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (sticky top) | tidak berlaku (sticky top, terverifikasi di HTML mentah) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | 2 `<video>` di HTML mentah (latar page builder) | autoplay, loop, muted (terverifikasi di HTML mentah) | tidak berlaku (video autoplay loop muted) | Terverifikasi |
| 3 | Karusel perawatan (Residential / Intensive Outpatient / Sober Living) | tidak tercatat (tidak ada pergantian slide terkonfirmasi) | tidak tercatat | Belum terverifikasi |
| 4 | Karusel asuransi (logo, 5 grup) | tidak tercatat (nama logo tidak terbaca; tidak ada durasi) | tidak tercatat | Belum terverifikasi |
| 5 | Gambar dimuat progresif saat scroll | tidak tercatat (gambar dimuat progresif tanpa durasi tercatat) | tidak tercatat | Belum terverifikasi |
| 6 | Transisi umum (tersering di CSS) | 0,4 detik (transition .4s all, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 7 | Ikon spin icon font (fa-spin) | 1 detik (steps(8)) / 2 detik (linear) (terverifikasi di CSS) | linear / steps(8) | Terverifikasi |
| 8 | 1 `<iframe>` di listing (human check) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Back-to-top (scroll ke atas) | 0,5 detik (scrolltop_duration 500, terverifikasi di HTML mentah) | tidak tercatat | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di listing; 2 di HTML mentah (latar page builder, autoplay muted loop). Iframe: 1 di listing (human check); 1 di HTML mentah (tag manager noscript). Gambar: 22 `<img>` di HTML mentah.
- Gambar pending hanya sementara saat scroll; setelah pemuatan penuh 3 ter-decode, 0 pending, 0 tidak tersedia di tampilan footer.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN di beranda; "Testimonials" hanya muncul sebagai nama tautan footer.

## §11 Harga
- TIDAK ADA harga di mana pun di homepage; tidak ada harga yang SEEN atau tercantum di mana pun di beranda.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `<h1 class="elementor-heading-title elementor-size-default">Equinox Care</h1>` (teks nama situs/logo) vs listing browser: TIDAK ADA H1 di beranda — build mengikuti listing browser (tanpa H1 di beranda), menunggu keputusan Moy.
- Raw vs browser — video: 2 `<video>` di HTML mentah (latar page builder, autoplay muted loop) vs 0 di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- Raw vs browser — iframe: 1 `<iframe>` di HTML mentah (tag manager noscript) vs 1 di listing browser (human check di formulir kontak, dimuat via JS) — keduanya dicatat; panel human check dibangun sebagai panel berlabel.
- Raw vs browser — nomor telepon: HTML mentah hanya memuat "555.010.2690"; browser juga SEEN "555.010.1376" setelah reload (termasuk di footer). Build memakai 555.010.2690 di header (pemuatan pertama + HTML mentah) dan 555.010.1376 di footer (SEEN setelah reload), dengan panel catatan varian; tidak ada yang diklaim kanonis.
- Raw vs browser — header: sticky "top" di data-settings page builder HTML mentah; build memakai position:sticky mengikuti observasi browser dan HTML mentah.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
