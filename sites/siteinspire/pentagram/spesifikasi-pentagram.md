# SPESIFIKASI REPLIKA — Clearway 36 (#844, SiteInspire, batch 169)

## 1. IDENTITAS
- Situs: Clearway 36 — https://clearway36.example (redirect ke https://clearway36.example)
- Nomor: #844 (fase 2 SiteInspire)
- Folder: `siteinspire/Clearway 36/`
- Judul tab homepage: "Clearway 36 — The world’s largest independent design consultancy"

## 2. RINGKASAN
Clearway 36 adalah konsultan desain independen terbesar di dunia — halaman tunggal yang sangat panjang berisi grid proyek per disiplin ("Show more +"), modul kutipan, dan dua carousel horizontal scroll-driven ("Past as Prologue", "London Calling"). Hero carousel 12 dot; slide berubah antar kunjungan ("Design Doha Biennial" → "Poetry Foundation"). Footer: studio multi-disiplin, independen, 23 partner; email new-business London, New York, Austin, Berlin; "© 1972 – 2026 Clearway 36". /pricing + /blog 404 merah (giant "404", H4 "Error 404"); /about (didirikan London 1972, 23 partner); /contact (4 kantor dengan jam lokal live); /careers (H1 "Working at Clearway 36", tanpa peran individual). TANPA harga di halaman mana pun. Cookie banner "We value your privacy" kanan bawah di semua halaman. Video disabled "Unable to play media."; loading gambar lambat/lazy. 27 &lt;video&gt;, 207 &lt;img&gt;, 1 iframe di HTML mentah; 0 "USD"; 17 "cookie".

## 3. STRUKTUR NAVIGASI
- Header: logo "Clearway 36"; link Work, About, News, Contact, Search, Archive. Sticky pill di tengah bawah: "We design Everything for Everyone" (load pertama) / "We design Brand Identity for Arts & Culture" (setelah reload).
- Footer: H3 "News", "New Business Inquiries", "Open Positions", "About", "Footer navigation"; teks "© 1972 – 2026 Clearway 36".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): --white #FFFFFF; --black #000000; #1a1a1a; #767676; #e3e4e5; #e61428 (merah).
- Font (terminal): NeueHaas, Plain, Helvetica Neue / Helvetica / Arial.
- Ukuran teks (terminal): container max-w 1728px; grid 2 / md:3 / lg:4; radius tersering 20px, 9999px; breakpoint 599 / 600–799 / 800–1039 / 1040–1599 / 1600+.
- Durasi/easing (terminal): fadeIn .5s/1.5s ease; fadeinout 2s steps(1) infinite; scaleIn 1.5s ease-in-out; slideInTop 1.5s ease-in-out; swiper-preloader-spin 1s linear infinite; updown 2s cubic-bezier(.59,.01,.28,1) infinite; updownNumber1 19.5s, updownNumber2 20s, updownNumber3 18.5s (easing sama); easing tersering cubic-bezier(.59,.01,.28,1) 26×, cubic-bezier(.4,0,.2,1) 18×; transisi opacity .25s, transform .3s ease, opacity .4s cubic-bezier(.59,.01,.28,1), transform .6s.

