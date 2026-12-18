# SPESIFIKASI REPLIKA — ChronoBox North (#835, Lapa, batch 167)

## 1. IDENTITAS
- Situs: ChronoBox North — https://chronoboxnorth.example
- Nomor: #835 (fase 2 Lapa)
- Folder: `lapa/brand-appart/`
- Judul tab homepage: "ChronoBox North – Design studio for funded startups"

## 2. RINGKASAN
ChronoBox North adalah studio desain untuk startup yang didanai (Paris, 11 orang). Homepage: H1 "A DESIGN STUDIO for funded startups"; logo strip klien, showreel, featured work Incard, Sobry, Harvey; 4 layanan (branding, product, web design, decks); testimonial founder (nama saja); tim; CTA penutup. TANPA harga di homepage, TANPA cookie banner. /pricing hidup tanpa harga tetap; /about hidup; /blog "Journal"; /contact form + video; /careers 404 Next.js polos.

## 3. STRUKTUR NAVIGASI
- Header: logo "ChronoBox North", "About", "Service", "Work", "More", tombol "Free Consultation". Rail kiri "Work" dan header tetap terlihat saat scroll.
- Footer: "Make every pixel pay for itself!", hello@chronoboxnorth.example, +33 (0)7 68 08 27 00, 40 Avenue des Champs-Élysées, Paris 75008, France, "© 2026 ChronoBox North. All rights reserved."

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): krem #fbf9ef; tinta #241f1d / #171412; coklat-abu #8e827c; abu #ddd; gelap #222. Aksen oranye dari observasi browser.
- Font (terminal): "PP Neue Montreal", "IBM Plex Mono", "Youth", Arial, Helvetica, sans-serif.
- Ukuran teks (terminal): 12px (0.75em), 14px (0.875em), 16px (1em), 20px (1.25em), 30px (1.875em), 34px, 48px, 56px (3.5em), 60px, 72px, 96px, 120px, 140px, 160px, 200px, 240px (15em). Breakpoint: 767/768/991/479. Radius: 50% (21×), 12px. prefers-reduced-motion: 5 aturan.
- Easing (terminal): ease 85×, linear 22×; var --ease: cubic-bezier(.36,.33,0,1); var --ba-ease-out: cubic-bezier(.22,1,.36,1).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "A DESIGN STUDIO for funded startups"; tombol "Let's Talk".
2. "Our best work, your next advantage." + logo strip klien.
3. Showreel: iframe "BRANDAPPART_SHOWREEL_V" ("Unmute", progress 0); frame menampilkan mockup ponsel Harvey untuk Biscarosse, ikon loading/spinner melingkar di tengah pada tampilan awal.
4. "Featured work": Incard (iframe "1.2"), Sobry (iframe "1.4"), Harvey (iframe "1.8").
5. "What we do": layanan (01) Branding, (02) Product, (03) Web design, (04) Decks.
6. "Trusted by +40 founders": kartu testimonial ber-kipas (nama saja).
7. "Small team, big results": carousel foto tim berputar.
8. CTA penutup: "Make every pixel pay for itself!"
9. Footer (lihat §3).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA di homepage.
- Harga di /pricing: tanpa harga tetap; "€320K" (hire in-house tahun pertama) vs "€25K" (proyek agensi); tier durasi "1-5", "6-12", "13-20", "21+" hari; "Standard 6-12 days" terpilih, slider "10 days".
- Statistik: "Trusted by +40 founders".

