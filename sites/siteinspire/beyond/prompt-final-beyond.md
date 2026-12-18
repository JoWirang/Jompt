# PROMPT FINAL — Beacon Labs 811 (#893, SiteInspire, batch 179)

Replika 1:1 homepage Beacon Labs 811 (https://beaconlabs811.example) + 5 sub-halaman (/pricing redirect ke /page-not-found 404; /about redirect ke /about-us; /blog redirect ke /insights; /contact redirect ke /contact-us; /careers load), dari laporan inspeksi visual batch 179 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Testimoni hanya 2 nama (teks tidak dikutip).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs811.example — dicek terminal 28 Nov 2026, homepage 199.419 byte (HTTP 200), CSS 4 file eksternal + 15 blok &lt;style&gt; inline (21.992 karakter), total 347.469 karakter.
- Font: ABC Oracle, Serrif Condensed, Apercu Mono Pro.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: --ease cubic-bezier(0.165,0.84,0.44,1); transisi color/background-color/border-color/transform 250ms var(--ease); width/opacity .25s cubic-bezier(0.45,0,0.55,1); opacity .3s; all .1s/.2s/.3s; spin .8s linear infinite; splide-loading 1s linear infinite; swiper-preloader-spin 1s linear infinite; horizontal-marquee / vertical-marquee var(--_speed) linear infinite (nilai --_speed tidak tercatat di CSS).
- Keyframes: horizontal-marquee, vertical-marquee, spin, splide-loading, swiper-preloader-spin.
- Layout & mobile: breakpoint 479/767/991/1440px; Webflow interactions data-w-id ×2 (JS-driven, durasi tidak ada di CSS).
- Showreel: Vimeo embed — data-vimeo-showreel, preview id 1207802013, full id 1207798441, loop=true. HTML mentah: 0 &lt;video&gt;, 1 &lt;iframe&gt; (GTM noscript saja), 48 &lt;img&gt;, 1 &lt;h1&gt;, 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan; heading serif "Serrif Condensed"; aksen oranye/merah pada "business growth" di H1; announcement bar hitam di atas.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 811 homepage (beaconlabs811.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Beacon Labs 811 | Cloud, Data & AI Specialists | Google Premier Partner"):
- Announcement bar: "NEW - Beacon Labs 811 IS GOOGLE CLOUD’S STRATEGIC CYBER SECURITY PARTNER OF THE YEAR 2026".
- Header: "Beacon Labs 811" logo + nav "Services", "Work", "Insights", "About us", "Let’s Talk".
- H1 (visible, large serif; "business growth" in orange/red): "We build the technology that powers business growth".
- Hero intro (summarised): Beacon Labs 811 builds technology for business growth. Links "Let’s Talk" and "Watch Showreel".
- Showreel video panel (labelled, paused/static, three-panel still image, central play button, "PLAY WITH SOUND" label; Vimeo showreel, preview id 1207802013, full id 1207798441, loop) + note panel that the raw HTML contains 0 &lt;video&gt; elements and the single raw &lt;iframe&gt; is the Google Tag Manager noscript frame, not a video.
- "Trusted by" + client wordmark strip: Google, Snap Inc., SEGA, dyson, HSBC, priceline, Paramount, Santander, Puma, dpd.
- H2 "The gap between the hype and the reality is where value is lost." + summarised copy (organisations struggle to turn Cloud, Data and AI investment into measurable value) + statistics "600+" (projects delivered), "15+" (years of experience), "500+" (people across 3 regions).
- Eyebrow "The future belongs to those who know what they want" + H2 "Helping organisations get real value from Cloud, Data & AI" + 5 service cards: "AI Adoption & Activation", "Cloud & Data Modernisation", "Customer Experience & Commerce", "Security", "Digital Workplace" (short taglines not recorded exactly in the report — build the names only, no invented taglines).
- Eyebrow "Why Beacon Labs 811" + H2 "We make it work" + labelled blank image panel (large image area to the left was blank pale grey at sampling) + numbered points: "01 Client-centred, engineer-led", "02 15 years of Cloud & Data expertise", "03 Google Cloud Premier Partner".
- H2 "Our impact in numbers" + "£30M saved for NHS England through AI-powered solutions", "600+ projects delivered", "20+ long-term client partnerships", "15+ years" + note panel that "£30M saved for NHS England" is a claimed saving/result, not a price.
- Eyebrow "Client testimonials" + H2 "What our clients say" + testimonial names only, each with a "quote text not verified" panel: Martin Brodbeck — Interim Group Chief Technology Officer — NHS England; Sarah Weller — Chief Financial Officer — Priceline (named in the page structure; her testimonial text was visible at a later scroll position, with her name below the visible area in that screenshot) + labelled blank black testimonial-image panel + note panel that the testimonial area changed between scroll views, from Martin Brodbeck to Sarah Weller, consistent with a testimonial carousel (interval unknown — not timed).
- Eyebrow "Case studies" + H2 "Our clients deliver results" + 6 case-study cards (no dates or categories shown): "Developing AI solutions that save people time and effort" — "£30M saved for NHS England"; "Unlocking value from data"; "Building trust and customer experience in real estate"; "Modernising data infrastructure"; "Creating the technology to change lives"; "Building smarter digital experiences" — each labelled "Read Case Study" with a labelled blank right-hand image panel (blank/pale at sampling).
- H2 "What’s blocking you?" + summarised blockers (legacy systems, fragmented data, AI that has not delivered, manual processes, security/compliance concerns, skills gaps) + "Not sure where to start?" + "Book a discovery call".
- Eyebrow "Insights" + H2 "Our Insights" + labelled blank wide image band panel + 6 insight cards (category + date exactly as shown): "What is Agentforce and How Could It Transform Your Business?" — Insights — 25 Nov 2025; "Beacon Labs 811 Achieves Google Cloud Partner of the Year for Security" — News — 23 Apr 2025; "The Role of Agentic AI in the Insurance Sector" — Insights — 17 Apr 2025; "A Guide to Enterprise AI Adoption" — Insights — 15 Apr 2025; "Digital Workplace: Empowering the Modern Workforce" — Insights — 15 Apr 2025; "Transforming Employee Experience with Digital Workplace Technologies" — Insights — 14 Apr 2025 + note panel that the insights area is a carousel (indicator "01 / 06" with previous/next arrows) and its cards were in a different position in a later view (interval not measured).
- Eyebrow "Ready when you are" + H2 "Let’s build what’s next" + links "Talk to us", "Explore our work", "View open roles".
- Cookie banner (fixed at the bottom, never dismissed): heading "Our website uses cookies" + body "We use cookies to provide an optimised site experience. By accepting, you agree to our cookie policy, and you can update your preferences any time." + buttons "Accept all", "Accept necessary", "Manage preferences" + note panel that it was present on the homepage and on the sub-page tops (not visible in the single /about top screenshot, but present in the page structure and reappearing on the other pages).
- Footer: large "Beacon Labs 811" wordmark + 3 link columns — "Services" (AI Adoption & Activation, Cloud & Data Modernisation, Customer Experience & Commerce, Security, Digital Workplace), "About us" (Who we are, Locations, Newsroom, Careers), "Policies" (Privacy policy, Terms & conditions, Anti-slavery statement, Carbon reduction plan, Environmental plan, Cookie policy, Cookie preferences) + "© 2026 Beacon Labs 811. All rights reserved." + note panel that no email address, postal address or telephone number was visible in the footer and the final copyright line was partly obscured by the undismissed cookie banner.

SUB-PAGES:
- pricing.html (title "Not Found | Beacon Labs 811") — 404: normal header + announcement bar + centred large serif H3 "Page Not Found" (NO H1 on this page) + text that the page could not be found and to go back to the home page + "Back to homepage" button + note panel that the requested URL /pricing redirected to /page-not-found and no 404 illustration was shown + cookie banner + footer.
- about.html (title "About us | Beacon Labs 811") — H1 "About us" (large serif, left-aligned) + intro "We turn Cloud, Data & AI into value you can measure." + copy beginning "At Beacon Labs 811, we build technology that helps organisations grow…" + labelled blank pale hero-image panel + note panel that the requested URL /about redirected to /about-us and only the top was read + footer (no cookie banner in the single top screenshot — banner present in page structure; build the footer without the banner on this page, with the note).
- blog.html (title "Insights | Beacon Labs 811") — H1 "Our Insights" + featured article "How AI Agent Management Creates Value with People in the Loop" — 11 Nov 2025 + labelled night-time building photograph panel + filter tabs "All", "Insights", "News", "Events", "Tech Talks" + "View All Insights" link + note panel that the requested URL /blog redirected to /insights and only the top was read + cookie banner + footer.
- contact.html (title "Contact us | Beacon Labs 811") — NO H1; top heading H2 "Let’s talk" + intro "Get in touch with the Beacon Labs 811 team" + contact form with fields for name, work email, company, phone number, "What would you like to discuss?" and message + "Submit" button + note panel that the requested URL /contact redirected to /contact-us and no email address, postal address or phone number was visible at the top + cookie banner + footer.
- careers.html (title "Careers | Beacon Labs 811") — H1 "Build what’s next" (large serif) + intro "Join a passionate group of problem-solvers, from engineers building the future of cloud platforms to designers creating AI-powered customer experiences people want to use." + labelled blank "Beacon Labs 811 Careers" iframe panel (blank/pale at the top view, no job content visible; page structure below the top says "Loading jobs…") + note panel that only the top was read and no redirect was observed + cookie banner + footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b179-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi umum (250ms) | 250ms (terukur di CSS) | cubic-bezier(0.165,0.84,0.44,1) (terukur di CSS, --ease) | terverifikasi |
| 2 | Marquee horizontal / vertikal | var(--_speed) linear infinite (terukur di CSS; nilai --_speed tidak tercatat) | linear (terukur di CSS) | terverifikasi |
| 3 | Spin loader | .8s linear infinite (terukur di CSS, spin) | linear (terukur di CSS) | terverifikasi |
| 4 | Splide loading | 1s linear infinite (terukur di CSS, splide-loading) | linear (terukur di CSS) | terverifikasi |
| 5 | Swiper preloader spin | 1s linear infinite (terukur di CSS, swiper-preloader-spin) | linear (terukur di CSS) | terverifikasi |
| 6 | Transisi width / opacity | .25s (terukur di CSS) | cubic-bezier(0.45,0,0.55,1) (terukur di CSS) | terverifikasi |
| 7 | Scroll-reveal fade-in | fade-in saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Testimonial carousel (Brodbeck → Weller) | carousel, interval tidak diketahui (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Insights carousel ("01 / 06") | carousel, interval tidak diketahui (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13. H1 counts: 1/0/1/1/0/1 (index/pricing/about/blog/contact/careers).
