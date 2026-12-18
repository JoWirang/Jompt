# PROMPT FINAL — Velora 988 (#895, SiteInspire, batch 179)

Replika 1:1 homepage Velora 988 (https://velora988.example) + 5 sub-halaman (/pricing, /blog, /contact, /careers 404 dengan H1 peribahasa Swedia berbeda; /about redirect ke homepage), dari laporan inspeksi visual batch 179 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Testimoni hanya nama WhatCulture.com (teks tidak dikutip). PENTING: level heading homepage TIDAK dibedakan — jangan klaim H1/H2 di homepage; TIDAK ADA footer di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora988.example — dicek terminal 28 Nov 2026, homepage 151.218 byte (HTTP 200), CSS 1 file eksternal (324.818 byte) + 28 blok &lt;style&gt; inline (7.750 karakter).
- Font: Work Sans.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: plyr-fade-in .3s ease, plyr-popup .2s ease, plyr-progress 1s linear infinite (library Plyr); transisi .15s/.2s/.3s/.35s/.4s ease, cubic-bezier(.4,0,.2,1); easing tersering ease (×35); duration classes 75/500.
- Keyframes: plyr-fade-in, plyr-popup, plyr-progress.
- Layout & mobile: breakpoint 480/640/768/1024/1280/1536px.
- H1 mentah: 0; 19 &lt;video&gt; (18 autoplay + loop + muted); 0 &lt;iframe&gt; di HTML mentah; 45 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks hitam, font "Work Sans"; section Hotel 626 merah; Menu figure dua bar hitam tebal fixed di tengah atas; celah putih selebar viewport penuh antar section; TIDAK ADA footer.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Velora 988 homepage (velora988.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT use &lt;h1&gt; or &lt;h2&gt; for any homepage heading — heading levels were not distinguished in the homepage view; use display-text paragraphs instead. Only the Swedish-proverb H1s on the four 404 pages are real &lt;h1&gt;s.

HOMEPAGE (index.html, title "Velora 988 — Velora 988"):
- Fixed Menu figure at top centre (two thick black bars) on every page; it stays in the same screen position while scrolling and obscured lines of text passing underneath it.
- Hero image panel (labelled): blue-sky image with silver 3D "Velora 988" letters (blank white with only the Menu bars visible in the screenshot taken immediately after reload, before the image appeared on the next observation).
- Headline display text (NOT a heading): "Creative projects in Storytelling and Technology since 1999." + intro "Velora 988 is an ☂ for on-going ventures. Feels Like Studio is the latest embodiment of our Design and Tech capabilities."
- Large full-viewport white blank gap + note panel that in the page structure/text only (not clearly seen in a screenshot view, falling in the gap between the intro and Feels Like) are "Need help with anything?" and "GET IN TOUCH".
- "Feels Like" (display text) + "feelslike.studio" + summarised paragraph (a multi-disciplinary design and technology studio, helping start-ups and established brands use technology to build products and services described as human, intuitive and beautiful) + labelled video panel fl-sizz-web-16-9.mp4 ("Unable to play media.", not played).
- "Shift State" (display text) + exact text "Shift State: A social network for the post-AI world. Shift State exists to capture your state of mind in the moment, and let you share it with others. It's less about doomscrolling and more about taking a moment to connect with the world around you. (Now in beta)" + link text "shiftstate.io" + labelled video panel site-mp4-state-app.mp4.
- "Suno" (display text) + summarised section (Suno AI music app, button "Suno's song about a demon meat shake"; in its screenshot/video still, Suno interface text was visible, including a prompt about making a song and a sample song about a demon meat shake) + labelled video panel suno-demo-1-crop.mp4 + note panel that the Suno section was present in the first scroll-through but absent from the page structure immediately after reload at the top, consistent with lazy loading.
- Large full-viewport white blank gap.
- "↓ Velora 988 OUTPUT ARCHIVE" (display text) + exact caption "[↑] Advertising work: Storytel: 1984, BMW: The Escape, H&M: Close the Loop, Nivea: Goodbye Cellulite, H&M: All for Children, Google: Storybuilder, Spotify: #SayItWithAPiano, and more…" + 7 labelled archive video panels (srt-1984-site-mp4.mp4, bmw-escape-site-mp4.mp4, hm-close-the-loop-site-mp4.mp4, nivea-goodbye-cellulite-site-mp4.mp4, hm-all-for-children-site-mp4.mp4, google-storybuilder-site-mp4.mp4, spotify-sayitwithapiano-site-mp4.mp4) + note that five archive thumbnails were pending at one sampling (1 decoded, 5 pending) and decoded later; no dates were shown for these items.
- "Earth Studio" (display text) + exact text "Earth Studio is an animation tool for Google Earth's geo dataset. Initiated and developed at Velora 988/Feels Like. (Acquired by Google.)" + "Try Earth Studio ↓ google.com/earth/studio/" + labelled video panels site-mp4-earth-studio.mp4 and earth-takeover-iss-previz.mp4.
- Large full-viewport white blank gap.
- Exact caption "[↑] Velora 988 branding toolkit: Stripe maker tool." + labelled video panels site-mp4-pink-diamond.mp4 and tape-01-bg.mp4 (rendered as a large mostly black rectangle).
- "Live Boutique" (display text) + summarised paragraph (a proprietary soft- and hardware platform for richer live shopping — an all-in-one film studio, asset repository and presentation tool enabling a personal shopper to conduct "enhanced" video calls with customers on common platforms such as FaceTime, Zoom and Skype; initial version developed in partnership with Teenage Engineering) + labelled video panels (Live Boutique area included a large solid green block and a dark grey gradient frame with no discernible content; site-mp4-product-showreel.mp4).
- Red "Hotel 626" section (display text) + summarised paragraph (a branded horror game for Doritos, released in 2008, presented as a hidden website; players spent a set number of nights in a haunted hotel, the game was difficult to find and to complete, it won awards, and it is no longer available) + name "WhatCulture.com" only + "quote text not verified" panel (a large red press quote attributed to WhatCulture.com appears in this section; its wording is not reproduced) + labelled YouTube iframe panel (youtube-nocookie.com/embed/Hn4jJ3G9C-4, still thumbnail of a woman holding a camera, white play triangle; not played).
- "The Wilderness Downtown" (display text) + summarised paragraph (an interactive film by Chris Milk for Arcade Fire, built in HTML5, using Google Maps and Street View to personalise the experience; the audience is asked to enter the address of the home where they grew up to become part of the film) + on-screen text "An interactive film by Chris Milk", "Featuring 'We Used To Wait'", "Built in HTML5", "Enter the address of the home where you grew up" + buttons "[ SEARCH ]" and "[ ? ]" + labelled video panels wilderness-start-screen.mov and 0001-0300.mp4 (rendered as a pale mint/blurred frame in one view and as a black frame with green/blue 3D shapes in another).
- Closing note panel: homepage 17–18 video elements plus 1 iframe, count varying with lazy loading (first load 18 videos + 1 iframe; after reload 17 videos + 1 iframe, Suno video not yet in the structure); no video observed playing or moving; large full-viewport white blank gaps between sections; NO footer (the page ends with the final large video frame and a small white margin below it, with no footer text, email, address, phone number, copyright line or footer links); NO cookie or privacy banner anywhere.
- Every video panel is labelled "Unable to play media." — every homepage video element read "Unable to play media." in the page structure; visually each showed a static still/poster frame. No video was played.

SUB-PAGES:
- pricing.html / blog.html / contact.html / careers.html (title "404 — Velora 988") — white 404 pages, identical layout: Menu figure at top centre + centred H1 (level 1, a different Swedish proverb per page) + blue oval "HOME" link + note panel that no "404" text is visible on the page itself ("404" appears only in the tab title) and there is no image, illustration, footer or other content at the top. Proverbs: /pricing — "\"Sour, said the fox about the rowan-berries.\" - (Swedish proverb)"; /blog — "\"To have a fox behind one's ear\" - (Swedish proverb)"; /contact — "\"To slide in on a shrimp sandwich.\" - (Swedish proverb)"; /careers — "\"Clear as sausage water.\" - (Swedish proverb)".
- about.html (title "Velora 988 — Velora 988") — homepage top only (Menu bars, blue-sky image with silver 3D "Velora 988" letters, headline "Creative projects in Storytelling and Technology since 1999.") + note panel that the requested URL /about redirected to https://velora988.example and showed the homepage top; the full homepage is index.html. No H1/H2 claimed here.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b179-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Plyr fade-in | .3s (terukur di CSS, plyr-fade-in) | ease (terukur di CSS) | terverifikasi |
| 2 | Plyr popup | .2s (terukur di CSS, plyr-popup) | ease (terukur di CSS) | terverifikasi |
| 3 | Plyr progress | 1s linear infinite (terukur di CSS, plyr-progress) | linear (terukur di CSS) | terverifikasi |
| 4 | Transisi opacity | .2s / .3s / .4s (terukur di CSS) | ease / ease-in-out (terukur di CSS) | terverifikasi |
| 5 | Transisi transform | .2s / .3s (terukur di CSS) | ease / ease-out (terukur di CSS) | terverifikasi |
| 6 | Transisi height / width | .35s (terukur di CSS) | cubic-bezier(.4,0,.2,1) (terukur di CSS) | terverifikasi |
| 7 | Semua video "Unable to play media." | semua video "Unable to play media." di struktur browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | 19 &lt;video&gt; di HTML mentah | 19 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 9 | 45 &lt;img&gt; di HTML mentah | 45 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;h1&gt; di HTML mentah | 0 &lt;h1&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 0/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
