# Prompt Replika 1:1 — Velora Plus (veloraplus.example)

Rebuild the website below as a single self-contained HTML file (inline CSS/JS, no external assets, no real images — labelled placeholders only). Follow the specification EXACTLY as written. Do not add, remove, or improve anything.

## Ground rules

1. COPY ALL TEXT VERBATIM, exactly as quoted in the specification — including typos, missing spaces, and odd capitalisation. Do not correct, complete, or invent cut-off text.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "UNITe" (page data) vs "UNITE" (visual); "EVENTS [2]" / "EVENTS [0]" / "EVENTS [10]" across views; "ORGANIZATION" (homepage) vs "ORGANIZER" (About page) stay as recorded in §12.
3. NEVER invent colour hex codes or font names. Colours are described in words only; use plain colour names in CSS. Fonts are generic families only (sans-serif / serif / monospace / cursive for the handwritten logo).
4. NEVER invent animation durations. The only measured duration in §8A is the local-time clock: "1 detik per tick (teramati)". Every other duration cell reads "tidak tercatat".
5. Write capitalised text LITERALLY in capitals in the HTML. Never use CSS text-transform to fake capitals.
6. No <audio> element anywhere in the build.
7. Cookie/consent banners, email pop-ups and overlay chrome are NEVER replicated in the build. Their text lives in §12 of the specification only.
8. The local-time clock MUST use real JavaScript time (GMT+3) — never hardcode "15:23:37". The LAT/LON readout is driven by JavaScript and changes over time — never hardcode it as static text.
9. The preloader counts up (percentage + thin bar) and then reveals the homepage. The globe rotates continuously. The carousels do NOT auto-slide.
10. The specification below is the complete source of truth. Build from it and nothing else.

---

# Spesifikasi Replika — Velora Plus (veloraplus.example)

- **Nomor gabungan:** 252
- **Batch:** 11 DPS (Awwwards)
- **URL:** https://veloraplus.example
- **Judul browser:** "Broaden your mind | Velora Plus"
- **Diobservasi:** Jumat 27 November 2026, 15:16–16:05 +03 (Asia/Riyadh), viewport 1919 × 998
- **Sumber laporan:** `laporan-inspeksi-batch-11-dps.md` (SITE 2)

## 1. Identitas

Situs "Velora Plus" — label dan organisasi event independen yang memprogram musik dan seni di lokasi-lokasi unik. Homepage dimuat dua kali (load awal + satu reload). Load pertama menampilkan preloader putih: logo "BLACK FRIDAY" merah bergaya gambar tangan di dalam corner brackets, dengan progress bar tipis dan persentase yang menghitung naik ("84%" terlihat); lalu homepage muncul. Setelah reload homepage langsung muncul. Tidak ada cookie banner, tidak ada login, tidak ada form yang diisi. Semua teks di bawah ini disalin verbatim dari laporan observasi, termasuk typo dan spasi yang hilang.

## 2. Peta situs

- **Homepage:** https://veloraplus.example — top bar, hero Black Friday, heading, teks about, carousel event, globe, shop, footer.
- **Halaman kedua — About:** https://veloraplus.example judul "About | Velora Plus" — heading, teks, slide MUSIC / DESIGN / EXPERIENCE, founders.
- **Halaman lain** (Events, Black Friday, Label, Gallery, Tickets, Music Week, Foundation) hanya muncul sebagai item nav — isinya tidak teramati dan tidak dibuat.

## 3. Palet warna

Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan di halaman.

- Latar: putih.
- Teks: hitam.
- Aksen: merah (bullet kotak di nav, tombol SHOP NOW / INFO & TICKETS, artwork Black Friday).
- Logo: hitam bergaya tulisan tangan.
- Garis bingkai: garis tipis corner-bracket di tepi viewport.
- Harga sale di shop: merah (harga kedua).
- Bullet nav aktif (ABOUT di halaman About): kotak merah; yang lain hitam.

## 4. Tipografi

Nama font tidak dipublikasikan di halaman.

- Heading: sans-serif tebal padat (condensed), huruf kapital.
- Teks tubuh: gaya mesin ketik / mono.
- Logo: tulisan tangan (handwritten).
- Semua teks utama halaman ditulis dalam huruf kapital.

