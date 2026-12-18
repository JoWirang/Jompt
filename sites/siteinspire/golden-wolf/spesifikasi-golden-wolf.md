# SPESIFIKASI REPLIKA — Harbor Craft 82 (#871, SiteInspire, batch 175)

## 1. IDENTITAS
- Situs: Harbor Craft 82 — https://harborcraft82.example
- Nomor: #871 (fase 2 SiteInspire)
- Folder: `siteinspire/golden-wolf/`
- Judul tab homepage: "Harbor Craft 82"

## 2. RINGKASAN
Harbor Craft 82 adalah studio animasi dan kreatif pemenang penghargaan — hero hitam dengan loading lambat (0 dari 8 gambar decoded di first load), 14 featured project (H4), /pricing dan /blog 404 ("SOZ, WE COULDN'T FIND THAT PAGE"), /about H1 "AWARD WINNING CREATIVE AGENCY SINCE 2013", /contact H1 "HOLLER AT US!" dengan perwakilan di 5 wilayah, /careers H1 "JOIN THE PACK" dengan satu peran. TANPA harga, TANPA testimoni, TANPA video/iframe. Cookie banner di semua halaman, TIDAK didismiss.

## 3. STRUKTUR NAVIGASI
- Header: logo "Harbor Craft 82" (H1 struktur saja) + nav Work / Culture / Careers / About / Contact + ikon X, Instagram, YouTube, LinkedIn.
- Footer: baris "Follow us on Instagram @harborcraft82" berulang + alamat London dan New York + hello@harborcraft82.example + +44 20 7253 6977 + "COPYRIGHT ©2026 Harbor Craft 82." + link TERMS / PRIVACY POLICY / COOKIE POLICY + ikon sosial.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #000, #fff, aksen #e6ff00 (2 — tombol Accept kuning).
- Font (terminal): fontGrotesk (var(--font-grotesk)).
- Durasi/easing (terminal): default transition .15s cubic-bezier(.4,0,.2,1); enter/exit .15s ease; accordion-down/up .2s ease-out; pulse 2s cubic-bezier(.4,0,.6,1) infinite; duration classes 200/300; easing tersering ease (17), ease-in-out (4), cubic-bezier(.4,0,.2,1) (2); prefers-reduced-motion 0.
- Layout (terminal): container max-w-7xl; grid md:grid-cols-2, md:grid-cols-3; breakpoint min-width 48rem (768px), 40rem (640px), 64rem (1024px), 80rem (1280px), 96rem (1536px); radius .25rem; inline &lt;style&gt; 790 karakter; CSS 1 file, 63.191 karakter.
- H1 mentah: 2 H1 kosong (logo link dengan img alt "Harbor Craft 82" 162.5×53 — header ganda di struktur). 2 &lt;video&gt; mentah vs 0 di observasi browser — dicatat §12, TIDAK dibangun sebagai video; 98 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (logo + nav).
2. Hero hitam + intro + link "FIND OUT MORE".
3. H2 "FEATURED PROJECTS" + 14 project tile (H4) + "VIEW ALL PROJECTS".
4. Footer (Instagram line berulang + alamat + kontak + copyright).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing dan /blog adalah 404 tanpa konten pricing.
- Stats (bukan harga): "25 WOLVES", "75+ AWARDS", "400K+ SOCIAL MEDIA FOLLOWERS", "7.3+ BILLION GIPHY VIEWS" (di /about, dari struktur).

