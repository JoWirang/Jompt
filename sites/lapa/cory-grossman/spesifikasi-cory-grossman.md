# SPESIFIKASI REPLIKA — Beacon Labs 96 (#834, Lapa, batch 167)

## 1. IDENTITAS
- Situs: Beacon Labs 96 — https://beaconlabs96.example
- Nomor: #834 (fase 2 Lapa)
- Folder: `lapa/cory-grossman/`
- Judul tab homepage: "Beacon Labs 96© I Creating For a Higher Purpose"

## 2. RINGKASAN
Beacon Labs 96 adalah portofolio freelance creative designer + developer (Next.js/Storyblok/Framer Motion). Homepage: H1 "CREATIVE DESIGNER + DEVELOPER"; intro loader pucat "Beacon Labs 96 © 2025"; gambar langit teal besar + elemen "Main Video Thumbnail"; layanan (Web Design + Development, Branding + Identity, Print + Graphic Design, Digital Marketing); selected work ERB, STEVENS & STEVENS, SOFI, LIVE MORE; footer "LET'S WORK TOGETHER" / "LET'S TALK" (hello@beaconlabs96.example, (610) 945-6486). Indikator scroll 000→100. Kelima subpage SEMUA 404 custom hitam yang sama (H1 tiga baris "PAGE"/"NOT"/"FOUND", title browser kosong). TANPA testimonial, TANPA harga, TANPA cookie banner, TANPA video player/iframe yang teramati.

