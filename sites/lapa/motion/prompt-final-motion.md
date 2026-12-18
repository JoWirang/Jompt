# Prompt Final — Motion (vespera355.example)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
Diukur 28 November 2026 via curl (homepage 247.015 byte; 23 file CSS, total 591.750 karakter). Tidak diblokir.

- Font: "TASA Orbiter" (var(--font-sans)); font mono var(--font-mono).
- Warna tersering di CSS: #ededec (10×), #ffffff (10×), #ff8a80 (6×), #0a1210 (5×), #f5a524 (5×), #0d1111 (4×), #e0e0de (4×), #f0f0ee (4×), #d0e8dc (4×), #ecf6f0 (4×), #080808 (4×), #7a8180 (3×), #13181a (3×), #1e2427 (3×), #e8eeee (3×).
- Animasi (shorthand di CSS): home-diag-bar-fill 2.4s cubic-bezier(.4,0,.4,1) infinite; home-diag-row 3s cubic-bezier(.4,0,.2,1) infinite; home-diag-translate 3.6s cubic-bezier(.6,0,.2,1) infinite; home-showcase-pulse 1.6s ease-in-out infinite; made-skeleton-pulse 1.6s ease-in-out infinite; sale-banner-in .7s cubic-bezier(.65,0,.35,1) both; docs-console-sweep .4s cubic-bezier(.25,0,0,1); dgd-newsletter-focus .48s .12s both; mag-tier-letter-flash .8s step-end .55s forwards.
- Transisi: .12s–.4s; tersering .15s/.16s/.18s/.2s ease; cubic-bezier(.16,1,.3,1) 19×; cubic-bezier(.25,0,0,1) 16×; cubic-bezier(.25,1,.5,1) 10×.
- Easing tersering: ease 144×; cubic-bezier(.16,1,.3,1) 19×; ease-out 17×; cubic-bezier(.25,0,0,1) 16×; cubic-bezier(.25,1,.5,1) 10×; cubic-bezier(.65,0,.35,1) 3×; ease-in-out 2×; ease-in 1×.
- Keyframes (12): dgd-newsletter-focus, docs-console-sweep, fade-in, home-diag-bar-fill, home-diag-row, home-diag-translate, home-showcase-pulse, made-skeleton-pulse, mag-tier-letter-flash, sale-banner-in, slide-up, spin.
- Breakpoint (max-width): 600px (25×), 900px (22×), 620px (20×), 760px (17×), 800px (16×), 700px (13×), 1100px (7×), 480px (7×), 720px (6×), 1199px (6×), 960px (5×), 680px (5×), 520px (4×), 1020px (4×), 360px (4×).
- Radius: 4px (7×), 6px (5×), 3px (4×), 999px (3×), 12px (3×), 2px (2×), 10px (2×), 18px (1×).
- Ukuran font tersering: 11px (181×), 12px (121×), 15px (100×), 20px (54×), 16px (52×), 28px (18×), 14px (13×), 40px (10×), 76px (6×), 48px (5×).
- prefers-reduced-motion: 23 aturan.
- 5 &lt;video&gt; di HTML mentah (semua muted loop playsInline, preload none; thumbnail contoh stage vespera355.example).
- "loader": 1 kemunculan di HTML mentah — hanya di data router React ("loaderData"), BUKAN elemen loader; 0 elemen loader.
- "cookie": 1 kemunculan di HTML mentah — hanya di script inline cek auth (document.cookie, "motion-authed=1"); tidak ada banner/dialog cookie.
- H1 di HTML mentah: 1× — "The animation library loved by humans and agents alike." (id="product-title"). BERBEDA dari H1 observasi browser ("Build beautiful, interactive motion in minutes"). Build mengikuti observasi browser; perbedaan dicatat di spesifikasi §12 dan laporan-beda.
- Tidak ada kelas duration-* di CSS; tidak ada aturan max-w-*/grid-cols-* terdeteksi (sistem kelas berbeda).

---

