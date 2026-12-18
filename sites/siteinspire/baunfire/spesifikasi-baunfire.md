# SPESIFIKASI REPLIKA — Alder Systems 94 (#879, SiteInspire, batch 176)

## 1. IDENTITAS
- Situs: Alder Systems 94 — https://aldersystems94.example (final https://aldersystems94.example)
- Nomor: #879 (fase 2 SiteInspire)
- Folder: `siteinspire/Alder Systems 94/`
- Judul tab: homepage "Alder Systems 94 | Web Design & Digital Agency in Silicon Valley | San Jose Bay Area"; /pricing "Not Found"; /about "Alder Systems 94 | About Us | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy"; /blog "Alder Systems 94 | Blog, Insights | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy"; /contact "Alder Systems 94 | Make great things with us in Silicon Valley | Bay Area Digital Design, UIUX, Web Design in San Jose, CA"; /careers "Alder Systems 94 | Jobs, Careers | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Web Development, Creative".

## 2. RINGKASAN
Alder Systems 94 adalah digital agency di Silicon Valley (San Jose). Homepage H1 "A digital agency focused on web." (terlihat setelah animasi intro selesai); /pricing 404 (H1 "404" structure-only); /about H1 "A passionate team, rooted in digital."; /blog H1 "Perspectives on digital and web."; /contact redirect ke /lets-talk (H1 "Hi. Tell us about your project."); /careers H1 "Hustle hard. Make money." Testimoni NAMA SAJA di /about (Chris Salazar, Adam Jaques, Dmitry Lipkin). TANPA cookie banner, TANPA video/iframe, TANPA harga.

## 3. STRUKTUR NAVIGASI
- Header (semua halaman): logo "Alder Systems 94" kiri atas, "LET'S TALK" (underlined) kanan atas, tombol hamburger/menu bundar. Menu lengkap (Work, Services, About, Insights, Contact, hello@aldersystems94.example, (408) 899-8998) ada di struktur tapi tidak dibuka/diklik, jadi tidak terlihat.
- Footer: hitam, logo "Alder Systems 94", "Making great things in Silicon Valley.", heading "GET IN TOUCH" dan "EXPLORE", link Explore: Work, Services, About, Careers, Insights, Contact; 4 ikon sosial (Instagram, Facebook, Twitter, LinkedIn) sebagai ikon saja tanpa label. TIDAK ada copyright line atau privacy-policy link yang terlihat.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #6f6f6f, #fff, #eee, #9c9c9c, #1f1e1d, #f84525 (merah), #111.
- Font (terminal): Montserrat, Neue Plak W01 (Bold/Light/Narrow Regular/Narrow SemiBold/Regular).
- Durasi/easing (terminal): swipe-line .75s/1.25s var(--primary-ease) forwards (satu-satunya keyframes); --primary-ease = var(--custom-ease-1) = cubic-bezier(0.475,0.425,0,0.995); --custom-ease-2 cubic-bezier(0.835,-0.005,0.06,1); --custom-ease-3 cubic-bezier(0.19,1,0.22,1); --custom-ease-4 cubic-bezier(0.63,0.03,0.21,1); transisi transform .35s/.45s var(--primary-ease); color .45s; all .75s/.85s var(--custom-ease-4); opacity .55s var(--primary-ease).
- Layout (terminal): breakpoint max-width 768px (319 aturan), 1440px, 1280px; min-width 769px; radius 50%; H1 Montserrat 700, 54px/74px desktop; .type-h1 28px/34px mobile; container max-width 1280/1440px; CSS 1 file 118.569 karakter.
- H1 mentah: 1 ("A digital agency focused on web." — hurufnya spaced di mentah); 0 &lt;video&gt;; 1 &lt;iframe&gt; mentah (GTM — tracking, bukan iframe konten); 10 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header.
2. Hero: intro huruf abu-abu gelap besar scrolling vertikal di tepi kanan, lalu H2 kecil "WE ARE Alder Systems 94" (merah pudar) + H1 "A digital agency focused on web." + intro + label vertikal "SCROLL" di tepi kanan + tombol "GET TO KNOW US".
3. "Featured Work" + 4 kartu + "VIEW MORE WORK".
4. Section merah "A DIGITAL AGENCY".
5. "What we do" (juga "WHAT WE DO" di struktur untuk panel scroll-driven) + 3 panel (Websites/Creative/Strategy) + "VIEW OUR SERVICES".
6. "Latest Insights" + 4 artikel + "VIEW MORE INSIGHTS".
7. Footer hitam.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing 404 tanpa konten pricing.
- Tidak ada statistik angka yang tercatat di homepage.

