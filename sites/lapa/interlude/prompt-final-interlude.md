# PROMPT FINAL — Kestrel Works 11 (#770, Lapa, batch 154)

Replika placeholder Framer Kestrel Works 11 (https://kestrelworks11.example) + halaman catatan verified-facts, dari laporan inspeksi visual batch 154 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris untuk konten situs; catatan observasi berbahasa Indonesia. Situs aslinya TIDAK termuat — jangan mengarang homepage Kestrel Works 11.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks11.example — dicek terminal 28 Nov 2026, homepage 2.627 byte, CSS 0 file.
- Font: placeholder memakai "Inter Variable UI" (font-face di HTML mentah Framer, dari app.framerstatic.com).
- Warna token: tidak tercatat (0 file CSS).
- Durasi & easing: tidak tercatat (0 file CSS; tidak ada animasi).
- 0 <video> di HTML mentah; 0 <iframe>; 0 "loader"; 0 "cookie"; 1 <h1> di HTML mentah ("Site not found").
- Folder cek terminal di ~/workspace/b154-work/cek/Kestrel Works 11/; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Halaman putih polos, satu blok tengah: logo Framer hitam kecil, H1 "Site not found", satu kalimat. Font Inter.

## GENERATION PROMPT
Build a faithful replica of the Framer "Site not found" placeholder observed at kestrelworks11.example, plus an observation note panel on the homepage. Do NOT invent any Kestrel Works 11 homepage content.

HOMEPAGE (index.html):
- Centred block on a plain white page: small black "Framer" logo above the H1, H1 "Site not found", the sentence "Just published? Give it a moment and refresh."
- Observation note panel below (in Indonesian): "Catatan observasi (28 Nov 2026): tidak ada website Kestrel Works 11 yang bisa diobservasi. Semua URL yang dikunjungi — homepage, /pricing, /about, /blog, /contact, /careers — mengembalikan halaman placeholder Framer yang sama ("Site not found"), yang menunjukkan situs ini tidak dipublikasikan / tidak ditemukan di Framer pada domain kestrelworks11.example saat observasi. Tidak ada branding Kestrel Works 11, navigasi, konten homepage, harga, about, blog, kontak, atau careers yang terlihat di halaman mana pun. Halaman ini sengaja TIDAK mengarang konten homepage Kestrel Works 11." + "Yang terverifikasi: placeholder tampil instan tanpa spinner; tidak ada cookie dialog, video, iframe, atau gambar di halaman mana pun." + links to Pricing, About, Blog, Contact, Careers.
- NO header, NO navigation, NO hero, NO footer, NO video, NO loader, NO cookie dialog.

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html):
- IDENTICAL placeholder replicas: title "Site Not Found | Framer", small black "Framer" logo, H1 "Site not found", "Just published? Give it a moment and refresh." No other content.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b154-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Placeholder "Site not found" | placeholder tampil instan; tidak ada loading state (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Redirect/load | tidak ada redirect; placeholder tampil langsung (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Loader | 0 "loader" di HTML mentah; tidak ada loader terlihat di browser | tidak tercatat | BELUM terverifikasi |
| 4 | Header | tidak tercatat (tidak ada header di placeholder) | tidak tercatat | BELUM terverifikasi |
| 5 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 6 | Animasi/intro | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog cookie teramati | tidak tercatat | BELUM terverifikasi |

§8A counts: 8 baris (2V/5B/1X); sel Durasi/Easing terisi: 5. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
