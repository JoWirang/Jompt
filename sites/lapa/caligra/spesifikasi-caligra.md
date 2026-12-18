# SPESIFIKASI REPLIKA — Solstice Works 69 (#790, Lapa, batch 158)

## 1. IDENTITAS
- Situs: Solstice Works 69 — https://solsticeworks69.example
- Nomor: #790 (fase 2 Lapa)
- Folder: `lapa/Solstice Works 69/`
- Judul tab homepage: "Solstice Works 69 is a new computer company."

## 2. RINGKASAN
Solstice Works 69 menjual mini PC Linux (c100 "From $1,400") dan Workbench. Homepage: H1 "Here's a computer. Now go change the world." /pricing, /blog, /careers menampilkan konten ATAS homepage (bukan halaman berbeda); /about → /about/ "Computers for experts."; /contact → /contact/ "Contact Us" (judul browser "About Solstice Works 69"). TIDAK ADA cookie dialog, TIDAK ADA video/iframe.

## 3. STRUKTUR NAVIGASI
- Navigasi (terlihat di homepage dan /contact; terverifikasi raw HTML): "Shop c100" (/c100), "Download Workbench" (/workbench), "Schedule a Meeting" (/meeting), "Contact Us" (/contact).

## 4. WARNA & TIPOGRAFI
- Warna (terminal): --iron #2d2e2b, --palladium #71726d, #fff (11×), #000, #7b7c77, #3f403b, #d7d7d5, #a5a6a0, #1d1d1c, #f9f9f7, #444, #e0e0e0, #a11, #666. Background hero: #2d2e2b.
- Font (terminal): "soehne-buch", sans-serif. TIDAK ADA @solsticeworks69-face di CSS terunduh (font tidak terverifikasi).
- Ukuran teks (terminal): H1 font-size 4em, font-weight 400, letter-spacing -.03em, line-height 1.4ch, color #fff. Section title font-size 3em, line-height 1.3ch, letter-spacing -.03em, color var(--iron). Grid produk: grid-template-columns repeat(2, minmax(0, 1fr)), gap 3vw; image aspect-ratio 1600/1061; padding .3em 0.
- Transisi (terminal): opacity .15s (2×), color .2s; TIDAK ADA @solsticeworks69 dan TIDAK ADA aturan animation di CSS terunduh. Breakpoint: max-width 768px / 440px / 1075px / 640px / 800px.
- Container: #home-intro padding 90px 6vw 3vw; .container padding 0 6vw; header padding 0 6vw; .grid-row padding 20px 6vw.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Here's a computer. Now go change the world." (dengan pemisah &lt;br&gt; setelah "computer.").
2. Produk: "c100" — "A Linux®-powered mini PC, made for making." dan "From $1,400", tombol "Explore c100" dan "Buy c100" (/c100). "Workbench" — "A better way to work." dan "Runs on any PC", tombol "Download Now" (/workbench). (Tidak ada harga Workbench.)
3. Awwwards: H2 "Linux Foundation", "Academy Software Foundation", "IDEA 2026", "Core77 Design Awards 2026", "Dezeen Awards 2026".
4. Footer: "Solstice Works 69 Ltd", "Company number 14611566", "made for making".
5. Label "PRICING", "BLOG", "CAREERS" terlihat di atas konten (link mengarah ke sub-halaman).

## 6. HARGA & STATISTIK
- Harga: c100 "From $1,400". Workbench: TIDAK ADA harga. TIDAK ADA statistik. Kode mata uang: "$1,400" tanpa kode "USD" — ditulis apa adanya.

