# SPESIFIKASI REPLIKA — Harbor Craft 26 (#884, SiteInspire, batch 177)

## 1. IDENTITAS
- Situs: Harbor Craft 26 — harborcraft26.example (redirect ke harborcraft26.example)
- Nomor: #884 (fase 2 SiteInspire)
- Folder: `siteinspire/Harbor Craft 26/`
- Judul tab: homepage "Harbor Craft 26 – Home"; /about "Harbor Craft 26 – About"; /pricing, /blog, /contact, /careers KOSONG (tab label "harborcraft26.example" dst).

## 2. RINGKASAN
Homepage H1 "the power of design" (1); /pricing, /blog, /careers halaman KOSONG (tanpa heading, tanpa body — BUKAN 404); /about heading "Strategy, design, impact" levelnya tidak dibedakan → display text, BUKAN H1; /contact blok "Let's connect" juga BUKAN H1. Hero berupa persegi abu-abu besar polos di semua view (tidak pernah render). Work tiles abu-abu/hitam dengan judul saja di first pass (Q+ sempat render berwarna belakangan, Aurel tetap abu-abu). 8 proyek + 3 stories. Press quote /about diatribusikan ke "Iris Magazine" — NAMA SAJA. TANPA video/iframe, TANPA cookie banner, TANPA harga, TANPA testimoni (homepage).

## 3. STRUKTUR NAVIGASI
- Header: logo "Harbor Craft 26" + "menu" + nav "Work", "About", "Stories", "Contact".
- Footer: "+00 20 555 0126", "hello@harborcraft26.example", link "Vacancies", "Subscribe to our newsletter", "Privacy & Cookies", "linkedin", "instagram".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #141414 (×55), #777777, #e5e5e5, #a8a8a8, #666666, #999999, #cccccc, #eeeeee, #fdfdfd, #ffffff, #000000, #d9d9d9, #dddddd, #f5f5f5, #f7f7f7, #fafafa.
- Font (terminal): GeometricSans (geometric-sans woff files).
- Durasi/easing (terminal, CSS entry 612 karakter + inline styles 37.434 karakter): fade .15s ease (.fade / .faded); loading .3s ease (.loading); page enter .7s ease, page leave .7s ease-in; arrowbounce 1s ease-in-out infinite; h-bounce / pulse 1s cubic-bezier(.4,0,.6,1) infinite; background-color/color .2s; opacity .15s/.25s/.3s; transform .2s/.25s; tidak ada keyframes (0 keyframes); breakpoint tersering md:grid-cols-2 / grid-cols-1, min-width 768px; radius: tidak ada border-radius di CSS; font-size: H1 2.5em mobile / 4.6em ≥768px, H2 2em, menu 1.75em.
- H1 mentah: 1; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 6 &lt;img&gt;; 0 USD.
- Container: grid grid-cols-1 md:grid-cols-2; H1 font-size 2.5em mobile / 4.6em ≥768px.

## 5. URUTAN SECTION HOMEPAGE
1. Header.
2. Hero: H1 "the power of design" + persegi abu-abu besar polos.
3. H2 "go for impact" + H4 + link "how we work".
4. Work: 8 proyek + tagline + link "go to work".
5. Stories: 3 stories + tagline + link "go to stories".
6. H2 "Let's connect" + H2 "Get in touch" + telepon + email.
7. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah halaman kosong tanpa konten.
- Tidak ada statistik harga.

