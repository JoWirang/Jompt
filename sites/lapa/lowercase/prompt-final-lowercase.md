# PROMPT FINAL — Lowercase (#728, Lapa, batch 146)

Replika 1:1 situs Lowercase (https://beaconlabs34.example) — homepage + 5 sub-halaman (4× 404 polos, /careers halaman nyata). Tulis SEMUA copy dari spesifikasi `spesifikasi-lowercase.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header sticky: logo "lowercase" serif biru (#1A62ED); nav "Careers,", "Deck," (dengan koma); tombol "Book a call" latar biru.
- Hero: H2 "THE TECHNICAL DESIGN STUDIO"; H1 "we make brands and websites for technology companies"; "you might know us as:" / "the ones behind some of the internet's favourite sites." / "what we do for technology companies, we do better than anyone else."; link "Our Work" dan "Book a call"; catatan thumbnail blur.
- Work (TIDAK ADA H2 seksi): 9 proyek — Build Club Accelerator (Website, Brand), Redactive (Website, Brand, Product), Alta (Product), BookClub (Website, Brand), SimConverse, Build Club, Million, Superpower, Krazam.
- Services: H2 "we only do what we’re best at". DESIGN: visual brand identity, website design, social assets, motion design. DEVELOPMENT: full-service websites, design engineering, animations + motion, one-off marketing pages.
- Testimonials: heading "kind words from the best in the game."; 11 nama saja (aiden bai @ million, hannah ahn @ superpower, ben burke @ krazam, aiden roberts @ simconverse, annie liao @ build club, sam zheng @ curiousthing, alex valente @ redactive, dan farahani @ bookclub, jenny wang @ alta, shiva kilaru @ krazam, luke langford @ userflux) + panel catatan "quote text not verified". JANGAN bangun teks kutipan.
- Principles: H2 "hills we'll die on"; 9 item bernomor sesuai spesifikasi; supporting copy TIDAK dibangun verbatim (hanya panel catatan).
- Closing CTA: heading "now that you know our vibes"; "so if our approach resonates with you, we should talk."; link "book a call", "get your free deck", "tell us about your project", "view all work", "view all services".
- Footer: marquee "book a call" berulang; link "careers", "deck", "services". TIDAK ADA copyright line.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html: 404 polos identik. Judul tab tetap "lowercase - the technical design studio". Teks: "404" dan "This page could not be found." TIDAK ADA header, footer, H1, H2, tombol, atau harga.
- careers.html: header seperti homepage; eyebrow "FOR THE PLAYFUL AND CURIOUS"; H1 "we look for people who take every opportunity to create something better than their last."; job "BRAND/WEB DESIGNER sydney (or remote with timezone overlaps)" dan "CREATIVE DEVELOPER sydney (or remote with timezone overlaps)"; H3 "we aim to be the best, not the biggest. so when it comes to hiring we select carefully. you’ll find yourself at home if you..."; H3 "OBSESS OVER THE DETAILS", "EXPERIMENT, PLAY", "SEEK DISCOMFORT", "LIVE, LOVE, AND HEHE". TIDAK ADA H2 di atas.

## ATURAN
- 0 video, 0 gambar, 0 inline script.
- JANGAN PERNAH membangun <h1> di halaman 404 (tidak punya H1 live).
- JANGAN mengarang teks testimoni atau supporting copy prinsip. Panel catatan bila perlu.
- TIDAK ADA cookie dialog, loader, video, atau harga — jangan bangun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Header (sticky) | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 2 | Marquee footer "book a call" | 60s linear infinite (footer-marquee-forward/backward di CSS) | linear | terverifikasi |
| 3 | Heart pulse | 1s var(--ease-out-quad) infinite (heart-pulse di CSS) | ease-out-quad | terverifikasi |
| 4 | Pulse | 2s cubic-bezier(.4,0,.6,1) infinite (pulse di CSS) | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 5 | Hover / transisi | transition-duration .15s (5×), .2s (2×), .3s (1×) di CSS; duration classes 150/200/300ms | ease-out (11×) tersering | terverifikasi |
| 6 | Thumbnail proyek (blur) | tidak tercatat (46 gambar pending saat load pertama; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 7 | Testimoni | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |
| 9 | Video | 0 <video> di HTML mentah; tidak ada video teramati | tidak tercatat | tidak terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs34.example — dicek terminal 28 Nov 2026, homepage 399.708 byte, CSS 1 file, total 44.411 karakter.
- Font: Editorial Old + Mondwest + Neue Montreal + Neue Montreal Mono.
- Warna token: #1A62ED (biru, 5×), #ef4444 (merah, 3×), #f1f1f1, #AAC5F9, #80abff, #e1e1e1.
- Durasi & easing: duration classes 200ms (4×), 150ms (2×), 300ms (2×); transition-duration .15s (5×), .2s (2×), .3s (1×). Animasi: footer-marquee-backward/forward 60s linear infinite; heart-pulse 1s var(--ease-out-quad) infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; enter/exit. Easing tersering: ease-out (11×), ease-in (6×), ease-in-out (6×), plus cubic-bezier (.4,0,.6,1), (0.55,0.085,0.68,0.53), (0.55,0.055,0.675,0.19), (0.895,0.03,0.685,0.22), (0.755,0.05,0.855,0.06), (0.95,0.05,0.795,0.035), (0.6,0.04,0.98,0.335), (0.25,0.46,0.45,0.94), (0.215,0.61,0.355,1), (0.165,0.84,0.44,1), (0.23,1,0.32,1), (0.19,1,0.22,1), (0.075,0.82,0.165,1), (0.455,0.03,0.515,0.955), (0.645,0.045,0.355,1), (0.77,0,0.175,1), (0.86,0,0.07,1).
- Keyframes: enter, exit, footer-marquee-backward, footer-marquee-forward, heart-pulse, pulse.
- Layout & mobile: container max-w-[520px]; grid 1 kolom HP / md:2 / 6 kolom; breakpoint 640 / 768 / 1024 / 1280 / 1536 px (plus 1440, 1836); radius tersering 8px, 9999px, 6px, 2px; ukuran teks tersering 12px, 1.125rem, 1.3125rem, 2.25rem, 16px, 27px, 21px, 36px, 47px, 48px. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: ADA (1×): "we make brands and websites for technology companies".
- 0 <video> di HTML mentah; 0 "loader" di HTML mentah; 0 "cookie" di HTML mentah.
- Meta description: "lowercase is the technical design studio. we build distinctive brands and impossible websites."
- Folder /tmp/lowercase-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
