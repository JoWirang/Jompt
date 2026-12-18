# SPESIFIKASI REPLIKA — Meridian Studio 99 (#832, Lapa, batch 167)

## 1. IDENTITAS
- Situs: Meridian Studio 99 — https://meridianstudio99.example
- Nomor: #832 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 99/`
- Judul tab homepage: "Meridian Studio 99 | Home"

## 2. RINGKASAN
Meridian Studio 99 adalah perusahaan yang merancang, merencanakan, dan menyelenggarakan company Meridian Studio 99. Homepage: H1 "Meridian Studio 99 at your doorstep"; hero sebagian besar krem kosong (hanya header pill + logo script "Meridian Studio 99" di satu tampilan); section thesis hitam dengan teks yang mencerah baris demi baris saat scroll; section-section berikutnya fade-in saat scroll; area krem kosong besar di sekitar community; footer "This is the room. These are the people. We are Meridian Studio 99." Hanya homepage dan /about yang hidup; /pricing, /blog, /contact, /careers SEMUA 500 ("Cannot read properties of null (reading 'find')"). TANPA cookie banner, TANPA harga, TANPA video/iframe di mana pun.

## 3. STRUKTUR NAVIGASI
- Header: logo script "Meridian Studio 99", "About", "Journal", "Contact", "Careers".
- Footer: "This is the room. These are the people. We are Meridian Studio 99." + link "INSTAGRAM" dan "CONTACT" + logo script.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Nuxt): krem pucat #f8f6f3; hitam #0e0807; putih #fff. Gradien halaman 500: putih ke mint/biru (dari observasi browser).
- Font (terminal): tidak tercatat (tidak ada font-family di CSS Nuxt yang terdownload); build memakai Georgia, serif.
- Ukuran teks (terminal): tidak tercatat (tidak ada font-size di CSS). Breakpoint: min-width 1024 (27×), min-width 1240, max-width 1023/767. Radius: tidak tercatat.
- Easing tersering (terminal): cubic-bezier(.14,1,.34,1) (7×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Meridian Studio 99 at your doorstep"; logo script "Meridian Studio 99" di tengah (satu tampilan). Panel catatan: hero sebagian besar kosong — viewport krem pucat hanya menampilkan header pill dan, di satu tampilan, logo script "Meridian Studio 99" di tengah — padahal H1 ada di page content.
2. Work With Us (H2 "Work With Us"): Meridian Studio 99 merancang/merencanakan/menyelenggarakan company Meridian Studio 99.
3. THE PEOPLE (H2 "THE PEOPLE"): section thesis hitam; teks mulai sangat low-contrast lalu mencerah baris demi baris saat scroll.
4. THE PLACE (H2 "THE PLACE").
5. Offsites (H2 "Offsites").
6. THE PURPOSE (H2 "THE PURPOSE").
7. THE Meridian Studio 99 WAY (H2 "THE Meridian Studio 99 WAY").
8. Join the community (H2 "Join the community"): sign-up komunitas; area krem kosong besar di sekitarnya (mungkin spacing minimal yang disengaja).
9. Open Roles (H2 "Open Roles"): "Operations Lead", "Logistics & Travel Coordinator".
10. Footer: "This is the room. These are the people. We are Meridian Studio 99." + "INSTAGRAM" dan "CONTACT" + logo script.

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA — tidak ada harga di halaman mana pun; /pricing 500 sehingga tidak ada harga yang bisa diperoleh.
- Tidak ada nama testimonial.

## 7. DETAIL HOMEPAGE
- H1: "Meridian Studio 99 at your doorstep" (browser). H1 di HTML mentah: "Gathering the few who move the many" — build mengikuti browser.
- H2 (urutan): "Work With Us", "THE PEOPLE", "THE PLACE", "Offsites", "THE PURPOSE", "THE Meridian Studio 99 WAY", "Join the community", "Open Roles".
- Testimonial: tidak ada nama testimonial yang terlihat.
- Loading/blank: hero sebagian besar kosong di screenshot; area krem kosong besar di sekitar community; image check 0 decoded di sebagian besar tampilan homepage, 1 decoded di satu tampilan tengah, 0 pending, 0 unavailable. Tidak ada video/iframe.
- Animasi/gerakan: teks thesis hitam mulai sangat low-contrast lalu mencerah baris demi baris saat scroll; section-section berikutnya fade-in saat scroll.
- Reload: satu reload; halaman kembali ke posisi footer, bukan ke atas; bagian atas kembali krem kosong dengan hanya header pill terlihat.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Video/iframe: TIDAK ADA.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero blank | hero sebagian besar kosong — viewport krem pucat, hanya header pill + logo script (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Thesis text brightens | teks thesis hitam mencerah baris demi baris saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Sections fade in | section-section berikutnya fade-in saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Empty pale areas | area krem kosong besar di sekitar community (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Clip-path transition | transition clip-path 1s cubic-bezier(.14,1,.34,1) .2s ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 6 | Opacity transitions | transition opacity .4s/.6s/.8s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 7 | Transform transitions | transition transform .8s/1s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 8 | Color transitions | transition color .8s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 9 | 500 error pages | 4 dari 5 subpage 500 (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video/iframe di HTML mentah | 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; 1 &lt;h1&gt; mentah ("Gathering the few who move the many") vs H1 browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Link "INSTAGRAM", "CONTACT" (statis).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;) — sebenarnya tidak ada gambar yang teramati.

## 9. SUBPAGE
- /pricing — 500, tanpa redirect. Title "Meridian Studio 99". Hanya "500" dan "Cannot read properties of null (reading 'find')" di atas gradien putih-ke-mint/biru. Tanpa H1/H2, konten, harga, cookie banner.
- /about — redirect /about → /about/ (trailing slash). Title "Meridian Studio 99 | About". H2 "WHO WE ARE"; H1 "ABOUT US". Teks atas: "We are a team of Meridian Studio 99" / "obsessives." (abu-abu pucat, fade-in). Heading di bawah tampilan atas (dari page content, tidak di-scroll secara visual): "A word from Meridian Studio 99", "MEET THE Meridian Studio 99 TEAM", "SELECT CLIENTS"; nama tim Garrett Fowler, Tyler DiValerio, Jessica Hoffman. Tanpa cookie banner, harga, video/iframe di atas.
- /blog — 500, tanpa redirect. Title "500 - Internal Server Error | Nuxt". Pesan "500" yang sama. Tanpa H1/H2, konten, cookie banner.
- /contact — 500, tanpa redirect. Title "500 - Internal Server Error | Nuxt". Pesan "500" yang sama. Tanpa H1/H2, konten, cookie banner.
- /careers — 500, tanpa redirect. Title "Meridian Studio 99". Pesan "500" yang sama. Tanpa H1/H2, konten, cookie banner.

## 10. FOOTER
- "This is the room. These are the people. We are Meridian Studio 99." + "INSTAGRAM" dan "CONTACT" + logo script.

## 11. ALUR PENGGUNA
- Homepage dan /about hidup; /pricing, /blog, /contact, /careers 500; tanpa 404.

## 12. YANG BELUM PASTI
- H1 HTML mentah "Gathering the few who move the many" vs H1 browser "Meridian Studio 99 at your doorstep" — build mengikuti browser (preseden Affinity batch 162); varian mentah dicatat di sini dan TIDAK dibangun.
- 0 &lt;video&gt;, 0 &lt;iframe&gt;, 0 "USD", 0 "loader" di HTML mentah.
- H1 counts: 1/0/1/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9.
