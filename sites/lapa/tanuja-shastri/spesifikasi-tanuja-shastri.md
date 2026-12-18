# SPESIFIKASI REPLIKA — Halcyon Co North (#796, Lapa, batch 160)

## 1. IDENTITAS
- Situs: Halcyon Co North — https://halcyonconorth.example
- Nomor: #796 (fase 2 Lapa)
- Folder: `lapa/` (slug situs)
- Judul tab homepage: "Halcyon Co North"

## 2. RINGKASAN
Halcyon Co North adalah portfolio product designer berbasis di Coralport, 6+ tahun pengalaman, pernah di Frameworks Co, Noteloom dan Platefeed. Homepage: hero "Hey, I'm Halcyon Co North.", proyek pilihan (5), testimoni bernama (teks quote TIDAK dibangun), logo "Where I've been" (8 nama), statistik, footer. /pricing, /blog, /contact, /careers semuanya 404 site builder ("Page not found"); /about live ("How I got here"). TIDAK ADA cookie dialog, TIDAK ADA video yang teramati di browser (2 &lt;video&gt; ada di HTML mentah homepage, 2 lagi di /about). Jam live PST berdetak tiap detik; dot biru berdenyut; marquee "ProfileNet"; kartu proyek menumpuk/bergeser saat scroll.

## 3. STRUKTUR NAVIGASI
- Header: "Menu", "Resume", pill "Available for new projects" (dengan dot biru berdenyut), jam live di kanan atas berlabel "PST".
- Footer: wordmark besar "Halcyon Co North", "© 2025 | Definitely not my first draft.", navigasi "Home", "About", "Work", "Contact", sosial "ProfileNet", "Postr", "Photogram", "Shotboard", email "hello@halcyonconorth.example".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, HTML mentah site builder): biru rgb(0, 153, 255) #0099FF (paling sering, 201×), indigo rgb(23, 16, 230) #1710E6 (73×), hijau rgb(140, 198, 81) #8CC651 (53×), abu-abu rgb(150, 150, 150) #969696, latar rgb(245, 245, 245) #F5F5F5 dan rgb(250, 250, 250) #FAFAFA, teks rgb(38, 38, 38) #262626 dan rgb(21, 21, 21) #151515, rgb(91, 91, 91) #5B5B5B, rgb(227, 227, 227) #E3E3E3.
- Font (terminal): serif ringan (regular + italic), serif display, mono, dua sans polos, script, display tebal, serif buku.
- Ukuran teks tersering (terminal, variabel font-size builder): 14px (47×), 16px (40×), 24px (20×), 42px (20×), 20px, 22px, 12px, 30px, 18px; display besar 160px, 110px, 84px; H1 "Projects" 250px / 180px / 110px (tiga varian responsif). Breakpoint site builder: 950 / 1200 / 1440 / 1600. prefers-reduced-motion: 0 aturan.
- Transisi (terminal): TIDAK ADA aturan transition/animation di CSS inline; "ease" muncul 2×; TIDAK ADA @halcyonconorth. Animasi JS-driven site builder (atribut appear 12× di HTML mentah).

