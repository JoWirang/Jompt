# SPESIFIKASI REPLIKA — Northbound 95 (#717, Lapa, batch 144)

## 1. IDENTITAS
- Situs: Northbound 95 — https://northbound95.example
- Nomor: #717 (fase 2 Lapa)
- Folder: `lapa/evil-martians/`
- Judul tab homepage: "Northbound 95 — product development consultancy for developer tools"
- Meta description (terminal): "Northbound 95 is a developer tools consultancy that helps startups build AI agents, AI-native products, scale infrastructure, and reach product-market fit"

## 2. RINGKASAN
Northbound 95 adalah konsultan product development untuk developer tools. Homepage: hero H1, Our work, What we do, Open Source, Our approach, Reviews, Our partners, Our products, We can support you, Podcast, From the blog, FAQ, Clients, CTA penutup, footer. /pricing, /about, /contact 404 "No life detected"; /blog redirect ke /chronicles/ (Martian Chronicles); /careers live ("Currently there are no open positions.").

## 3. STRUKTUR NAVIGASI
- Header (sticky/fixed secara visual): navigasi kiri (logo "Northbound 95", "SERVICES", "CLIENTS", "PRODUCTS", "OPEN SOURCE", "BLOG", "EVENTS", "PODCAST", "CAREERS", "AGENT SKILLS"); kanan atas tombol "Hire Northbound 95"; ikon social/search di kanan; promo RubyWorld fixed di kiri bawah.
- Tautan: "Hire Northbound 95", "Search", "Contact Us", "Brand", "日本語版", "llms.txt", "Privacy policy", "Cookie & privacy preferences", "Notice at collection". Social: "Follow us on twitter", "Follow us on linkedin", "Follow us on github", "Follow us on youtube".
- Banner promo (kiri bawah, terlihat sepanjang scroll): "Dec 3–4" / "Meet us at RubyWorld Conference 2026 in Matsue, Shimane, Japan!"

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #18000f (hampir hitam), #f8f8f3 (putih gading), #1a77fc (biru), #50b97f (hijau), #90b237, #a885ed (ungu), #e3776d, #e7defe, #d1eeda, #fddad5, #c4c4c4.
- Font (terminal): Martian Grotesk (sans) + Martian Mono (mono); fallback Helvetica Neue, Arial, Hiragino Sans.
- Ukuran teks tersering (terminal): 15px, 12.5px, 10px, 20px, 30px, 50px, 25px. Radius tersering: 4px, 8px, 50%, 12px. Breakpoint: >=900px, >=1280px, <768px, <1280px, <900px, <=1023px, >=1024px, >=768px. Container max-width 1600px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We turn ambitious developer tools into products people love."
2. "Our work"
3. "What we do"
4. "Open Source"
5. "Our approach"
6. "Reviews"
7. "Our partners"
8. "Our products"
9. "We can support you"
10. "Podcast"
11. "From the blog"
12. "FAQ"
13. "Clients"
14. CTA: "Ready to build your developer tool product?"
15. Footer

## 6. HARGA & STATISTIK
- Tidak ada harga di mana pun di homepage.
- Statistik (laporan): "4.9 / 5 rating on Clutch"; "150+ years combined experience"; "We have been crafting developer tools for 18 years"; "100+ open source projects"; "20+ Products launched"; "$0.5B+ In funding raised by our clients".
- Klien/partner (laporan): "StackBlitz", "Teleport", "Rails Foundation", "Daylight", "Shopify", "GitLab", "Figma", "Vercel", "Stripe", "Airbnb", "Google", "Microsoft", "Amazon", "Meta", "Netflix", "Uber", "Dropbox", "Slack", "Zoom", "Atlassian", "Salesforce", "Oracle", "IBM", "Intel", "AMD", "NVIDIA", "Adobe", "Spotify", "Pinterest", "Reddit", "X", "LinkedIn", "GitHub", "YouTube", "Discord", "Twitch".
- Case-study / produk (laporan): "bolt.new", "Teleport", "Rails Foundation", "Daylight", "GraphQL Ruby", "PostCSS", "AnyCable", "Lefthook", "Mission Control", "TestProf".