## 7. DETAIL HOMEPAGE
- H1: 1, "A digital agency focused on web." — ada di struktur dan terlihat jelas dalam tipe putih besar setelah animasi pembuka selesai. Segera setelah load/reload belum terlihat: layar menampilkan intro animasi huruf abu-abu gelap besar yang scrolling vertikal di tepi kanan.
- H2s: "WE ARE Alder Systems 94" (kecil, merah pudar, di atas H1); "Featured Work"; "A DIGITAL AGENCY"; "What we do" (juga dirender kedua kali di struktur sebagai "WHAT WE DO" untuk panel scroll-driven); "Latest Insights".
- Copy (diringkas): hero memperkenalkan Alder Systems 94 sebagai tim kreatif desainer, developer, strategist dan producer yang membangun website elevated di Silicon Valley. "Featured Work": "Explore some of our latest website projects." Section merah "A DIGITAL AGENCY": perusahaan web design dan development yang websitenya bertujuan mendorong traffic, engagement dan conversion untuk brand industry-leading dan startup Silicon Valley. "What we do" diperkenalkan dengan "What we know and do best." Insights diperkenalkan dengan "Our thoughts and perspectives on digital." Tombol/link: "GET TO KNOW US", "VIEW MORE WORK", "VIEW OUR SERVICES", "VIEW MORE INSIGHTS". Label vertikal "SCROLL" di tepi kanan hero.
- "What we do" — 3 panel dengan caption dikutip persis: "We build impactful experiences through great UX, design, and development." (Websites); "We design visually-engaging marketing assets to help drive your brand forward." (Creative); "We identify businesses challenges and develop solutions to achieve your goals." (Strategy).
- Featured work (4 kartu, masing-masing "Corporate Website"): "Karat" (portrait of a woman), "Cellares" (two people with a laptop), "Lumana" (a camera on a stand), "Ambi Robotics" (a blue robotic arm).
- Latest Insights: 4 artikel pertama (judul di /blog).
- Video/iframe: TIDAK ada di struktur halaman mana pun; tidak ada video player, tombol play, atau video yang playing. Hero dan section memakai animated text dan still images saja.
- Loading: tidak ada page gagal load dan tidak ada image failure. Image check: 0 pending, 0 unavailable di semua checkpoint; decoded bervariasi (homepage: 0 di hero, 2 lalu 4 di Featured Work, 1 saat panel "What we do", 2 saat transisi panel; /about: 1; /careers: 1; /pricing, /blog, /contact: 0). Catatan: di langkah "Latest Insights" homepage dan di /blog, check melaporkan 0 decoded padahal gambar artikel terlihat — gambar itu bukan HTML image menurut check tersebut. Momen blank/unrendered (semua teratasi tanpa interaksi, konsisten dengan entrance/scroll animation): setelah reload homepage, capture pertama hanya menampilkan intro animasi huruf vertikal sebelum hero selesai; /about dan /contact pertama kali tertangkap sebagai halaman putih kosong sebelum kontennya animate in sesaat kemudian; H1 /blog blank di capture pertama lalu muncul; section "What we do" menampilkan area putih kosong besar selama sekitar satu langkah scroll sebelum panel "Websites" animate in. Link "VIEW MORE WORK" dan "VIEW MORE INSIGHTS" juga fade dari abu-abu ke hitam saat masuk view. Tidak ada konten yang tetap blank/unrendered di akhir langkah mana pun.
- Animasi/gerakan: animasi pembuka homepage — huruf abu-abu gelap besar scrolling vertikal di kanan hero, lalu H1 dan intro copy fade/slide in; cluster kecil sparkles "+" putih dan merah drift/twinkle di hero (posisi berbeda antar capture); panel scroll-driven "What we do": section sticky tinggi di mana satu foto miring rotate dan bergerak di layar saat visitor scroll, berganti "Websites", "Creative", "Strategy" (ditandai tiga dot di kanan, terisi bergantian), dengan judul panel pucat besar berubah sesuai; fade-in "VIEW MORE WORK" dan "VIEW MORE INSIGHTS" dari abu-abu ke hitam saat scroll; H1 /blog animating in setelah delay singkat, dan konten /about dan /contact animating in setelah capture awal blank; label vertikal "SCROLL" persisten di tepi kanan hero dan hero sub-page.
- Scrolling: bekerja normal; homepage di-scroll ~0,7 layar per langkah sampai footer (sekitar 22 langkah, termasuk section sticky panjang), reload 1x.
- Cookie banner: TIDAK ada di halaman mana pun.
- Testimoni: tidak ada di homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro homepage (huruf besar scrolling + H1 fade/slide in) | tidak tercatat (durasi intro tidak ada di CSS yang terdownload) | tidak tercatat | terverifikasi |
| 2 | swipe-line | .75s/1.25s (terukur di CSS) | var(--primary-ease) = cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 3 | Transisi transform var(--primary-ease) | .35s/.45s (terukur di CSS) | cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 4 | Transisi all var(--custom-ease-4) | .75s/.85s (terukur di CSS) | cubic-bezier(0.63,0.03,0.21,1) (terukur di CSS) | terverifikasi |
| 5 | Transisi opacity var(--primary-ease) | .55s (terukur di CSS) | cubic-bezier(0.475,0.425,0,0.995) (terukur di CSS) | terverifikasi |
| 6 | Panel "What we do" scroll-driven (foto miring rotate + bergerak saat scroll) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Fade-in "VIEW MORE WORK" / "VIEW MORE INSIGHTS" (grey ke hitam saat scroll) | tidak tercatat (durasi fade tidak terukur) | tidak tercatat | terverifikasi |
| 8 | /blog H1 animating in setelah delay singkat | tidak tercatat (durasi animasi tidak terukur) | tidak tercatat | terverifikasi |
| 9 | /about + /contact blank putih lalu content animate in | tidak tercatat (durasi animasi tidak terukur) | tidak tercatat | terverifikasi |
| 10 | Sparkles "+" drift/twinkle di hero | tidak tercatat (posisi berbeda antar capture, durasi tidak terukur) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Testimoni di /about dibangun sebagai panel nama saja + panel catatan "quote text not verified".
- Panel scroll-driven "What we do" dibangun sebagai 3 panel statis + panel catatan.
- Form kontak dibangun statis, TIDAK diisi.
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://aldersystems94.example title "Not Found". 404. H1 "404" (structure-only, TIDAK terlihat visual); H2 "WE'RE SORRY" (terlihat, merah pudar); H3 "We couldn't find the page you're looking for."; tombol bundar "GO BACK". Tidak ada harga, testimoni, konten lain, dan tidak ada cookie banner. Halaman selain itu blank hitam.
- /about — final URL https://aldersystems94.example title "Alder Systems 94 | About Us | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy". H1 (terlihat): "A passionate team, rooted in digital." H2 (terlihat di atas): "WHO WE ARE". Sub-copy: "Building great things in the heart of Silicon Valley." Foto kantor besar di bawah heading. Heading lain di struktur (di bawah atas, tidak di-scroll): "The Alder Systems 94 culture", "THE WAY WE WORK", "WHAT WE BELIEVE", "THE STUDIO", "WORDS FROM CLIENTS", "AWARDS", "WORK WITH US". Values: "Forward-Thinking", "Always Learning", "Creativity First", "Be Bold", "Empathy", "Do What You Love", "Work Hard, Play Hard", "Have Fun". Struktur juga mencantumkan open roles. Tidak ada harga. Testimoni: nama saja — Chris Salazar, Adam Jaques, Dmitry Lipkin (tanpa isi kutipan).
- /blog — final URL https://aldersystems94.example title "Alder Systems 94 | Blog, Insights | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Creative, Brand Strategy". H1 (struktur; terlihat setelah animasinya selesai — blank di capture pertama lalu render): "Perspectives on digital and web." H2 (terlihat, merah pudar): "INSIGHTS". Sub-copy: "Our thoughts on creativity, digital, and branding." Filter counts di struktur: "WEB & DIGITAL DESIGN" (47), "SEO & DIGITAL MARKETING" (9), "CUSTOMER TRENDS" (6); 62 artikel di struktur. 4 artikel pertama yang terlihat di atas: "Building a Thriving Partnership with Your Digital Agency", "The Modern Web Playbook: Launching a SaaS Site That Resonates, Delivers, & Sets Your Brand Apart", "Where AI Meets Growth: Future-Ready Marketing for B2B Companies", "Designing High-Intent Journeys: Conversion Rate Optimization for Modern B2B Brands". Tidak ada harga; tidak ada testimoni.
- /contact → /lets-talk — final URL https://aldersystems94.example title "Alder Systems 94 | Make great things with us in Silicon Valley | Bay Area Digital Design, UIUX, Web Design in San Jose, CA". H1 (terlihat): "Hi. Tell us about your project." Sub-copy: "Fill out our form below or send us an email." TANPA H2. Field form (heading di struktur, semua required): "Company name", "Your name", "Phone number", "Email address", "Tell us about your project (Scope, timeline, budget, etc.)", tombol "SUBMIT". Foto kantor besar (dinding dengan huruf "A" besar, figurine merah) di kanan, dengan label vertikal "LET'S TALK" di tepinya. Tidak ada harga; tidak ada testimoni. Form TIDAK diisi.
- /careers — final URL https://aldersystems94.example title "Alder Systems 94 | Jobs, Careers | Silicon Valley Digital Agency in San Jose, California | Bay Area Web Design, Web Development, Creative". H1 (terlihat): "Hustle hard. Make money." H2 (terlihat, merah): "CAREERS". Sub-copy: "Work with amazing people to build and shape great brands." Foto kantor di bawah heading, dengan label vertikal "CAREERS" di tepi kanan dan "SCROLL" di kanan bawah. Heading lain di struktur: "A TEAM OF A-PLAYERS", "Our people", "Work hard, play hard." Open roles di struktur: "Freelance Designer" (Creative), "Freelance Senior Project Manager" (Project Management), "Junior Visual Designer" (Creative), "Senior Project Manager" (Project Management), "SEO Specialist" (Creative). Perks: "Well-Deserved Pay", "Vacation Mode", "Health is Wealth", "Great Atmosphere", "Caffeine Fix", "Dim Sum & Boba". Tidak ada harga (tidak ada gaji). Tidak ada testimoni.

## 10. FOOTER
- Semua halaman: footer hitam dengan logo "Alder Systems 94", "Making great things in Silicon Valley.", heading "GET IN TOUCH" dan "EXPLORE", link Explore (Work, Services, About, Careers, Insights, Contact), 4 ikon sosial tanpa label. Kontak: hello@aldersystems94.example, (408) 899-8998, 75 E Santa Clara St, Ste 1425 San Jose, California 95113. TIDAK ada copyright line atau privacy-policy link yang terlihat.

## 11. ALUR PENGGUNA
- Redirect: aldersystems94.example → aldersystems94.example; /contact → /lets-talk. 404: hanya /pricing.

## 12. YANG BELUM PASTI
- 1 &lt;iframe&gt; mentah adalah GTM (tracking) — dicatat di sini, menunggu verifikasi Moy.
- 10 &lt;img&gt; mentah; 0 USD.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers) — H1 /pricing structure-only, tidak terlihat visual.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9.