## 7. DETAIL HOMEPAGE
- H1: 1, "the power of design" (terlihat). Judul tab: "Harbor Craft 26 – Home".
- H2 (3, wording persis): "go for impact"; "Let's connect"; "Get in touch". H4: "Your ambitions get realised through integrated design. Together we will unite stakeholders to accelerate your ambitions." Label (bukan heading): "latest stories" dan "work".
- Copy: hero tanpa copy tambahan yang tercatat. Work (8 proyek dengan tagline): "Northgate Airport" — "From noise to calm"; "Q+ Museum, Port Lumen" — "Blend in, stand out"; "Aurel Symphony Orchestra" — "An identity that moves with the music"; "Lowland Design Week" — "Past, present and future of Lowland design"; "Kestrel Broadcasting" — "Changing the face of Lowland television"; "Bloomfield Gardens" — "Celebrating spring"; "Depot Varenhuis" — "Brand unity online, offline and on-site"; "Vanta Sport" — "Swing, Smash and Run into motion". Stories (3): "On bilingual design" — "a tale of two (or more) languages"; "Port Lumen Design Institute X Harbor Craft 26" — "The world's first global design week on Lowland Design Week 2026"; "Celebrating one century of Vireo Radio" — "100 years of discovering new perspectives". Link: "how we work", "go to work", "go to stories".
- Video/iframe: tidak ada video dan tidak ada iframe di struktur halaman yang terdaftar browser di homepage, /about dan /contact di semua view; tidak ada nama video/iframe. Playing state: tidak ada yang dimainkan, tidak ada state playing/paused.
- Loading: hero adalah persegi abu-abu besar polos di semua view homepage (tidak pernah render) — dibangun sebagai panel abu-abu. Work tiles: beberapa persegi abu-abu/hitam dengan judul saja di first pass ("Q+ Museum, Port Lumen", "Aurel Symphony Orchestra", "Kestrel Broadcasting", "Bloomfield Gardens", "Vanta Sport" dan cerita "Celebrating one century of Vireo Radio"); "Northgate Airport", "Lowland Design Week", "Depot Varenhuis" dan "The world's first global design week on Lowland Design Week 2026" ter-render sebagai foto. Saat kembali ke area work, "Q+ Museum, Port Lumen" sudah ter-render berwarna, "Aurel Symphony Orchestra" masih abu-abu — dibangun sebagai panel dengan catatan late rendering. HTML-image counts (decoded / pending / unavailable): homepage first load top 0 / 0 / 0; saat scroll 0 / 0 / 0, 1 / 0 / 0, 2 / 0 / 0, 1 / 0 / 0, 1 / 0 / 0, 2 / 0 / 0, 1 / 0 / 0, 1 / 0 / 0; footer 1 / 0 / 0; setelah reload 2 / 0 / 0; /pricing, /about, /blog, /careers: 0 / 0 / 0; /contact: 1 / 0 / 0. Tidak ada pending dan tidak ada unavailable di view mana pun; tidak ada broken-image icon yang terlihat.
- Animasi/gerakan: tidak ada autoplay, scrolling animation, parallax, hover effect atau timed transition yang teramati di screenshot statis; tidak ada gerakan selain halaman bergerak saat scroll dan late rendering tile "Q+ Museum, Port Lumen". Durasi tidak diukur.
- Scrolling: bekerja; tidak ada elemen yang mengunci scroll.
- Cookie banner: TIDAK ADA di halaman mana pun (homepage sebelum/sesudah reload, /about, /contact, tiga halaman kosong). Tidak ada yang ditutup.
- Testimoni: tidak ada di homepage. Press quote di /about diatribusikan ke "Iris Magazine" — NAMA SAJA (teks tidak dikutip).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Fade | .15s (terukur di CSS, .fade / .faded) | ease (terukur di CSS) | terverifikasi |
| 2 | Loading | .3s (terukur di CSS, .loading) | ease (terukur di CSS) | terverifikasi |
| 3 | Page enter / leave | .7s (terukur di CSS, .page-enter / .page-leave) | ease / ease-in (terukur di CSS) | terverifikasi |
| 4 | Arrow bounce | 1s ease-in-out infinite (terukur di CSS, .arrowbounce) | ease-in-out infinite (terukur di CSS) | terverifikasi |
| 5 | Pulse / h-bounce | 1s (terukur di CSS, .pulse / .h-bounce) | cubic-bezier(.4,0,.6,1) infinite (terukur di CSS) | terverifikasi |
| 6 | Transisi opacity | .15s/.25s/.3s (terukur di CSS) | ease (terukur di CSS) | terverifikasi |
| 7 | Transisi transform | .2s/.25s (terukur di CSS) | tidak tercatat | terverifikasi |
| 8 | Transisi background-color / color | .2s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 6 &lt;img&gt; di HTML mentah | 6 &lt;img&gt; di HTML mentah (terverifikasi terminal; hero grey panel tidak pernah render di browser) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero dibangun sebagai panel abu-abu berlabel (tidak pernah render).
- Work tiles dibangun sebagai kartu statis dengan judul + tagline + panel catatan late rendering (Q+ render berwarna belakangan, Aurel tetap abu-abu).
- Halaman kosong dibangun apa adanya: header + back-arrow + footer links saja.
- Press quote /about dibangun sebagai panel nama saja + "quote text not verified".
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL harborcraft26.example (redirect dari harborcraft26.example). Halaman KOSONG: hanya header (logo "Harbor Craft 26" + back-arrow) dan footer links, tanpa heading dan tanpa body. TIDAK disebut 404 — tidak ada teks 404 yang terlihat. Dibangun sebagai halaman kosong.
- /about — final URL harborcraft26.example title "Harbor Craft 26 – About". Live. Heading "Strategy, design, impact" levelnya TIDAK dibedakan di laporan → display text ber-style + catatan, BUKAN H1. Sub-headings (level tidak dibedakan di laporan, dibangun sebagai H2 + catatan): "We are visual strategists at heart", "Get empowered by design", "Recognised by the power of expression", "Based in Valmere, working worldwide", "Our team is cross-generational, trans-cultural and multi-disciplinary.", "We work together with", "We have been honored with over 100 awards", "Former team members". Kolaborator (ditampilkan sebagai logo): Deckline, Vireo Radio, Daily Ledger, City of Valmere, Q+, Lowland Design Week. Press quote diatribusikan ke "Iris Magazine" — NAMA SAJA.
- /blog — final URL harborcraft26.example Halaman KOSONG seperti /pricing.
- /contact — final URL harborcraft26.example title "Harbor Craft 26 — Contact". Live. Blok "Let's connect" levelnya TIDAK dibedakan → display text ber-style + catatan, BUKAN H1. Kontak: "Borderlane 47", "1000 AA Valmere"; email "hello@harborcraft26.example" dan "hello@harborcraft26.example" (untuk internships); telepon "+00 20 555 0126".
- /careers — final URL harborcraft26.example Halaman KOSONG seperti /pricing.

## 10. FOOTER
- Semua halaman: "+00 20 555 0126", "hello@harborcraft26.example", link "Vacancies", "Subscribe to our newsletter", "Privacy & Cookies", "linkedin", "instagram". Tidak ada street address di footer homepage.

## 11. CATATAN TERMINAL
- Homepage 139.481 byte (curl 28 Nov 2026, HTTP 200). CSS entry 612 karakter + inline styles 37.434 karakter.
- 0 &lt;video&gt;, 0 &lt;iframe&gt;, 6 &lt;img&gt;, 1 &lt;h1&gt;, 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- Raw vs browser: 0 &lt;video&gt; mentah, konsisten dengan observasi. 6 &lt;img&gt; mentah vs hero grey panel yang tidak pernah render — panel dibangun, bukan image.
- Halaman kosong /pricing, /blog, /careers BUKAN 404 — dibangun sebagai halaman kosong tanpa konten karangan.
- Tiga stories tercatat di laporan dan dibangun lengkap: "On bilingual design", "Port Lumen Design Institute X Harbor Craft 26", "Celebrating one century of Vireo Radio" (beserta tagline masing-masing).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15.