## 5. Layout

- Top bar: logo "NoART" tulisan tangan (kiri), "MENU" (tengah-kiri), nav (kanan).
- Hero: banner "BLACK FRIDAY" besar bergaya krayon merah dan hitam dengan bingkai merah, label "SHOP NOW" hitam, tanggal, dan kartu kecil di kanan bawah.
- Heading besar, teks about, tombol "MORE ABOUT US ↳".
- Carousel event: slide [01] redup (tidak aktif), slide [02] jelas (aktif).
- Section globe: globe berputar dengan readout LAT / LON / jam lokal / zona waktu.
- Shop: grid produk dengan harga asli dan harga sale.
- Footer di dalam corner brackets; baris paling bawah "BROADEN YOUR MIND".

## 6. Urutan section (homepage)

1. Top bar: logo "NoART", "MENU", nav "EVENTS [2] ■ BLACK FRIDAY ■ LABEL ■ GALLERY ■ ABOUT ■ TICKETS ■ MUSIC WEEK ■ FOUNDATION".
2. Hero: banner "BLACK FRIDAY" + "SHOP NOW" + tanggal "25.11.26-28.11.26" + kartu "NEXT UP Velora Plus COSTA RICA DECEMBER 1, 2026".
3. Heading: "AN EXPERIENCE WHERE MUSIC, ART AND PEOPLE UNITE".
4. Teks about + tombol "MORE ABOUT US ↳".
5. Carousel event: "[01] Velora Plus COSTA RICA DECEMBER 1, 2026" (redup) dan "[02] Velora Plus BUENOS AIRES DECEMBER 11, 2026" (jelas) + tombol "INFO & TICKETS ↳".
6. Globe section: globe berputar + "LAT: 19.0760° N" / "LON 72.8777° E" / "LOCAL TIME 15:23:37" / "TIME ZONE GMT+3 (UTC+3)" + teks "Velora Plus MOVES FROM CITY TO CITY…".
7. Shop: "Velora Plus SHOP", "SHOP NOW", carousel "3 / 10", 10 produk.
8. Footer (di dalam corner brackets) + "BROADEN YOUR MIND" di paling bawah.

## 7. Per-section

### 7.1 Top bar

- Logo tulisan tangan "NoART" (kiri), "MENU" (tengah-kiri).
- Nav (kanan): "EVENTS [2] ■ BLACK FRIDAY ■ LABEL ■ GALLERY ■ ABOUT ■ TICKETS ■ MUSIC WEEK ■ FOUNDATION".

### 7.2 Hero

- Banner besar "BLACK FRIDAY" bergaya gambar tangan merah dan hitam (crayon style) dengan bingkai merah.
- Label hitam: "SHOP NOW".
- Tanggal: "25.11.26-28.11.26".
- Kartu kecil kanan bawah: "NEXT UP Velora Plus COSTA RICA DECEMBER 1, 2026".

### 7.3 Heading + teks about

- Heading: "AN EXPERIENCE WHERE MUSIC, ART AND PEOPLE UNITE" (page data mengeja kata terakhir "UNITe" dengan huruf e kecil, sementara secara visual terbaca "UNITE" — keduanya dicatat).
- Teks about: "Velora Plus IS AN INDEPENDENT LABEL AND EVENT ORGANIZATION THAT PROGRAMS ART AND GROUNDBREAKING MUSICIANS AT UNIQUE LOCATIONS. THE GOAL IS NOT JUST TO ORGANIZE EVENTS, BUT TO BROADEN THE MINDS OF OUR ATTENDEES. MUSICALLY AND ARTISTICALLY. WE WANT TO GIVE YOU SOMETHING TO TALK ABOUT WITH YOUR FRIENDS. OR WITH A STRANGER. ALL OUR EVENTS ARE SUPPORTED BY A PROFESSIONAL LINEUP. ONE THAT WE DON'T REVEAL IN ADVANCE."
- Tombol: "MORE ABOUT US ↳".

### 7.4 Carousel event

