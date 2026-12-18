# SPESIFIKASI REPLIKA — (dot)connect (#799, Lapa, batch 160)

## 1. IDENTITAS
- Situs: (dot)connect — https://lumencraft75.example
- Nomor: #799 (fase 2 Lapa)
- Folder: `lapa/Lumen Craft 75/`
- Judul tab homepage: "(dot)connect"

## 2. RINGKASAN
(dot)connect adalah perusahaan deep-tech engineering-driven: homepage dengan 18 H1, kartu offer (corporates/investors), topik brainpower, carousel stories (skillchain, cityscanner, spatial analitycs, urban pulse), statistik, kartu team "join us", dan section kontak "talk to (human)" / "ask our (AI)". Footer TIDAK tercapai (tab tidak responsif 2× di bagian team — keterbatasan, bukan footer yang terlihat). /pricing, /blog, /careers 404 hitam "Neo, you are lost in the Matrix..." dengan huruf Matrix oranye beranimasi. TIDAK ADA harga di halaman mana pun. Cookie banner ada di homepage, /about, dan /contact.

## 3. STRUKTUR NAVIGASI
- Header: "about", "offer", "brainpower", "stories", "team", "philosophy", tombol "let's connect".
- Footer: TIDAK TERCAPAI — tab tidak responsif 2× di bagian team; TIDAK ADA footer yang dibangun (hanya panel catatan keterbatasan).

