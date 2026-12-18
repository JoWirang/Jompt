# PROMPT FINAL — Beacon Labs 766 (#784, Lapa, batch 157)

Replika 1:1 homepage Beacon Labs 766 (https://beaconlabs766.example) + 5 sub-halaman, dari laporan inspeksi visual batch 157 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — tidak ada testimoni di laporan ini. Build memakai 6 H1 observasi browser; varian copy H1 dari HTML mentah TIDAK dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs766.example — dicek terminal 28 Nov 2026, homepage 179.189 byte, TIDAK ADA file CSS eksternal; 5 blok <style> inline (Framer), total 83.141 karakter.
- Font: "Albra Book Light", "Albra Book Regular", "Geist", "Geist Mono", Inter.
- Warna token: #2060df, #9ba1a5, #7d6161, #f7ecd2, #f5e7c6, #050505, #030408, #f5f5f5, #5e5e5e.
- Durasi & easing: transition:opacity 120ms ease ada di CSS inline. Animasi lain Framer JS-driven — tidak ada keyframe/durasi di CSS.
- Breakpoint: Framer 810 / 1200. Ukuran teks tersering (style blocks): 16px, 12px. prefers-reduced-motion: 0 aturan.
- 4 &lt;video&gt; di HTML mentah (2 file unik, loop, muted, playsinline, preload none); TIDAK ADA video teramati di browser. 1 &lt;iframe&gt; = GTM noscript tersembunyi. 13 tag H1 di HTML mentah (varian responsif Framer) dengan varian copy berbeda dari observasi browser — dicatat di §12, TIDAK dibangun. 0 "loader"; 0 "cookie". Elemen Cloudflare Turnstile ada di struktur halaman (5x "turnstile" di HTML mentah) tapi TIDAK ADA challenge terlihat.
- Folder /tmp/b157-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem pucat, headline serif sangat besar warna abu-abu, whitespace luas, phone mock-up 3D di tengah hero; section berubah krem → biru malam → hitam. Font Albra Book untuk headline, Inter/Geist untuk body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 766 homepage (beaconlabs766.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Top bar: Beacon Labs 766 logo/wordmark left; "Join waitlist" button right. (Note: "Sign in" and "Sign up" links were listed in the page structure but were not visibly seen — do NOT build them as visible links.)
- Hero: H1 "An inbox that works, for you." in large grey serif type; supporting copy "Your inbox, 1 second smarter."; email field with placeholder "Enter your email" and a "Get early access" button; centred 3D phone mock-up as a labelled panel (NOT an image or video) with the note "Phone mock-up appeared first as a blank white slab, then as a side-on profile, then front-on."
- Section 2: large 3D Beacon Labs 766 as a labelled panel, centred on cream; H1 "Email used to be fast. Then it got heavy."
- Section 3 (manifesto): H1 "More speed. Less noise. No clutter."; a small image as a labelled panel on the left and a "Beacon Labs 766" heading; summary line "Email became heavy, slow and cluttered; Beacon Labs 766 promises a faster, quieter inbox — a forthcoming, calmer alternative rather than a tool for chasing inbox zero." (summary of the longer prose, as recorded in the report).
- Section 4 (dark, night-blue): H1 "Inbox zero is not the goal. Freedom is."
- Section 5 (pale): H1 "We're building something better."
- Section 6 (black closing): H1 "A quiet revolution starts with your inbox."
- Footer: second waitlist block headed "Be first in line.", email field with placeholder "Enter your email" and a "Get early access" button; "© 2026 Beacon Labs 766 Inc." at the lower right; very large cropped "Beacon Labs 766" wordmark across the bottom. (Note: "Terms of Service" and "Privacy Policy" links were listed in the page structure but were not visible in the final footer viewport — do NOT build them as visible links.)
- Note panel: "First load: the page was almost blank pale cream, with the hero text and phone only very faintly visible, then fading in. The first tab became unresponsive after the fifth 0.7-screen scroll; a fresh tab (the single reload) completed the same scroll to the footer successfully." NO cookie dialog, NO video, NO prices, NO statistics anywhere.

SUB-PAGES:
- pricing.html, about.html, blog.html, contact.html, careers.html — IDENTICAL generic Framer 404 pages: plain white; H1 "Page not found"; "This page doesn't exist or has moved."; "Back to home" button/link; small black Framer logo centred. NO H2, NO header, NO footer, NO navigation, NO images, NO video, NO cookie dialog. Title "Page Not Found | Framer".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b157-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero fade-in | fade-in teramati di browser; tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 2 | Phone 3D rotation | ponsel berputar 3D saat load/scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 3 | Beacon Labs 766 grow/turn | Beacon Labs 766 tumbuh/berputar saat di-scroll ke tampilan (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 4 | Section fade/slide | section fade dan slide-in saat scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 5 | Scroll-driven / pinned | scroll terasa pinned; tiap 0,7 layar maju satu scene (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Transisi opacity | transition:opacity 120ms ease ada di CSS inline | ease | terverifikasi |
| 7 | Video | 4 <video> di HTML mentah (loop, muted, playsinline, preload none); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 elemen loader di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Gambar pending | 2 gambar pending saat load pertama, ter-decode kemudian; tidak ada yang gagal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Tab tidak responsif | tab pertama tidak responsif setelah scroll ke-5; tab baru (reload) berhasil sampai footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/0B/2X); sel Durasi/Easing terisi: 6. H1 counts: 6/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