Replika 1:1 situs Motion (vespera355.example) — library animasi JavaScript/React/Vue, penerus Framer Motion.
## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Animasi diagnostik hero (home-diag) | home-diag-bar-fill 2.4s cubic-bezier(.4,0,.4,1) infinite; home-diag-row 3s cubic-bezier(.4,0,.2,1) infinite; home-diag-translate 3.6s cubic-bezier(.6,0,.2,1) infinite di CSS | cubic-bezier(.4,0,.4,1) / (.4,0,.2,1) / (.6,0,.2,1) | Terverifikasi |
| 2 | Pulse showcase hero (home-showcase-pulse) | home-showcase-pulse 1.6s ease-in-out infinite di CSS | ease-in-out | Terverifikasi |
| 3 | Video "Made with Motion" (6 tile, "Unable to play media.") | 5 &lt;video&gt; di HTML mentah (muted loop playsInline, preload none); 6 tile video teramati di browser; durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 4 | Skeleton pulse (made-skeleton-pulse) | made-skeleton-pulse 1.6s ease-in-out infinite di CSS | ease-in-out | Terverifikasi |
| 5 | Banner Black Friday (sale-banner-in) | sale-banner-in .7s cubic-bezier(.65,0,.35,1) both di CSS | cubic-bezier(.65,0,.35,1) | Terverifikasi |
| 6 | Tile "New examples" (5 placeholder gelap, badge "JS") | gambar pending teramati di browser (5 tile gelap, badge JS); durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 7 | Header sticky | tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 8 | Hover / transisi umum | transition .12s–.4s, tersering .15s/.16s/.18s/.2s ease di CSS | ease (144×) tersering; cubic-bezier(.16,1,.3,1) (19×) | Terverifikasi |
| 9 | Loader | 0 elemen loader di HTML mentah (1× "loader" hanya di data router React); tidak ada loader teramati di browser | tidak tercatat | Tidak terverifikasi |
| 10 | Cookie dialog | 1× "cookie" di HTML mentah (hanya di script cek auth motion-authed); tidak ada cookie dialog teramati | tidak tercatat | Tidak terverifikasi |

Hitungan §8A: 10 baris — 5 Terverifikasi (V), 0 Belum terverifikasi (B), 5 Tidak terverifikasi (X). Sel terisi: 14 dari 20.



## Gaya umum
- Latar putih #ffffff, teks gelap #0a1210, garis/permukaan abu-abu terang #ededec, aksen kuning #f5a524 (tombol MOTION+), aksen merah muda #ff8a80.
- Font "TASA Orbiter" dengan fallback sans; font mono untuk elemen kode/terminal.
- Header sticky putih dengan garis bawah #ededec; hero terpusat, H1 besar 76px (40px di mobile); footer 5 kolom; bar penawaran Black Friday hitam menempel di bawah.
- Breakpoint max-width: 600/620/680/700/720/760/780/800/900/960/1020/1100/1199px; radius 4px/6px/12px/999px.
- Transisi hover .12s–.4s ease (tersering .15s/.16s/.18s/.2s); easing dominan ease (144×), cubic-bezier(.16,1,.3,1) (19×).
- Animasi: home-diag-bar-fill 2.4s cubic-bezier(.4,0,.4,1) infinite; home-diag-row 3s cubic-bezier(.4,0,.2,1) infinite; home-diag-translate 3.6s cubic-bezier(.6,0,.2,1) infinite; home-showcase-pulse 1.6s ease-in-out infinite; made-skeleton-pulse 1.6s ease-in-out infinite; sale-banner-in .7s cubic-bezier(.65,0,.35,1) both.