## 4. WARNA & TIPOGRAFI
- Warna (terminal): krem #FCFBF8 (latar), near-black #001011, oranye #FD5321 (Matrix), #fff, #ddd, #222.
- Font (terminal): "AeonikPro" (body), "Lumen Craft 75" (display).
- Durasi & easing terukur (terminal): site loader slide-up-loader 1s ease-in-out, fade-out-loader 1s; dot-animation-1..4 .75s, dot-animation-5 1s; spin .8s linear infinite (Webflow CSS); transisi all .2s/.3s, background-color .2s cubic-bezier(.25,.46,.45,.94), color .15s cubic-bezier(.25,.46,.45,.94).
- Ukuran teks (terminal): 18px (18×), 32px (15×), 24px (9×), 14px (8×), 16px (7×), 36px (6×), 48px (5×), 56px (4×).
- Border-radius (terminal): 24px (15×), 12px (7×), 1rem, 100%.
- Breakpoint (terminal): 991px, 767px, 479px (Webflow) + 1100px, 1279px, 1600px, 1800px, 1919px, 2200px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We are an engineering-driven company that effectively delivers deep tech products."; H2 "We combine engineering design, blitz learning and no box thinking together with our cross-functional team."; sub-copy "We have years of experience, a multitalented and diverse team and most importantly our founder's zero tolerance for bullsh*t."; tombol/link "more"; gambar glass-brain dengan partikel merah (panel berlabel).
2. Offer: H1 "offer"; kartu "corporates" — "We give large organisations a shot of entrepreneurial dynamism."; kartu "investors" — "We help venture investors generate real and tangible innovation."
3. CTA: H1 "Ready to get straight to business?"
4. Brainpower: H1 "brainpower"; topik "innovation as a service", "investment advisory", "legal engineering", "asset tokenization", "automations agents", "data driven cities", "artificial intelligence", "blockchain", "sensors".
5. Stories: H1 "stories"; kartu "skillchain", "cityscanner", "spatial analitycs" [sic], "urban pulse" — tiga terakhir "coming soon…"; carousel "1 / 4"–"4 / 4".
6. Track record: H1 "Explore our track record."; statistik "100+ operators", "1 network", "30+ core team".
7. Team: H1 "team"; H2 "It's the people (and AI) behind the scenes who truly make the magic happen."; kartu "join us" (H1) — "We're all about hard work, smart solutions, & impossible deadlines. No fluff, just brilliance."
8. Philosophy: H1 "philosophy"; H2 "When we say we'll deliver something, we deliver it."
9. Contact: H1 "let's connect"; H1 "talk to (human)"; H1 "ask our (AI)"; "Chat with Marla. Quick, efficient and always available…"; H2 "let's talk in open text" dengan link "unfiltered truth".
10. Cookie banner (kanan bawah).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun, dalam mata uang apa pun.
- Statistik: "100+ operators", "1 network", "30+ core team".
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: 18 (daftar di §5). Raw HTML punya 20 h1 — 2 tambahan ("let's connect" duplikat + "AI in Training") ada di bagian bawah yang tidak tercapai browser; TIDAK dibangun; dicatat di §12.
- H2: "We combine engineering design, blitz learning and no box thinking together with our cross-functional team."; "It's the people (and AI) behind the scenes who truly make the magic happen."; "When we say we'll deliver something, we deliver it."; "let's talk in open text".
- Cookie banner (kanan bawah, ada di setiap load homepage): heading "cookie settings"; teks "We use essential cookies to improve your website experience. With your permission, we also use additional cookies to analyze site performance. Learn more about your options in our cookie policy."; tombol "accept all cookies" dan "manage cookies", plus close "×" ("Close Cookie Popup"). Banner TIDAK ditutup saat observasi.
- Video/iframe: TIDAK ADA video atau iframe yang terlihat di browser. Page data berisi 3 entri verifikasi Cloudflare ("Verifying..." / "Verification failed", "Troubleshoot", "Cloudflare", "Privacy", "Help") — TIDAK ADA kotak Cloudflare yang terlihat di screenshot; TIDAK dibangun (preseden Overlay b152).
- Loading: load pertama dan setelah reload, halaman mula-mula layar krem kosong dengan hanya titik merah kecil di kiri atas; hero (headline, tombol "more", gambar glass-brain, cookie banner) baru ter-paint setelah ~15 detik. HTML-image check saat scroll: 0 pending, 0 unavailable.
- Scrolling: tab berhenti merespons pembacaan 2× setelah ~8–9 langkah scroll di bagian team ("browser_error") — di tab asli dan tab baru; footer TIDAK tercapai. Teks halaman penuh tab baru berakhir di section "let's connect" / "let's talk in open text" / "unfiltered truth"; TIDAK ADA navigasi footer atau baris copyright yang terlihat.
- Animasi: entrance blur/fade di hero dan halaman About; gambar glass-brain dengan partikel merah berubah/dissolve antar posisi scroll; potret team pixelated/dissolving di beberapa tempat; carousel stories "1 / 4"–"4 / 4"; horizontal scrollbar terlihat di bawah screenshot homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Site loader slide-up | slide-up-loader 1s, fade-out-loader 1s (terukur di CSS inline) | ease-in-out | terverifikasi |
| 2 | Loader dots | dot-animation-1..4 .75s, dot-animation-5 1s (terukur di CSS inline) | tidak tercatat | terverifikasi |
| 3 | Entrance blur/fade hero | entrance blur/fade di hero (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Hero paint delay | hero baru ter-paint setelah ~15 detik setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Glass-brain dissolve | gambar glass-brain dengan partikel merah berubah/dissolve antar posisi scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 6 | Potret team dissolve | potret team pixelated/dissolving di beberapa tempat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Carousel stories | carousel stories "1 / 4"–"4 / 4" saat scroll (terverifikasi observasi); tanpa durasi tetap | tidak tercatat | terverifikasi |
| 8 | Huruf Matrix 404 | huruf Matrix oranye beranimasi di atas halaman 404; huruf berbeda antar kunjungan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Video | 16 <video> autoplay loop di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 10 | Cookie | 58 "cookie" di HTML mentah (Finsweet cookie-consent); cookie banner teramati di browser (accept all cookies / manage cookies) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Site loader (slide-up 1s + dot animations) — dibangun sebagai panel loading.
- Cookie banner (cookie settings / accept all cookies / manage cookies / ×).
- Glass-brain panel (labelled panel, bukan video).
- Stories carousel (1 / 4).
- TIDAK ADA video yang dibangun (meski 16 &lt;video&gt; ada di HTML mentah — browser tidak mengamati video).

## 9. SUBPAGE
- /pricing — 404 hitam. Judul tab: "Not Found". H1: "404". H2: none. Copy: "Neo, you are lost in the Matrix...". Link: "no bullshit" dan "corporate" (kedua sebagian terlihat/terpotong saat meluncur masuk). Huruf Matrix oranye beranimasi di atas halaman. Harga: none. Cookie: none terlihat. Video/iframe: none.
- /about — Judul tab: "about / (dot)connect". H1: "about". H2: "Who we are?" dan "We are venture creators." Copy: "We are a dedicated team of builders and thinkers that will bring your project to scale."; "over fifteen years worth of experience"; "no bullsh*t" (strap line berulang). Heading di bawah top: "What we do?", "We put your ideas into practice.", "What we bring to the table?", "We usually overturn tables.", "define", "build", "refine", "deliver". Cookie banner sama seperti homepage (kanan bawah, sebagian menutupi teks). Animasi: halaman mula-mula blur, lalu menajam. Harga: none. Video/iframe: none (entri verifikasi Cloudflare ada di page data — TIDAK dibangun).
- /blog — 404 hitam, layout identik dengan /pricing. Judul tab: "Not Found". H1: "404". H2: none. Copy: "Neo, you are lost in the Matrix...". Link: "no bullshit" dan "corporate". Huruf Matrix oranye beranimasi di atas.
- /contact — Judul tab: "let's connect / (dot)connect". H1: "let's connect" ("(08)"), "talk to (human)", "ask our (ai)". Copy: "Dive into a conversation with our crew for guidance that's as unique as you. No templates, just real…"; "Chat with Marla: quick, efficient, and always available to provide you with the right answers for our most freq…". TIDAK ADA field form yang terlihat di atas. Grup bawah "(etc)": "imprint", "privacy policy", "cookies", "media kit". Cookie banner: ada di page data saat load ("cookie settings", "accept all cookies", "manage cookies"), tapi setelah menunggu ~8 detik screenshot hanya menampilkan header di atas halaman krem kosong — konten "let's connect" belum ter-paint dan cookie banner tidak terlihat (loading failure, dicatat). Harga: none. Video/iframe: none.
- /careers — 404 hitam, layout identik dengan /pricing dan /blog. Judul tab: "Not Found". H1: "404". H2: none. Copy: "Neo, you are lost in the Matrix...". Link: "no bullshit" dan "corporate". Huruf Matrix oranye beranimasi di atas.

## 10. FOOTER
- TIDAK TERCAPAI — tab tidak responsif 2× di bagian team; TIDAK ADA footer yang dibangun. Hanya panel catatan keterbatasan.

## 11. ALUR PENGGUNA
- Hero → offer → brainpower → stories → track record → team → philosophy → let's connect. /about, /contact halaman kerja; /pricing, /blog, /careers → 404 hitam Matrix.

## 12. YANG BELUM PASTI
- H1 counts: 18/1/1/1/3/1 (index/pricing/about/blog/contact/careers). Homepage: 18 H1 teramati browser; raw HTML 20 h1 — tambahan "let's connect" (duplikat) dan "AI in Training" ada di bagian bawah yang tidak tercapai browser (tab freeze di team); TIDAK dibangun.
- 16 &lt;video&gt; autoplay loop di HTML mentah (32 referensi .mp4); browser TIDAK mengamati video atau pemutar video — TIDAK dibangun sebagai video; glass-brain dibangun sebagai panel berlabel.
- Entri verifikasi Cloudflare hanya di page data — TIDAK dibangun (preseden Overlay b152).
- Footer TIDAK tercapai — keterbatasan, bukan footer yang terlihat; TIDAK ADA footer di build.
- /contact: konten atas blank krem setelah ~8 detik (loading failure teramati) — dibangun dengan panel catatan.
- §8A No. 7 (carousel): dihitung terisi sebagai mekanisme scroll-driven (preseden scroll-driven) — carousel maju saat scroll, tanpa durasi tetap.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7.
