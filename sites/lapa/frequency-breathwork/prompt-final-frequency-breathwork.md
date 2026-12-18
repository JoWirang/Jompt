# PROMPT FINAL — Lumen Craft 73 (#755, Lapa, batch 151)

Replika 1:1 homepage Lumen Craft 73 (https://lumencraft73.example) + 5 sub-halaman, dari laporan inspeksi visual batch 151 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni/quote — kutipan founder dibangun sebagai panel "quote text not verified" berisi NAMA saja.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft73.example — dicek terminal 28 Nov 2026, homepage 101.601 byte, CSS 2 file, total 118.217 karakter (Webflow shared 116.007 + Splide 2.220).
- Font: Aime (display serif) + Neue Montreal (body).
- Warna token: #fff, #000, #ccc0a8, #dfd7c8, #2c2c2c, #fafafa.
- Durasi & easing: transition .1s / .25s / .3s / .4s / .45s; cubic-bezier(.165,.84,.44,1) (2×); spin .8s linear infinite; splide-loading 1s linear infinite.
- Breakpoint: max-width 479px / 767px / 991px; min-width 768px. Radius tersering: 100% (16×), 6px (14×), 4px (10×), 999em (4×). prefers-reduced-motion: 0 aturan.
- H1 "Find your Lumen Craft 73" TIDAK ada di HTML mentah (0× "Find your", 0× "Lumen Craft 73") — hero di-render JS; dibangun sesuai observasi browser. 3 tag <h1> di HTML mentah berisi "HEALING BEGINS WITH THE BREATH", "Session reflections", "Blog" (fragmen CMS, tidak dipakai).
- 14 <video> di HTML mentah (autoplay, loop, muted, playsinline, lazy-load) — di browser GAGAL dengan pesan "Unable to play media." (0× di HTML mentah — pesan dari browser). TIDAK dibangun sebagai video.
- Folder /tmp/frequency-breathwork-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem hangat #dfd7c8, teks #2c2c2c, aksen #ccc0a8. Font display serif Aime untuk heading, Neue Montreal untuk body. Header pill putih tembus pandang. Kartu putih radius 8px. Tombol pill radius 999em.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Lumen Craft 73 homepage (lumencraft73.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Sticky centred pill header: "Sound" control left, circular "Lumen Craft 73" logo centre, "Menu" control right. No nav links visible without opening the menu (not opened in the observation).
- Hero: labelled note panel "Video area (hero)" with the exact message "Unable to play media." and the note that multiple hero video areas displayed this message and no video was seen playing. NO &lt;video&gt; tag. H1 "Find your Lumen Craft 73"; text "Lumen Craft 73, movement, and sound woven into one daily practice — because regulation isn't a luxury, it's a way of living."; buttons "Start free trial" and "Explore sessions"; stats "4.9 App Store Rating", "200k+ Practitioners worldwide", "96% Feel calmer after one session"; link "scroll".
- "[Lumen Craft 73]" (H2) with "Lumen Craft 73, bodywork, sound and movement" and 4 items: "Lumen Craft 73" ("Feel your nervous system shift…"), "Bodywork", "Sound", "Movement".
- "This is more than just an app — it’s a whole system." (H2) with "Your breath sets the rhythm. Your body follows. Your mind quiets.", breathing pattern "4 Inhale · 7 Hold · 9 Exhale", "Your body knows how to heal — it just needs the right Lumen Craft 73.", and a note panel "Note — founder quote: Vivian McKinnon, Founder of Lumen Craft 73 — quote text not verified." NEVER write the quote text.
- "THE Lumen Craft 73 SYSTEM" (H2) with "Lumen Craft 73 brings them together in one seamless flow." and the 6 cards.
- "The nervous system is where everything starts" (H2) with "The nervous system is the operating system of your entire life.", modes "Fight or flight" ("Your body on red alert…"), "Rest and digest", "Flow state", and "Feel the shift in real time."
- "Your new ritual" (H2) with "Daily Flow" and Morning / Afternoon / Evening.
- "Try the app" (H2) with "Begin your practice" and buttons "Download on the App Store" / "Get it on Google Play".
- "Sessions built to meet you in the moment" (H2) with filters "Feelings, Goals, Duration" and the 5 session cards with duration + rating.
- "One membership. One path." (H2) with Monthly "$12/month" "Billed monthly" and Annual "$96/year" "Billed annually" "Save 33%" "$8/month", heading "All memberships include", button "Start free trial".
- "Frequently Asked Questions" (H2) with the 5 questions as &lt;details&gt;; each answer is the note "Answer was not visible during the observation; not recorded." NEVER invent answers.
- "From the blog" (H2) with the 3 articles (H3 + date 19.11.25).
- Footer: large "Lumen Craft 73" wordmark, "Lumen Craft 73 — where breath becomes home.", "BREATHE IN. BREATHE OUT.", "Breathe with us", Explore links (Sessions, Pricing, About, Blog, Contact), Support links (FAQ, Privacy Policy, Terms of Service, Cookie Policy), "Follow us: Instagram, YouTube, TikTok", "Join the Lumen Craft 73 newsletter", "2026 © Lumen Craft 73", "Privacy Policy", "Cookie Policy", "Website by Artemii Lebedev".

SUB-PAGES:
- pricing.html, careers.html — IDENTICAL 404 pages: title "Error 404 / Not Found", H1 "404", text "Oops — you’ve reached the void." / "This page doesn’t exist, but you can jump back before things get weirder.", button "Back to home". Same pill header.
- about.html — H1 "BREATH IS WHERE YOUR BODY FINDS ITS WAY BACK", text "Welcome to Lumen Craft 73 — a Lumen Craft 73 practice born from one founder’s own journey back to balance. What began as a search for calm became a system that helps you return to yourself, one breath at a time.", breathing pattern "4 Inhale · 7 Hold · 9 Exhale", note panel about the faint hero text and pending hero image. Same pill header.
- blog.html — Featured H1 "10 Benefits of transformational Lumen Craft 73 for anxiety, stress, and burnout", date "19.11.25", category "Benefits & outcomes", "Read" link, note panel about the grey-block featured image; second H1 "All Posts". Same pill header.
- contact.html — H1 "Let's talk. Breathe with us", contacts "(a) General Enquiries — hello@lumencraft73.example" and "(b) Sessions and Guidance — hello@lumencraft73.example", form heading "Breathe in, reach out" (NOT an H2), fields "First name*", "Last name*", "Email*", "Phone (optional)", "I'm interested in..." (options: "A session", "A retreat", "General enquiry", "Partnership"), "Message...", "Submit" button. No H2 on this page. Same pill header.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b151-base" exactly once in style.css. FAQ uses &lt;details&gt; with transition all .25s cubic-bezier(.165,.84,.44,1). Header pill is sticky.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill, sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Video hero | 14 <video> di HTML mentah (autoplay, loop, muted, playsinline); gagal di browser dengan pesan "Unable to play media." (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Spinner | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 5 | Tombol/hover | transition all .25s / .3s / .4s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Slider sesi (Splide) | animation splide-loading 1s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Gambar pending | gambar hero masih pending saat dilihat; gambar blog blok abu-abu (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | FAQ accordion | transition all .25s cubic-bezier(.165,.84,.44,1) ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 9 | Pola napas (4-7-9) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/2/1/1 (index/pricing/about/blog/contact/careers).