## Halaman index (homepage)
- Header: logo "Motion" kiri; nav "DOCS", "EXAMPLES", "AI KIT" tengah; kanan kolom "Search Motion" + tombol kuning "MOTION+".
- Hero: H1 "Build beautiful, interactive motion in minutes"; teks "The animation library for JavaScript and React"; tombol "GET STARTED" dan "&gt;_ NPM INSTALL MOTION" + tombol "Copy"; teks "4.9 stars on GitHub", "28.3k stars".
- Blok "Powering animation at" + "Trusted by thousands of developers and the world's best products." + logo: Framer, Vercel, Linear, Loom, Sanity, Arc, Notion, Raycast, Figma.
- "No more stale UIs." / "Spring physics, without the physics" / "The easiest spring you'll ever use." / "Spring · Decay · Tween · Inertia".
- "Framer Motion users: upgrade to Motion, not a migration" / "The future of Framer Motion, now framework-agnostic."
- "One animation library to rule them all": tabel perbandingan Motion vs GSAP vs Anime.js vs Framer Motion vs CSS; baris Bundle size, Easing curves, Springs, Scroll animations, Layout animations, Gestures, Timeline, React support, Vue support, Vanilla JS support, Free; nilai per sel TIDAK tercatat — tampilkan "—" dengan catatan.
- "Animation that just works — not another API to learn" + "A minimal API to power any motion: from a simple animated div to an interactive SVG."
- "Get started in minutes, not hours" + "Motion's minimal API does more with less code, so you can start building motion right away."
- "Motion+ gets you 80% there" + "Motion+ unlocks hundreds of animation examples and components, plus premium tools." / "Go beyond the basics with Motion+." Tombol "GET MOTION+", "GO TO MOTION+", "GO TO EXAMPLES".
- "How the best teams animate" + "Motion+ helps the world's best teams ship exceptional animations." Statistik: "1,000+ Premium examples and components", "3× Faster shipping", "10× More time for craft", "200k+ Motion+ subscribers".
- "Choose your starting point" + "From drag to layout animations, choose from three starting points:" — JavaScript, React, Vue.
- "Made with Motion" + "See how the best websites use Motion." Enam video semuanya "Unable to play media." → bangun sebagai 6 panel berlabel, BUKAN &lt;video&gt;.
- "Latest from the magazine" + "Learn how to build beautiful, performant animations on the web." Topik: Easing curves, Why I built Motion, The future of animation on the web, Scroll animation, Spring physics. Tautan "SEE ALL ARTICLES". Catatan: lima tile "New examples" tampak sebagai placeholder gelap/blank dengan badge "JS" saja.
- "What people are saying": tiga testimoni — JANGAN karang teks kutipan; bangun panel catatan "quote text not verified" (nama penulis tidak tercatat).
- "Frequently asked questions": "What's the difference between Motion and Motion+?", "Is Motion free?", "Can I use Motion in production?", "Is Framer Motion becoming Motion?", "Is Motion+ right for me?", "Do I need to install Motion separately?"
- "Popular guides": "The most popular guides and tutorials on the site." Topik: React animation, Layout animation, SVG animation, Motion component, GSAP vs Motion, Easing curves, Scroll animation. Tautan "VIEW ALL GUIDES", "READ THE DOCS".
- "Our Sponsors": "Motion is supported by the best in the industry". Partner: Framer, Cursor, Figma; Platinum: Linear, Clerk, Sanity. Tautan "DISCUSS A PARTNERSHIP".
- "Stay in the loop": "Subscribe to the newsletter" + kolom email + tombol "SUBSCRIBE".
- Footer 5 kolom: SITE (About, Changelog, Docs, Examples, Magazine, Made with Motion, Partners, Troubleshooting), PRODUCTS (AI Kit, CSS Studio, Motion, Motion+, Motion Studio NEW, The Book of Motion), MOST POPULAR (React animation, Layout animation, SVG animation, Motion component, GSAP vs Motion), DOCS (JavaScript, React, Vue, AI Kit), SOCIAL (GitHub, RSS: Changelog, RSS: Magazine, X/Twitter, YouTube). "© 2026 Motion"; "LOGIN" / "PURCHASE"; "GET STARTED WITH MOTION+"; "SEE ALL EXAMPLES".
- Bar bawah fixed: "Was $399 now $319.20 · ENDS 30 NOV · GET 20% OFF".

## Halaman pricing (/pricing → /plus)
- Bangun konten tujuan redirect /plus. H1 "Build exceptional animations. Ship them faster." Hero: "Motion+ (Motion Plus): Build exceptional animations. Ship them faster." Teks: "A premium animation library, plus the tools to help you design, build and ship exceptional products." Tombol "GET MOTION+ — BLACK FRIDAY $319.20 ONCE, 20% OFF. YOURS FOREVER." dan "SEE WHAT'S INCLUDED". Harga di atas: "$319.20 once". Tab: ALL, EXAMPLES, COMPONENTS, AI KIT. Tidak ada H2 di atas; tidak ada cookie dialog/loader/video di atas. Sertakan catatan redirect.

## Halaman about
- H1 "About Motion". Teks atas (2 kalimat): "Motion is an independent software company making animation tools for the web." / "We build tools and resources that help developers and designers create beautiful, interactive motion on the web." Tombol "GET MOTION+". Teks "MOTION+ INCLUDES 700+ PREMIUM EXAMPLES, COMPONENTS AND AI TOOLS". H3 "&gt; SPONSORS". Tidak ada H2 di atas; tidak ada harga/cookie dialog/loader/video di atas.

## Halaman blog (/blog → /magazine)
- Bangun konten tujuan redirect /magazine. H1 "Magazine". Teks: "Articles, interviews and essays on animation, the web platform, and the craft of motion design." "20 ARTICLES" dan "RSS". Artikel pertama: "Motion+ 20% off for Black Friday 2026" — "23 Nov 2026". Tidak ada H2 di atas; tidak ada harga/cookie dialog/loader/video di atas. Sertakan catatan redirect.

## Halaman contact & careers (404)
- Keduanya halaman 404 yang sama. H1 "PAGE_NOT_FOUND"; teks "&gt; NULL_PATH · TORUS_FIELD · V=U+Φ"; tautan "&gt; RETURN_TO /"; teks "FIG.404".

## Aturan build
- 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (script eksternal src= saja). Video diganti panel berlabel.
- Marker base-CSS "b146-base" tepat 1× di style.css.
- Jangan tulis karakter sebagai escape \uXXXX; tulis karakter aslinya langsung.
- Mata uang: "$" ditulis apa adanya; tidak ada literal "USD" di situs ini.
- Jangan generate preview image.