## 7. DETAIL HOMEPAGE
- Hero: H1 persis "We turn ambitious developer tools into products people love." Tombol "Hire Northbound 95". (H1 browser TIDAK ada di HTML mentah — di-render JS; build mengikuti observasi browser.)
- H2s (urutan): "Our work"; "What we do"; "Open Source"; "Our approach"; "Reviews"; "Our partners"; "Our products"; "We can support you"; "Podcast"; "From the blog"; "FAQ"; "Clients"; "Ready to build your developer tool product?"
- Tautan lain: "Open Source", "Our process", "Explore open source projects", "Explore products", "Listen on Apple Podcasts", "Listen on Spotify", "Listen on YouTube", "Explore the blog", "More questions", "Read the full case study", "Get in touch".
- Reviews: nama-nama yang terlihat — "Eric Simons", "Igor Kurochkin", "David Heinemeier Hansson", "Xavier Noria", "Vladimir Dementyev", "Andrey Sitnik", "Irina Nazarova", "Kirill Shevchenko", "Egor Kotov", "Yaroslav Shmarov", "Marat Shavlukov". TEKS kutipan review TIDAK terverifikasi di laporan — dibangun sebagai daftar nama + panel catatan "quote text not verified", JANGAN dikarang kutipannya.
- Cookie dialog: TIDAK muncul saat scroll maupun setelah reload. Hanya link footer "Cookie & privacy preferences" (tidak diklik).
- Loaders, animasi, video: tidak ada loader dan tidak ada video player. Tidak ada animasi yang terkonfirmasi bergerak dari screenshot diam; halaman hanya berubah saat scroll. Semua gambar ter-decode (0 tidak tersedia).
- Footer: "Clients", "Ready to build your developer tool product?", "Contact Us", "Brand", "日本語版", "llms.txt", "Privacy policy", "Cookie & privacy preferences", "Notice at collection", "Designed and developed by Northbound 95".
- Reload: reload sekali, posisi footer dipertahankan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Loader | 0 "loader" di CSS; tidak ada loader terlihat di browser | tidak tercatat | BELUM terverifikasi |
| 3 | Header (sticky/fixed) | position:fixed 6×, sticky 1× di CSS; header tetap terlihat saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | opacity .15s ease-in (9× di CSS); color .15s ease-in; background-color .15s ease-in; .1s; .2s; .3s; .4s ease-in-out | ease-in (41× di CSS) | terverifikasi |
| 5 | Blink (animasi kedip di CSS) | blink 1s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 6 | Ruby twinkle | rubyTwinkle 4.2s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 7 | Slide (carousel) | slideNext/slidePrev .3s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 8 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | tidak tercatat (tidak ada dialog terlihat; hanya link footer "Cookie & privacy preferences") | tidak tercatat | BELUM terverifikasi |
| 10 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | Promo banner RubyWorld | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header kiri + tombol "Hire Northbound 95" + ikon social/search + promo RubyWorld tetap di tempat di setiap screenshot scroll (fixed).
- Tidak ada animasi yang terkonfirmasi bergerak; halaman hanya berubah saat scroll.

## 9. SUBPAGE
- /pricing — 404. Judul tab: "Northbound 95: Not Found 404". H1: "No life detected". Teks persis: "Seems like there's no life on this planet—or the page you're looking for doesn't exist". Tombol/link: "To the homepage"; "AI agents and LLMs: start from llms.txt". TIDAK ada H2, harga, cookie dialog, loader, video.
- /about — 404, identik dengan /pricing.
- /blog — REDIRECT ke https://northbound95.example (bukan 404). Judul tab: "Martian Chronicles, Northbound 95’ team blog". H1: "Martian Chronicles". Kontrol atas: tombol "Search"; filter "Hot", "Recent", "Popular", "Ruby", "Rails", "JavaScript", "AI", "Open Source", "Front-End", "Back-End", "Infrastructure", "Startups", "Design", "Security", "Testing", "Productivity", "Business", "More...". Artikel baris atas (H2, hanya baris atas): "Type errors cost our coding agents under 1% of their time" — "Nov 24, 2026", "Palkan", "AI"; "Introducing AnyCable 1.6: the fastest way to run Action Cable in production" — "Nov 19, 2026"; "The case against vibe coding for your open source project" — "Nov 12, 2026". Artikel selanjutnya tidak dibaca (halaman tidak di-scroll). Header sticky sama seperti homepage. TIDAK ada harga, cookie dialog, loader, video di atas.
- /contact — 404, identik dengan /pricing dan /about.
- /careers — live, bukan 404. Judul tab: "Martian Careers – Work at Northbound 95". H1: "Martian Careers" (tampil "MARTIAN / CAREERS"). Teks (ringkasan + kutipan pendek persis): konsultan developer-tools dengan budaya proactive ownership, transparent communication, sustainable high performance. Kutipan persis: "Currently there are no open positions." dan "Subscribe to our socials and be the first to know when we're hiring!" Tautan atas: "https://northbound95.example"; "https://northbound95.example"; "https://northbound95.example"; tombol "Hire Northbound 95" + navigasi utama. Foto tim (panel berlabel, bukan foto): "Northbound 95 at San Francisco event" dan "Osaka office of Northbound 95 on the trip to the conference". H2 di bawah atas (judul saja): "Remote"; "Relocation to Portugal"; "Open Source"; "Open Knowledge Sharing"; "Product Ownership"; "Financial Transparency"; "How We Work"; "Other Perks". Perks (di bawah atas): "20-26 paid vacation days per year (depending on your location)", "Parental leave (3-6 months)", "Health insurance", "English courses", "Coverage for educational courses and materials", "Reimbursements for hardware (you can choose and keep your laptop)". TIDAK ada harga atau angka gaji di atas. TIDAK ada cookie dialog. Footer sama seperti homepage, diakhiri "Designed and developed by Northbound 95".

## 10. FOOTER
- Lihat §7. Footer careers diakhiri "Designed and developed by Northbound 95" (tanpa spasi, apa adanya).

## 11. ALUR PENGGUNA
- Hero → Our work → What we do → Open Source → Our approach → Reviews → Our partners → Our products → We can support you → Podcast → From the blog → FAQ → Clients → CTA → Footer.
- /pricing, /about, /contact → 404 "No life detected" dengan link "To the homepage". /blog → /chronicles/. /careers → halaman karier (tanpa lowongan).

## 12. YANG BELUM PASTI
- Teks kutipan review — hanya nama yang terverifikasi; kutipan TIDAK dibangun.
- Apakah ada animasi halus yang tidak tertangkap screenshot diam — tidak ada animasi yang terkonfirmasi bergerak.
- Apakah /pricing, /about, /contact ada di URL lain — hanya 5 URL langsung yang diuji.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (5V/5B/1X); sel Durasi/Easing terisi: 11.
