# PROMPT FINAL — Halcyon Co 708 (#862, SiteInspire, batch 173)

Replika 1:1 homepage Halcyon Co 708 (https://halcyonco708.example) + 5 sub-halaman (semuanya loader hitam yang tidak pernah selesai, tanpa redirect, tanpa 404), dari laporan inspeksi visual batch 173 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan (struktur halaman); yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco708.example — dicek terminal 28 Nov 2026, homepage 4.292 byte (shell; semua konten JS-rendered via require.js).
- CSS: BELUM TERAMATI — satu-satunya file CSS (./20260721233115_1_0_a02666f/css/critical_mobile.css) mengembalikan AccessDenied (XML error, 263 byte) pada 2x percobaan, tanpa bypass.
- Font: tidak tercatat (CSS diblokir).
- Warna token (inline &lt;style&gt; di HTML mentah): background hitam #000; droplet putih #fff 24×22px (30×30px landscape); bar-background rgb(40, 40, 40); bar-progress putih rgb(255, 255, 255), tinggi 1px di bawah halaman; #oldie_message background #121212.
- Durasi & easing: tidak tercatat — di HTML tidak ada transition (0) dan tidak ada animation dengan durasi; semua durasi animasi BELUM TERAMATI.
- Layout & mobile: tidak tercatat (CSS diblokir).
- 0 &lt;video&gt;; 1 &lt;img&gt;; 0 iframe; 0 "USD" di HTML mentah. Tidak ada H1/H2 di HTML mentah (semua JS-rendered).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam pekat, teks putih, droplet putih + garis progress tipis. Loader macet, tidak pernah selesai.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 708 homepage (halcyonco708.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text (page structure). The site never rendered visible content — every page is a black loader screen that never completes.

HOMEPAGE (index.html):
- Fixed black loader overlay: white droplet logo + thin 1px progress line at the bottom, stuck at 30% + note "Loader stuck: roughly 5% shortly after reload, only about 30% after two to three minutes on the first load, and never completed."
- Header: brand "Halcyon Co 708" + replica navigation (About, Contact, Careers).
- Note panel "Note: this site never rendered visible content during the observation — every page showed only a black screen with a small white droplet logo in the centre and a thin horizontal progress line below it. All copy on this page is from the page structure, not visually verified."
- H1 "Halcyon Co 708 · Creative Studio Est. 2004" + note panel "Note: this H1 is from the page structure only; it was never visible on screen." + H2 "Halcyon Co 708 · Creative Studio" + H2 "Bringing your story to life."
- H2 "Selected Clients" + 8 clients: Adidas, Bacardi, BNZ, The Warehouse, Glo, Nespresso, Kia, Suntory + note panel "Note: the clients above are from the page structure; none was ever visible on screen."
- Projects list (from the page structure): "Barking Mad", "Adidas — Ultraboost 22", "Glo", "Bacardi", "Suntory", "Kia — EV6", "The Warehouse", "Nespresso" + note panel "Note: the projects above are from the page structure; none was ever visible on screen."
- H2 "Awards" + "Awwwards Site of the Day ×6" + "FWA of the Day ×8" + note panel "Note: the awards above are from the page structure; none was ever visible on screen."
- H1 "ABOUT" + note panel "Note: “ABOUT” exists only as a section heading in the homepage structure; no distinct About page content was visible."
- H1 "Contact" + note panel "Note: “Contact” exists only as a section heading in the homepage structure; no contact form or details were visible."
- H1 "PRIVACY" + H2 "Halcyon Co 708 Customer Privacy Notice" + note panel "Note: this section heading is from the page structure only; it was never visible on screen."
- Footer: Wellington — +64 4 385 0705 — Level 7/138 Wakefield Street, Wellington Central, Wellington 6011; Amsterdam — +31 20 2610299 — Herengracht 420, 1017 BZ, Amsterdam; hello@halcyonco708.example — halcyonco708.example + note panel "Note: the footer contact details above are from the page structure; the footer was never seen rendered."

SUB-PAGES (all black loader only, same title, no redirect, no 404):
- pricing.html — loader stuck at 5% + note panel "Note: /pricing showed only the black loader, progress at about 5%. No pricing heading, price or pricing content was visible, and no pricing heading appeared in the page structure. No redirect and no 404 page was shown. This page has no H1." + "Go to homepage" button.
- about.html — loader stuck at 0% + vertical black central band + H1 "ABOUT" + note panel "Note: /about showed only the black loader, with a vertical black central band in this capture and the progress line at about 0%. No distinct About page content was visible; “ABOUT” exists only as a section heading in the homepage structure. No redirect and no 404 page was shown."
- blog.html — loader entirely black (no droplet) at 0% + note panel "Note: /blog was entirely black in this capture, with no droplet or progress line yet visible. No blog heading, post or list was visible. No redirect and no 404 page was shown. This page has no H1."
- contact.html — loader stuck at 0% + vertical black central band + H1 "Contact" + note panel "Note: /contact showed only the black loader, droplet with a tiny progress mark at about 0% and the vertical black central band. No contact form or details were visible; “Contact” exists only as a section heading in the homepage structure. No redirect and no 404 page was shown." + office contacts.
- careers.html — loader stuck at 0% + note panel "Note: /careers was entirely black on arrival; after a further 10-second wait the droplet had returned with the progress line still empty (about 0%). No careers heading, role or vacancy was visible; the only careers reference in the page structure is the footer link halcyonco708.example. No redirect and no 404 page was shown. This page has no H1." + link "halcyonco708.example".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b173-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader homepage ~5% → ~30% | progress ~5% setelah reload, ~30% setelah 2–3 menit, tidak pernah selesai (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader /pricing ~5% | loader hitam saja, progress ~5% (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Loader /about ~0% + vertical band | progress ~0% + vertical black central band (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Loader /blog entirely black | seluruhnya hitam, tanpa droplet/progress line (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Loader /contact ~0% + vertical band | progress ~0% + vertical black central band (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Loader /careers ~0% setelah 10 detik | droplet kembali, progress line tetap kosong ~0% (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Progress line slowly lengthening | segmen putih garis progress memanjang perlahan, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Seluruh viewport hitam, 0 gambar HTML | seluruh viewport hitam, 0 gambar HTML ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | CSS critical_mobile.css diblokir | tidak tercatat (CSS AccessDenied, BELUM TERAMATI) | tidak tercatat | terverifikasi |
| 10 | Tidak ada gerakan konten/karousel | tidak ada gerakan konten, karousel, atau gerakan lain yang teramati (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 4. H1 counts: 4/0/1/0/1/0 (index/pricing/about/blog/contact/careers).
