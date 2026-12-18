# PROMPT FINAL — Northbound 95 (#717, Lapa, batch 144)

Replika 1:1 situs Northbound 95 (https://northbound95.example) — homepage + 5 sub-halaman (/pricing, /about, /contact 404; /blog redirect ke /chronicles/; /careers live). Tulis SEMUA copy dari spesifikasi `spesifikasi-evil-martians.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header fixed: logo "Northbound 95" kiri; nav "SERVICES", "CLIENTS", "PRODUCTS", "OPEN SOURCE", "BLOG", "EVENTS", "PODCAST", "CAREERS", "AGENT SKILLS"; tombol "Hire Northbound 95" kanan atas; "Search"; ikon social ("Follow us on twitter", "Follow us on linkedin", "Follow us on github", "Follow us on youtube").
- Banner promo fixed kiri bawah: "Dec 3–4" / "Meet us at RubyWorld Conference 2026 in Matsue, Shimane, Japan!"
- Hero: H1 "We turn ambitious developer tools into products people love." Tombol "Hire Northbound 95".
- Statistik: "4.9 / 5 rating on Clutch"; "150+ years combined experience"; "We have been crafting developer tools for 18 years"; "100+ open source projects"; "20+ Products launched"; "$0.5B+ In funding raised by our clients".
- Section sesuai spesifikasi §5, H2 berurutan: "Our work"; "What we do"; "Open Source"; "Our approach"; "Reviews"; "Our partners"; "Our products"; "We can support you"; "Podcast"; "From the blog"; "FAQ"; "Clients"; "Ready to build your developer tool product?"
- Our work / produk: "bolt.new", "Teleport", "Rails Foundation", "Daylight", "GraphQL Ruby", "PostCSS", "AnyCable", "Lefthook", "Mission Control", "TestProf"; tautan "Read the full case study", "Explore open source projects", "Explore products", "Our process".
- Reviews: daftar nama "Eric Simons", "Igor Kurochkin", "David Heinemeier Hansson", "Xavier Noria", "Vladimir Dementyev", "Andrey Sitnik", "Irina Nazarova", "Kirill Shevchenko", "Egor Kotov", "Yaroslav Shmarov", "Marat Shavlukov" + panel catatan "quote text not verified" — JANGAN mengarang kutipan review.
- Our partners / Clients: "StackBlitz", "Teleport", "Rails Foundation", "Daylight", "Shopify", "GitLab", "Figma", "Vercel", "Stripe", "Airbnb", "Google", "Microsoft", "Amazon", "Meta", "Netflix", "Uber", "Dropbox", "Slack", "Zoom", "Atlassian", "Salesforce", "Oracle", "IBM", "Intel", "AMD", "NVIDIA", "Adobe", "Spotify", "Pinterest", "Reddit", "X", "LinkedIn", "GitHub", "YouTube", "Discord", "Twitch".
- Podcast: tautan "Listen on Apple Podcasts", "Listen on Spotify", "Listen on YouTube".
- From the blog: tautan "Explore the blog". FAQ: tautan "More questions".
- CTA penutup: "Ready to build your developer tool product?" + "Get in touch".
- Footer: "Clients", "Ready to build your developer tool product?", "Contact Us", "Brand", "日本語版", "llms.txt", "Privacy policy", "Cookie & privacy preferences", "Notice at collection", "Designed and developed by Northbound 95".

## SUB-HALAMAN
- pricing.html, about.html, contact.html: 404 identik. Judul tab "Northbound 95: Not Found 404". H1 "No life detected". Teks persis: "Seems like there's no life on this planet—or the page you're looking for doesn't exist". Link: "To the homepage" (ke index.html); "AI agents and LLMs: start from llms.txt". TIDAK ada H2, harga, cookie dialog, loader, video.
- blog.html: halaman Martian Chronicles (/chronicles/). H1 "Martian Chronicles". Tombol "Search"; filter "Hot", "Recent", "Popular", "Ruby", "Rails", "JavaScript", "AI", "Open Source", "Front-End", "Back-End", "Infrastructure", "Startups", "Design", "Security", "Testing", "Productivity", "Business", "More...". Tiga artikel baris atas: "Type errors cost our coding agents under 1% of their time" — "Nov 24, 2026", "Palkan", "AI"; "Introducing AnyCable 1.6: the fastest way to run Action Cable in production" — "Nov 19, 2026"; "The case against vibe coding for your open source project" — "Nov 12, 2026". Header sama seperti homepage. TIDAK ada artikel tambahan yang dikarang.
- careers.html: H1 "Martian Careers" (tampil "MARTIAN / CAREERS"). Kutipan persis: "Currently there are no open positions." dan "Subscribe to our socials and be the first to know when we're hiring!" Tautan: "https://northbound95.example", "https://northbound95.example", "https://northbound95.example". Foto tim sebagai panel berlabel: "Northbound 95 at San Francisco event", "Osaka office of Northbound 95 on the trip to the conference". H2: "Remote", "Relocation to Portugal", "Open Source", "Open Knowledge Sharing", "Product Ownership", "Financial Transparency", "How We Work", "Other Perks". Perks: "20-26 paid vacation days per year (depending on your location)", "Parental leave (3-6 months)", "Health insurance", "English courses", "Coverage for educational courses and materials", "Reimbursements for hardware (you can choose and keep your laptop)". Footer diakhiri "Designed and developed by Northbound 95" (tanpa spasi, apa adanya).

## ATURAN
- 0 video, 0 gambar, 0 inline script. 0 <video> di HTML mentah.
- JANGAN mengarang kutipan review. Panel catatan "quote text not verified".
- JANGAN membangun H1 di luar yang tercantum (satu H1 per halaman).
- Tidak ada harga di situs ini.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound95.example — dicek terminal 28 Nov 2026, homepage 256.605 byte, CSS 4 file, total 100.342 karakter.
- Font: Martian Grotesk (sans) + Martian Mono (mono); fallback Helvetica Neue, Arial, Hiragino Sans.
- Warna token: #18000f, #f8f8f3, #1a77fc, #50b97f, #90b237, #a885ed, #e3776d, #e7defe, #d1eeda, #fddad5, #c4c4c4.
- Durasi & easing: opacity .15s ease-in (9×); color .15s ease-in; background-color .15s ease-in; all .1s ease-in; color .2s ease-in; opacity .4s ease-in-out; background-color .3s; blink 1s ease-in-out infinite; rubyTwinkle 4.2s ease-in-out infinite; slideNext/slidePrev .3s ease-in-out. Easing tersering: ease-in (41×), ease-in-out (7×), ease-out (5×), cubic-bezier(0,1,1,1) (1×).
- Keyframes: _blink_1n6pq_1, _pulse_1eo6y_346, _rubyTwinkle_3zyxq_1, _slideNext_40sm6_1, _slidePrev_40sm6_1.
- Breakpoint: width>=900px (43×), width>=1280px (31×), width<768px, width<1280px, width<900px, width<=1023px, width>=1024px, width>=768px. prefers-reduced-motion: 4 aturan media. Radius tersering: 4px (20×), 8px, 50%, 12px. Ukuran teks tersering: 15px, 12.5px, 10px, 20px, 30px, 50px, 25px. Container max-width 1600px. position:fixed 6×, sticky 1×.
- H1 di HTML mentah: hanya "Northbound 95" (logo); H1 browser "We turn ambitious developer tools into products people love." TIDAK ada di HTML mentah (di-render JS) — build mengikuti observasi browser.
- 0 <video> di HTML mentah. 0 "loader" di CSS.
- Meta description: "Northbound 95 is a developer tools consultancy that helps startups build AI agents, AI-native products, scale infrastructure, and reach product-market fit"
- Folder /tmp/evil-martians-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