## 7. DETAIL HOMEPAGE
- H1: "A DESIGN STUDIO for funded startups" (browser). H1 di HTML mentah: "The design© partner for top-tier companies" — build mengikuti browser.
- H2 (persis): "Our best work, your next advantage.", "Featured work", "What we do", "Trusted by +40 founders", "Small team, big results", "Make every pixel pay for itself!"
- Testimonial: nama saja — Théo Cesarini, Jean-Charles Samuelian, Sébastien Tomi, Alexis Botaya, Yoann Ros, Eddy Jellal, Jérémy Bendayan, David Katz, Mathilde Ferrari, Jonathan Haddad, Vincent Pessato. Teks testimonial tidak dikutip.
- Loading/blank: load pertama 13 gambar pending. Preview case Sobry berupa persegi besar coklat solid yang hampir seluruhnya kosong di 2 tampilan (hanya sedikit cahaya kecil + titik gelap kecil). Section services: 15 unavailable + 4 pending pada satu viewport, lalu 10 unavailable + 2 pending pada viewport berikutnya, meski gambar preview utama kartu (01) Branding dan (02) Product tampak dirender (kemungkinan mencerminkan gambar duplikat tersembunyi/berlapis). Satu gambar kanan bawah masih pending di viewport sebelumnya. Kartu (04) Decks hanya satu gambar deck di area coklat besar. Heading "Trusted by +40 founders" di area krem kosong besar di atas kartu testimonial ber-kipas.
- Animasi/gerakan: scroll-driven di seluruh halaman — logo strip, ikon work mengambang, kartu menumpuk, mengipasi dan berotasi saat scroll, carousel foto tim berputar. Rail kiri "Work" dan header tetap terlihat saat scroll.
- Reload: URL/judul sama, scroll bertahan di footer, tanpa cookie banner.
- Cookie banner: TIDAK ADA di mana pun.
- Video/iframe: showreel iframe "BRANDAPPART_SHOWREEL_V"; iframe case-study "1.2", "1.4", "1.8" — semua dibangun sebagai panel berlabel, bukan video. "BRANDAPPART_SHOWREEL" TIDAK ADA di HTML mentah. 1 &lt;iframe&gt; di HTML mentah hanya noscript Google Tag Manager.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Logo strip scroll-driven | strip logo bergerak saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Rotating team carousel | carousel foto tim berputar (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Showreel loading spinner | ikon loading/spinner melingkar di tengah frame showreel pada tampilan awal; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 5 | film-modal-fade | animation film-modal-fade durasi var --duration-xs (.24s) ada di CSS | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 6 | nav_card_in | animation nav_card_in durasi var --duration-md (.42s) ada di CSS | cubic-bezier(.36,.33,0,1) | terverifikasi |
| 7 | nav_row_in | animation nav_row_in durasi var --duration-lg (.64s) ada di CSS | cubic-bezier(.36,.33,0,1) | terverifikasi |
| 8 | Transition | transition .24s/.3s/.12s/.1s/.32s/.42s/.82s ada di CSS | ease | terverifikasi |
| 9 | prefers-reduced-motion | prefers-reduced-motion ada di CSS (5 aturan) | tidak tercatat | terverifikasi |
| 10 | Duration vars | var --duration-xs .24s, --duration-sm .32s, --duration-md .42s, --duration-lg .64s, --duration-xl 1.2s ada di CSS | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Let's Talk", "Free Consultation" (statis); iframe showreel/case-study sebagai panel berlabel; semua gambar sebagai panel berlabel.

## 9. SUBPAGE
- /pricing — title "Pricing: Fixed-Scope Projects or On Demand | ChronoBox North". H1 "Two ways to buy design. One team behind both." H2s "Order of magnitude", "Choose what you need", "Your questions answered". TANPA harga tetap (lihat §6); FAQ ("Your questions answered") tidak tercatat — "answers not recorded". Testimonial nama: Théo Cesarini, Jérémy Bendayan (nama saja). TANPA cookie. Iframe testimonial di bawah atas. Gambar di atas: 0/0/0.
- /about — title "About Us – Meet the Team Behind ChronoBox North". H1 "Eleven people. One conversation." H2s "Our process", "The ChronoBox North", "Our principles", "The people making it happen", "What founders say", "The Studio", "More about us", "Frequently asked questions". Studio kecil Paris, proses, prinsip; tim 10 nama: Arthur Humeau, Théodore Jean, Victor Lignel, Shana Benmoussa, Maeva Cubizolle, Céline Nguyen, Remy Darras, Axel Michel, Luc Ousmane, Quentin Muhl. Testimonial nama: Sébastien Tomi, Mathilde Ferrari, Jérémy Bendayan, Alexis Botaya, Théo Cesarini, David Katz, Yoann Ros, Eddy Jellal. TANPA harga, TANPA cookie. Video: kontrol "Watch the full film 0:36". Hero hitam di bawah H1 sebagian besar kosong, tombol film di bawah; satu gambar kecil pending di (817, 910).
- /blog — title "Journal – Branding, product design and startup growth". H1 "Journal". H2s "Popular articles", "All articles". TANPA harga, TANPA cookie, TANPA video di atas. 3 gambar pending (cover artikel unggulan, cover artikel kedua, avatar penulis 48×48), meski grafik cover artikel hitam dengan tanda "ba" terlihat.
- /contact — title "Contact ChronoBox North – Talk to a design studio for startups". H1 "Start a project with us." TIDAK ADA H2 di atas. Form proyek (nama, email, perusahaan, budget, detail proyek), link "Book a 30-min call". TANPA harga, TANPA cookie. Video: thumbnail video hitam dengan kontrol putar, "Play the film: Jeremy Assayang, CEO & Co-Founder @chronoboxnorth, 2:19". Gambar di atas: 0/0/0.
- /careers — 404: title "ChronoBox North – Design studio for bold startups", H1 "404", H2 "This page could not be found.", halaman 404 putih polos gaya Next.js, tanpa header/footer/nav/cookie/gambar, tanpa konten careers.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /pricing, /about, /blog, /contact hidup; /careers 404.

## 12. YANG BELUM PASTI
- H1 HTML mentah "The design© partner for top-tier companies" vs H1 browser "A DESIGN STUDIO for funded startups" (yang terakhir TIDAK ADA di HTML mentah — dirender JS) — build mengikuti browser (preseden Affinity batch 162).
- 0 &lt;video&gt;, 0 "USD" di HTML mentah; "BRANDAPPART_SHOWREEL" TIDAK ADA di HTML mentah; 1 &lt;iframe&gt; mentah hanya noscript Google Tag Manager.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13.
