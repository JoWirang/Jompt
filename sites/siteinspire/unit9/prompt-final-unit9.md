# PROMPT FINAL — Meridian Studio 97 (#874, SiteInspire, batch 175)

Replika 1:1 homepage Meridian Studio 97 (https://meridianstudio97.example) + 5 sub-halaman (/pricing, /blog, /careers 404 tanpa H1/H2; /about tanpa H1/H2; /contact tanpa H1/H2), dari laporan inspeksi visual batch 175 dan inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada testimoni di situs ini. TIDAK ADA H1 di halaman mana pun — judul display dibangun sebagai H2/div ber-style, BUKAN h1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio97.example — dicek terminal 28 Nov 2026, homepage 20.597 byte.
- **CSS BELUM TERAMATI: tidak ada file CSS yang direferensikan di HTML mentah homepage sama sekali (Next.js, CSS di-inject via JS)** — tidak ada durasi, easing, token warna, breakpoint, radius, atau ukuran teks CSS yang bisa diukur. Aturan Moy: tulis BELUM TERAMATI, TANPA bypass.
- Font dicatat dari preloads: Satoshi (Regular/Bold/Black/Variable woff2); meta theme-color #111010.
- H1 mentah: 0 H1 sesuai observasi browser; 3 &lt;video&gt; + 1 &lt;iframe&gt; mentah (browser tidak mencatat video/iframe di struktur, dicatat di §12 spec, TIDAK dibangun sebagai video/iframe); 0 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar gelap #111010 (meta theme-color), teks terang; font Satoshi; H2 abu-abu sangat pucat di tengah.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 97 homepage (meridianstudio97.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. NO H1 anywhere — display headings are H2s/divs, never h1.

HOMEPAGE (index.html, title "Meridian Studio 97 — Experiential & Production Studio"):
- Header: brand text "Meridian Studio 97®" (not an H1) + top-right nav SEARCH / EXP / INTERACTIVE / FILM.
- Hero (single fixed viewport): note panel "Note: this page has no H1. The headings below are H2s, rendered in very pale grey and centred. The homepage is a single fixed viewport — it was scrolled in five 0.7-screen steps and the view did not move at all, no further content appeared, and no separate footer was reached. There are 0 HTML images on this page." + H2 "EXP" + H2 "INTERACTIVE" + H2 "FILM" + note panel "Note: background and text colours were not recorded in the report; this replica uses the site's meta theme-color #111010 (measured by terminal inspection) with pale grey headings. Project tiles were not recorded in the report for this page."
- Footer: links "ABOUT", "CONTACT", "COOKIES", "POLICIES", "ARCHIVE9" + note panel "Note: "INSTAGRAM" and "LINKEDIN" appear in the page structure (including a duplicated mobile navigation) but were not visibly rendered in the screenshots, being in the bottom-right area covered by the cookie banner."
- Cookie banner on every page: "WE USE COOKIES TO ANALYSE SITE TRAFFIC AND IMPROVE YOUR EXPERIENCE. READ OUR PRIVACY POLICY FOR DETAILS." ("PRIVACY POLICY" is a link) + buttons "ACCEPT", "DECLINE", "MANAGE SETTINGS" + note panel "Note: this cookie banner was present on every page and was NOT dismissed. Cookie preference checkboxes exist in the page structure — "NECESSARY" (checked, disabled, "REQUIRED FOR THE WEBSITE TO FUNCTION."), "ANALYTICS" (checked, relating to site traffic and performance) and "MARKETING" (checked, relating to personalised advertisements and content) — but they were not visibly rendered in the collapsed banner, so they are not built as visible checkboxes. On first capture after a navigation or reload, the banner sometimes appeared only as an empty black bar before its text and buttons rendered."

SUB-PAGES:
- pricing.html / blog.html / careers.html (title "404 — Page Not Found | Meridian Studio 97") — "404" + "THIS PAGE DOESN'T EXIST" + link/button "GO HOME" + "YOU'LL BE REDIRECTED HOME IN 5S" + note panel "Note: this is a 404 page with no H1 and no H2 at all. The redirect home was NOT waited for or verified. There are 0 HTML images on this page." + footer links as homepage + cookie banner as homepage.
- about.html (title "Meridian Studio 97 — Experiential & Production Studio") — note panel "Note: this page has no H1 and no H2. The main statement was blank on the first capture (a blank white page apart from the faint logo) and then faded in, in very pale grey. There are 0 HTML images on this page. The "ABOUT" link in the bottom navigation appeared struck through, indicating the current page." + "MAKERS OF CONTENT, DIGITAL PLAYGROUNDS & HUMAN EXPERIENCES SINCE 1997." + "LDN - NYC - LA" + footer links as homepage + cookie banner as homepage.
- contact.html (title "Contact Meridian Studio 97 - Get In Touch") — note panel "Note: this page has no H1 and no H2. The main text was blank on the first capture and then faded in, in large pale text. There are 0 HTML images on this page." + "DM US" + links "PHONE" · "NEWSLETTER" · "EMAIL" + note panel "Note: "PHONE" and "EMAIL" are links, but no telephone number or email address was displayed as text, and their destinations were not visible." + footer "Meridian Studio 97" + "348 Goswell Road, London, Greater London, England, EC1V 7LQ" + note panel "Note: the address above is in the footer at bottom left; the postcode was partly covered by the cookie banner in the screenshot but is present in the page structure. No email address or telephone number appears in the footer." + footer links as homepage + cookie banner as homepage.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b175-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage single viewport fixed | satu viewport fixed, scroll tidak menggerakkan apa-apa (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | /about fade-in dari blank | fade-in dari blank, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Transisi default CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 6 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 7 | Redirect 404 "5S" | teks "YOU'LL BE REDIRECTED HOME IN 5S" terlihat, redirect tidak ditunggu/diverifikasi (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Cookie banner | banner terlihat di semua halaman, tidak didismiss (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | 0 HTML image di semua halaman | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 3 video mentah vs 0 di observasi | 3 &lt;video&gt; di HTML mentah, 0 di observasi browser (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 3. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
