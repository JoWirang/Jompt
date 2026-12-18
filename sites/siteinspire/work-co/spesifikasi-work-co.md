# SPESIFIKASI REPLIKA — Vespera 265 (#845, SiteInspire, batch 169)

## 1. IDENTITAS
- Situs: Vespera 265 — https://vespera265.example
- Nomor: #845 (fase 2 SiteInspire)
- Folder: `siteinspire/work-co/`
- Judul tab homepage: "Vespera 265 | Digital Product Agency"

## 2. RINGKASAN
Vespera 265 adalah agensi produk digital ("Part of Accenture Song"). Homepage: H1 "We solve complex problems through design & technology"; H2 "Latest", "Updates", "Index", "Stay Informed"; H3 proyek "Canada Goose: The Heart of Every Adventure", "The New Model for Work in the Age of AI", "New Work: Pfizer: Delivering Breakthrough, Science-Based Digital Experiences", "New Work: JW Anderson: Crafting a Digital Flagship for a Modern Fashion House", "Vespera 265's AI Hub"; iframe Vimeo player.vimeo.com/video/1243321315 di area Canada Goose (tampil sebagai kolase gambar statis, tanpa kontrol play). Footer: newsletter "Stay Informed", "Copyright 2013–2026", hello@vespera265.example, hello@vespera265.example, hello@vespera265.example, "231 Front St., 5th Fl.", "Brooklyn, NY 11201", "+1 703 948 6120". /pricing, /about, /blog, /contact semua 404 (H1 "404"); /careers satu-satunya subpage yang hidup (H1 "Open Roles", kutipan Fast Company soal retention 93%). TANPA harga, TANPA cookie banner di halaman mana pun. 0 &lt;video&gt;, 4 &lt;img&gt;, 0 iframe di HTML mentah; 0 "USD"; 2 "cookie".

