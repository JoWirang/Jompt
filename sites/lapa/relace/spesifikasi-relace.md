# SPESIFIKASI REPLIKA — Lumen Craft 61 (#767, Lapa, batch 154)

## 1. IDENTITAS
- Situs: Lumen Craft 61 — https://lumencraft61.example
- Nomor: #767 (fase 2 Lapa)
- Folder: `lapa/Lumen Craft 61/`
- Judul tab homepage: "Lumen Craft 61"

## 2. RINGKASAN
Lumen Craft 61 adalah inference cloud (GPU fleet sendiri). Desain minimal: background putih, teks serif hitam, link biru bergaris bawah, kolom tunggal sempit (~600px). Temuan penting: situs menyajikan DUA versi berbeda beberapa menit berselang — versi pertama (11:57–11:58) dan versi belakangan (11:59–12:01, stabil di 2–3 load ulang). Build memakai versi belakangan sebagai utama; versi pertama dicatat di panel catatan. /about dan /contact 404. TIDAK ADA cookie dialog, video, iframe, animasi, loader, atau spinner.

## 3. STRUKTUR NAVIGASI
- Header kecil: wordmark "Lumen Craft 61" (H1) kiri; nav "Blog", "Docs", "Pricing", "Careers", "Sign up" kanan.

## 4. WARNA & TIPOGRAFI
- Warna (observasi): putih, hitam, link biru. Terminal: hanya CSS library MathType (a public CDN) — bukan CSS situs; tidak ada token warna situs yang terukur.
- Font (terminal): MathType_* hanya dari CSS library; font situs tidak tercatat (a site builder, style inline di HTML).
- Ukuran teks / radius / breakpoint: tidak tercatat (tidak ada CSS situs yang bisa diambil).
- prefers-reduced-motion: tidak tercatat.

## 5. URUTAN SECTION HOMEPAGE (versi belakangan)
1. Catatan: "We haven't updated our website in a while. We've grown a lot faster than we expected, and most of our time has gone into keeping up".
2. "30 trillion tokens served in the last 30 days".
3. Tabel RouteHub: "RouteHub providers by daily tokens, October 5, 2026" (Lumen Craft 61 2.3T, Northwind AI 1.8T, Mivo 1.7T, Confluent Compute 1.7T, Tenvo Cloud 1.3T).
4. Prosa (ringkasan): inference adalah masalah infrastruktur penentu dekade berikutnya; stack paling efisien menang saat produk menjadi komoditas.
5. "Models we serve:" 8 model.
6. Link ke halaman RouteHub + "lumencraft61.example" untuk API key; ajakan untuk high token spenders dan pemilik GPU; "we're hiring".
7. Tanda tangan "Ezra, hello@lumencraft61.example" dan "Pierce, hello@lumencraft61.example".

## 6. HARGA & STATISTIK
- Homepage versi belakangan: "30 trillion tokens served in the last 30 days"; RouteHub: Lumen Craft 61 2.3T, Northwind AI 1.8T, Mivo 1.7T, Confluent Compute 1.7T, Tenvo Cloud 1.3T.
- Homepage versi pertama: "800B+ tokens/day", tumbuh "3x in the last 3 months", "top provider by volume on RouteHub", "$23M Series A led by Ashgrove Ventures, Lattice Partners, and Seedforge".
- /pricing versi belakangan ("Prices as of Nov 4, 2026"): DeepTrace V4 Pro 1.40/4.20; DeepTrace V4.1 Flash 0.20/0.80; DeepTrace V4 Flash 0.40/1.20; Kiro K3.1 Pro 1.30/7.50; Kiro K3 0.25/2.00; GLX 5.3 1.00/4.00; GLX 5.3 Flash 0.20/0.80; GLX 5.2 0.30/1.20 (Input $ / M tokens / Output $ / M tokens). "50% lower than official providers — and 40% off RouteHub", updated weekly; "Get started today at lumencraft61.example"; spend "$5k/month or more" → hello@lumencraft61.example.
- /pricing versi pertama: prosa saja — "the fastest inference cloud on the planet"; harga "typically 10-40% lower than the larger providers"; custom pricing via "hello@lumencraft61.example"; tanpa biaya idle/failed/no-output.
- TIDAK ADA harga dalam mata uang lain; TIDAK ADA trial/tier/selector billing period.

