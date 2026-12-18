# PROMPT FINAL — Velora 81 (#869, SiteInspire, batch 174)

Replika 1:1 homepage Velora 81 (https://velora81.example) + 5 sub-halaman (/pricing dan /about 404 "Not Found"; /blog halaman default WordPress; /contact tanpa H1 + iframe Typeform kosong; /careers H1 "Careers" tanpa lowongan terlihat), dari laporan inspeksi visual batch 174 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Jangan pernah menulis ulang teks testimoni (hanya nama Joe and Anthony Russo yang tercatat).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora81.example — dicek terminal 28 Nov 2026, homepage 96.499 byte, CSS main.css 227.597 karakter + sbi-styles.min.css 57.305 karakter (plugin Instagram).
- Font: Barlow Condensed (headings), Lato (body); html font-size 62.5% (1rem=10px); h1 Barlow Condensed 5rem (50px), 8rem/8.4rem (80/84px) di breakpoint besar; body Lato 1.5rem (15px), background #000, color #44484b; body transition background 1s, color 1s.
- Warna token: #44484b (64), #fff (51), #f1f1f1 (48), #2a2d2f (33), #4495b4 (7), #b9f7ac (5).
- Durasi & easing: fadeIn .4s/.5s/1s/3s ease; fadeInUp 1s ease; fadeOut .4s ease; moveIn/moveOut 1s ease; partialFadeIn/Out .5s ease; showText .4s ease; transisi tersering .15s cubic-bezier(.7,.3,.49,.61) (39), opacity .5s ease-in-out (8), all .35s/.4s ease-in-out (6 masing-masing); easing tersering ease (114), ease-in-out (97), cubic-bezier(.7,.3,.49,.61) (62), ease-in (59); keyframes set animate.css lengkap + moveIn/moveOut, partialFadeIn/Out, showText, hideText; sbi keyframes fa-spin 1s/2s, sbi-sk-scaleout 1.0s ease-in-out.
- Layout & mobile: breakpoint min-width 840px (96), min-width 2000px (71), max-width 840px (18); prefers-reduced-motion 1 aturan; radius tersering 4px (11), 100% (8); font-size tersering 2rem, 1.6rem, 3rem, 1.5rem.
- H1 mentah "We are makers." cocok dengan observasi browser; 5 &lt;video&gt; mentah (browser tidak mencatat video di struktur — dicatat di §12 spec, TIDAK dibangun sebagai video); 29 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam dominan di hero/footer, konten putih, teks #44484b; heading Barlow Condensed besar; link #4495b4.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Velora 81 homepage (velora81.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Velora 81. Beautifully Made."):
- Header: brand "Velora 81" + nav Work / About / Blog / Contact / Careers.
- Hero: large plain dark-grey panel + H1 "We are makers." + intro body copy "Velora 81 is a creative studio working in motion design, VFX and live action." + note panel "Note: the hero is a large plain dark-grey panel that, at scroll position zero on first load, after the reload and on the later return, filled most of the viewport with no headline visible; the H1 and intro became visible after scrolling up following the reload, and a strip of the Superman image was visible at the bottom edge."
- H2 "Hello. Velora 81 here." + H2 "We are the creative studio that applies blockbuster thinking to brands that want to earn their place in culture and stay there."
- Featured Work: H2 "Featured Work" + items Superman / "Heroes Never Die"; Butterfly / "Ink and Paper Cuts That Move"; Netflix / "The Night Agent" / "Talk of the town." + note panel "Note: the featured-work area changes as you scroll, cycling through the Superman, Butterfly and Night Agent work, so not every featured-work heading is present in a single page-structure snapshot; all of those listed above were visible at successive scroll steps."
- Testimonial note panel only: "Note: quote text not verified — a testimonial is shown in the work area, summarised as praise for Erin Velora 81 as a collaborator, attributed to Joe and Anthony Russo, Directors. No testimonial prose is quoted here."
- H2 "We pride ourselves in our process which allows for premium work with a more fluid, realistic production." + note panel "Note: the full heading text above is truncated in the page structure; the visible form is a short statement about process and premium work."
- H2 "We work with" + client logos: Marvel Studios, Apple, Verizon, HBO Max, Jeep, Chevrolet, Lionsgate, Amazon Books, Ogilvy, and others.
- H2 "What we do" + services: Motion Design, Animation and Editorial; VFX and Finishing; Live Action Production; Branded Funded Entertainment and Conceptualization; Educational; Content; Deliverables Supported; Infrastructure.
- H2 "Are you a humble maker at heart and want to work with a like-minded team? Velora 81 is shaping the visual world with our talent, collaboration and determination… Would you like to join us?"
- H2s "Work that makes you feel.", "We love what we do.", "Our passion makes great work.", "We would love to hear from you.", "Let's make something beautiful." + words "scroll · view · play · drag · swipe · let's go".
- Footer (black): H3 "Don't be shy, say hi." + "Stay in the know", "Follow us", "Let's chat", "Pop in", "Sitemap", "Services" + hello@velora81.example, (+1) 312.492.9909, "1506 West Fulton Street, Chicago, IL 60607, USA" + "© 2026 Velora 81 Corp. All rights reserved."
- Mailing-list dialog fixed centre (NOT a cookie banner): "Want the latest Velora 81 news in your inbox? Join our mailing list!" + "Email" field + "Subscribe" + "No, thanks" + note panel "Note: this mailing-list dialog is NOT a cookie banner. It appeared part-way down the homepage over a dimmed page, was not dismissed, stayed fixed in the centre while scrolling continued to the footer (partly obscuring the page underneath), and was not present at the top after the single reload."

SUB-PAGES:
- pricing.html (title "Velora 81. .") — 404: H1 "Not Found" + "The page could not be found." + "Back to homepage" link + "Search" field + large empty black area + note panel "Note: /pricing is a 404 page with no pricing information. Below the search field is a large empty black area with no footer visible at the top view. No prices, video or iframe." No H2.
- about.html (title "Velora 81. .") — same 404 template + note panel "Note: /about is a 404 page in the same template as /pricing. Below the search field is a large empty black area with no footer visible at the top view. No video or iframe." No H2.
- blog.html (title "Velora 81. Hello world!.") — H1 "Blog" + article H2 "Hello world!" + "2 September 2020, by Miles" + summarised welcome-post text + "Leave a comment" link + large empty black area + note panel "Note: /blog is a plain default WordPress-style page, not a designed blog listing. Below the post is a large empty black area with no footer visible at the top view. No video or iframe, and no prices."
- contact.html (title "Velora 81. Contact.") — note panel "Note: this page has no H1 in the page structure." + H2 "It’s always a good time to talk." + H3 "Join us for a cuppa?" + Typeform panel "[Typeform embed panel — shown as a large empty light-grey panel with no form fields, labels or button visible; the embedded form did not render visibly.]" + H2 "Like what you’ve seen? Wanna join the makers?" + note panel "Note: the H2 "Like what you’ve seen? Wanna join the makers?" is in the page structure but was not visible in the top view." + note panel "Note: no video was seen playing, and no prices on this page." No H1.
- careers.html (title "Velora 81. Careers.") — H1 "Careers" + H2 careers invitation (same long H2 as homepage) + summarised copy "Velora 81 is a collaborative, maker-led team and invites applications." + links "See open positions" and "I’m in, I want to become a maker." + grey panel "[Grey panel — a large grey panel on the right of the top view showed no visible image or text.]" + note panel "Note: no job listings, roles or salaries were visible at the top view. No video or iframe, and no prices."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b174-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero panel abu-abu gelap, H1 tidak terlihat di scroll 0 | hero panel abu-abu gelap, H1 tidak terlihat di scroll 0; H1 terlihat setelah scroll ke atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Featured work berganti saat scroll | featured work berganti Superman/Butterfly/Night Agent antar langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Section fade/slide-in saat masuk view | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | fadeIn | .4s/.5s/1s/3s (terukur di CSS) | ease | terverifikasi |
| 5 | fadeInUp | 1s (terukur di CSS) | ease | terverifikasi |
| 6 | moveIn/moveOut | 1s (terukur di CSS) | ease | terverifikasi |
| 7 | Transisi tersering | .15s (terukur di CSS) | cubic-bezier(.7,.3,.49,.61) | terverifikasi |
| 8 | Transisi opacity | .5s (terukur di CSS) | ease-in-out | terverifikasi |
| 9 | Body transition background/color | 1s (terukur di CSS) | tidak tercatat | terverifikasi |
| 10 | Dialog mailing-list tetap fixed saat scroll | dialog tetap fixed di tengah saat scroll ke footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers).
