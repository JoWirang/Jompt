# Spesifikasi Replika 1:1 — Margin Journal One — https://marginjournalone.example

Gabungan No. 584 (DPS batch 77, CSSDA; DPS #384). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada link nav atas, reload 1×, satu halaman kedua dibuka (/cases/, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Margin Journal One (logo "LUNÖ").
- URL: https://marginjournalone.example
- Jenis: situs studio desain (strategy, identity, ux/ui, development), satu homepage panjang + halaman kedua /cases/ internal.
- Bahasa: Inggris (sebagian besar huruf kecil).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang menutupi halaman.

## 2. Struktur

- Halaman berlatar hitam dengan kartu hero pink pucat dan footer pink.
- Nav atas: logo "LUNÖ", tautan "#about", "#services", "#cases", "#blog", "#contact", tombol "discuss a project".
- Urutan halaman: nav — hero (kartu pink dengan kucing halftone Luna) — about — case cards (SET, Beeyawn) — services — advantages — reviews — process — FAQ — contact form — footer pink dengan jam live dan cityscape pixel-art.

## 3. Warna

- Latar hitam; kartu hero pink pucat dan footer pink.
- Huruf putih dan krem, highlight pink, heading section berhuruf pixel-style blocky.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading section memakai huruf pixel-style blocky.
- Sebagian besar copy memakai huruf kecil polos.
- H1 terbelah di atas dan bawah kartu hero pink.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom panjang; hero berupa kartu pink besar di tengah latar hitam.
- Case cards, services horizontal, advantages list, reviews carousel, process steps, FAQ accordion, contact form, footer pink.
- Footer berisi jam analog + digital dan cityscape pixel-art.

## 6. Komponen

- Nav atas: "LUNÖ", "#about", "#services", "#cases", "#blog", "#contact", "discuss a project".
- Hero: kartu pink dengan gambar kucing halftone, tulisan "Luna, head of the studio" di tengah gambar kucing.
- Tombol "discuss a project" (hero dan nav).
- Kartu case: SET, Beeyawn.
- Kartu layanan horizontal dengan nomor "#01" dan seterusnya.
- Daftar Advantages dengan pixel-symbol cloud.
- Reviews carousel (Anton G., Sveta).
- Process steps (hanya "01" dan "05" terlihat).
- FAQ accordion (6 pertanyaan, hanya jawaban Q1 terlihat).
- Form kontak: "send request".
- Footer: "hello@marginjournalone.example", "instagram, telegram, whatsapp, behance", "privacy policy, cookie policy, cookie settings", jam analog + digital.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "brands and websites that look as good as your product actually is" (terbelah di atas dan bawah kartu hero pink; "Luna, head of the studio" tertulis di tengah gambar kucing)
- Hero: "✦ available for projects" / "strategy, identity, ux/ui and development in one studio. one brief, one timeline, one team responsible for the result." / "discuss a project"
- Nav: "LUNÖ", "#about", "#services", "#cases", "#blog", "#contact", "discuss a project"
- "about lunö"
- "SET" — "online store and brand identity for handmade bags" / "#e-commerce · ux/ui · branding"
- "Beeyawn" — "corporate website for an ai-powered production studio" / "2025"
- "#services" / "our services"
- "#01" / "brand identity" / "from $600 · 3–4 weeks" / "a logo, colors and type that make you recognizable, plus guidelines that keep everything consistent long after we're done."
- "01 research & positioning", "02 moodboard & concept directions", "03 logo & variations", "04 colors & typography", "05 brand guidelines (pdf)", "06 social media kit & launch assets"
- "#advantages" / "what you can count on"
- "deadlines with a guarantee" / "a fixed price, in writing" / "you see the direction first" / "you approve the concept before we design the pages, so the final result holds no surprises." / "straight answers" / "updates you don't have to chase"
- Reviews: Anton G., Founder at Førm — "The team created a truly stylish brand identity for my company. They listened carefully to everything I asked for and delivered high-quality work, fast. I'd definitely recommend them, and I'll be back for the website!" / Sveta, CEO at SET — "Yana was easy and genuinely enjoyable. She took every request into account, thought through every detail, and the result went beyond what we expected."
- "#process" / "how we work" / "01" / "send us a brief" / "tell us what you're building, who it's for, and what you want to change." / "05" / "launch" / "final revisions, all source files handed over, launch and 30 days of free support."
- "#faq" / "questions before we start" / "01 what do you do, and who for?" / "brand identities, websites and landing pages, from design to development. we work with founders and businesses of any size and industry." / "02 not sure what you want yet?" / "03 what if you don't like the result?" / "04 what if you miss the deadline?" / "05 will there be extra costs?" / "06 we're in a different tim[es]..." [terpotong]
- Contact form: "luna, founder's cat" / "tell us what you're building and when you'd like to launch" / "we reply within 24 hours" / "not sure where to start? get a free 15-minute video review of your site or brand" / "send request"
- Footer: "hello@marginjournalone.example", "instagram, telegram, whatsapp, behance", "privacy policy, cookie policy, cookie settings"
- Footer clock: digital "10:03" dengan "28 nov · ho chi minh"

## 8. Animasi

- Loading screen pixel-grid: kotak hitam/pink pucat/krem beriak gelombang + persentase naik ("68%" terlihat).
- Kucing hero Luna: mata membuka-menutup + gelembung "zzz..." muncul-hilang.
- Hover link nav atas: huruf scramble jadi simbol.
- Scroll: heading "our services" geser ke samping dengan bintang pink.
- Scroll: daftar Advantages — item abu-abu menyala satu per satu saat dicapai.
- Scroll: kartu case/review/langkah proses fade/slide in.
- Waktu: jam footer — jam analog + digital "10:03" ticking.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 6 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — loading screen pixel-grid: kotak hitam/pink pucat/krem beriak gelombang + persentase naik ("68%") | BELUM | tidak tercatat | Loading screen/counter |
| 2 | Load/idle — kucing hero Luna: mata membuka-menutup + gelembung "zzz..." muncul-hilang | Terverifikasi | tidak tercatat | Mata + gelembung "zzz..." |
| 3 | Hover — link nav atas: huruf scramble jadi simbol | Terverifikasi | tidak tercatat | Transformasi terlihat |
| 4 | Scroll — heading "our services" geser ke samping dengan bintang pink | Terverifikasi | tidak tercatat | Heading + bintang pink |
| 5 | Scroll — daftar Advantages: item abu-abu menyala satu per satu saat dicapai | Terverifikasi | tidak tercatat | Highlight progresif |
| 6 | Scroll — kartu case/review/langkah proses fade/slide in | Terverifikasi | 0.8 detik, cubic-bezier(.2,.7,.2,1) | Reveal generik, translateY 40px |
| 7 | Waktu — jam footer: jam analog + digital "10:03" ticking | Terverifikasi | tidak tercatat | Jam JS nyata; "28 nov · ho chi minh" |

Terverifikasi: 6 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "see all cases" — https://marginjournalone.example
- H1: "our case studies" ("case" dalam huruf pink italic).
- Grid: "SET", "Midas", "Beeyawn", "ORTA" dengan kartu-kartu lain di bawah fold.
- "#cases" di-highlight pink di nav.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "see all cases" / "#cases"; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Panel cookie kecil gelap di kanan bawah TIDAK menutupi halaman — teks panel hanya di §12, tidak dibangun. Panel TIDAK terlihat langsung setelah reload, muncul lagi saat scroll.
- "luna, founder's cat" — Luna adalah kucing studio.
- Kucing hero Luna (§8A baris 2, Terverifikasi, tidak tercatat): di build gambar kucing diganti placeholder berlabel "[Gambar] Kucing Luna (halftone cat), mata membuka-menutup, gelembung zzz..." yang statis, karena tidak ada keyframe mata/zzz di CSS dan tidak ada durasi terukur; dicatat di laporan-beda.
- Hover scramble nav (§8A baris 3, Terverifikasi, tidak tercatat): di build diimplementasikan sebagai scramble huruf jadi simbol saat di-hover (JS, tanpa durasi).
- Heading "our services" (§8A baris 4, Terverifikasi, tidak tercatat): di build heading memakai reveal generik yang sama dengan kartu (tanpa durasi yang diklaim di §8A); bintang pink dibangun sebagai karakter "✦".
- Advantages (§8A baris 5, Terverifikasi, tidak tercatat): di build item menyala satu per satu saat dicapai (IntersectionObserver, tanpa durasi).
- Reveal kartu (§8A baris 6): 0.8 detik, cubic-bezier(.2,.7,.2,1), translateY 40px — dipakai untuk kartu case, review, dan langkah proses.
- Jam footer (§8A baris 7): dibangun JS nyata — waktu Ho Chi Minh (Asia/Ho_Chi_Minh), jam analog + digital "HH:MM" + tanggal "28 nov · ho chi minh" (tanggal live, format hari + bulan singkat + " · ho chi minh").
- Loading screen pixel-grid (§8A baris 1, BELUM): counter loader TIDAK dibangun sebagai counter live; hanya angka settled — di build tidak ada loading screen; persentase "68%" tidak dibangun.
- H1 terbelah di atas dan bawah kartu hero — di build H1 tetap satu blok teks di atas kartu dan pengulangan frasa di bawah kartu tidak dibuat; "Luna, head of the studio" dibangun sebagai teks di atas placeholder gambar kucing.
- Form kontak TIDAK diisi — dibangun statis.
- Tidak ada video yang main; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Panel cookie (kanan bawah, gelap, kecil): "we use cookies to make the site work and, with your consent, to understand how it is used, you can change your choice anytime cookie policy" — tombol "accept all", "reject", "customize". Tidak dibangun; teks hanya di sini.
- Hanya SATU harga layanan tertangkap: "from $600 · 3–4 weeks" (brand identity) — harga layanan lain TIDAK tertangkap, tidak dibangun dan tidak dilengkapi.
- Strip angka + heading kontak TIDAK tertangkap — tidak dibangun.
- FAQ: hanya jawaban pertanyaan 01 terlihat; pertanyaan 02–06 hanya judul, jawaban tidak terlihat — jawaban 02–06 tidak dibangun.
- Proses: hanya "01 send us a brief" + "05 launch" terlihat — langkah 02–04 tidak terlihat, tidak dibangun.
- Pertanyaan FAQ 06 terpotong: "06 we're in a different tim[es]..." — dikutip apa adanya, tidak dilengkapi.
- Kartu-kartu case di bawah fold pada halaman /cases/ tidak terlihat isinya — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage 1× + unduh CSS + bedah python3). Homepage HTTP 200, 34.066 byte. File CSS: 1 file — `css/style.css?v=1795594535` (120.521 byte); inline `<style>`: 1 blok, 46 karakter. File mentah hanya di `/tmp/luno-cek/` dan sudah dihapus setelah selesai.