## 7. DETAIL HOMEPAGE
- H1: "Lumen Craft 61" (1 di HTML mentah, class framer-text). TIDAK ADA H2 di kedua versi.
- Tabel RouteHub tampil sebagai gambar di versi belakangan (1 gambar HTML ter-decode, dengan logo provider); baris tabel dicatat dari observasi.
- Gambar: 1 HTML image ter-decode di homepage (tabel RouteHub, versi belakangan); tidak ada gambar yang tampak hilang/rusak.
- Animasi: TIDAK ADA animasi/gerakan teramati di halaman mana pun; scrolling satu-satunya gerakan.
- Video/iframe: TIDAK ADA.
- Cookie dialog: TIDAK ADA. Loader/spinner/skeleton: TIDAK ADA.
- Footer semua halaman: "© 2026 Lumen Craft 61", link "Terms of Use", "Privacy Policy", "ZDR Policy", "Status".

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Animasi halaman | tanpa aturan animation di CSS (hanya CSS library MathType); tidak ada animasi teramati di browser | tidak tercatat | BELUM terverifikasi |
| 4 | Tombol/hover | tanpa aturan transition di CSS | tidak tercatat | BELUM terverifikasi |
| 5 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 6 | Gambar (tabel RouteHub) | 1 gambar ter-decode di homepage (tabel RouteHub); tidak ada gambar gagal load (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog cookie teramati di browser | tidak tercatat | BELUM terverifikasi |
| 8 | Loader | 0 elemen loader/spinner di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |
| 9 | Dua versi situs | dua versi copy tersaji antar kunjungan (terverifikasi observasi); interval pergantian tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Scroll | scroll biasa tanpa animasi teramati (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header nav (Blog, Docs, Pricing, Careers, Sign up).
- Tabel RouteHub (sebagai tabel HTML + catatan gambar asli).
- Daftar "Models we serve" (8 model).
- Tabel harga /pricing (8 model).
- Panel catatan versi pertama (homepage, /pricing, /blog, /about, /contact).

## 9. SUBPAGE
- /pricing — live. H1 "Lumen Craft 61", H2 "Pricing". Tabel harga versi belakangan + panel catatan versi pertama. Judul tab "Pricing - Lumen Craft 61".
- /about — 404. H1 "Lumen Craft 61", H2 "404". Versi belakangan: "We couldn’t find the page you’re looking for." + link "Back to the front page." Versi pertama: "This page could not be found." Judul tab "404 | Lumen Craft 61".
- /blog — live. H1 "Lumen Craft 61", H2 "Blog". Versi belakangan: 7 post 13 Jul–4 Jun 2026, tanpa intro. Versi pertama: intro "Essays on inference, coding agents, and the economics of AI." + 7 post 8 Jan 2026–8 Agu 2025. Judul tab "Lumen Craft 61 Blog - Insights on AI Models, Code Agents & Development Trends".
- /contact — 404, identik dengan /about. Email kontak ada di tempat lain: hello@lumencraft61.example (/careers), hello@lumencraft61.example (/pricing versi pertama), hello@lumencraft61.example dan hello@lumencraft61.example (homepage versi belakangan).
- /careers — live. H1 "Lumen Craft 61", H2 "Careers". Pembuka mengulang manifesto homepage pertama (800B+ tokens/day, 3x, top provider, $23M Series A). "Working here" (ringkasan). "Open roles": 5 peran tanpa gaji/lokasi/senioritas/benefit — "Applied AI engineer", "Inference engineer", "Platform engineer", "Software engineer", "Design engineer". Lamaran: "Apply by sending your code-host profile and a note about why you want to work here to hello@lumencraft61.example". Judul tab "Careers - Lumen Craft 61".

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → tabel RouteHub → prosa → model → link API key → tanda tangan → footer. /pricing → tabel harga; /about, /contact → 404; /blog → daftar post; /careers → peran.

## 12. YANG BELUM PASTI
- Dua versi situs tersaji menit berselang — angka/harga/daftar post bergantung versi yang tersaji saat dilihat; build memakai versi belakangan (stabil di repeat load), versi pertama di panel catatan.
- Terminal mengambil versi belakangan ("30 trillion" 1×, "800B" 0×, "2.3T" 1× di HTML mentah).
- 0 <video> di HTML mentah; 0 <iframe>; 0 "loader"; 0 "cookie"; 1 <h1> di HTML mentah ("Lumen Craft 61").
- CSS situs tidak bisa diambil (a site builder, style inline; satu-satunya href CSS adalah MathType library) — durasi/easing situs tidak terukur dari terminal.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (3V/6B/1X); sel Durasi/Easing terisi: 7.
