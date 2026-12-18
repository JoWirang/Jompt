# PROMPT FINAL — Vespera 74 (#795, Lapa, batch 159)

Replika 1:1 homepage Vespera 74 (https://vespera74.example) + 5 sub-halaman, dari laporan inspeksi visual batch 159 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Homepage TIDAK ADA H1 dan TIDAK ADA H2 — JANGAN bangun H1/H2 di homepage.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera74.example — dicek terminal 28 Nov 2026, homepage 46.089 byte, CSS 1 file (118.838 karakter).
- Animasi: spin .8s linear infinite (satu-satunya keyframe). Transisi: all .3s; background-color .1s; color .1s. Easing: linear saja (6×).
- Font: Portonovo Book, Portonovo Book Italic. Breakpoint: 991 / 767 / 479 + min-width 1280 / 1440 / 1920.
- 9 &lt;video&gt; di HTML mentah (autoplay, loop, muted 9/9, playsinline 9/9, poster) — TIDAK ADA video teramati di browser (browser melihat gambar proyek yang masih). 0 H1, 0 elemen loader, 0 "spinner", 0 "cookie", 0 "USD", 0 &lt;iframe&gt; di HTML mentah.
- Folder cek sudah dihapus setelah selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih bersih, tipe Portonovo Book, tata letak satu kolom lebar dengan kartu proyek besar sebagai panel berlabel. TIDAK ADA H1/H2 di homepage — headline adalah teks biasa.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 74 homepage (vespera74.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. NO H1 and NO H2 on the homepage.

HOMEPAGE (index.html):
- Nav links: "Work", "Studio", "Collaborate".
- Headline (plain text, NOT an H1 or H2): "A creative studio crafting immersive realities at the intersection of art, play, and storytelling."
- Projects (3 cards as labelled panels, NOT images):
  - "Spectrum" — playable art installation of floating spheres. Button "Explore Spectrum →".
  - "OPERATOR" — spatial music production tool, first app for Apple Vision Pro. Button "Explore OPERATOR →".
  - "Sensing Interfaces" — connecting through touch with something not present in the physical world. Button "Explore Sensing Interfaces →".
- Button "View all projects →".
- Studio section: "A studio for the new senses" (plain text) with categories: "Immersive experiences (2)", "Interactive art (3)", "Interactive sound (4)", "Spatial apps (5)". Button "Meet The Studio →".
- "Latest News" (plain text) with intro to "Studio Vespera 74".
- "Get in Touch" (plain text) — "Let's build something wonderful together".
- Footer: "Vespera 74", "hello@vespera74.example", "X", "INSTAGRAM", "LINKEDIN", "©2026 Vespera 74", link "Back To Top ↑".
- Note panel: "0 decoded / 0 pending / 0 unavailable images were recorded on every view, although images visibly rendered (not plain HTML images). 9 <video> elements exist in the raw HTML (autoplay, loop, muted, playsinline, poster) but no video was observed in the browser, so no video is built."
- NO prices, NO cookie dialog, NO video, NO iframe.

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — ALL IDENTICAL 404):
- H1 "Page not found"; text "The page you are looking for doesn't exist or has been moved."; number "404"; button "Go Home". Plain white background; NO nav, NO footer. Title "Page Not Found – Vespera 74".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b159-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video | 9 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, poster); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 2 | Spin | animation .8s linear infinite spin ada di CSS (keyframe spin) | linear | terverifikasi |
| 3 | Transitions | transition all .3s ada di CSS; background-color/color .1s | tidak tercatat | terverifikasi |
| 4 | Loader | 0 elemen loader di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 5 | Cookie | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 6 | Gambar | 0 decoded / 0 pending / 0 unavailable di semua tampilan (gambar ter-render tapi bukan &lt;img&gt; HTML); tidak ada gambar gagal | tidak tercatat | terverifikasi |
| 7 | Scroll reveal | tidak tercatat (section muncul saat scroll teramati di browser; durasi tidak tercatat di CSS) | tidak tercatat | belum terverifikasi |
| 8 | Hero | tidak ada animasi teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Halaman 404 | 5 sub-halaman 404 identik; tidak ada animasi teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Reload | reload mengembalikan homepage yang sama di posisi footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 10. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
