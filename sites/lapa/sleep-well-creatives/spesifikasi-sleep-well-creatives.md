# SPESIFIKASI REPLIKA — Folio System Studio (#841, Lapa, batch 169)

## 1. IDENTITAS
- Situs: Folio System Studio — https://foliosystemstudio.example
- Nomor: #841 (fase 2 Lapa)
- Folder: `lapa/sleep-well-creatives/`
- Judul tab homepage: "Folio System Studio"

## 2. RINGKASAN
Homepage TIDAK PERNAH terbaca — splash loading menetap sepanjang kunjungan (awal, 7 langkah scroll, dan setelah 1 reload). Yang terlihat hanya: latar krem bertekstur ringan, bulan pucat kecil dalam oval biru di dekat tengah, teks serif biru "Loading" / "Loading ...". Setelah reload, "Enter Site" sempat muncul sebentar, tumpang tindih dengan "Loading"; tidak diklik, jadi apakah itu membersihkan splash tidak teruji. Konten di balik splash hanya dari struktur halaman (tidak terverifikasi visual): H1 "Folio System Studio", "Folio System Studio", "CREATIVE"; layanan Photography, Videography, Graphics, Marketing; work "The Folio System Studio Edit", "Dreamy Designs", "Sweet Dreams"; section About / Founder & Creative Director; statistik 350+, 120+, 98%, 10+; footer dengan email, telepon, alamat, jam buka, "© 2025 Folio System Studio". SEMUA 5 sub-halaman 404 polos identik. TIDAK ADA harga, cookie banner, video, atau iframe yang terlihat. 15 &lt;video&gt; di HTML mentah — tidak satu pun teramati di browser (splash menutupi semuanya).

## 3. STRUKTUR NAVIGASI
- Header/navigasi: tidak pernah terlihat (splash menutupi halaman).
- Footer (dari struktur, BELUM TERVERIFIKASI): "hello@foliosystemstudio.example", "+1 (555) 123-4567", "123 Dream Street, Sleepy Hollow, NY 10591", "Mon - Fri: 9am - 6pm", "Sat: 10am - 4pm", "© 2025 Folio System Studio".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): krem --soft #fef1d0; biru --color #0042af; biru gelap --dark-blue #010d6e; biru lembut --color-soft #4589f7; hitam --black #010101.
- Font (terminal): "Editorial", "NM_Light", "NM_Medium" (fallback Arial/Helvetica).
- Ukuran teks H1: tidak tercatat di CSS (class .hero__title__h1 tanpa font-size yang ditemukan). Breakpoint Webflow: max-width 991/767/479; min-width 768.
- Durasi/easing (terminal): spin .8s linear infinite; transition opacity .3s linear (bunny player), all .6s cubic-bezier(.625,.05,0,1), transform .15s ease-in-out, background-color .1s. Lenis smooth scroll (lenis.css ter-link di HTML).

## 5. URUTAN SECTION HOMEPAGE
1. Splash loading (satu-satunya yang terlihat): latar krem, bulan pucat dalam oval biru, teks "Loading" / "Loading ...", "Enter Site" sempat muncul setelah reload.
2. Hero (struktur, tidak terlihat): H1 "Folio System Studio", "Folio System Studio", "CREATIVE".
3. Services (struktur, tidak terlihat): "Photography", "Videography", "Graphics", "Marketing".
4. Work (struktur, tidak terlihat): "The Folio System Studio Edit", "Dreamy Designs", "Sweet Dreams".
5. About (struktur, tidak terlihat): "About" / "Founder & Creative Director".
6. Stats (struktur, tidak terlihat): 350+, 120+, 98%, 10+ (label tidak tercatat).
7. Footer (struktur, tidak terlihat): lihat §3.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun.
- Stats (dari struktur, label tidak tercatat): 350+, 120+, 98%, 10+.

