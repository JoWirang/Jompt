# Spesifikasi — Hearthway (batch 253, #1264)

Situs: https://hearthwayfoster.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (DIBLOKIR the host's firewall — lihat bawah).

## §1 Ringkasan
- Jaringan dukungan untuk carer Hearthway (fostering) di Inggris, berdiri 2016. Beranda: hero slide 1 dari 4 + LIMA H1 + statistik counter + "WHAT WE DO" + "THE LATEST" + "OUR PARTNERS" + banner donasi + footer.
- /pricing adalah 404 (H1 "Oops! That page can't be found." + H1 "404"). /about, /blog, /contact, /careers halaman nyata (redirect trailing slash; /contact → /contact-us/).
- Tidak ada harga di mana pun. Testimoni: nama saja — TOM ELLWOOD (About, "WHAT OUR PARTNERS SAY" slide 1). Header TIDAK fixed. Badge bot-check fixed kanan bawah di setiap halaman.

## §2 Struktur halaman
- `index.html` — beranda (header tidak fixed + hero slide 1 + 5 H1 + statistik + What We Do + Latest + Partners + banner donasi + footer).
- `pricing.html` — 404 (H1 "Oops! That page can't be found." + H1 "404" + teks + kotak pencarian "Search …" / "SEARCH" + footer).
- `about.html` — H1 "OUR AIM" / "VISION" / "MISSION" / "VALUES" / "WHY FOCUS ON Hearthway CARE" / "OUR TEAM" / "WHAT OUR PARTNERS SAY" + H2 tim + footer.
- `blog.html` — H1 "Blog" + H1 "FILTER BY BLOG TYPE" + filter + 10 posting H2 halaman 1 + pagination ke halaman 10 + footer.
- `contact.html` — H1 "Contact Us" + H1 "CONTACT DETAILS" (H2 "Find Us" / "Phone & Email" / "Opening Hours") + H1 "HAVE AN QUESTION?" [sic] + formulir + jam buka + footer. TIDAK ADA peta.
- `careers.html` — H1 "Opportunities" + "There are no careers posts here currently. Please check back later." + footer.
- Navigasi header (semua halaman): logo "Hearthway", ABOUT ▾, BLOG & EVENTS ▾, RESOURCES ▾, CONTACT US, APPLY NOW (tombol pink), DONATE (tombol biru).

## §3 Homepage
- Hero (slide 1 dari 4, dot 1 aktif): "Fostering Our Future" / "A better tomorrow starts with you." Tombol: "APPLY NOW", "DONATE NOW". Slide 2–4 judulnya tidak terlihat.
- LIMA H1 beranda, semuanya SEEN: "WELCOME TO THE Hearthway"; "ABOUT THE Hearthway"; "WHAT WE DO"; "THE LATEST FROM Hearthway"; "OUR PARTNERS".
- Heading SEEN lainnya: H2 "The Hearthway is a unique support network for the Hearthway community."; H2 "Established in 2016, the Hearthway is a recruitment initiative that works alongside fost…" [terpotong di tampilan browser]; H3 "2,200 People supported who are considering fostering"; H3 "160,000 People who have engaged online"; H3 "300 Potential carers who have completed our seminars"; H3 "500 Referrals made to fostering services"; H2 "Every 20 minutes another child comes into care needing a Hearthway family. Due to the shortage of Hearth…" [terpotong]; H3 "Awareness" (kartu 01); H2 "Blog - A guide to Hearthway carer's mental health and wellbeing"; H2 "Case Study - Rami's Story"; H2 "Eastmere City Council"; H2 "Evergreen Hearthway Care"; H2 "Hearthway Council of Northmere"; H2 (footer) "12 Harbour Row, Eastmere EM1 4AA".
- Kartu What We Do 02 "Support & Advice" dan 03 "Events & Webinars" terlihat sebagai teks kartu besar di layar, bukan sebagai heading di listing halaman.
- Footer: tautan "Fostering", "About", "Partners", "Blog", "Events", "FAQs", "Gallery", "Downloads", "Contact Us", "Privacy Policy"; alamat "12 Harbour Row, Eastmere EM1 4AA"; tel "01000 000192"; email "hello@hearthwayfoster.example"; copyright "Hearthway 2026. All rights reserved"; "Website by Northpine Web"; sosial "View our Social A Page", "View our Social B Page", "View our Social C Page". Banner donasi di atas footer: "Donate & support the Hearthway, and together let's change the life of a child today."