## 7. DETAIL HOMEPAGE
- H1: "Here's a computer. Now go change the world." H2: "Linux Foundation", "Academy Software Foundation", "IDEA 2026", "Core77 Design Awards 2026", "Dezeen Awards 2026". TIDAK ADA H3 yang tercatat di homepage.
- Loading: dari observasi screenshot, 3 gambar ter-decode dan 0 unavailable di tampilan atas homepage. Saat scroll, 5 dari 7 gambar ter-decode (2 gambar tidak dilaporkan), 0 pending, 0 unavailable. Saat scroll ke atas kembali, check pertama melaporkan 3 gambar pending (2 kecil 100×150 px dan 1 gambar besar 1600×1061 px) dan 0 decoded, 0 unavailable; check kedua, yang berdekatan, melaporkan 7 gambar decoded dan 0 pending.
- Animasi: TIDAK ADA video, autoplay, animasi transisi, atau gerakan jelas yang teramati di browser. Navigasi yang tetap di atas layar menunjukkan header sticky.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video/iframe: TIDAK ADA yang teramati.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Opacity transition | 0.15s (transition: opacity .15s, 2× di CSS) | tidak tercatat | terverifikasi |
| 2 | Color transition | 0.2s (transition: color .2s di CSS) | tidak tercatat | terverifikasi |
| 3 | Loader | 0 hit "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 4 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 5 | Cookie | 0 hit "cookie" di HTML mentah; tidak ada dialog cookie teramati di browser | tidak tercatat | terverifikasi |
| 6 | Animasi / keyframes | tidak ada @solsticeworks69 dan tidak ada aturan animation di CSS terunduh | tidak tercatat | terverifikasi |
| 7 | Gambar homepage (scroll) | 5 dari 7 gambar ter-decode saat scroll (2 gambar tidak dilaporkan), 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Gambar homepage (scroll ke atas) | 3 gambar pending lalu 7 gambar decoded pada check berdekatan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar /about | 1 gambar pending (2× dilaporkan; ukuran tidak tercatat) di tampilan atas /about (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Area kosong /contact | area putih kosong besar di atas heading "Contact Us" — konten bawah halaman tidak diamati; tidak tercatat apakah gambar gagal dimuat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kartu produk c100 dan Workbench (panel berlabel, bukan gambar).
- Daftar awwwards (H2).
- Header sticky (menetap di atas layar).
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — menampilkan konten ATAS homepage (sama persis dengan bagian atas homepage: H1 "Here's a computer. Now go change the world." dan kartu c100/Workbench). BUKAN halaman pricing — TIDAK ADA tabel harga. H1: homepage H1 (karena kontennya homepage).
- /about — redirect ke /about/. H1: "Computers for experts." H2: "Our Investors" (terverifikasi raw HTML). Tim: "Samuel Ainsworth — Founder & CEO", "Tom Samson — CTO", ditambah 9 nama depan: "Samson, Tommy, Dan, Lars, Bryan, James, Daniel, Tom W, Annie" (hanya nama depan yang teramati di browser). Tautan: "Read our manifesto" (#manifesto), "Read about the c100" (/c100). "We're hiring! See open roles" dengan tautan "See open roles". 1 gambar pending di tampilan atas (2× dilaporkan; ukuran tidak tercatat). TIDAK ADA harga, cookie, video/iframe.
- /blog — menampilkan konten ATAS homepage (sama persis dengan bagian atas homepage: H1 homepage dan kartu c100/Workbench). BUKAN halaman blog. H1: homepage H1.
- /contact — redirect ke /contact/. H1: "Contact Us" (judul browser "About Solstice Works 69"). Detail: "hello@solsticeworks69.example", "+44 20 4525 9042", "20 Rivington Street, London EC2A 3DU", "Company Number 14611566". Area putih kosong besar di atas heading; konten bawah tidak diamati. TIDAK ADA harga, cookie, video/iframe.
- /careers — menampilkan konten ATAS homepage (sama persis dengan bagian atas homepage: H1 homepage dan kartu c100/Workbench). BUKAN halaman careers — TIDAK ADA lowongan. H1: homepage H1.

## 10. FOOTER
- "Solstice Works 69 Ltd", "Company number 14611566", "made for making".

## 11. ALUR PENGGUNA
- Hero → produk (c100, Workbench) → awwwards → footer. /pricing, /blog, /careers → konten atas homepage; /about dan /contact halaman tersendiri.

## 12. YANG BELUM PASTI
- Judul browser /contact "About Solstice Works 69" — dicatat di §9.
- Konten bawah /contact tidak diamati — dicatat di §9 dan §8A baris 10.
- Nama tim /about yang 9 orang hanya dicatat nama (peran tidak tercatat untuk mereka).
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 9.
- Koreksi Agot saat verifikasi (28 Nov 2026): judul tab homepage, navigasi, tombol produk, H2 /about, nama tim dan tautan /about diperbaiki di build dari laporan inspeksi + raw HTML (judul "Solstice Works 69 is a new computer company."; nav "Shop c100 / Download Workbench / Schedule a Meeting / Contact Us"; tombol "Explore c100", "Buy c100", "Download Now"; H2 "Our Investors"; 9 nama depan tim; tautan "Read our manifesto" dan "Read about the c100"). Draf awal sempat memuat H2 "We make computers that respect you." dan 9 nama lengkap tim yang TIDAK ada di laporan maupun raw HTML — sudah dihapus dari build, spec, dan prompt-final.