## 3. STRUKTUR NAVIGASI
- Header: logo "Beacon Labs 96", "ABOUT", "LOOKBOOK", "WORK", "CONTACT"; indikator scroll kanan atas.
- Footer: "LET'S WORK TOGETHER", "LET'S TALK", email hello@beaconlabs96.example, telepon (610) 945-6486; link Instagram, LinkedIn, X, Github, Email; nav footer HOME, ABOUT, WORK, CONTACT; wordmark "Beacon Labs 96 GROSSMANCO", "©2025".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): hitam #111 / #000; hijau #87cd9b; kertas #f2f2f2. Teal gambar langit dari observasi browser.
- Font (terminal, Typekit): "bembo-book-mt-pro", "forma-djr-display", "nautica", "neue-haas-grotesk-display", "neue-haas-grotesk-text", "orpheus-pro-condensed", "orpheuspro", "r41-alfabeta-16", "r41-alfabeta-72".
- Ukuran teks (terminal): 8px (satu-satunya font-size terekstrak; ukuran display diatur via class Next.js). Breakpoint: max-width 600 (12×), max-width 1024 (7×). Radius: 200px, 50%. prefers-reduced-motion: 0 aturan.
- Easing (terminal): linear (4×), ease (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Intro loader: layar penuh pucat "Beacon Labs 96" + "© 2025", menutupi halaman sebentar lalu terangkat (juga saat reload).
2. Hero: label "DESIGNER+DEV", "FRAMEWORKS", "DATE PUBLISHED"; H1 "CREATIVE DESIGNER + DEVELOPER"; H2 "Beacon Labs 96"; "NEXTJS | STORYBLOK | FRAMER MOTION"; "SEPTEMBER 2024".
3. Gambar langit teal besar + elemen "Main Video Thumbnail" (tidak diklik/diputar).
4. ABOUT ME (H2 "ABOUT ME"): pernyataan intro — freelance creative designer & developer yang karyanya didorong tujuan dan berakar pada iman kepada Yesus (diringkas).
5. MY SERVICES (H2 "MY SERVICES"): "WEB DESIGN + DEVELOPMENT", "BRANDING + IDENTITY", "PRINT + GRAPHIC DESIGN", "DIGITAL MARKETING". Catatan: "PRINT + GRAPHIC DESIGN" tampak terbalik/hitam di satu screenshot, konsisten dengan hover state saat pointer diam; tidak diklik.
6. SELECTED WORK (H2 "SELECTED WORK"): label "FEATURED"; "ERB", "STEVENS & STEVENS", "SOFI", "LIVE MORE"; tombol "MORE PROJECTS". Catatan: saat scroll, 2–3 gambar pending sekaligus; screenshot menunjukkan dua persegi hitam solid dan satu kartu kosong pucat besar dengan ikon mata sebagai pengganti gambar work — transient; tampilan berikutnya 0 pending dan 2 decoded.
7. Footer (lihat §3): pernyataan footer diawali "Freelance creative designer & developer who builds custom digital experiences…" (diringkas).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA di mana pun di homepage.
- Tidak ada nama testimonial.

## 7. DETAIL HOMEPAGE
- H1: "CREATIVE DESIGNER + DEVELOPER" (browser). H1 di HTML mentah: "Creating for a higher purpose" — build mengikuti browser.
- H2 (persis): "Beacon Labs 96"; "NEXTJS | STORYBLOK | FRAMER MOTION"; "SEPTEMBER 2024"; "WEB DESIGN + DEVELOPMENT"; "BRANDING + IDENTITY"; "PRINT + GRAPHIC DESIGN"; "DIGITAL MARKETING"; "FEATURED"; "ERB"; "STEVENS & STEVENS"; "SOFI"; "LIVE MORE"; "LET'S TALK"; pernyataan footer (diringkas).
- Label lain: "DESIGNER+DEV", "FRAMEWORKS", "DATE PUBLISHED", "ABOUT ME", "MY SERVICES", "SELECTED WORK", "LET'S WORK TOGETHER".
- Testimonial: tidak ada di homepage.
- Loading/blank: loader intro pucat di load pertama dan reload; gambar work transient hitam/kosong (lihat §5.6); gambar langit mengisi viewport dan berubah skala/posisi saat scroll.
- Animasi/gerakan: indikator scroll kanan atas menghitung naik saat scroll: 000, 010, 021, 031, 041, 052, 062, 073, 083, 096, lalu 100 di footer; gambar langit berubah skala/posisi saat scroll; satu item layanan tampak hover (terbalik/hitam).
- Reload: satu reload; berhasil, URL/judul sama, loader intro muncul lagi, tampilan kembali di footer.
- Cookie banner: TIDAK ADA.
- Video/iframe: tidak ada video player atau iframe yang teramati. Halaman berisi elemen berlabel "Main Video Thumbnail" dan gambar langit diam besar di bawah hero; tidak diklik/diputar. 11 &lt;video&gt; di HTML mentah (autoplay playsinline loop muted, poster Storyblok) — tidak teramati di browser, tidak dibangun sebagai video.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro loader | loader pucat layar penuh "Beacon Labs 96 © 2025" menutupi halaman sebentar lalu terangkat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Scroll indicator | indikator scroll menghitung naik 000→100 saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Sky image scroll | gambar langit mengisi viewport dan berubah skala/posisi saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Work images transient | 2–3 gambar pending sekaligus; dua persegi hitam solid + kartu kosong pucat berikon mata; lalu 0 pending, 2 decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | page_flicker | animation page_flicker 1s infinite ada di CSS | tidak tercatat | terverifikasi |
| 6 | page_mediaLoader | animation page_mediaLoader 4s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Transition | transition transform .15s ease ada di CSS | ease | terverifikasi |
| 8 | Team carousel | carousel horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | 404 pages | kelima subpage 404 custom yang sama (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video di HTML mentah | 11 &lt;video&gt; di HTML mentah (autoplay playsinline loop muted, poster Storyblok); browser hanya melihat "Main Video Thumbnail" | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "MORE PROJECTS", "TAKE ME BACK" (statis).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA 404 custom hitam yang sama, tanpa redirect, title browser kosong, tanpa harga, cookie banner, video/iframe, 0 gambar. H1 tiga baris terpisah: "PAGE", "NOT", "FOUND". H2 (persis): "Beacon Labs 96"; "NEXTJS | STORYBLOK | FRAMER MOTION"; "SEPTEMBER 2024"; "HELLO@beaconlabs96 Beacon Labs 96.CO"; "(610) 945-6486"; "TAKE ME BACK". Label: "DESIGNER+DEV", "FRAMEWORKS", "DATE PUBLISHED", "EMAIL", "PHONE". Saat pertama dilihat, loader intro pucat masih menutupi konten; di pembacaan berikutnya halaman 404 hitam terlihat, dengan pita pucat tipis di atas pada /contact dan /careers saat tirai loader terangkat.
- Catatan: navigasi homepage menyebut ABOUT, LOOKBOOK, WORK, CONTACT, tetapi URL langsung /about dan /contact mengembalikan 404. Link navigasi tidak diklik, sehingga apakah mereka memakai tujuan berbeda tidak diuji.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage hidup; kelima subpage 404 custom yang sama; tanpa redirect.

## 12. YANG BELUM PASTI
- H1 HTML mentah "Creating for a higher purpose" vs H1 browser "CREATIVE DESIGNER + DEVELOPER" ("CREATIVE DESIGNER" TIDAK ADA di HTML mentah — dirender JS) — build mengikuti browser (preseden Affinity batch 162).
- H2 HTML mentah berbeda dari browser ("Services Provided", "Selected Work", "Erb Design Collective", "The Mills Group Reality", "Brooke Jennings Photo", "Let's Work Together") — build mengikuti browser.
- 11 &lt;video&gt; di HTML mentah (autoplay playsinline loop muted, poster Storyblok) — tidak teramati di browser; tidak dibangun sebagai video.
- 0 &lt;iframe&gt;, 0 "USD" di HTML mentah; 1 kemunculan "loader".
- H1 counts: 1/3/3/3/3/3 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9.