## §4 Sub-halaman
- /pricing (404): H1 "Oops! That page can't be found."; H1 "404"; H2 footer "12 Harbour Row, Eastmere EM1 4AA". Teks: "It seems like we couldn't find what you were looking for. Why not try searching?" + kotak pencarian "Search …" / "SEARCH".
- /about (URL akhir /about/): H1 "OUR AIM" — H2 "To support Hearthway children in finding exceptional Hearthway carers"; H1 "VISION" — H2 "For every Hearthway child who comes into care to obtain a loving, caring environment which, through mut…" [terpotong]; H1 "MISSION" — H2 "To increase the number of high-quality carers within the region with the understanding of the needs and …" [terpotong]; H1 "VALUES" — H2 "Promote understanding. Celebrating diversity. Freeing potential. Close communities. Living & working…" [terpotong]; H1 "WHY FOCUS ON Hearthway CARE" — H2 "It is estimated that there is currently a shortfall of around 10,000 Hearthway carers in the region that ar…" [terpotong]; H1 "OUR TEAM" — H2 "Darin Holt" (CEO), "Selim Varga" (Head of Operations), "Nora Tamsin" (Head of Fostering Recruitment & Social Media), "Lena Quill" (Finance Manager), "Idris Calder" (Faith Advisor); H1 "WHAT OUR PARTNERS SAY"; H2 footer "12 Harbour Row, Eastmere EM1 4AA".
- /blog (URL akhir /blog/): H1 "Blog"; H1 "FILTER BY BLOG TYPE" — filter "Show All", "Blog", "Children", "Education", "Women"; 10 posting H2 halaman 1: "A guide to Hearthway carer's mental health and wellbeing" (Fiona Marsh, March 1, 2023), "Looking back at 2022 and looking forward to 2023" (Selim Varga, January 10, 2023), "Happy Mother's Day." (Mira Cole, March 27, 2022), "Children's Mental Health Week." (Mira Cole, February 8, 2022), "How To Help Your Hearthway Child Settle In." (Mira Cole, January 31, 2022), "Quick Q&A With An Approved Hearthway Carer." (Mira Cole, January 14, 2022), "Skills To Master As A Hearthway Parent." (Mira Cole, November 16, 2021), "Support Fostering This Ramadan 2021" (Nora Tamsin, April 28, 2021), "Tips to Manage Your Time Effectively During Ramadan" (Nora Tamsin, April 20, 2021), "10 Ways to Make The Most of Ramadan" (Nora Tamsin, April 14, 2021); pagination ke halaman 10 (halaman 2–10 listing-only); H2 footer "12 Harbour Row, Eastmere EM1 4AA".
- /contact (URL akhir /contact-us/): H1 "Contact Us"; H1 "CONTACT DETAILS" — H2 "Find Us", H2 "Phone & Email", H2 "Opening Hours"; H1 "HAVE AN QUESTION?" [sic]; H2 footer "12 Harbour Row, Eastmere EM1 4AA". Jam buka: "Monday - Friday: 9am - 6pm", "Saturday - Sunday: Closed". Tidak ada peta. Formulir: "Your name", "Your email", "Subject", "Your message (optional)", tombol "SUBMIT" (tidak dikirim).
- /careers (URL akhir /careers/): H1 "Opportunities"; H2 footer "12 Harbour Row, Eastmere EM1 4AA". Hanya teks "There are no careers posts here currently. Please check back later."
- Judul tab: beranda "A Support Network for Hearthway Carers | Hearthway"; /pricing "Page not found | Hearthway"; /about "Support Hearthway Carers | Hearthway"; /blog "The HFC Blog | Hearthway"; /contact "Contact us | Hearthway"; /careers "Opportunities | Hearthway".

## §5 Media dan animasi — ringkasan
- Video: 0 yang terlihat. Iframe: 1 per halaman — hanya iframe bot-check. Tidak ada embed YouTube. Tidak ada iframe peta di halaman Kontak.
- Gerakan: statistik beranda menampilkan "0" dulu lalu menghitung naik ke nilai akhir (durasi tidak tercatat): 2,200 / 160,000 / 300 / 500. Hero slide 1 dari 4 TIDAK berubah dalam tunggu 10 detik yang di-timing. Carousel partners berputar (Eastmere City Council → Evergreen Hearthway Care → Hearthway Council of Northmere; interval tidak di-timing). Tidak ada loader/splash. Tidak ada marquee. Scroll-triggered reveal tidak di-timing.
- Kegagalan: tidak ada area kosong kecuali whitespace yang disengaja di halaman 404.