- "[01] Velora Plus COSTA RICA DECEMBER 1, 2026 — DECEMBER 1, 2026" (redup, tidak aktif).
- "[02] Velora Plus BUENOS AIRES DECEMBER 11, 2026 — DECEMBER 11, 2026" (jelas, aktif).
- Tombol merah: "INFO & TICKETS ↳".

### 7.5 Globe section

- Globe berputar.
- "LAT: 19.0760° N"
- "LON 72.8777° E"
- "LOCAL TIME 15:23:37" (berdetak; nilai berubah tiap tampilan seiring globe berputar dan jam berdetak).
- "TIME ZONE GMT+3 (UTC+3)"
- Teks: "Velora Plus MOVES FROM CITY TO CITY, BRINGING ITS EVENTS TO UNIQUE LOCATIONS ACROSS THE WORLD. EACH DESTINATION ADDS ITS OWN ENERGY, SHAPED BY LOCAL ARTISTS, NEW AUDIENCES AND UNEXPECTED VENUES. DIFFERENT CITIES, SAME MINDSET."

### 7.6 Shop

- "Velora Plus SHOP", "SHOP NOW", carousel "3 / 10".
- Produk (harga pertama harga asli, harga kedua harga sale, merah):
  - "RINGER TEE €64,95 €51,95"
  - "SUEDE LOGO CAP €44,95 €35,95"
  - "FADED TANK TOP WHITE €44,95 €35,95"
  - "FADED LONG SLEEVE TEE €69,95 €55,95"
  - "HOODIE €99,95 €79,95"
  - "FADED TANK TOP BLACK €44,95 €35,95"
  - "Velora Plus TEE €49,95 €39,95"
  - "CAP €39,95 €31,95"
  - "LONG SLEEVE TEE €59,95 €47,95"
  - "Velora Plus HOODIE €99,95 €79,95"

### 7.7 Footer (di dalam corner brackets)

- "FACEBOOK", "INSTAGRAM", "YOUTUBE", "SOUNDCLOUD", "TICKETS", "EVENTS", "BLACK FRIDAY", "LABEL", "GALLERY", "ABOUT", "CONTACT", "JOBS", "MUSIC WEEK", "FOUNDATION", "DELIVERY & RETURNS", "TERMS & CONDITIONS", "PRIVACY POLICY", "hello@veloraplus.example", "hello@veloraplus.example", "hello@veloraplus.example", "JOIN THE FAMILY", "Velora Plus AMSTERDAM ©2026", "WEB CREDITS", "THIS IS A BORING WEBSITE" ("Website gemaakt door BORING"), dan di paling bawah: "BROADEN YOUR MIND".

### 7.8 Halaman kedua — About

URL: https://veloraplus.example judul "About | Velora Plus".

- "■ ABOUT Velora Plus".
- Heading: "BROADENING MINDS THROUGH MUSIC, ART & HUMAN CONNECTION".
- Teks: "Velora Plus IS AN INDEPENDENT LABEL AND EVENT ORGANIZER THAT PROGRAMS UNCONVENTIONAL ART-PERFORMANCES & PIONEERING MUSICIANS AT UNIQUE LOCATIONS. OUR AIM, HOWEVER, IS NOT TO CREATE PARTIES, BUT TO BROADEN OUR VISITOR'S MINDS. MUSICALLY AND ARTISTICALLY. WE WANT TO GIVE YOU SOMETHING TO TALK ABOUT WITH YOUR FRIENDS. OR WITH A STRANGER. ALL OUR EVENTS ARE SUPPORTED BY A PROFESSIONAL LINE-UP. ONE WHICH WE DON'T REVEAL."
- Slide: "MUSIC (1 OF 3) DESIGN (2 OF 3) EXPERIENCE (3 OF 3)", "1 / 3", "2 / 3", "3 / 3", "PREV" / "Next slide" / "Go to slide 1/2/3".
- Teks musik: "LIKE THE EXPERIENCE ITSELF, THE SOUND OF Velora Plus KNOWS NO BOUNDARIES. IT REFLECTS OUR VISION OF BROADENING MINDS INTRODUCING YOU TO MUSIC YOU HAVEN'T HEARD BEFORE AND ARTISTS YOU'VE YET TO DISCOVER" (tidak ada titik di akhir seperti yang ditampilkan).
- Founders: "FOUNDERS (1 OF 2) Velora Plus WAS FOUNDED BY OGUZHAN GUNEY AND JESSE VAN DER HEIJDEN (ALSO KNOWN AS ANOTR), ALONGSIDE BORA GUNEY AND RUUD BOYMANS."
- Founders: "FOUNDERS (2 OF 2) WHAT STARTED AS FRIENDS GIVING A PARTY VERY QUICKLY BECAME A GROUP OF PIONEERS OF THE DUTCH HOUSE SCENE, AND NOW EVEN OF THE WORLD. TOGETHER, THEY ARE CREATING THE STORY OF AN INDEPENDENT ORGANIZATION THAT IS CHANGING PEOPLE'S LIVES."
- Item nav aktif ABOUT memiliki bullet kotak merah; yang lain hitam.
- Empat gambar masih loading pada tampilan pertama halaman ini.

