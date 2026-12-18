# SPESIFIKASI REPLIKA — Kestrel Works 57 (#857, SiteInspire, batch 172)

## 1. IDENTITAS
- Situs: Kestrel Works 57 — https://kestrelworks57.example (tanpa redirect)
- Nomor: #857 (fase 2 SiteInspire)
- Folder: `siteinspire/kestrelworks-engineering/`
- Judul tab homepage: "where things get developed - kestrelworks57.example"

## 2. RINGKASAN
Kestrel Works 57 adalah studio creative dev global — homepage H1 "WHERE THINGS GET DEVELOPED.", Selected Projects (CRUMBLE, DOCKYARD, COINMERE, STATIQ), client-logo row, testimonials (atribusi peran saja), tools, capabilities, activity log, footer wordmark Kestrel Works 57 merah bergaris. /about dan /contact live; /pricing, /blog, /careers 404 template sama. TANPA harga kecuali opsi budget di form /contact ($35,000/$50,000/$70,000). TANPA cookie banner di halaman mana pun. Satu video (COINMERE) "Unable to play media." setelah reload. TANPA iframe.

## 3. STRUKTUR NAVIGASI
- Header: logo "Kestrel Works 57"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Footer: wordmark Kestrel Works 57 merah bergaris besar + "©2026 kestrelworks57.example".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #000, #fff, #000000b3; tema merah via data attribute (oklch) — wordmark footer merah.
- Font (terminal): Vector Module, Vector Therma, Vector Therma Ampersand, Ledger Mono.
- Ukuran teks (terminal): font-size hanya 1rem yang tercatat di CSS yang diambil; grid repeat(3,1fr) / repeat(4,1fr); breakpoint min-width 800px, max-width 799.999px; prefers-reduced-motion: reduce ada (1 aturan).
- Durasi/easing (terminal): route-banner 28s linear infinite; glyph-strip-cycle 1.4s steps(14,end) infinite; route-main-enter 1.2s, route-main-exit 1s, route-reveal/route-cover --route-duration 1.1s/1.2s (route-quartic); route-header-hide .6s, route-header-show .7s; route-backdrop-fade .6s; backrooms-fade 1.2s cubic-bezier(.77,0,.175,1); reveal-menu-item .5s cubic-bezier(.3333,1,.6667,1) + menu delay 75ms–.55s; fade-menu-item .15s linear; transisi background-color/color .15s cubic-bezier(.23,1,.32,1); opacity/translate .3s cubic-bezier(.22,1,.36,1); transform .15s/.35s cubic-bezier(.23,1,.32,1)/cubic-bezier(.22,1,.36,1).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "WHERE THINGS GET DEVELOPED." + "[ Kestrel Works 57 ], noun" + "A GLOBAL CREATIVE DEV STUDIO" + "SCROLL TO DEVELOP".
2. "WE BUILD AND LAUNCH PRODUCTS THAT DRIVE REAL RESULTS".
3. "WHAT WE DO" (10 capabilities).
4. "WHAT WE BUILD": CRUMBLE, DOCKYARD, COINMERE, STATIQ.
5. "CLIENTS TALKING. WE'RE LISTENING." (testimonials, atribusi peran saja).
6. "OUR Kestrel Works 57 TOOLS" (12 tools).
7. "WE BRING BRANDS AND INTERFACES TO LIFE WITH CODE THAT RUNS SMOOTH AND SCALES RIGHT."
8. "THE WORK WE DO" (client-logo row).
9. "WHERE WE'RE MOVING" (activity log).
10. "LET'S TALK".
11. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di homepage. Opsi budget di form /contact: $35,000; $50,000; $70,000; plus "LET'S TALK" dan "UNLIMITED".
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "WHERE THINGS GET DEVELOPED." (span per kata, id home-title, class grid — sama di HTML mentah).
- H2: "WE BUILD AND LAUNCH PRODUCTS THAT DRIVE REAL RESULTS"; "WHAT WE DO"; "WHAT WE BUILD"; "CLIENTS TALKING. WE'RE LISTENING."; "OUR Kestrel Works 57 TOOLS"; "WE BRING BRANDS AND INTERFACES TO LIFE WITH CODE THAT RUNS SMOOTH AND SCALES RIGHT."; "THE WORK WE DO"; "WHERE WE'RE MOVING"; "LET'S TALK".
- Loading/blank: 0 HTML image decoded/pending/unavailable di setiap view. Visual proyek tampil sebagai imagery full-width besar (DOCKYARD blurred motion image, COINMERE aerial photo, STATIQ red-squares image). Area visual CRUMBLE tampil sebagai blok hitam/kosong besar di view saat in-frame, tanpa spinner atau teks error. Setelah reload, video COINMERE terdaftar "Unable to play media." — video loading failure; still/aerial image-nya tampil saat scroll-through pertama.
- Animasi/gerakan: scroll-driven scaling/movement judul proyek besar dan wordmark footer antar langkah; satu baris activity-log tampil dengan highlight merah. Tidak ada gerakan auto-play yang terverifikasi dari still.
- Cookie banner: tidak ada di halaman mana pun.
- Video/iframe: tidak ada iframe di halaman mana pun. Homepage punya satu elemen video untuk proyek COINMERE.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Marquee route-banner | 28s (terukur di CSS) | linear infinite | terverifikasi |
| 2 | glyph-strip-cycle | 1.4s (terukur di CSS) | steps(14,end) infinite | terverifikasi |
| 3 | route-main-enter / route-main-exit | 1.2s / 1s (terukur di CSS) | route-quartic | terverifikasi |
| 4 | route-reveal / route-cover | 1.1s / 1.2s (terukur di CSS) | route-quartic | terverifikasi |
| 5 | route-header-hide / route-header-show | .6s / .7s (terukur di CSS) | route-quartic | terverifikasi |
| 6 | reveal-menu-item + menu delay | .5s, delay 75ms–.55s (terukur di CSS) | cubic-bezier(.3333,1,.6667,1) | terverifikasi |
| 7 | backrooms-fade | 1.2s (terukur di CSS) | cubic-bezier(.77,0,.175,1) | terverifikasi |
| 8 | Transisi transform | .15s / .35s (terukur di CSS) | cubic-bezier(.23,1,.32,1) | terverifikasi |
| 9 | Scaling judul proyek mengikuti scroll | scaling mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Video COINMERE "Unable to play media." | video tidak bisa diputar setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Marquee ABOUT:// dan CONTACT:// berjalan 28s linear infinite di CSS.
- Form /contact read-only saat observasi — field di-disable di build.
- Semua gambar/video sebagai panel/teks berlabel (bukan &lt;img&gt;/&lt;video&gt;).

