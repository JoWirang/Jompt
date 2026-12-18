# PROMPT FINAL — Harbor Craft Craft (#786, Lapa, batch 158)

Replika 1:1 homepage Harbor Craft Craft (https://harborcraftcraft.example) + 5 sub-halaman, dari laporan inspeksi visual batch 158 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. TIDAK ADA observasi live sama sekali — situs tidak pernah termuat — jadi keenam halaman dibangun HANYA sebagai verified-facts note page. JANGAN mengarang isi homepage, copy, harga, atau desain apa pun. TIDAK ADA H1 di halaman mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraftcraft.example — dicek terminal 28 Nov 2026, homepage 0 byte (curl gagal: HTTP 000, koneksi gagal — konsisten dengan ERR_TIMED_OUT di browser Environment 1 dan ERR_CONNECTION_RESET di Environment 2).
- Font: BELUM TERAMATI — tidak ada file CSS yang bisa diambil.
- Warna token: BELUM TERAMATI.
- Durasi & easing: BELUM TERAMATI — tidak ada CSS/HTML yang bisa didownload.
- Layout & mobile: BELUM TERAMATI.
- 0 &lt;video&gt; / 0 &lt;iframe&gt; / 0 "cookie" / 0 "loader" di HTML mentah — tidak ada HTML mentah sama sekali (0 byte).
- Yang BELUM TERAMATI: segalanya — situs tidak pernah termuat di dua environment browser dan di terminal.
- Folder ~/workspace/b158-work/cek/Harbor Craft Craft/ hanya berisi homepage.html kosong (0 byte); dihapus setelah build selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Note page polos: latar putih, teks hitam, panel catatan berborder. Bukan replika desain — situs aslinya tidak pernah terlihat.

## GENERATION PROMPT
Build a verified-facts note page (NOT a design replica) for Harbor Craft Craft (harborcraftcraft.example) plus 5 sub-pages, from the inspection report. English copy only. The live site never loaded, so DO NOT invent any homepage content, copy, prices, or design. NO &lt;h1&gt; ANYWHERE on this site.

ALL SIX PAGES (index.html, pricing.html, about.html, blog.html, contact.html, careers.html) — IDENTICAL note pages:
- Page title (as a paragraph, NOT an H1): "Harbor Craft Craft — https://harborcraftcraft.example"
- Note panel: "This site could not be observed. The homepage https://harborcraftcraft.example did not load in the browser on any attempt (28 Nov 2026): Environment 1 returned ERR_TIMED_OUT for the homepage, the reload, and /pricing; Environment 2 returned ERR_CONNECTION_RESET for all six URLs (homepage, /pricing, /about, /blog, /contact, /careers). No Harbor Craft Craft page, title, heading, copy, image, video, iframe, cookie banner, price, button, animation, redirect or 404 was ever observed, because no Harbor Craft Craft page ever loaded. Nothing on this page is invented from the site."
- Second note panel: "Terminal inspection also failed: curl returned 0 bytes (HTTP 000). No CSS or HTML could be downloaded, so no font, colour, duration, easing, or layout values are recorded. This page is a placeholder for a full wholesale replacement build once a live observation of the real site succeeds."
- List of URLs attempted: homepage https://harborcraftcraft.example /pricing, /about, /blog, /contact, /careers.
- Footer line: "Harbor Craft Craft — observation record only, batch 158, 28 Nov 2026."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b158-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage load | tidak tercatat (situs tidak pernah termuat; ERR_TIMED_OUT di Environment 1, ERR_CONNECTION_RESET di Environment 2) | tidak tercatat | tidak terverifikasi |
| 2 | Loader / preloader | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 3 | Hero | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 4 | Scroll | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 5 | Video | tidak tercatat (HTML tidak bisa didownload; 0 byte) | tidak tercatat | tidak terverifikasi |
| 6 | Cookie dialog | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 7 | Header sticky | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 8 | Gambar | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |
| 9 | Sub-halaman | tidak tercatat (keenam URL gagal termuat) | tidak tercatat | tidak terverifikasi |
| 10 | Animasi | tidak tercatat (tidak ada halaman yang termuat) | tidak tercatat | tidak terverifikasi |

§8A counts: 10 baris (0V/0B/10X); sel Durasi/Easing terisi: 0. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