- Durasi (token): 0.8s / 0.35s / 0.5s / 0.25s / 0.45s / 0.4s / 0.3s / 0.2s / 0.55s / 0.7s / 0.6s / 1.1s (3×), 2.4s (2×), 1s (1×), 1.2s (1×), 38s (1×), 26s (1×), 44s (1×), 30s (1×). Token 0s (8×) adalah delay/visibility, bukan durasi gerak.
- Easing: cubic-bezier(.2,.7,.2,1) (24×, easing utama situs), cubic-bezier(.76,0,.24,1) (7×), cubic-bezier(.34,1.35,.64,1) (4×), cubic-bezier(.34,1.56,.64,1) (3×), cubic-bezier(.65,0,.25,1) (3×), cubic-bezier(.3,.7,.2,1) (1×), ease (2×), ease-in-out (1×), steps(2) (1×), steps(6) (1×), linear (10×).
- @keyframes (hanya 7): `blink` — `animation: blink 1s steps(2) infinite` (`@keyframes blink { 50% { opacity: 0 } }`, dipakai kursor/caret, BUKAN mata kucing); `grain` — `animation: grain 2.4s steps(6) infinite` (translate acak); `tl` — `animation: tl 38s linear infinite` / `44s` (desktop), `26s` / `30s` (mobile ≤809px), `@keyframes tl { to { transform: translateX(-50%) } }` (marquee); `vt-out` / `vt-in` — `animation: vt-out 1.1s cubic-bezier(.76,0,.24,1) both` / `vt-in 1.1s cubic-bezier(.76,0,.24,1) both`; `stamp` — `animation: stamp .45s cubic-bezier(.34,1.56,.64,1) both` (`from { transform: rotate(-6deg) scale(1.6); opacity: 0 }`); `hcav` — `animation: hcav 2.4s ease-in-out infinite` (`@keyframes hcav { 50% { opacity: .35 } }`, dot "available" hero, `.hc-av i`).
- Nilai terukur per selector:
  - Reveal generik (scroll): `.reveal { opacity: 0; transform: translateY(40px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); } .reveal.in { opacity: 1; transform: none; }` — satu-satunya reveal scroll generik di CSS.
  - Preloader: `#pre { position: fixed; inset: 0; z-index: 1000; background: #141414; transition: opacity .35s ease; } #pre canvas { position: absolute; inset: 0; width: 100%; height: 100%; } #pre.done { opacity: 0; pointer-events: none; }` — grid pixel digambar di `<canvas>` via JS (`js/pixfx.js` disebut di komentar CSS); persentase counter tidak ada di CSS. Pixel-fx: `html.pxfx .reveal, html.pxfx .rv { transform: none !important; transition: none !important; } html.pxfx .reveal:not(.px-in), html.pxfx .rv:not(.px-in) { opacity: 0 !important; }`.
  - Tombol/nav: `.btn { transition: transform .2s, opacity .2s; }`; nav link `transition: color .3s`; kartu layanan: `transition: flex-grow .55s cubic-bezier(.3,.7,.2,1), background .35s, color .35s` dan `flex-grow .7s cubic-bezier(.65,0,.25,1), flex-basis .7s cubic-bezier(.65,0,.25,1), background .5s`; FAQ: `transition: height .4s cubic-bezier(.2,.7,.2,1), background .35s, color .35s`; `clip-path .9s cubic-bezier(.76,0,.24,1), transform 1.2s cubic-bezier(.2,.7,.2,1)` (satu elemen gambar).
  - Jam footer: `.clock { width: 255px; height: 107px; border-radius: var(--r); background: #000; } .analog { width: 77px; height: 77px; } .digital { … } .date { font-family: var(--mono); font-size: 12px; color: #e3e3e3; }` — TIDAK ada durasi tick di CSS (jam digerakkan JS).
  - Kucing hero: `.hero-c .cat:not(.asc) .cat-svg { visibility: hidden; }` — mata/gelembung "zzz..." tidak ada keyframe-nya di CSS (JS/canvas).
