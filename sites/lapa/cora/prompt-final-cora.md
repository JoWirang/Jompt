# PROMPT FINAL — Vespera 88 (#826, Lapa, batch 166)

Replika 1:1 homepage Vespera 88 (https://vespera88.example) + 5 sub-halaman (/pricing redirect ke sign-in wall; /about kosong kecuali H1; /blog, /contact, /careers 404), dari laporan inspeksi visual batch 166 dan nilai CSS terukur inspeksi terminal. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (1 &lt;video&gt; di HTML mentah, tidak terlihat di browser — hero adalah animasi scroll bergambar).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera88.example — dicek terminal 28 Nov 2026, homepage 209.650 byte, 3 file CSS, total 56.965 karakter.
- Font: Signifier (display) + Switzer (teks), via --font-switzer / --next-font-signifier.
- Warna token: biru primer #117bc8; latar pucat #f5f8fe; biru gelap #062e6f; abu #7d7d7d; border #d6d6d6 / #ebebeb.
- Durasi & easing: duration-150 (1×), duration-300 (1×); transition-duration 1ms, .15s, .3s; transition height .6s var(--ease-out-expo); transition transform .75s cubic-bezier(.16,1,.3,1); easing tersering ease (10×), ease-out (8×), ease-in (6×), ease-in-out (6×); cubic-bezier(.19,1,.22,1) 2×, cubic-bezier(.4,0,0,1) 2×; var --ease-gleasing cubic-bezier(.4,0,0,1), --ease-in-circ cubic-bezier(.6,.04,.98,.335). Keyframes: tidak ada. Tanpa animation shorthands.
- Layout & mobile: container max-w 1440px; breakpoint 800px (width>=800px 31×); radius 4px, 6px, 8px, 12px; H1 64px di CSS; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 — "Give Vespera 88 your inbox. Take back your life." (class "h1 text-balance text-center"), konsisten dengan observasi browser. 1 &lt;video&gt; di HTML mentah; 273 &lt;img&gt;; 0 iframe; 0 "USD"; 0 "loader"; 0 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, latar pucat #f5f8fe di hero; teks gelap #1c1917; aksen biru #117bc8. Font Signifier untuk display, Switzer untuk teks.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 88 homepage (vespera88.example) plus 5 sub-pages, from the inspection report. English copy as observed.

HOMEPAGE (index.html):
- Header (sticky): logo "Vespera 88"; links "Log in", "Start free trial".
- Hero: H1 "Give Vespera 88 your inbox. Take back your life." Subhead "Your AI chief of staff for email." Note panel: "On first load, 4 images were pending (logo, hero image and two wide testimonial strips) and a large pale-blue blank area appeared below the hero heading; the images decoded after scrolling."
- Scroll story (H2s "Vespera 88 screens your email", "Vespera 88 drafts replies", "Vespera 88's Brief", "Vespera 88's Brief has"): labelled panel "Scroll story: Vespera 88 screens email, drafts replies and produces a daily brief." Note panel: "The hero is an illustrated scroll-driven animation — an envelope opening in a blue sky with clouds and birds, email cards fanning out, the envelope descending over a golden hilly landscape, then the 'Today's Brief' card appearing. No video is built."
- "Meet Vespera 88": summary "Vespera 88 is described as an AI chief of staff for email: it screens email, drafts replies and produces a daily brief, and it learns from email, calendar and other connected sources."
- "Your inbox is yours again"; "Vespera 88 in the wild": names Katie Parrott, Sarthak, Kevin O'Leary, Matt Galligan, Alex Berman. Note panel: "Testimonial quote text not verified — only the names above were recorded; two horizontal first-name testimonial strips also run under the hero."
- "Vespera 88 learns and remembers": "Vespera 88 learns from email, calendar and other connected sources." "Vespera 88 is private and secure": "Data is described as private, with no training on personal data and no selling of data."
- Pricing (H2 "Pricing"): toggle "Yearly - Save 20%" / "Monthly"; Professional "$20/month", "Billed annually: $240"; Unlimited "$39/month", "Billed annually: $470", "Everything in Basic" + note "The Unlimited copy says 'Everything in Basic', although the lower tier is named Professional."; "Every bundle is $20/month"; "7-day free trial — Get started today for free".
- FAQ (H2 "What people are asking"): "What is Vespera 88?" — "Vespera 88 is described as an AI chief of staff for email."; "What does Vespera 88 cost?" — "Cost is given as $20 a month."; "Does Vespera 88 offer a free trial?" — "Yes, Vespera 88 offers a 7-day free trial."; "How does Vespera 88 learn about me?" — "It learns from email, calendar and other connected sources."; "Is my data private?" — "Data is described as private, with no training on personal data and no selling of data."; "Is Vespera 88 for me?" — "Answer not recorded."
- CTA (H2 "Free Yourself from Email"): button "Get started today for free".
- Footer: "Privacy", "Terms", "Log In", "MADE BY EVERY".

SUB-PAGES:
- pricing.html (sign-in wall): title "Vespera 88". H1 "Welcome back". Notice "You need to sign in or sign up before continuing." Fields "Email", "Password", "Forgot your password?", "Sign in", "Sign up", "Continue with Google". Footer "© 2026 Every Media, Inc." Note panel: "The requested /pricing URL redirects to this sign-in page (/users/sign_in). No pricing content was visible here; the only pricing seen is on the homepage."
- about.html: empty title. H1 "About Us". Note panel: "The rest of this page was blank white, with no navigation, body copy, images or footer visible. 0 images decoded/pending."
- blog.html, contact.html, careers.html (identical 404): title "Vespera 88". NO H1. Text "404"; "Sorry, the page you are looking for could not be found."; "GO HOME"; footer "© 2026 Every Media, Inc.", "Privacy Policy", "Terms of Service".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b166-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Animasi scroll amplop (hero) | scroll-linked (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Strip testimonial bergerak horizontal | bergerak horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Section fade/slide saat scroll | fade/slide saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Duration-150 (CSS) | duration-150 (150ms) ada di CSS | tidak tercatat | terverifikasi |
| 5 | Transition-duration (CSS) | transition-duration .15s/.3s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Transition height/transform (CSS) | transition height .6s dan transform .75s ada di CSS | var(--ease-out-expo) cubic-bezier(.19,1,.22,1) / cubic-bezier(.16,1,.3,1) | terverifikasi |
| 7 | Easing tersering (CSS) | tidak tercatat | ease (10×), ease-out (8×), cubic-bezier(.19,1,.22,1) (2×) | terverifikasi |
| 8 | Header sticky | header position:sticky (terverifikasi observasi; class .sticky ada di CSS) | tidak tercatat | terverifikasi |
| 9 | Video di HTML mentah | 1 <video> di HTML mentah; tidak terlihat di browser — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 10 | Gambar pending saat load pertama | 4 gambar pending saat load pertama, ter-decode setelah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/1/1/0/0/0 (index/pricing/about/blog/contact/careers).
