# SPESIFIKASI REPLIKA — Kestrel Works 51 (#860, SiteInspire, batch 172)

## 1. IDENTITAS
- Situs: Kestrel Works 51 — https://kestrelworks51.example (tanpa redirect)
- Nomor: #860 (fase 2 SiteInspire)
- Folder: `siteinspire/Kestrel Works 51/`
- Judul tab homepage: "Kestrel Works 51 | A Deviation from the Norm"

## 2. RINGKASAN
Kestrel Works 51 adalah agensi kreatif — homepage H1 city ticker "LOS ANGELES | NEW YORK | TORONTO | LONDON | PARIS | SHANGHAI |", hero definition text (glitch/scramble), philosophy + talent, work list 7 klien, footer. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 template sama TANPA H1/H2. Gambar load lambat (sampai 8 pending). TANPA harga di halaman mana pun. TANPA cookie banner. TANPA video/iframe.

## 3. STRUKTUR NAVIGASI
- Header: logo "Kestrel Works 51"; navigasi Philosophy, Work, People, Network + language selector English.
- Footer: Privacy Policy, Terms of Use, DE&I, Home, Philosophy, People, Work, Network, LinkedIn, Instagram, "© 2026 Kestrel Works 51 - All rights reserved".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #fff, #000, #272727, #3e3e3e, #f6f6f6, #f0523d (merah-oranye — red bar), #A9A9A9, #0e0e0e, #e7e7e7, #00b2ff, #FAFAFA.
- Font (terminal): display sans, text sans, sans, sans.
- Ukuran teks (terminal): font-size tersering 12px, 14px, 1rem, 13px, 16px, 11px; Marquee h1 line-height 1.4; radius 50% (38 aturan), 100%, 300px, .4rem; breakpoint max-width 767px / 575px / 432px, min-width 768px / 576px / 992px; prefers-reduced-motion: reduce ada (11 aturan).
- Durasi/easing (terminal): image-fade-in 600ms cubic-bezier(.4,0,.2,1) forwards; gallery-image-enter/exit .5s ease-in-out both; underlineSlideIn/Out .6s cubic-bezier(.19,1,.22,1) forwards; spin/sqs-spin 1s linear infinite; cart-loader-spin 1s linear infinite; portfolio mask 600ms both; transisi color .6s cubic-bezier(.19,1,.22,1), all .3s ease, all .2s ease; easing tersering cubic-bezier(.4,0,.2,1). Marquee a site builder JS-driven — durasi tidak ada di CSS.