## 8. Komponen & interaksi

- **Preloader:** layar putih, logo merah di dalam corner brackets, progress bar tipis dan persentase menghitung naik (terlihat "84%"), lalu homepage muncul. Setelah reload homepage langsung muncul.
- **Globe:** berputar terus-menerus sendiri (autoplay/looping); nilai LAT/LON berubah pada setiap tampilan.
- **Jam lokal:** berdetak tiap detik ("15:23:37" → "15:23:38" → "15:25:33").
- **Carousel event dan shop:** slide aktif jelas dan slide tetangga redup; tidak ada auto-slide yang teramati saat diamati; perpindahan slide terjadi pada interaksi/scroll.
- **Scroll:** section-section tampil (reveal) saat scroll.
- **Header saat scroll:** saat scroll ke bawah melewati section globe/shop, link nav tampil dalam grid multi-kolom di atas viewport, menumpuk di atas konten halaman (gambar produk dan heading "Velora Plus SHOP"); setelah scroll kembali ke atas, header tetap dalam layout grid itu dengan label "MENU" tidak lagi terlihat. Pemicu pastinya tidak dapat dipastikan.
- **Hover "EVENTS [2]" (2×):** tidak ada perubahan terlihat (tidak ada perubahan warna atau underline; kursor menjadi pointer).
- **Tidak ada video autoplay; tidak ada cookie banner.**

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Preloader — layar putih, logo "BLACK FRIDAY" merah di dalam corner brackets, progress bar tipis dan persentase menghitung naik ("84%" terlihat), lalu homepage muncul | Load pertama / full screen | Terverifikasi | tidak tercatat |
| 2 | Globe berputar terus-menerus sendiri (autoplay/looping); nilai LAT/LON berubah pada setiap tampilan seiring globe berputar | Otomatis / globe section | Terverifikasi | tidak tercatat |
| 3 | Jam lokal berdetak tiap detik ("15:23:37" → "15:23:38" → "15:25:33") | Otomatis / globe section | Terverifikasi | 1 detik per tick (teramati) |
| 4 | Carousel event dan shop — slide aktif jelas, slide tetangga redup; perpindahan slide pada interaksi/scroll | Interaksi/scroll / carousel event dan shop | BELUM TERAMATI (tidak ada auto-slide yang teramati; perpindahan slide tidak teramati bergerak) | tidak tercatat |
| 5 | Scroll — section-section tampil (reveal) saat scroll | Scroll / seluruh homepage | BELUM TERAMATI (reveal dideskripsikan tanpa gerakan fade/slide) | tidak tercatat |
| 6 | Header berubah menjadi grid multi-kolom saat scroll ke bawah, menumpuk di atas konten, dan tetap dalam layout grid setelah scroll kembali ke atas; label "MENU" tidak lagi terlihat | Scroll / header | BELUM TERAMATI (perilaku layout teramati, pemicu tidak jelas, tanpa gerakan teramati) | tidak tercatat |
| 7 | Hover "EVENTS [2]" (2×) | Hover / nav | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |

Terdokumentasi: 3 animasi. Belum teramati: 4 animasi.

## 9. Alur