## 7. DETAIL HOMEPAGE
- H1: 3 — "Folio System Studio", "Folio System Studio", "CREATIVE" (dari struktur halaman; tidak terverifikasi visual).
- H2: tidak ditemukan di struktur.
- Loading/blank: splash menetap sepanjang kunjungan; scroll menggerakkan konten di baliknya (gambar pending bergerak dari (1017, 319) ke (1017, -381)); browser melaporkan 1 gambar decoded di sebagian besar langkah, 1 pending di dua langkah (50×50 lalu 573×573, belum lengkap saat sampling); di langkah akhir 1 decoded, 0 pending, 0 unavailable — namun tetap hanya splash yang terlihat. Segera setelah reload: 0 decoded.
- Animasi/gerakan: hanya splash loading itu sendiri — titik-titik "Loading" dan tumpang tindih singkat "Enter Site" / "Loading" setelah reload. Tidak ada animasi konten homepage yang bisa diamati karena splash menutupi halaman.
- Reload: satu reload dilakukan; splash tetap, "Enter Site" sempat muncul.
- Cookie banner: TIDAK ADA — tidak terlihat dan tidak ada di struktur, di homepage maupun halaman 404.
- Video/iframe: TIDAK ADA yang terlihat, dan tidak ada di struktur menurut observasi browser. 15 &lt;video&gt; di HTML mentah (terminal) — tidak teramati di browser.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loading splash | splash "Loading" menetap sepanjang kunjungan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | "Enter Site" overlap | muncul sebentar setelah reload, tumpang tindih dengan "Loading" (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Pending image saat scroll | gambar pending bergerak saat scroll, (1017, 319) ke (1017, -381) (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Video di HTML mentah | 15 &lt;video&gt; di HTML mentah; tidak ada yang teramati di browser karena splash menutupi (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 5 | Bunny player transitions | 0.3s / 0.6s (terukur di CSS) | linear / cubic-bezier(.625,.05,0,1) | terverifikasi |
| 6 | Spin keyframe | 0.8s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Lenis smooth scroll | Lenis smooth scroll (terverifikasi di CSS, file lenis.css ter-link) | tidak tercatat | terverifikasi |
| 8 | Halaman 404 tanpa animasi | tidak ada animasi teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Webflow transitions | 0.15s / 0.1s (terukur di CSS) | ease-in-out | terverifikasi |
| 10 | Animasi konten homepage | tidak tercatat (splash menutupi halaman; konten tidak pernah terlihat) | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Splash loading: statis + animasi titik "Loading" (script.js mengganti teks tiap 0.8s — nilai script, bukan nilai situs).
- "Enter Site": teks statis + panel catatan (tidak diklik saat observasi).
- Semua konten di balik splash: dibangun sebagai struktur + panel catatan "tidak terverifikasi visual".
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — 404 polos. Title "404 - Page not found". H1 "Page not found"; teks "The page you are looking for doesn't exist or has been moved." Tanpa navigasi, home link, gambar, cookie banner, atau konten lain.
- /about — 404 polos, identik dengan /pricing.
- /blog — 404 polos, identik dengan /pricing.
- /contact — 404 polos, identik dengan /pricing.
- /careers — 404 polos, identik dengan /pricing.

## 10. FOOTER
- Lihat §3. Detail kontak BELUM TERVERIFIKASI (dari struktur di balik splash).

## 11. ALUR PENGGUNA
- Homepage tidak pernah terbaca (splash); /pricing, /about, /blog, /contact, /careers 404 polos identik; tanpa redirect.

## 12. YANG BELUM PASTI
- Semua konten di balik splash (H1, layanan, work, about, statistik, footer) TIDAK terverifikasi visual — build memakai struktur + panel catatan.
- Detail kontak footer tampak seperti konten placeholder/demo: nomor +1 (555) 123-4567 (blok 555) dan alamat "123 Dream Street, Sleepy Hollow, NY 10591" — JANGAN disajikan sebagai kontak asli yang terkonfirmasi.
- Label statistik (350+, 120+, 98%, 10+) tidak tercatat.
- 15 &lt;video&gt; di HTML mentah; 12 &lt;img&gt;; 0 iframe; 0 "USD"; 0 "cookie"; 30 "loader".
- H1 counts: 3/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 10.