## §6 Warna dan tipografi (terukur dari terminal)
- TIDAK TERUKUR — terminal diblokir the host's firewall (lihat INSPEKSI TERMINAL). Warna dari observasi browser: tombol APPLY NOW pink, tombol DONATE biru.

## §7 Animasi — ringkasan
- Semua nilai dari observasi browser saja (terminal diblokir). Counter mulai dari 0 lalu menghitung naik (durasi tidak tercatat). Carousel partners berputar (interval tidak di-timing). Hero tidak berubah dalam 10 detik. Header TIDAK fixed. Badge bot-check fixed kanan bawah di setiap halaman.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Counter statistik (mulai "0" lalu menghitung naik ke nilai akhir, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Hero slideshow 4 slide (slide 1 tidak berubah dalam tunggu 10 detik yang di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Carousel partners (berputar, interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Header TIDAK fixed (teramati di browser) | tidak berlaku (header tidak fixed, teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Badge bot-check fixed kanan bawah (terverifikasi di browser, di setiap halaman) | tidak berlaku (badge fixed, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | 0 `<video>` di listing (terverifikasi di browser; HTML mentah tidak terverifikasi — the host's firewall) | tidak berlaku (0 video di listing, terverifikasi di browser) | tidak berlaku (tidak ada video) | Terverifikasi |
| 7 | 1 `<iframe>` bot-check per halaman | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | Loader/splash (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada loader, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | prefers-reduced-motion (terminal diblokir the host's firewall — tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada animasi timed lain yang terukur | tidak berlaku (tidak ada animasi timed lain yang teramati) | tidak berlaku (tidak ada gerakan lain) | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 10/20.

## §9 Media
- Video: 0 yang terlihat. Iframe: 1 per halaman (bot-check). Gambar: tidak tercatat (HTML mentah tidak terverifikasi — the host's firewall).
- Iframe bot-check dibangun sebagai badge kecil "protected by bot-check" fixed kanan bawah (bukan `<iframe>`).

## §10 Testimoni
- NAMA saja: TOM ELLWOOD (About, "WHAT OUR PARTNERS SAY", slide 1). Teks kutipan tidak direproduksi — panel catatan "quote text not verified" sebagai gantinya. Slide testimoni 2–3 tidak terlihat; nama/teksnya tidak tercatat.

## §11 Harga
- Tidak ada harga di mana pun di keenam halaman.
- Literal "USD" ×0 (tidak terverifikasi di HTML mentah — the host's firewall; tidak ada harga yang terlihat di browser).

## §12 Perbedaan dan catatan
- Terminal DIBLOKIR the host's firewall ("One moment, please...", retry sama) — semua nilai CSS BELUM TERAMATI; §8A bersandar pada observasi browser saja; menunggu Moy.
- Beberapa teks H2 di beranda dan /about terpotong di tampilan browser — build hanya dari fragmen yang tercatat + panel catatan.
- Slide hero 2–4, slide testimoni About 2–3, halaman blog 2–10, dan nama partner lain di carousel hanya ada di listing — tidak dibangun.
- Kartu What We Do 02 "Support & Advice" dan 03 "Events & Webinars" adalah teks kartu besar, bukan heading — dibangun sebagai teks kartu.
- /contact tidak punya peta — alamat hanya teks.
- "HAVE AN QUESTION?" ditulis seperti yang ditampilkan [sic].

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://hearthwayfoster.example — dicek terminal 30 Nov 2026.
- BELUM TERAMATI — terminal diblokir the host's firewall: homepage curl mengembalikan halaman tantangan "One moment, please..." (12.047 byte; retry 11.997 byte — halaman yang sama). Tidak ada file CSS yang bisa diambil. JANGAN bypass.
- Yang BELUM TERAMATI: semua nilai CSS (font, warna token, durasi, easing, keyframes, prefers-reduced-motion, jumlah video/iframe/img mentah, H1 mentah).