- Font: `--serif: "Redaction 35", Georgia, "Times New Roman", serif` (heading); `--mono: Inter, system-ui, sans-serif` (mono = Inter di `:root`); body `Inter, sans-serif`; "Sometype Mono" (ASCII art saja). Komentar CSS: "type: Redaction 35 for headings, Inter for text, Sometype Mono only in ascii".
- Warna: `--bg: #141414`; `--beige: #F2E7DC`; `--pink: #FFB3AD`; `--glass: rgba(242,231,220,.05)`; #000 (13×), #1d1d1d, #c7c7c7, #7a7a7a, #0b0b0b, #1b1b1b, #F2E7DC, #c76a62, #9a9590, #e3e3e3; rgba(242,231,220,.12/.04/.08/.05/.25), rgba(255,179,173,.5).
- Breakpoint: max-width 809px (97×), 1199px (40×); min-width 1200px (11×), 810px (2×), 1470px (1×), 810–1199px (1×); `(hover:hover)` (3×), `prefers-reduced-motion: reduce` (14×).
- Border-radius: `--r: 20px` (35× via var), `--r-in: 12px`, `--r-btn: 12px` (19×); 50% (24×), 0 (10×), 28px (4×), 9px, 20px, 16px, 6px, 3px, 100px (pill). Komentar: "buttons: corner radius never above 12px".
- Ukuran teks: H1 hero: `.hero h1 { font-size: 84px; line-height: 1; }` (desktop awal), varian 60px / 40px di breakpoint; hero v5: 100px / 80px / 48px, `line-height: .95`; `body.home .hc-h { font-size: 88px; }` (min-width 1200px). Body: 16px (53×) paling umum, 14px (28×), 18px (25×), 32px (22×), 24px (17×), 12px (12×), 40px (11×), 52px/48px (8×), 96px/64px/60px/44px. Grid: `.svc-grid` / `.adv-grid` memakai `display: flex` (bukan CSS grid); `.adv-row { display: flex; gap: 10px; }`; `.acard { height: 289px; padding: 24px; border-radius: var(--r); }`; hero 12-kolom disebut di komentar ("1440 frame: 20px margins, 20px gutters, 98px columns").
- CATATAN PEMETAAN §8A: (1) Load — loading screen pixel-grid → BELUM. TERPETAKAN (sebagian — exit fade saja): `#pre { transition: opacity .35s ease; } #pre.done { opacity: 0; }` — selector preloader persis, durasi fade-out 0.35s ease. Riak grid-nya digambar canvas JS (tidak ada durasi di CSS) dan counter persen tidak ada di CSS — keduanya tidak terpetakan. Nilai 0.35s ini TIDAK diisi ke §8A karena baris 1 adalah loading screen/counter (terminal-only). (2) Kucing hero Luna → tidak terpetakan: tidak ada keyframe mata/zzz di CSS; `blink` 1s steps(2) adalah caret teks, `hcav` 2.4s ease-in-out infinite adalah dot "available" (opacity .35 di 50%), bukan mata kucing. (3) Hover scramble nav → tidak terpetakan: 0 hasil "scramble/glitch/shuffle" di CSS — efek scramble digerakkan JS, tidak ada durasi di CSS. (4) Heading "our services" geser ke samping → kandidat lemah: reveal generik `.reveal` 0.8s cubic-bezier(.2,.7,.2,1) (translateY 40px) — gerakannya vertikal, bukan geser samping; tidak ada selector khusus heading services + bintang, jadi kandidat lemah. (5) Advantages menyala satu per satu → kandidat: transisi baris kartu `flex-grow .55s cubic-bezier(.3,.7,.2,1), background .35s, color .35s` / `.7s cubic-bezier(.65,0,.25,1)` — itu transisi kartu layanan/daftar generik, bukan highlight Advantages yang terbukti; tidak terpetakan ke nilai pasti. (6) Kartu case/review/langkah proses fade/slide in → TERPETAKAN: `.reveal { opacity: 0; transform: translateY(40px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); } .reveal.in { opacity: 1; transform: none; }` — kelas reveal generik yang dipakai kartu-kartu halaman; efek (fade + slide dari bawah 40px) dan durasi 0.8s cocok persis — diisi ke §8A: 0.8 detik, cubic-bezier(.2,.7,.2,1). (7) Jam footer ticking → tidak terpetakan: hanya style `.clock/.analog/.digital` tanpa durasi; tick 1 detik adalah interval JS, tidak ada di CSS.