## 5. URUTAN SECTION HOMEPAGE
1. Red bar tipis di atas halaman.
2. Hero: H1 city ticker + definition text (glitch/scramble) + hero photo-collage strip.
3. "A DEVIATION FROM THE NORM" (philosophy).
4. "WE EMBRACE CREATIVITY WITHOUT LIMITS." (talent).
5. "DEFINED BY THE UNCOMFORTABLE" (+ gambar blok merah solid).
6. Work: Don Aurelio, Starbrew, Brewmeister, Swiftfin, Johnny Rambler, Brew Light, Dosewell.
7. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "LOS ANGELES | NEW YORK | TORONTO | LONDON | PARIS | SHANGHAI |" (city ticker, diulang). Di HTML mentah setiap item ticker adalah elemen &lt;h1&gt; sendiri (class Marquee-item Marquee-item--text, line-height 1.4) — build mengikuti observasi browser dengan satu H1 ticker.
- H2: "A DEVIATION FROM THE NORM"; "WE EMBRACE CREATIVITY WITHOUT LIMITS."; "DEFINED BY THE UNCOMFORTABLE".
- Philosophy dirangkum: traditional models tidak dibangun untuk menang, didorong ketakutan dan survival, jadi Kestrel Works 51 membangun sesuatu yang berbeda — deviation from the norm. Talent dirangkum: hire for perspective, bukan comfort — progressive, diverse thinkers yang challenge assumptions.
- Work (klien + tipe + ringkasan satu baris): Don Aurelio — Activation; Starbrew — Integrated Campaigns; Brewmeister — Innovation; Swiftfin — Design; Johnny Rambler — Integrated Campaigns; Brew Light — Long-form Content; Dosewell — IP. Ringkasan satu baris per item tidak tercatat di laporan — tidak dibangun.
- Testimonials: tidak ada di homepage mana pun.
- Loading/blank: gambar load lambat dan berulang kali masih pending saat screenshot diambil — sampai 8 pending dan 0 decoded di satu viewport saat scroll. Work grid dan area carousel besar tampil sebagai area hitam kosong besar saat scroll, dan gambar di samping "DEFINED BY THE UNCOMFORTABLE" tampil sebagai blok merah solid di dua view. Tidak ada gambar yang dilaporkan "unavailable" (0 di setiap view), dan saat kembali ke atas, viewport itu menunjukkan 3 decoded, 0 pending, dengan hero photo-collage strip terlihat — jadi ini loading lambat/tidak lengkap saat sampling, bukan failure permanen yang terkonfirmasi.
- Animasi/gerakan: hero definition text ("DEVIATION OR DEPARTURE FROM THE COMMON ORDER, FORM OR RULE. SYN: ABNORMALITY, DEVIATION, ECCENTRICITY, EXCEPTION, IRREGULARITY, RARITY") tampak terdistorsi/smeared di setiap screenshot, konsisten dengan animasi glitch/scramble yang sedang berjalan; city ticker mengulang enam nama kota; thin red bar/rule di atas halaman.
- Reload: satu reload dari footer; URL dan title sama, tetap di posisi scroll footer, tanpa cookie banner, gambar masih pending di viewport itu (0 decoded, 3 pending).
- Cookie banner: tidak ada sepanjang waktu — saat load pertama, setiap langkah scroll, setelah reload, dan saat kembali ke halaman.
- Video/iframe: tidak ada; tidak ada elemen video atau iframe yang terdaftar di halaman.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | City ticker marquee | tidak tercatat (marquee JS-driven, durasi tidak ada di CSS) | tidak tercatat | terverifikasi |
| 2 | Hero definition text glitch/scramble | tidak tercatat (animasi teramati, durasi tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Work grid + carousel hitam kosong saat scroll | gambar pending sampai 8, 0 decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Gambar "DEFINED BY THE UNCOMFORTABLE" blok merah | blok merah solid di dua view (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Hero photo-collage strip ter-decode saat kembali ke atas | 3 decoded, 0 pending saat kembali ke atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | image-fade-in | 600ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) forwards | terverifikasi |
| 7 | gallery-image-enter / exit | .5s (terukur di CSS) | ease-in-out both | terverifikasi |
| 8 | underlineSlideIn / underlineSlideOut | .6s (terukur di CSS) | cubic-bezier(.19,1,.22,1) forwards | terverifikasi |
| 9 | spin / sqs-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 10 | Transisi color / all | .6s / .3s (terukur di CSS) | cubic-bezier(.19,1,.22,1) / ease | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Ticker marquee JS-driven di situs live — durasi tidak ada di CSS; ticker di build berupa baris statis.
- Definition text hanya fade-in (image-fade-in 600ms) di build; durasi scramble tidak diklaim.
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "Kestrel Works 51". TANPA H1/H2. Teks "We couldn't find the page you're looking for. Go Back Home". Tanpa harga, cookie banner, video, iframe. 1 gambar decoded (logo header), 1 gambar kecil pending.
- /about — 404, tanpa redirect. Title "Kestrel Works 51". 404 identik, kata dan layout sama. TANPA H1/H2. Tanpa harga, cookie banner, video, iframe.
- /blog — 404, tanpa redirect. Title "Kestrel Works 51". 404 identik. TANPA H1/H2. Tanpa harga, cookie banner, video, iframe.
- /contact — 404, tanpa redirect. Title "Kestrel Works 51". 404 identik. TANPA H1/H2. Tanpa harga, cookie banner, video, iframe.
- /careers — 404, tanpa redirect. Title "Kestrel Works 51". 404 identik. TANPA H1/H2. Tanpa harga, cookie banner, video, iframe.
- Catatan: navigasi situs mengarah ke Philosophy, Work, People, Network — bukan ke kelima path yang diminta — sehingga kelima path itu mengembalikan halaman 404 situs.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; kelima sub-halaman 404 template sama, tanpa redirect.

## 12. YANG BELUM PASTI
- Di HTML mentah, ticker terdiri dari banyak elemen &lt;h1&gt; individual (setiap kota + separator, diulang) — build mengikuti observasi browser (satu H1 ticker); varian mentah dicatat di sini menunggu verifikasi Moy.
- Ringkasan satu baris per item work tidak tercatat di laporan — tidak dibangun.
- Literal "USD" di HTML mentah: 4 kali, semuanya di konfigurasi commerce a site builder (currenciesSupported, defaultCurrency "USD") — BUKAN copy terlihat; tidak ada harga di halaman mana pun.
- 0 &lt;video&gt; di HTML mentah; 32 &lt;img&gt;; 0 iframe.
- H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 13.
