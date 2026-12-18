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