## 9. SUBPAGE
- /pricing — 404, tanpa redirect. Title "404 - Page Not Found". H1 "404"; "PAGE NOT FOUND"; "The page you're looking for doesn't exist or has been moved." Links: HOME, SITEMAP, AGENT GUIDE, DEVELOPER RESOURCES. Tanpa harga, cookie banner, video, iframe.
- /about — live. Title "About — A Global Creative Dev Studio - kestrelworks57.example". H1 "BRING US THE CHALLENGE. AMBITIOUS PRODUCT, TANGLED ROADMAP, TIGHT DEADLINE. WE'LL HELP TURN IT INTO SOMETHING WORTH SHIPPING — WORK THAT MOVES." H2: "WHERE THINGS GET DEVELOPED."; "BUILD SOFTWARE THAT WORKS."; "WE BRING BRANDS AND INTERFACES TO LIFE WITH CODE THAT RUNS SMOOTH AND SCALES RIGHT."; "LET'S TALK". Marquee atas "ABOUT:// WHAT WE STAND ON, AND WHA…" (terpotong di tepi kanan). Intro dirangkum: studio lahir dari frustrasi dengan agensi lambat, fokus shipping work. Galeri terdaftar di bawah atas halaman (13 gambar di data halaman) tapi tidak ada yang di viewport atas — tidak dibangun. Tanpa harga, cookie banner, video, iframe di atas.
- /blog — 404, tanpa redirect. Title "404 - Page Not Found". H1 "404"; "PAGE NOT FOUND"; pesan dan link sama seperti /pricing. Tanpa harga, cookie banner, video, iframe.
- /contact — live. Title "Contact - Build Something That Lasts - kestrelworks57.example". H1 "GOT SOMETHING WORTH BUILDING? SKIP THE SMALL TALK." TANPA H2 di atas. Marquee atas "CONTACT:// IF YOU'VE GOT A VISION, WE…". Form di atas (name, email, company, website, project details, budget, "HOW DID YOU HEAR ABOUT US?") — read only, tidak diisi. Opsi budget: $35,000; $50,000; $70,000; plus "LET'S TALK" dan "UNLIMITED". Tanpa cookie banner, video, iframe di atas.
- /careers — 404, tanpa redirect. Title "404 - Page Not Found". H1 "404"; "PAGE NOT FOUND"; pesan dan link sama seperti /pricing. Tanpa harga, cookie banner, video, iframe.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage, /about, /contact live; /pricing, /blog, /careers 404 tanpa redirect.

## 12. YANG BELUM PASTI
- Label navigasi header tidak tercatat di laporan — build memakai navigasi replika sendiri.
- Isi testimonial tidak dikutip di laporan — hanya atribusi peran (PAST CLIENT, WEB3 PARTNER, DESIGN & DEVELOPMENT PARTNER) yang dibangun; isi dirangkum, bukan dikutip.
- Entri activity log Jun–Des 2026 tidak dirinci di laporan — hanya "Kestrel Works 57 3.0 is live!" yang dibangun.
- 7 &lt;video&gt; di HTML mentah (CRUMBLE, DOCKYARD, COINMERE, STATIQ, GLIDE, HALOM, TEMPRA) — observasi browser hanya mendaftarkan 1 elemen video (COINMERE); TIDAK dibangun sebagai video, menunggu verifikasi Moy. 0 &lt;img&gt;; 0 iframe; 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 18.