## 5. URUTAN SECTION HOMEPAGE
1. Header: "Menu", "Resume", pill "Available for new projects" + dot biru, jam live "PST".
2. Hero (display text, BUKAN h1 — lihat §12): "Hey, I'm Halcyon Co North." + "I design calm, clear, and delightful experiences."; intro ringkasan (product designer Coralport, 6+ tahun, pernah di Frameworks Co, Noteloom, Platefeed, di persimpangan desain, teknologi dan storytelling); tombol/link "Explore my work ↓", "More about me".
3. Statistik: "6+ Years", "30+ Projects", "2× Design awards", "98% Happy clients".
4. "About me" (section heading).
5. "Selected projects" — H1 "Projects (05)" (satu-satunya h1 di HTML mentah; lihat §12); 5 kartu proyek: "01 Northvane AI" (2025), "02 Sortwell" (2025), "03 Site Builder Template" (2025), "04 Noteloom" (2024), "05 Flow" (2024); masing-masing kartu besar dengan link "View Case Study →"; link "View all projects".
6. "What people say" — 4 kartu testimoni bernama (teks quote TIDAK dibangun): "Mira Okafor" (Product Manager, Platefeed), "Jonas Pereira" (Founder, Sortwell), "Lena Varga" (Design Lead, Noteloom), "Tomas Reyes" (CEO, Northvane AI).
7. "Where I've been" — nama/logo: "Frameworks Co", "Platefeed", "Paystream", "Noteloom", "Swiftcart", "Roomly", "Searchly", "Vectorly"; teks "ProfileNet" bergulir horizontal sebagai marquee di area ini.
8. "Still here?" (section heading).
9. "Work with me." + tombol "Resume", "Work with me.", "Back to top".
10. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun, dalam mata uang apa pun.
- Statistik homepage: "6+ Years", "30+ Projects", "2× Design awards", "98% Happy clients".
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: SATU teks h1 di HTML mentah — "Projects (05)" (3 varian responsif: 250px / 180px / 110px); TIDAK ADA h1 lain. Heading utama hero "Hey, I'm Halcyon Co North." TIDAK ADA di HTML mentah (di-render JS) dan BUKAN h1 — dibangun sebagai display text. H2: TIDAK ADA level heading yang terlabel di tampilan browser untuk homepage (section headings dilaporkan dalam urutan visual: "About me", "Selected projects", "What people say", "Where I've been", "Still here?", "Work with me.").
- Proyek: "01 Northvane AI" (2025), "02 Sortwell" (2025), "03 Site Builder Template" (2025), "04 Noteloom" (2024), "05 Flow" (2024); kartu besar + "View Case Study →".
- Testimoni: 4 kartu bernama (lihat §5.6); teks quote TIDAK dibangun — panel nama + catatan "quote text not verified". Satu baris quote pertama tercatat berawalan "Halcyon Co North is one of the rare designers who can think in systems and still sweat the smallest details." — TIDAK dibangun verbatim.
- "Where I've been": "Frameworks Co", "Platefeed", "Paystream", "Noteloom", "Swiftcart", "Roomly", "Searchly", "Vectorly".
- Animasi: jam kanan atas berdetak tiap detik (label "PST"); dot biru kecil berdenyut di samping "Available for new projects"; teks "ProfileNet" bergulir horizontal (marquee); kartu "Selected projects" menumpuk/bergeser satu sama lain saat scroll. TIDAK ADA video yang teramati.
- Loading: homepage dan /about termuat penuh, TIDAK ADA blank area; image check homepage 0 pending dan 0 unavailable di setiap langkah scroll. Reload 1× berhasil, konten sama, posisi scroll dekat footer dipertahankan.
- Footer: lihat §3.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video/iframe: TIDAK ADA yang teramati di browser.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Jam live PST | 1 detik per tick (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Dot biru berdenyut | dot biru berdenyut di samping "Available for new projects" (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Marquee "ProfileNet" | teks "ProfileNet" bergulir horizontal (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 4 | Kartu proyek menumpuk/bergeser | kartu "Selected projects" menumpuk/bergeser saat scroll (terverifikasi observasi); durasi tidak tercatat di CSS (site builder JS-driven) | tidak tercatat | terverifikasi |
| 5 | Animasi site builder JS-driven | tidak tercatat di CSS (site builder JS-driven; atribut appear 12× di HTML mentah) | tidak tercatat | terverifikasi |
| 6 | Video | 2 <video> di HTML mentah (loop, muted, playsinline, preload none); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 7 | Loader / preloader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 8 | Gambar | 0 pending dan 0 unavailable di setiap langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | empat halaman 404 site builder termuat (terverifikasi observasi); durasi load tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Jam live PST (JS, update tiap 1 detik).
- Dot biru berdenyut (CSS pulse; durasi pulse TIDAK terukur — dicatat di §12).
- Marquee "ProfileNet" di area "Where I've been".
- Kartu proyek menumpuk saat scroll (scroll-driven; durasi tidak tercatat).
- Testimoni: panel nama + catatan (tanpa teks quote).
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404 site builder. H1: "Page not found". Copy: "This page doesn't exist or has moved." Tombol: "Back to home". H2: none. Harga: none. Judul tab: "Page Not Found | Site Builder".
- /about — Live. Judul tab: "Halcyon Co North". TIDAK ADA H1 (0 h1 di HTML mentah; browser tidak melabeli level heading). Heading utama di atas: "How I got here" (display text, BUKAN h1). Label "About me" + "Hi, I'm Halcyon Co North." + paragraf ringkasan (product designer Coralport, 6+ tahun, fintech, food-tech, SaaS, pernah di Frameworks Co, Noteloom, Platefeed; peduli design system, motion, detail kecil). Foto portrait di samping teks + strip foto di tepi bawah tampilan atas (dibangun sebagai panel berlabel, bukan gambar). H2: TIDAK ADA yang terlihat jelas di tampilan atas. Harga: none. 2 &lt;video&gt; di HTML mentah /about; TIDAK ADA video teramati di browser.
- /blog — 404 site builder, identik dengan /pricing: H1 "Page not found", "This page doesn't exist or has moved.", "Back to home". Judul tab: "Page Not Found | Site Builder".
- /contact — 404 site builder, identik dengan /pricing: H1 "Page not found", "This page doesn't exist or has moved.", "Back to home". Judul tab: "Page Not Found | Site Builder".
- /careers — 404 site builder, identik dengan /pricing: H1 "Page not found", "This page doesn't exist or has moved.", "Back to home". Judul tab: "Page Not Found | Site Builder".

## 10. FOOTER
- Lihat §3 dan §7.

## 11. ALUR PENGGUNA
- Hero → statistik → About me → Selected projects → What people say → Where I've been → Still here? → Work with me. → footer. /pricing, /blog, /contact, /careers → 404 site builder; /about live.

## 12. YANG BELUM PASTI
- H1 homepage: SATU teks h1 di HTML mentah, "Projects (05)" (3 varian responsif 250px/180px/110px) — dibangun sebagai SATU &lt;h1&gt; "Projects (05)" di section Selected projects. Heading hero "Hey, I'm Halcyon Co North." TIDAK ADA di HTML mentah (0 hit "Hey", 0 hit "delightful") — di-render JS; dibangun sebagai display text, BUKAN h1. /about: 0 h1 di HTML mentah; "How I got here" dibangun sebagai display text, BUKAN h1.
- Meta description situs (bukan dari laporan observasi): "A UX designer who loves turning messy ideas into clean systems, and adding a bit of fun along the way. This is the best of what I've been designing lately, from full product work to tiny visual experiments." — dicatat di sini saja; copy build mengikuti ringkasan laporan.
- 2 &lt;video&gt; di HTML mentah homepage + 2 di /about (site builder, loop, muted, playsinline, preload none); TIDAK ADA video teramati di browser — TIDAK dibangun sebagai video.
- 0 "cookie" di HTML mentah; 0 "loader" di HTML mentah; 0 &lt;iframe&gt; di HTML mentah homepage dan /about.
- Durasi pulse dot biru TIDAK terukur di CSS (tidak ada aturan animation/transition di CSS inline) — pulse di build memakai durasi generik dan dicatat di sini.
- Baris §8A No. 1 (jam live): interval tick 1 detik dinyatakan eksplisit di laporan ("ticked every second") — dihitung terisi; preseden jam b142/b148/b156 adalah jam yang intervalnya TIDAK diketahui.
- H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 6.
