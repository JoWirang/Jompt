# PROMPT FINAL — Vespera 18 (#753, Lapa, batch 151)

Replika 1:1 homepage Vespera 18 (https://vespera18.example) + 5 sub-halaman, dari laporan inspeksi visual batch 151 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera18.example — dicek terminal 28 Nov 2026, homepage 432.380 byte, CSS inline Framer 247.406 karakter dalam 11 blok <style>, 0 file CSS eksternal.
- Font: Graphik Medium (H1: 60px desktop / 40px tablet / 31px mobile, letter-spacing -0.05em/-0.04em, weight 500).
- Warna token: #ededed, #1c1c1c, #7a7a7a, #0038ff (aksen biru), #f2efec, #f9f8f6, #fff, #000.
- Durasi & easing: TIDAK ADA di CSS — tidak ada shorthand transition/animation, tidak ada @vespera18, 0 "transition-duration" di HTML (animasi Framer JS-driven). Semua durasi ditulis "tidak tercatat di CSS (Framer JS-driven)" atau "tidak tercatat".
- Breakpoint: 810px / 1200px / 1440px / 1999px. Radius: 15px, 10px. prefers-reduced-motion: 0 aturan.
- 2 tag <h1> di HTML mentah (sub-teks hero + kalimat intro dengan huruf terpisah per span); observasi browser hanya mencatat 1 H1 (kalimat intro) — build mengikuti browser.
- 7 <video> di HTML mentah (loop, muted, playsinline, aset Framer) TIDAK terlihat di browser; TIDAK dibangun sebagai video.
- "hello@vespera18.example" 0× di HTML mentah (field terisi di-render JS) — dibangun sesuai observasi.
- Folder /tmp/analogue-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hero gelap #050505 dengan starburst biru; section terang #f9f8f6/#f2efec; aksen biru #0038ff; teks #1c1c1c. Font Graphik Medium. Header pill abu-abu tembus pandang membulat. Kartu newsletter biru radius 15px.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 18 homepage (vespera18.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (NOT sticky — stickiness was not fully confirmed): grey translucent rounded pill bar with "WORK" (H2) left, "Vespera 18" bold lowercase logo centre, "ABOUT" (H2) right. No header button or CTA.
- Hero (dark navy/black full-screen starburst, white and blue light rays): H2 "Emotion is the heart" and H2 "of every decision"; sub-text "Whether it’s a product or a service, people choose with their hearts, not just their heads. We create the world your product lives in." No hero button. Labelled note panel about the 7 video elements in raw HTML (not seen in browser; hero is a still image). NO &lt;video&gt; tag.
- Intro: H1 exactly "Vespera 18 is a brand and digital design studio in Amsterdam, building identity systems and digital experiences for design-led product brands. Recent work includes Vitra, Nike, Tony's Chocolonely, and Leica."
- "Jump to" (H2) with 4 items, each H2 + text + link: "Website of the Year" — "Our latest case for Vitra has won Framer Website of the Year" — "See announcement"; "Join our bookclub" — "5th of November we're back with GRIMM Gallery" — "RSVP"; "Our team" — "Small team, big results." — "Meet team"; "Contact" — "By mail, phone or book a call." — "Learn more".
- "Our work" (H2) with "See all" / "See all our work" links and 4 cases (H3 + subtitle + "SEE CASE" pill): "Vitra" — "A chair icon re-imagined"; "Atomic" — "The best day of winter"; "ILGM" — "The cannabis connoisseurs"; "Ask Phill" — "A new online home".
- Newsletter card (blue, centred): heading "Industry insights, agency updates & Store discounts", email field showing "hello@vespera18.example", "Submit" button.
- Footer: "Ready when you are" and a "Book call" button (H2) + "Vespera 18" logo. No copyright, address or footer links (none were seen).

SUB-PAGES:
- pricing.html, about.html, blog.html, contact.html, careers.html — IDENTICAL 404 pages: title "Page Not Found | Vespera 18", H1 "404", text "BACK TO HOME" with "HOME" in a pill link to the homepage. Header pill with WORK and ABOUT only (no logo), as in the 404 views.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b151-base" exactly once in style.css. Header is NOT sticky.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill) | sticky tidak terkonfirmasi penuh (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 3 | Loader | layar pertama hitam sebelum hero muncul; kotak biru/transisi singkat saat reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Video | 7 <video> di HTML mentah (loop, muted, playsinline); tidak terlihat di browser | tidak tercatat | tidak terverifikasi |
| 5 | Tombol/hover | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 6 | Work tiles ("SEE CASE") | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 7 | Kartu newsletter | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Gambar pending (transient) | 3 gambar tidak tersedia di satu view, lalu terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (2V/7B/1X); sel Durasi/Easing terisi: 6. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
