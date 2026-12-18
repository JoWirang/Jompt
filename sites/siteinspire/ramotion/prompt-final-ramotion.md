# PROMPT FINAL — Meridian Studio 59 (#878, SiteInspire, batch 176)

Replika 1:1 homepage Meridian Studio 59 (https://meridianstudio59.example) + 5 sub-halaman (/pricing 404; /about H1 "About"; /blog H1 "Blog"; /contact H1 "Contact us"; /careers H1 "Careers"), dari laporan inspeksi visual batch 176 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Testimoni NAMA SAJA (Brian Beaver, Edu Carneiro, Dmitry K.) — isi kutipan TIDAK dibangun. Tidak ada harga di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio59.example — dicek terminal 28 Nov 2026, homepage 70.691 byte; CSS 1 file 181.795 karakter.
- Font: Graphik Web, IBM Plex Mono; warna #262626, #fff, #f2f2f2, #fafafa, #bdbdbd, #5e5e5e, #2f77eb, #0049ca.
- Durasi & easing: fadeInUp .7s/.8s ease; fadeInLeft .5s ease; popupIn .3s ease; scaleInOut .5s ease; slideInUp .6s ease; videoBtn .5s; dash 1.5s ease-in-out infinite; rotate 2s linear infinite; transisi .15s cubic-bezier(0,0,.58,1), .3s, .1s ease-out, .3s ease-in-out; easing tersering ease (47), ease-out (32), ease-in-out (22).
- Layout & mobile: breakpoint max-width 1024/767/1600px; min-width 768/1024/1280/1600px; radius 12px/8px/50%/20px; H1 92px desktop, 68px, 48px mobile, line-height 1.1, weight 600, letter-spacing -.2rem; container max-width 1312px.
- H1 mentah: 1 ("Product & brand design agency"); 22 &lt;video&gt; mentah vs 8 di observasi homepage (dicatat di §12, TIDAK dibangun sebagai video); 1 &lt;iframe&gt; mentah (GTM — tracking); 48 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks #262626; font Graphik Web; tombol pill hitam "Let's talk →"; logo grid klien abu-abu sangat pudar.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 59 homepage (meridianstudio59.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Digital Product Firm - Design Agency | Meridian Studio 59"):
- Header: logo "Meridian Studio 59" + nav "Work", "Programs ▾", "About", "Blog", "Contact →".
- Hero: H1 "Product & brand design agency" + summary paragraph + black pill button "Let's talk →" + note panel about the large expanse of plain white space below the H1/sub-copy before the button.
- H2 "For companies with tech leverage" + summary paragraph + logo grid of the 29 client names + note panel that the logos render in very faint light grey (Mozilla darker on hover) + two "All works" links.
- H2 "At the intersection of product and brand" + summary paragraph + Venn diagram labels "Brand", "Product", "Mastery", "Area" + service links and scattered terms from the report + 4 service groups (Branding; Product design; Web design; Motion design) with their exact item lists + links "Learn more" and "Our Process".
- Featured work: 8 cards in order (Upstream, Rizzle, Firefox, Clearbit, Turo, Island, Puzzle, Holidu) with their exact tags; each card has a video panel labelled "Video panel — this card has a video element in the page structure, reported as 'Unable to play media.' [disabled]; it appears as a static poster image. Nothing was played. The video is NOT built as a video element."
- H2 "What our partners say" + link "Reviews" + "1/11" + buttons "Previous Testimonial" and "Next Testimonial" + quote panel with H3 "Brian Beaver" + "VP of Design at Turo" + note panel "Note: quote text not verified — only the testimonial name and role were recorded; the quote text is not built."
- Newsletter: H4 "Sign up for our newsletter" + "Insights, case studies, and updates from the expert teams at Meridian Studio 59." + "Subscribe" button.
- Footer: Social / Company / Learn / Locations / Get in touch columns + bottom bar "© 2026 Meridian Studio 59 Inc. All rights reserved", "hello@meridianstudio59.example", "Sitemap", "Privacy Policy", "Terms of Use", "Cookie Policy", "Trust Portal" + "Meridian Studio 59" wordmark link.

SUB-PAGES:
- pricing.html (title "This page not found, please see our works below.") — 404. H1 "This page not found, please see our works below." + H2 "Check out our work instead ☟" + note panel "Note: in the screenshot the wording reads 'Check out our work instead', with a pointing-hand icon below it." + case-study grid (Firefox, Salesforce, Clearbit, Turo, Netflix, Citrix, Descript, Stripe, Puzzle, Island, Truebill, Oppo, Quantexa, Rizzle, Ready, Holidu, Upstream, Okta, Volusion, Adobe, Mozilla Labs, Filecoin, Kyber Network, NBCUniversal, Opera, Xero and many more) + video panel for the 55 video elements ("Unable to play media." [disabled]) + newsletter + footer.
- about.html (title "About Meridian Studio 59 - Capabilities, Values, Leadership") — H1 "About" + summary paragraph + stats "Team experts — 70", "In the industry since — 2009", "Projects completed — 350+" + H2 "Our values" + values list + H2 "Capabilities" + 4 capabilities + H2 "Leadership" + 3 leaders with roles + exits figures paragraph + note panel that "$6 billion" and "$1 billion" are client exit/fundraising statistics, not prices + H2 "Clients", "Startups", "Small and midsize businesses", "Enterprises" + quote panel H3 "Edu Carneiro" + "Head of Web Marketing, Brand & SEO at Redis" + "Testimonial carousel 1/4" + note panel "Note: quote text not verified — only the testimonial name and role were recorded; the quote text is not built."
- blog.html (title "Meridian Studio 59 Blog | Branding, Web Design & UX Design Insights") — H1 "Blog" + sub-heading "A blog about web design, UI/UX design, branding and app development" + category pills (All Posts selected, Branding, UI/UX Design, Web Design, Design System, Brand Strategy, Brand Identity, Rebranding) + 4 articles with exact titles, categories, dates and read times + note panel about article cover images present in the structure but not visible at the top + "Pagination runs to page 43." + H2s "Branding", "Startups", "Web Design", "Web App Development", "UI/UX Design", "Design systems & Product UI", "New Articles", "Tools", "Fundamentals".
- contact.html (title "Contact: Become Our Client, Careers, Press Inquiries, Agency") — H1 "Contact us" + summary paragraph + email "hello@meridianstudio59.example" (copy icon) + divider "or" + H3 "Or fill out the form:" + form (Full name, hello@meridianstudio59.example placeholders, further required fields below the top viewport, disabled "Let's talk" submit button) + note panel about the disabled submit button + Privacy Policy note + links "Press Inquiries" and "Join Meridian Studio 59" + H2 "Our offices" + 3 office addresses with phone numbers. NO H2s other than "Our offices".
- careers.html (title "Careers & Open Jobs | Meridian Studio 59 Agency") — H1 "Careers" + intro paragraph quoted in full ("Join a team of bold thinkers and creative innovators shaping the future of design. At our agency, your ideas drive impact, your growth is our priority, and your work helps global brands inspire millions.") + "Let's talk →" button + H2 "Current openings" + summary paragraph + 10 roles each with an "Apply" link + note panel about the first role (contract, project-based, fully remote) + H2 "About Meridian Studio 59" + stats "15+", "70+", "500+", "5 years" + H2 "For companies with tech leverage", "Something about our work", "Our values" + H2 "What our people say" + quote panel H3 "Dmitry K." + "Visual Designer" + "Testimonial carousel 1/5" + note panel "Note: quote text not verified — only the testimonial name and role were recorded; the quote text is not built." + note panel "Note: no salaries were shown in the structure."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b176-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | fadeInUp | .7s/.8s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 2 | fadeInLeft | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 3 | popupIn | .3s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 4 | scaleInOut | .5s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 5 | slideInUp | .6s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 6 | videoBtn | .5s (terukur di CSS) | tidak tercatat (easing tidak tercatat di CSS) | terverifikasi |
| 7 | dash (spinner) | 1.5s (terukur di CSS) | ease-in-out infinite (terukur di CSS) | terverifikasi |
| 8 | rotate | 2s (terukur di CSS) | linear infinite (terukur di CSS) | terverifikasi |
| 9 | Transisi umum | .15s/.3s (terukur di CSS) | cubic-bezier(0,0,.58,1) (terukur di CSS) | terverifikasi |
| 10 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 18. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