## 7. DETAIL HOMEPAGE
- H1: 1 — "Harbor Craft 82" — HANYA di struktur (logo link/image text), tidak terlihat sebagai teks biasa.
- H2: "FEATURED PROJECTS" (terlihat saat scroll). Tidak ada H2 lain.
- Intro (diringkas): studio menyebut dirinya studio animasi dan kreatif pemenang penghargaan, dengan link "FIND OUT MORE".
- Featured projects (H4, urutan): "Loop Switch", "Jif", "Love, Death & Robots", "Dead By Daylight", "Dead Or Alive", "KDA", "The Loud House", "Hilda", "Sonic Prime", "Solar Opposites", "The Masked Singer", "Awwwards", "Stray", "The Secret World", lalu "VIEW ALL PROJECTS".
- Video/iframe: tidak ada elemen video atau iframe di struktur halaman mana pun; tidak ada yang playing; tidak ada kontrol video.
- Loading: loading lambat/lazy substansial di first capture, bukan error page. Homepage first load 0 dari 8 gambar decoded, 7–8 pending; hero hitam; beberapa tile proyek besar ("Loop Switch", "Dead Or Alive", "KDA", dll.) persegi hitam kosong sementara "Jif" dan "Dead By Daylight" sudah render. Di repeat load gambar render — /careers 18 decoded, 0 pending; /about 16 dari 17 decoded; gambar London di /contact render — jadi blank area adalah slow load, bukan failure permanen.
- Animasi/gerakan: tidak ada gerakan atau animasi yang terlihat di still view; tidak ada video yang playing. Baris Instagram berulang di footer mengindikasikan marquee di struktur, tapi gerakan TIDAK terverifikasi.
- Cookie banner: ada di semua halaman, di bawah, TIDAK didismiss. Teks: "This website uses cookies to ensure you get the best experience." + link "Privacy Policy". Tombol: "Accept" (kuning) dan "Decline" (tombol bundar dengan ikon X, berlabel "Decline" di struktur). Tetap terlihat sepanjang observasi, termasuk setelah reload homepage dan di setiap halaman berikutnya.
- Testimoni: tidak ada di halaman mana pun.
- Reload: homepage di-reload sekali; konten sama, urutan sama, cookie banner tetap ada. Browser mempertahankan posisi scroll footer setelah reload, jadi view reload adalah footer, bukan top. Tidak ada varian berbeda.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero hitam + tile hitam saat first load | hero hitam, 0 dari 8 gambar decoded, 7–8 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Tile proyek render ulang di repeat load | tile hitam lalu render di repeat load — /careers 18 decoded, 0 pending; /about 16 dari 17 decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | /about hero hitam | hero image hitam saat first capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Transisi default Tailwind | .15s (terukur di CSS, --default-transition-duration) | cubic-bezier(.4,0,.2,1) (terukur di CSS, --default-transition-timing-function) | terverifikasi |
| 5 | Keyframes enter/exit | .15s (terukur di CSS) | ease | terverifikasi |
| 6 | Keyframes accordion-down/up | .2s (terukur di CSS) | ease-out | terverifikasi |
| 7 | Keyframes pulse | 2s (terukur di CSS) | cubic-bezier(.4,0,.6,1) infinite | terverifikasi |
| 8 | Duration classes 200/300 | .2s/.3s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Footer Instagram marquee | tidak tercatat (gerakan marquee tidak terverifikasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner = panel + tombol (tidak didismiss); tombol tidak menjalankan aksi di replika.
- Fade-in hero replika memakai enter .15s ease (terukur di CSS situs).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://harborcraft82.example page title kosong. 404. H1 terlihat "SOZ, WE COULDN'T FIND THAT PAGE" + H1 struktur "Harbor Craft 82". Tanpa H2. Teks "WE'VE LOOKED EVERYWHERE BUT IT'S JUST NOT THERE." + link "GO HOME". Tidak ada harga; area ilustrasi 404 hitam/blank di first capture.
- /about — final URL https://harborcraft82.example title "About • Harbor Craft 82". H1 terlihat "AWARD WINNING CREATIVE AGENCY SINCE 2013" + H1 struktur "Harbor Craft 82". H2s (hanya di struktur, di bawah fold): "Overview", "JOIN THE PACK", "GW By The Numbers", "GW NEWS". Teks (diringkas): kantor di London, Jerman, dan New York; studio animasi dan desain yang didirikan 2013, bekerja di short-form content, 2D animation, dan layanan lain, dengan tim yang beragam. Angka: "25 WOLVES", "75+ AWARDS", "400K+ SOCIAL MEDIA FOLLOWERS", "7.3+ BILLION GIPHY VIEWS". Hero image besar di bawah H1 area hitam kosong di first capture.
- /blog — final URL https://harborcraft82.example page title kosong. 404, identik bentuknya dengan /pricing. H1 terlihat "SOZ, WE COULDN'T FIND THAT PAGE" + H1 struktur "Harbor Craft 82". Tanpa H2. Tidak ada listing atau post blog.
- /contact — final URL https://harborcraft82.example title "Contact • Harbor Craft 82". H1 terlihat "HOLLER AT US!" (heading di struktur berbunyi "HOLLER AT US! Holler at us!") + H1 struktur "Harbor Craft 82". H2s: "General enquiries" dan "Careers + Freelance Enquiries" (terlihat / di bawah first viewport); "Our Offices" dan "Representation" (hanya di struktur, di bawah top). H3s: "London", "New York", "UK: Harbor Craft 82", "FRANCE: EDDY", "USA: FREE AGENTS", "CHINA: STINK FILMS SHANGHAI", "AUSTRALIA & NEW ZEALAND: SEDONA". Kontak: "hello@harborcraft82.example", "+44 20 7253 6977", "hello@harborcraft82.example"; France "+33 1 55 35 99 19", "hello@harborcraft82.example"; USA "+1 212-255-2252", "hello@harborcraft82.example"; China "+86 21 6047 7677", "hello@harborcraft82.example"; Australia & New Zealand "+61 2 8379 1202", "hello@harborcraft82.example". Gambar "Holler at us!" di atas dan gambar London hitam di first capture; di load kedua gambar London (patung Harbor Craft 82) sudah render.
- /careers — final URL https://harborcraft82.example title "Careers • Harbor Craft 82". H1 terlihat "J O I N  T H E  P A C K" (dirender "JOIN THE PACK", smiley face sebagai "O") + H1 struktur "Harbor Craft 82". H2s (hanya di struktur, di bawah fold): "GREAT MINDS", "Opportunities", "SENIOR PRODUCER - LDN FULL TIME" (juga H3 di dalam collapsed button). Teks (diringkas): studio bilang butuh yang terbaik untuk jadi yang terbaik dan mengundang lamaran untuk babak berikutnya; filosofinya ide hebat bisa datang dari siapa saja, bukan director-led. Satu peran terlihat: "SENIOR PRODUCER - LDN FULL TIME". Lamaran spekulatif ke "hello@harborcraft82.example", magang ke "hello@harborcraft82.example".

## 10. FOOTER
- Semua halaman: baris "Follow us on Instagram @harborcraft82" (berulang) + "LDN — 6 GREEN MEWS, 13-19 BEVENDEN STREET, LONDON, N1 6AS, UNITED KINGDOM" + "NYC — 122 RIVINGTON STREET, NEW YORK, NY 10002, UNITED STATES" + email "hello@harborcraft82.example" + telepon "+44 20 7253 6977" + "COPYRIGHT ©2026 Harbor Craft 82." + link "TERMS", "PRIVACY POLICY", "COOKIE POLICY" + ikon X, Instagram, YouTube, LinkedIn. Link footer terakhir dan ilustrasi besar di bawah sebagian tertutup cookie banner.

## 11. ALUR PENGGUNA
- Redirect: non-www ke www di semua halaman. 404: /pricing dan /blog. Tidak ada redirect lain.

## 12. YANG BELUM PASTI
- 2 &lt;video&gt; di HTML mentah vs 0 di observasi browser — dicatat di sini, TIDAK dibangun sebagai video, menunggu verifikasi Moy.
- 98 &lt;img&gt; di HTML mentah; 0 USD.
- H1 counts: 1/2/2/2/2/2 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12.
- Animasi enter .15s ease di style.css replika memakai durasi terukur dari CSS situs; tidak ada nilai animasi karangan.
