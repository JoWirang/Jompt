# PROMPT FINAL — Velora 53 (#824, Lapa, batch 165)

Replika 1:1 homepage Velora 53 (https://velora53.example) + 5 sub-halaman (/about live dengan 9 H1 kolase; /pricing, /blog, /contact, /careers 404 Framer identik "Page not found"), dari laporan inspeksi visual batch 165 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Hero copy BUKAN H1/H2 — bangun sebagai display text. JANGAN membangun &lt;video&gt; (0 &lt;video&gt; di HTML mentah). JANGAN menulis ulang teks testimoni (nama saja).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora53.example — dicek terminal 28 Nov 2026, homepage 560.607 byte, TIDAK ADA file CSS eksternal; 13 blok &lt;style&gt; inline Framer (269.103 karakter).
- Font: "Inter", "Inter Display", "DM Sans", "Figtree", "Instrument Serif".
- Warna token: putih; teks gelap (token hex tidak diekstrak spesifik).
- Durasi & easing: TIDAK ADA — 0 @velora53, 0 animation shorthands, 0 transitions, 0 "duration" di CSS inline. Semua durasi §8A "tidak tercatat" kecuali state loading yang terverifikasi observasi.
- Layout & mobile: breakpoint 809/810/1199/1439/1440; radius 24px, 20px; ukuran teks 14px, 16px, 18px, 20px, 12px, 64px, 48px, 32px, 24px, 100px; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 12 (4 judul proyek × 3 ulangan markup Framer) — browser 4 unik; build memakai 4 H1 unik. 0 &lt;video&gt;; 0 iframe; 43 &lt;img&gt;; 0 "cookie"; 0 "loader"; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, teks gelap, area dotted; aksen tidak tercatat spesifik. Font Inter untuk teks, Inter Display untuk display.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Velora 53 homepage (velora53.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Velora 53"; links "Work", "About", "Resume"; button "Let's Connect"; button "Menu".
- Hero: display text (NOT H1/H2) "Complex systems, made obvious" and "Designing until it clicks." — with a toggle-style control beside the second line. Intro summary: "Velora 53 is a product designer focused on turning complex B2B and fintech systems into clear, usable experiences."
- Stats: "5+ yrs experience", "40+ projects shipped", "10+ teams collaborated with", "250+ Mn users reached".
- Logo strip headed "Trusted by product teams at": "TikTok", "Ciklum", "UMD", "Pine Labs", "CubikTech", "Searce".
- Latest work (H2 "Latest work."): section label "Why this portfolio?"; 4 project cards, each with its H1 + label + "View case study" button: H1 "AI Low-Code Platform" — "Enterprise AI • B2B SaaS"; H1 "DotSpot" — "AI Tool • Chrome Extension"; H1 "Flex'd" — "Fintech • Mobile App"; H1 "Chase" — "Fintech • Desktop Experience". Note panel: "In the 'Flex'd' card a purple rectangle on the left of the phone mock-up was blank while an image was reported pending (220 × 475 px)."
- About me. (H2 "About me."): summary "Velora 53 describes starting in computer science, moving into UX/HCI, and working across fintech, AI and B2B products; a photo collage accompanies it." H2 "Product Designer who contributed to products used by 250+ million people".
- Testimonials (H2 "What others said."): five cards — "Shengfan He" — TikTok; "Rishi Nayak" — Ciklum; "Prathmesh Singh" — Ciklum; "Saket Kumar" — Pine Labs; "Nilesh Aggarwal" — CubikTech — each with a note panel "quote text not verified". Carousel with previous/next arrow buttons (5 pages).
- Footer: "Let's connect and create something people remember.", "Let's talk", email "hello@velora53.example", links "LinkedIn", "X", "Instagram", "Read.cv", "Home", "Work", "About", "Resume", a live local-time display showing "1:21:44 PM" (static value + note panel "Live local-time display; the time changed between views."), a large "Velora 53." wordmark, and a labelled panel "Small image reading 'THANK YOU VERY MUCH!'".
- Note panel: "One early scroll step showed a largely blank white dotted area below the hero/logos before content revealed on further scrolling."

SUB-PAGES:
- pricing.html — 404 Framer. Title "Page Not Found | Framer". H1 "Page not found"; no H2s. Copy/button: "This page doesn’t exist or has moved." and "Back to home". No prices, no cookie banner, no video/iframe, no images.
- about.html — Title "Velora 53". 9 H1s (unique text, each repeated in the page's draggable collage markup): "Design philosophy I live by;"; "I sketch when I need to slow down."; "I have a bucket list of places I wanna travel to."; "To reset creatively, I experiment in the kitchen too often."; "Outside work, I enjoy puzzles, painting, working out, and socializing."; "I was always creative, but chose Computer Science early on."; "In college, I realized I loved solving problems visually. That’s when I discovered UX and never looked back."; "Hi, I'm Velora 53, a product designer from Goa, India, now based in the USA."; "I started in Computer Science and later pursued a master's in Human–Computer Interaction at UMD." No H2s at the top. Scattered photo/note collage with a "Scroll/Drag to Explore" prompt; header links "Work", "About", "Resume", "Let's Connect" button. Note panel: "At sampling, 8 images decoded and 16 pending (duplicate entries for the collage images), 0 unavailable; the collage images were nevertheless visible in the screenshot."
- blog.html — 404 Framer, identical to pricing.html.
- contact.html — 404 Framer, identical to pricing.html.
- careers.html — 404 Framer, identical to pricing.html.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b165-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero toggle line | toggle line di hero (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Sticky/stacking project cards | kartu proyek sticky/stacking, tumpang tindih saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Testimonial carousel (5 pages) | carousel 5 halaman dengan arrow prev/next (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Footer clock | jam footer berubah antar tampilan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Blank white dotted area | area putih dotted kosong di bawah hero/logo pada langkah scroll awal, konten muncul kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Flex'd pending image | gambar pending 220×475 di kartu Flex'd, persegi ungu kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Image sampling transient | sampling melaporkan 1 pending (705×409), 4 unavailable (kolase about), 1 pending + 1 unavailable (1.324×353) di footer; sebagian besar gambar decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | /about collage loading | 8 decoded, 16 pending (entri duplikat) di /about; gambar kolase tetap terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | No CSS durations | tidak ada CSS eksternal; 13 blok <style> inline Framer (269.103 karakter); 0 keyframes, 0 animation, 0 transition, 0 "duration" di CSS | tidak tercatat | terverifikasi |
| 10 | H1 raw repeats | 12 <h1> di HTML mentah (4 judul proyek × 3 ulangan markup Framer); browser 4 unik | tidak tercatat | terverifikasi |

§8A counts: 10 baris (6V/4B/0X); sel Durasi/Easing terisi: 5. H1 counts: 4/1/9/1/1/1 (index/pricing/about/blog/contact/careers).