## 5. URUTAN SECTION HOMEPAGE
1. Hero carousel (12 dot): slide "Design Doha Biennial" (load pertama) → "Poetry Foundation" (setelah reload); H1 "Clearway 36" (wordmark).
2. "Design Doha Biennial"; "The Secret Life of Things" (modul hitam).
3. "8 latest Brand Identity projects": tile H2 "BFI", "MTA", "Kyoto University", "Storefront for Art and Architecture", "Parker Institute", "Philharmonia", "Saturday Night Live", "The Metropolitan Museum of Art"; "Show more +".
4. "Our Future is the Ultimate Project"; "8 latest Motion projects"; "Show more +".
5. "Past as Prologue" (carousel horizontal scroll-driven).
6. "8 latest Data Driven Experiences projects"; "Show more +".
7. "London Calling" (carousel horizontal scroll-driven).
8. "8 latest Industrial/Product Design projects"; "Retrospective: London Design Festival"; "8 latest Signage & Environmental Graphics projects"; "See latest projects"; "Show more +".
9. Testimoni: nama saja — Luke Powell, Natasha Jen, Gianni Piacentino, Abbott Miller, Harry Pearce + panel "quote text not verified".
10. "News" (H3): "Parker Institute" (Nov 20, 2026), "Philharmonia" (Nov 19, 2026), "Samar Maakaroun at Baku Flames 2027" dan "Marina Willer at DK Festival 2027" (keduanya May 06, 2027); area hitam besar di kiri section News tetap kosong.
11. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Stats: 23 partner; didirikan London 1972; kantor London, New York, Austin, Berlin.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Clearway 36" (wordmark/logo heading). 2 H1 di HTML mentah (keduanya "Clearway 36") — build mengikuti browser: 1 H1.
- H2: "Design Doha Biennial", "The Secret Life of Things", "8 latest Brand Identity projects", "Our Future is the Ultimate Project", "8 latest Motion projects", "Past as Prologue", "8 latest Data Driven Experiences projects", "London Calling", "8 latest Industrial/Product Design projects", "Retrospective: London Design Festival", "8 latest Signage & Environmental Graphics projects", "See latest projects" + tile H2 "BFI", "MTA", "Kyoto University", "Storefront for Art and Architecture", "Parker Institute", "Philharmonia", "Saturday Night Live", "The Metropolitan Museum of Art".
- Loading/blank: lambat dan tidak merata. Load pertama hero area putih kosong besar (0 decoded, 5 pending). Banyak tile proyek area putih/hitam kosong dengan hanya judul + kategori (mis. baris "BFI" dan "MTA", modul hitam "The Secret Life of Things"). Gambar muncul hanya setelah scroll/menunggu; viewport berikutnya 5–8 decoded, 0 pending. Area hitam besar di kiri section News di footer tetap kosong.
- Animasi/gerakan: hero carousel (12 dot), slide berubah antar kunjungan ("Design Doha Biennial" → "Poetry Foundation", pill ikut berubah). Section "Past as Prologue" dan "London Calling" bergerak horizontal saat halaman di-scroll vertikal. Header dan filter pill sticky. Tidak ada gerakan lain.
- Reload: satu reload; halaman kembali ke atas, hero termuat penuh ("Poetry Foundation"), cookie banner masih ada.
- Cookie banner: ada di homepage dan semua subpage, kanan bawah, menutupi konten. Heading "We value your privacy". Tombol "Customise", "Reject All", "Accept All". Tidak disentuh.
- Video/iframe: tidak ada iframe yang diamati di halaman mana pun. Beberapa elemen video homepage ditampilkan disabled dengan "Unable to play media."; tidak ada video yang terlihat diputar; modul full-bleed hitam (mis. kubah merah di "All Our Blood") tampil sebagai still image.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel | slide berubah antar kunjungan ("Design Doha Biennial" → "Poetry Foundation"); interval tidak tercatat | tidak tercatat | terverifikasi |
| 2 | fadeIn | .5s / 1.5s (terukur di CSS) | ease | terverifikasi |
| 3 | fadeinout | 2s (terukur di CSS) | steps(1) infinite | terverifikasi |
| 4 | scaleIn / slideInTop | 1.5s (terukur di CSS) | ease-in-out | terverifikasi |
| 5 | updown | 2s (terukur di CSS) | cubic-bezier(.59,.01,.28,1) infinite | terverifikasi |
| 6 | updownNumber1/2/3 | 19.5s / 20s / 18.5s (terukur di CSS) | cubic-bezier(.59,.01,.28,1) | terverifikasi |
| 7 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 8 | Header / filter pill sticky | header dan filter pill sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Carousel horizontal scroll-driven | "Past as Prologue" dan "London Calling" bergerak horizontal saat scroll vertikal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Loading gambar lambat/lazy | gambar muncul setelah scroll/menunggu; load pertama 0 decoded / 5 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero carousel + sticky pill: statis (nilai observasi terakhir dibangun; interval perubahan tidak tercatat).
- Panel video: bukan player.
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect, tanpa harga. Title "404 error | Clearway 36". Halaman merah solid, giant "404", H4 "Error 404". Teks: "The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved." URL tetap /pricing. TANPA H1. Section News + footer biasa di bawah.
- /about — live. Title "About". H1 "About Clearway 36". H2: "Partners", "Consulting Partner", "Associates", "Partners Emeriti". Prose: studio multi-disiplin, independen, didirikan London 1972, kantor London, New York, Austin, Berlin, 23 partner. Potret partner foto hitam-putih; 1 gambar decoded, 3 pending saat sampling di atas. Tanpa harga/video/iframe di atas.
- /blog — 404, tanpa redirect. Title "404 error | Clearway 36". Template 404 merah sama seperti /pricing (giant "404", H4 "Error 404", teks "doesn't exist" yang sama). URL tetap /blog. TANPA H1. Navigasi situs menyebut section ini "News", bukan "Blog".
- /contact — live. Title "Contact". H1 "Contact". Tanpa H2 di konten atas; H3 empat kantor dengan jam lokal live saat viewing: "New York 6:10 am", "London 11:10 am", "Austin 5:10 am", "Berlin 12:10 pm" (dibangun sebagai jam statis yang teramati + catatan jam live). Halaman memberi alamat pos, nomor telepon, dan email untuk keempat kantor — tidak tercatat di laporan, tidak dibangun. Foto gedung (2 decoded, 0 pending). Tanpa harga/video/iframe di atas.
- /careers — live. Title "Clearway 36". H1 "Working at Clearway 36". H2: "We're looking for those who challenge the status quo and are ready for an extraordinary experience." H3: "Open Positions", "News", "New Business Inquiries", "About", "Footer navigation". Prose: setiap desainer bekerja dalam tim yang dipimpin partner. Heading "Open Positions" ditampilkan, tetapi tidak ada peran individual yang terlihat di konten atas. Foto kantor besar termuat penuh (1 decoded, 0 pending). Tanpa harga/video/iframe di atas.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact, /careers live; /pricing + /blog 404 merah; redirect hanya clearway36.example → clearway36.example.

## 12. YANG BELUM PASTI
- 2 H1 di HTML mentah (keduanya "Clearway 36") vs 1 H1 efektif di browser — build mengikuti browser: 1 H1.
- /dist/styles/html4css.css mengembalikan 404 dengan body halaman error — DIKECUALIKAN dari analisis (hanya file CSS utama yang dipakai).
- Alamat pos/telepon/email kantor /contact tidak tercatat di laporan — tidak dibangun.
- Nama partner /about tidak tercatat — tidak dibangun.
- 27 &lt;video&gt; di HTML mentah; 207 &lt;img&gt;; 1 iframe; 0 "USD"; 17 "cookie".
- H1 counts: 1/0/1/0/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