## 3. STRUKTUR NAVIGASI
- Header: logo "WORK &CO"; "Part of Accenture Song"; link Work, About, Careers, Contact.
- Footer: newsletter "Stay Informed" (field email + tombol "Subscribe", tidak dipakai); link "Cookie policy", "Privacy statement", "Do not sell or share my information".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): hitam/putih dominan (token CSS tidak mencatat warna aksen).
- Font (terminal): HelveticaNowDisplay, adobe-garamond-pro (serif).
- Ukuran teks (terminal): html font-size 10px; H1.Header1Homepage 3.2rem/3.8rem (32px/38px), 5.6rem (56px), 10rem (100px) pada breakpoint; weight 500; letter-spacing -0.02em; radius tersering 50px, 50%. Breakpoint: min-width 750/1100/1800, max-width 749.
- Durasi/easing (terminal): keyframes fade-in .3s (NavBar-logo), fade-in-out .75s ease-in-out (.AISectionTransition--active), floating-left / slide-in-from-left / slide-in-from-right (keyframes ada, durasi pemakaian tidak tercatat di CSS), loading 1s infinite ease-in-out; transisi color .25s, opacity .5s ease-in-out, opacity .25s ease.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "We solve complex problems through design & technology"; logo "WORK &CO"; "Part of Accenture Song"; testimoni Fast Company (nama saja, tanpa nama personal) + panel "quote text not verified".
2. "Latest": "Canada Goose: The Heart of Every Adventure" (kolase gambar; iframe Vimeo sebagai panel berlabel).
3. "Updates": "The New Model for Work in the Age of AI", "New Work: Pfizer: Delivering Breakthrough, Science-Based Digital Experiences", "New Work: JW Anderson: Crafting a Digital Flagship for a Modern Fashion House", "Vespera 265's AI Hub".
4. "Index": Strategy, Product Design, Engineering, AI, Content, Data, Delivery, Process, People, Clients, Locations, Careers + client work Apple, Canada Goose, IKEA.
5. Footer "Stay Informed" (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: "Copyright 2013–2026"; retention 93% (kutipan Fast Company di /careers).

## 7. DETAIL HOMEPAGE
- H1: 1 — "We solve complex problems through design & technology".
- H2: "Latest", "Updates", "Index", "Stay Informed".
- H3: "Canada Goose: The Heart of Every Adventure", "The New Model for Work in the Age of AI", "New Work: Pfizer: Delivering Breakthrough, Science-Based Digital Experiences", "New Work: JW Anderson: Crafting a Digital Flagship for a Modern Fashion House", "Vespera 265's AI Hub".
- Loading/blank: homepage termuat bersih; 0 pending dan 0 unavailable di setiap langkah. Tidak ada area kosong atau kegagalan loading di homepage.
- Animasi/gerakan: tidak ada gerakan yang terlihat dari screenshot statis; scroll menampilkan section secara normal.
- Reload: setelah satu reload URL, judul, dan hero yang sama kembali tanpa berubah, tanpa cookie banner.
- Cookie banner: TIDAK ADA di homepage, setelah reload, atau subpage mana pun.
- Video/iframe: iframe Vimeo ada di halaman (player.vimeo.com/video/1243321315) di area Canada Goose "Latest", tampil sebagai kolase gambar statis; tidak ada kontrol play atau video yang diputar yang terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Gerakan homepage | tidak ada gerakan yang terlihat dari screenshot statis (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | fade-in (NavBar-logo) | .3s (terukur di CSS) | tidak tercatat | terverifikasi |
| 3 | fade-in-out (.AISectionTransition--active) | .75s (terukur di CSS) | ease-in-out | terverifikasi |
| 4 | loading | 1s (terukur di CSS) | ease-in-out infinite | terverifikasi |
| 5 | floating-left / slide-in-from-left / slide-in-from-right | keyframes ada, durasi pemakaian tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 6 | Transisi color | .25s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Transisi opacity .5s | .5s (terukur di CSS) | ease-in-out | terverifikasi |
| 8 | Transisi opacity .25s | .25s (terukur di CSS) | ease | terverifikasi |
| 9 | Layar loading "★★" | layar putih kosong sebentar dengan gambar loading "★★" kecil di tengah (terverifikasi observasi, di /about, /blog, /careers) | tidak tercatat | terverifikasi |
| 10 | Iframe Vimeo statis | iframe Vimeo tampil sebagai kolase gambar statis, tanpa kontrol play (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Iframe Vimeo: panel berlabel, bukan video.
- Layar loading "★★": dicatat di panel catatan pada /about, /blog, /careers.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404. Title "404 Page not found". H1 "404". Teks: "The page you are looking for does not exist." + "Back to Homepage". Tanpa redirect; URL tetap /pricing. Tanpa harga. Render langsung tanpa layar loading "★★".
- /about — 404. Title "404 Page not found". H1 "404". Teks sama. Tanpa redirect. Halaman pertama menampilkan layar putih kosong sebentar dengan gambar loading "★★" kecil di tengah sebelum 404 tampil.
- /blog — 404. Title "404 Page not found". H1 "404". Teks sama. Tanpa redirect. Sama seperti /about: layar "★★" sebentar sebelum 404 tampil.
- /contact — 404. Title "404 Page not found". H1 "404". Teks sama. Tanpa redirect. Render langsung tanpa layar loading "★★".
- /careers — live (satu-satunya subpage yang hidup). Final URL https://vespera265.example (trailing slash). Title "Careers | Vespera 265". Atas halaman: foto full-bleed kantor terang (meja, kursi, kitchen counter, lampu gantung) dengan logo "WORK &CO" kiri atas, tanpa headline di viewport. Pertama menampilkan layar "★★" sebentar sebelum foto tampil. H1 (dalam struktur halaman, di bawah foto hero): "Open Roles". Kategori peran tertutup: "Technology", "Product Management", "Design", "Strategy" — tidak ada peran individual terlihat di atas. H2: "Our culture", "Stay informed". Kutipan di atas, atribusi Fast Company: "Vespera 265's employees are treated a bit differently… This might be why the agency has a 93 percent employee retention rate." Prose "Our culture" diringkas: nama mencerminkan menghargai perusahaan yang dipertahankan maupun karya yang dibuat, memimpin dengan kepercayaan dan berkolaborasi lintas disiplin. Tanpa harga. Tanpa cookie banner. Tanpa video/iframe di atas.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage dan /careers hidup; /pricing, /about, /blog, /contact semua 404 tanpa redirect; /careers mendapat trailing slash.

## 12. YANG BELUM PASTI
- Nama personal testimoni Fast Company di homepage tidak tercatat (hanya "Fast Company") — dibangun sebagai nama + panel "quote text not verified".
- Prose "Our culture" di /careers diringkas dari laporan, bukan dikutip.
- 0 &lt;video&gt; di HTML mentah; 4 &lt;img&gt;; 0 iframe; 0 "USD"; 2 "cookie".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