Preloader (load pertama) → homepage → klik "MORE ABOUT US ↳" → halaman About (slide MUSIC / DESIGN / EXPERIENCE, founders 1 of 2 dan 2 of 2). Nav atas tersedia di semua halaman; item ABOUT aktif berbubul kotak merah di halaman About.

## 10. Responsif

Hanya ukuran desktop yang dicek (viewport 1919 × 998). Tampilan lain: not verified.

## 11. Yang tidak ada

- Tidak ada cookie banner.
- Tidak ada login gate atau form yang diisi.
- Tidak ada video autoplay.
- Tidak ada auto-slide pada carousel event maupun shop.
- Tidak ada titik di akhir teks musik halaman About (seperti yang ditampilkan).

## 12. Yang belum pasti / hanya page data

- Jumlah EVENTS berbeda antar tampilan: "EVENTS [2]" di homepage dan footer, "EVENTS [0]" di header pada tampilan pertama halaman About, "EVENTS [10]" di salinan kedua nav pada halaman About yang sama, lalu "EVENTS [2]" lagi di halaman About sesaat kemudian (jumlah tampaknya dimuat/berubah setelah halaman render) — semua versi dicatat apa adanya; build memakai "EVENTS [2]" seperti di homepage.
- Homepage: "ORGANIZATION" / "PROGRAMS ART AND GROUNDBREAKING MUSICIANS" / "THE GOAL IS NOT JUST TO ORGANIZE EVENTS"; halaman About: "ORGANIZER" / "PROGRAMS UNCONVENTIONAL ART-PERFORMANCES & PIONEERING MUSICIANS" / "OUR AIM, HOWEVER, IS NOT TO CREATE PARTIES" — keduanya dicatat apa adanya.
- Heading di page data "UNITe" (huruf e kecil) vs visual "UNITE" — build memakai versi visual.
- Judul browser "Broaden your mind" (singular "mind") vs heading About "BROADENING MINDS" (plural).
- Pemicu pasti perubahan layout header menjadi grid multi-kolom saat scroll tidak dapat dipastikan (§8A No. 6).
- Empat gambar halaman About masih loading pada tampilan pertama — kondisi lingkungan observasi, bukan cacat situs.
- Nilai LAT/LON dan jam lokal berubah pada setiap tampilan; build memakai jam JS live dan readout LAT/LON yang digerakkan JS — jangan hardcode nilai jam.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://veloraplus.example — dicek terminal 27 Nov 2026, homepage 234.356 byte, CSS 4 file, total 104.181 karakter (2 Webflow + lenis.css 513 karakter + swiper-bundle.min.css 14.609 karakter).
- Font: `Nue Haas Grotesk Text Pro` (3×), `Chivomono` (3×), `Rock salt` (1×); variabel `--_typography---fonts--primary-font: Chivomono, Arial, sans-serif`, `--_typography---fonts--heading-font`.
- Warna token: `--_colors---brand--100: #ff2b29`, `--_colors---light--100: white`, `--_colors---dark--100: black`, `--_colors---grey--100: grey`. Hex tersering: #0000 (21×), #fff (18×), #00000080 (7×), #333 (5×).
- Elemen utama / inline style: 1 inline `style="...transition..."`: `opacity 0.15s ease` pada elemen absolute opacity 0 (label/tooltip tersembunyi, bukan animasi §8A). Form newsletter `wf-form-newsletter`. Tidak ada `<h1>` di homepage mentah.
- Durasi & easing: `transition-duration: 1ms` (1×); transition shorthand `.2s` (3×), `.3s` (2×), `.1s` (1×); easing `ease` (2×), `ease-out` (2×); `@keyframes spin`, `swiper-preloader-spin` 1s (Swiper).
- Layout & mobile: breakpoint 479/767/768/991 px; radius `.125em` (14×), 50%; font-size tersering 14px, 18px.
- §8A DIPERTAHANKAN: baris 3 jam lokal "1 detik per tick (teramati)" — durasi visual dari laporan browser, TIDAK diubah. Tidak ada durasi terminal yang jelas milik baris §8A lain → sisanya tetap "tidak tercatat". Build: `setInterval(tickClock, 1000)` sudah cocok — tidak diubah.
