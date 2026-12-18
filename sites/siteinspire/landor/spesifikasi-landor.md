# SPESIFIKASI REPLIKA — Halcyon Co 70 (#849, SiteInspire, batch 170)

## 1. IDENTITAS
- Situs: Halcyon Co 70 — https://halcyonco70.example
- Nomor: #849 (fase 2 SiteInspire)
- Folder: `siteinspire/Halcyon Co 70/`
- Judul tab homepage: "Halcyon Co 70"

## 2. RINGKASAN
Halcyon Co 70 adalah konsultan brand — homepage TANPA H1/H2 (display text "BRANDS DESIGNED TO TRANSFORM" bukan heading), intro biru solid dengan huruf raksasa "Halcyon Co 70", hero dengan tombol "Play Showreel" dan "Our work", work carousel auto-advance, services 5 item, featured news 5 item. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya template 404 yang sama (H1 "404", tombol kuning "Go back?", gradien biru-ke-putih, gambar alt "Livello"). TANPA harga di halaman mana pun. TANPA cookie banner. TANPA testimoni.

## 3. STRUKTUR NAVIGASI
- Header: logo "Halcyon Co 70"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: "Say hello", "New business", "Careers", "Newsroom", "Cookie Settings", "Privacy Notice".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #0e1adf (biru), #2831d9, #ecfd01 (kuning), #ffffff, #000000, #1a1a1a, #73859f, #2b333f, #f2f0ec, #ececec, #dbd1c9, #e6e9fb.
- Font (terminal): Halcyon Co 70 Sans Beta.
- Ukuran teks (terminal): font-size tersering 18px, 24px, 14px, 15px, 16px; radius tersering 8px, 12px, 200px; breakpoint max-width 599 / 767 / 1023 px, min-width 1920 px.
- Durasi/easing (terminal): transisi all .2s / .25s / .3s / .4s; opacity .1s–1s; background-color 1s; slide-in .6s cubic-bezier(.25,.46,.45,.94); fadeIn 1s linear .1s; JobCard slide-in .3s cubic-bezier(.25,.46,.45,.94); DropdownsMobile fadeIn .4s; swiper-preloader-spin 1s linear infinite; vjs-spinner-spin 1.1s cubic-bezier(.6,.2,0,.8) infinite.

## 5. URUTAN SECTION HOMEPAGE
1. Intro: bidang biru solid full-screen dengan huruf raksasa putih "Halcyon Co 70".
2. Hero: display text "BRANDS DESIGNED TO TRANSFORM" (bukan H1/H2) + tombol "Play Showreel" dan "Our work".
3. "Our work" (carousel): Milan Cortina 2026, Nike Kids, Coty, Citi, Tata Steel, Cargill, Coca-Cola, Uber Eats, Puma.
4. "What we do": designing brands that earn their place in people's lives.
5. "Services": Brand Strategy, Brand Identity, Brand Experience, Brand Expression, Brand Management.
6. "News" / "Featured news": "Halcyon Co 70's 2026 Global Brand Agility Index: The brands earning their place in people's lives", "Introducing Halcyon Co 70's brand agility framework", "Building brands in the creator economy", "Halcyon Co 70 unveils new brand and strategic vision for Citi", "Halcyon Co 70 x WPP at Cannes 2025".
7. "Insights & Articles"; "About"; "Get in touch".
8. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 0 — tidak ada H1/H2 di struktur halaman. H3/H4: "Our work", "Services", "News", "Featured news", "What we do", "Insights & Articles", "About", "Get in touch" (level H3 vs H4 per item tidak dibedakan di laporan — dibangun sebagai H3 + panel catatan).
- Loading/blank: 0 unavailable, tidak ada site error di homepage. Saat scroll, gambar work besar berulang kali pending saat di-sampling — "Milan Cortina 2026" (1880 × 898) dan "Nike Kids" (1167 × 649); gambar tampil di view berikutnya; view footer 4 decoded, 0 pending. Viewport pertama saat load dan setelah reload adalah bidang biru solid dengan huruf raksasa "Halcyon Co 70" — treatment intro/hero situs, bukan error — tanpa foto hero atau frame video.
- Animasi/gerakan: work carousel berubah slide antar view scroll tanpa klik (Milan Cortina 2026, lalu Nike Kids, lalu gambar work berikutnya), dengan progress bar di atas carousel — auto-advance/scroll-linked. Intro "Halcyon Co 70" raksasa muncul lagi saat reload. Halaman 404 tampil statis.
- Reload: satu reload; intro biru muncul lagi.
- Cookie banner: tidak ada cookie banner di homepage (load pertama, saat scroll, setelah reload) maupun di kelima sub-halaman. Footer berisi link "Cookie Settings" dan "Privacy Notice", tapi tidak ada banner yang tampil atau di-dismiss.
- Video/iframe: tidak ada video/iframe di homepage maupun halaman 404. Tombol "Play Showreel" ada tapi tidak diklik, jadi tidak ada video yang teramati diputar.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro biru solid "Halcyon Co 70" | bidang biru solid dengan huruf raksasa "Halcyon Co 70" di viewport pertama saat load dan reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Work carousel auto-advance | tidak tercatat (interval auto-advance tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Slide-in (CSDetails / SplitTitle) | .6s (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 4 | fadeIn | 1s (terukur di CSS) | linear | terverifikasi |
| 5 | JobCard slide-in | .3s (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 6 | DropdownsMobile fadeIn | .4s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 8 | vjs-spinner-spin | 1.1s (terukur di CSS) | cubic-bezier(.6,.2,0,.8) infinite | terverifikasi |
| 9 | Transisi all / opacity | .2s / .25s / .3s / .4s (terukur di CSS) | ease-in-out / ease-out | terverifikasi |
| 10 | Halaman 404 statis | tidak ada animasi yang teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Work carousel: statis (slide pertama "Milan Cortina 2026" dibangun; interval auto-advance tidak tercatat).
- Tombol "Play Showreel": tidak diklik saat observasi; bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA 404 dengan template yang sama. Title blank/kosong. URL akhir dengan trailing slash (mis. /pricing/). H1 "404", tanpa H2, tombol/link kuning "Go back?", latar gradien biru-ke-putih, gambar alt "Livello". Tidak ada konten, heading, atau harga lain. Tidak ada redirect ke halaman lain atau ke homepage. Halaman tampil statis.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; kelima sub-halaman 404 template sama; tiap path hanya mendapat trailing slash.

## 12. YANG BELUM PASTI
- Level H3 vs H4 per heading homepage tidak dibedakan di laporan — dibangun sebagai H3.
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- 1 "USD" di HTML mentah hanya di dalam blob JSON geolokasi tertanam (currency code), BUKAN copy terlihat — tidak dibangun; literal dicatat di sini sesuai aturan USD.
- 0 &lt;video&gt; di HTML mentah; 23 &lt;img&gt;; 0 iframe; 1 "USD" (JSON saja); 14 "cookie".
- H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
