# Prompt Replika 1:1 — Kestrel Works (kestrelworks.example)

Buat replika 1:1 halaman homepage Kestrel Works (https://kestrelworks.example) sebagai satu file HTML mandiri, mengikuti spesifikasi di bawah ini dengan tepat. Salin semua teks VERBATIM persis seperti tertulis, termasuk tanda baca, kapitalisasi, typo, dan kontradiksi internal. Jangan menambah, mengubah, atau "memperbaiki" teks apa pun.

## 1. Identitas

- Situs: Kestrel Works — creative house / atelier.
- Judul tab: "Kestrel Works".
- Hero: "Kestrel Works" — "(Atelier)" — "A creative house based in Europe, operating worldwide. We shape experiences where depth, elegance, and essence are felt, not explained."
- Copyright footer berbunyi "©2026 All Copyrights Reserved by Aeva" — pertahankan apa adanya, jangan diganti menjadi "Kestrel Works".

## 2. Struktur homepage (atas ke bawah, urutan wajib)

### Top bar
Logo singa dengan "Kestrel Works" dan bar kecil hijau-putih-merah. Kanan atas: dua tombol oktagonal gelap — tombol suara "Disable website sounds" dan tombol menu "Open navigation menu".

### Hero
- "Kestrel Works"
- "(Atelier)"
- "A creative house based in Europe, operating worldwide. We shape experiences where depth, elegance, and essence are felt, not explained."
- Gambar hero: sayap dari pita warna-warni bercetak logo klien (bentuk pita warna-warni dari CSS, tanpa gambar) — muncul tertunda dengan fade/slide-in setelah load.

### Works
- "Works" "(01)" "By Kestrel Works"
- Baris karya, masing-masing "Corporate":
  - "Mayweather" "(Disruptive)"
  - "Neymar Jr." "(After Party Studios)"
  - "Vodafone" "(1UP Nova)"
  - "FaZe Clan" "(1UP Nova)"
  - "Cadillac" "(Koala Digital)"
  - "SOHub" "(SOHub)"
- Hover "Mayweather" membuat hurufnya jitter/scramble dan bertumpuk (terlihat "Mayweatheb" di satu screenshot).

### Trusted by
- "(Trusted by)"
- "From emerging ventures to global names, we build work designed to feel sharper, deeper and more memorable."
- "From Los Angeles ( -13.724834, -30.133107 ) To Tokyo ( -31.777550, 85.695186 )"
- Logo klien dalam grid (teks saja): FaZe, ESL, Lay's, Mr Beast, Pepsi, Under Armour, Dubai Islamic Bank — logo muncul blur lalu tajam saat scroll.

### Disciplines
- "Disciplines" "(02)" "By Kestrel Works", dengan ilustrasi kuda bersayap (bentuk sederhana dari CSS, tanpa gambar).
- Empat panel (carousel horizontal pinned, digerakkan scroll vertikal):
  - "(Branding)" "Brand Identities" — "Wordmark & monogram versions", "Systems" — "Font families with licensing", "Psychology" — "Cultural & emotional meaning", "Visual" — "Shapes, illustrations & texturing", "Expression" — "Social media kits, print & UI elements". "Learn More" "(About it & Examples)" — "We don’t do generic design. Our creative solutions make brands stand out, improve user experience, and boost revenue." Marquee: "LEARN MORE ABOUT BRANDING — LET'S WORK —".
  - "(Websites)" "Web Development" — "Frontend" — "React / Next.js / Three.JS / WebGL builds", "Backend" — "APIs, databases & scalable infrastructure", "E-Commerce" — "Shopify integrations & payments", "SEO" — "Speed optimization, structure & ranking", "Maintenance" — "Hosting, updates & ongoing support". "Learn More" — "We design and develop websites that are visually striking, intuitive, and built for the modern web." Marquee: "LEARN MORE ABOUT WEBSITES — LET'S WORK —".
  - "(Gaming)" "Game Design" — "Mechanics" — "Core gameplay systems & logic", "Level Design" — "Maps, environments & player flow", "UI / UX" — "HUD, menus & interaction design", "Visuals" — "Characters, props & world elements", "Integration" — "Economy, progression & features". Kalimat intro terpotong: "We design immersive gaming experiences, crafting visuals, environments, and systems that bring digit" [terpotong — tidak dilengkapi]. Marquee: "LEARN MORE ABOUT GAMING — LET'S WORK —".
  - "(Production)" "Video Production" — "Concept" — "Creative direction, storytelling & scripting", "Pre-Production" — "Planning, casting & locations", "Production" — "Filming, cinematography & direction", "Post-Production" — "Editing, color grading & sound", "Distribution" — "Formats, optimization & rollout". Kalimat intro terpotong: "We produce high-end visual content, combining storytelling, direction, and execution to craft cinema" [terpotong — tidak dilengkapi]. Marquee: "LEARN MORE ABOUT PRODUCTION — LET'S WORK —".
- Kursor lingkaran putih dengan panah kiri-kanan mengikuti pointer di atas carousel.

### Quote
- "THE IDEA IS NOT" / "to live forever" / "it is" / "TO CREATE" / "SOMETHING" / "that will" — berakhir di tengah kalimat, tanpa kelanjutan. Huruf muncul satu-satu dengan huruf ganda/ghost di tengah transisi.

### Contact
- "Contact" "2026" — "Contact us" — "Imagery" "2026"
- "We help visionary brands flourish by crafting digital experiences that let audiences feel the depth, elegance, and essence of their products."
- Delapan gambar showcase ("Showcase 1" sampai "Showcase 8") sebagai blok placeholder.

### Footer
- "Kestrel Works" raksasa di atas "Kestrel Works" script, garis hijau di kiri dan garis merah di kanan.
- "Menu" — "Home", "Clients", "Work", "Universe", "Contact Us".
- "Contact" — "Dubai, UAE" — "Building A1, Dubai Digital Park".
- "Emails" — "hello@kestrelworks.example", "hello@kestrelworks.example".
- "Back to top", "Cookie Policy", "Privacy Policy", "©2026 All Copyrights Reserved by" "Aeva".

### Menu navigasi
- Panel gelap menggeser masuk dari sisi saat tombol menu diklik.
- Panel berita kiri dan link kanan "Home", "Work", "Universe", "Contact", plus "LinkedIn", "Instagram", "X/Twitter", "Media", "More News".
- Berita (3 item awal):
  - "Awwwards" "Sep 20" "(2026)" "Kestrel Works Wins Website of the Day!"
  - "Forbes" "Sep 21" "(2026)" "Kestrel Works — The Studio Behind The Internet's Most Daring Designs"
  - "Billboard" "Oct 2" "(2026)" "Kestrel Works x Rory: A New Age of Creative Power"
- "Show more news" memperluas daftar menjadi tujuh item (tampilkan langsung, tanpa klaim animasi), menambah:
  - "Awwwards" "Sep 10" "(2026)" "Kestrel Works Wins Honorable Mention"
  - "The FWA" "Aug 25" "(2026)" "Kestrel Works Named FWA of the Day"
  - "CSSDA" "Aug 19" "(2026)" "Kestrel Works Earns Website of the Day"
  - "Billboard" "Jul 8" "(2026)" "Kestrel Works Crafts the Experience Behind Rory's Rise"

## 3. Halaman kedua — Mayweather (view kedua dalam file yang sama)

- Judul tab: "Kestrel Works — Mayweather". URL: https://kestrelworks.example
- Heading "Mayweather". Hero: sarung tinju emas dan dinding gaya koran (blok placeholder dari CSS, tanpa gambar), dengan teks "Daily News" "84 AMATEUR WINS FOR PRETTY BOY" dan "NEWSPAPER THE GENESIS: MAYWEATHER'S GREATNESS".
- "About Mayweather" — "Embark on an extraordinary journey with boxing legend Floyd Mayweather as he unveils the untold chapters of his life. In partnership with Disruptive, witness the seamless collaboration that brought this narrative to life."
- Paragraf About kedua terpotong: "Explore the extraordinary journey of a boxing icon. "The Legacy" delves deep into Floyd Mayweather's" [terpotong — tidak dilengkapi].
- "Examples" — carousel "1 — 6" dengan caption:
  - "Burning Ambition" — "Floyd Mayweather's life outside of boxing, marked by a lux" [terpotong — tidak dilengkapi]
  - "Broken Limits" — "Step into a world where boundaries are shattered and champions are born. This striking visual narrative redefines the essence of Mayweather's indomitable spirit."
  - "The Belt" — "A symbol of victory, the TMT championship belt stands as a testament to Floyd Mayweather's illustrious career and enduring legacy."
  - "The Genesis" — "The Genesis: Mayweather's Greatness"
  - "Legacy Unveiled" — "Floyd's Mayweather's 1998 fight against Genaro Hernandez was a pivotal moment in his career, marking the beginning of his rise to greatness."
  - "TMT" — "In the early 2010s, Floyd Mayweather's TMT became one of the most iconic brands in boxing, synonymous with luxury, success, and an undefeated legacy."
- "Video Frames" — "A Video for Floyd Mayweather. (2022)" — tombol "WATCH VIDEO" (presentasional, tidak diklik) dan thumbnail "Frame 1" sampai "Frame 4".
- "People Worked" — heading tampil tanpa nama yang terlihat; tampilkan label "tidak tercatat" di bawahnya (nama tidak teramati di laporan).
- "Project Details" — "Work Hours" "115 hours", "Work Location" "Remote", "Director of Project" "Disruptive", "Published by" "Kestrel Works".
- "Next" — "Neymar Jr." "(After Party Studios)" "Corporate" "100%".
- Teks yang hanya dari DOM Env 1 ("THE PROS", "TOWN HALL MEETING TOMORROW", marquee "MAYWEATHER BY Kestrel Works — SCROLL DOWN —", "LEARN MORE ABOUT MAYWEATHER — LET'S WORK —") JANGAN tampilkan di build.

## 4. Warna dan tipografi

- Latar abu pucat hampir putih, teks hitam, tombol oktagonal arang gelap, bar kecil hijau-putih-merah di bawah logo, pita marquee pink-salmon, huruf display outline sangat besar di section quote dan contact, citra tinju emas, hitam dan putih di halaman Mayweather.
- Heading script miring besar untuk "Works" dan "Disciplines" (didekati dengan serif miring), teks badan sans-serif tebal polos, teks kecil huruf besar dengan jarak lebar pada label.
- JANGAN gunakan kode warna hex (tulis warna dengan nama warna saja) dan JANGAN gunakan nama font (hanya generic: sans-serif, serif, monospace). Semua teks kapital ditulis literal huruf besar di HTML (tanpa properti CSS yang mengubah kapitalisasi).

## 5. Loading

Saat load, tampilkan layar hitam dengan lingkaran putih membesar di tengah atas dan teks kecil biru-abu pucat di tengah bawah "Loading (10%)" yang naik, lalu homepage muncul. Dipercepat secara wajar di build (situs asli selesai dalam 30 detik di Env 2; lihat laporan beda).

## 6. Interaksi

- Tombol menu membuka panel navigasi gelap yang menggeser masuk dari sisi; tombol yang sama menutupnya.
- "Show more news" memperluas daftar berita dari 3 menjadi 7 item (langsung, tanpa animasi yang diklaim).
- Hover "Mayweather" 2× memicu jitter/scramble huruf.
- Scroll vertikal menggerakkan carousel Disciplines secara horizontal (pinned); kursor lingkaran putih berpanah mengikuti pointer di atas carousel.
- Logo trusted-by muncul blur lalu tajam saat masuk viewport.
- Huruf quote muncul satu-satu dengan huruf ghost saat masuk viewport.
- "Back to top" melompat ke atas halaman (langsung, tanpa animasi).
- Klik logo di halaman Mayweather kembali ke homepage di posisi scroll sebelumnya.

## 7. Kontradiksi internal — pertahankan apa adanya

- "A creative house based in Europe" vs alamat footer "Dubai, UAE — Building A1, Dubai Digital Park".
- "From Los Angeles ( -13.724834, -30.133107 ) To Tokyo ( -31.777550, 85.695186 )" — koordinat yang tidak sesuai posisi asli kedua kota.
- "©2026 All Copyrights Reserved by Aeva" vs situs yang menampilkan diri sebagai "Kestrel Works".
- Quote berakhir di tengah kalimat: "…TO CREATE SOMETHING that will" — tanpa kelanjutan.
- Tombol suara "Disable website sounds" ditampilkan sudah ditekan/aktif — status ambigu; jangan ubah labelnya.

## 8. Animasi

Semua durasi "tidak tercatat" — tidak ada nilai milidetik yang terukur. Implementasikan gerakan sesuai tabel di bawah ini.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Lingkaran putih membesar di atas hitam; teks persentase naik (terlihat di 10%) | Load — preloader | Terverifikasi | tidak tercatat |
| 2 | Gambar hero sayap pita muncul tertunda (fade/slide-in) — tidak ada di tampilan pertama hero, sudah muncul saat menu ditutup | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Huruf "Mayweather" jitter/scramble dan bertumpuk saat hover (terlihat "Mayweatheb") | Hover 2× — baris Works | Terverifikasi | tidak tercatat |
| 4 | Scroll vertikal menggerakkan gerakan horizontal pinned menyamping melewati empat panel Disciplines | Scroll — Disciplines | Terverifikasi | tidak tercatat |
| 5 | Kursor lingkaran putih dengan panah kiri-kanan mengikuti pointer di atas carousel Disciplines | Pointer — Disciplines | Terverifikasi | tidak tercatat |
| 6 | Panel menu gelap menggeser masuk dari sisi | Klik tombol menu — top bar | Terverifikasi | tidak tercatat |
| 7 | Logo trusted-by blur-ke-tajam saat scroll (blur di satu tampilan, tajam di tampilan lain) | Scroll — Trusted by | Terverifikasi | tidak tercatat |
| 8 | Huruf quote muncul satu-satu dengan huruf ganda/ghost terlihat di tengah transisi (staggered letter reveal) | Scroll — Quote | Terverifikasi | tidak tercatat |
| 9 | "Show more news" memperluas daftar berita 3 → 7 item — tanpa gerakan teramati | Klik — menu navigasi | BELUM TERAMATI | tidak tercatat |
| 10 | "Back to top" melompat ke atas halaman — lompat anchor, bukan animasi | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 11 | Klik logo di halaman Mayweather kembali ke homepage di posisi scroll sebelumnya, tanpa flash reload — bukan animasi | Klik — halaman Mayweather | BELUM TERAMATI | tidak tercatat |
| 12 | Tombol "WATCH VIDEO" — tidak diklik, perilaku tidak teramati | Klik — halaman Mayweather | BELUM TERAMATI | tidak tercatat |
| 13 | "People Worked" — heading tampil tanpa nama yang terlihat | Load — halaman Mayweather | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 8 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. Batasan

- Satu file HTML mandiri, inline CSS/JS, tanpa aset eksternal, tanpa gambar.
- Responsive tidak diverifikasi (hanya desktop yang diobservasi).
- Jangan isi form, jangan buat halaman login, jangan tambah konten di luar spesifikasi. Teks dari DOM Env 1 yang hanya dicatat di §12 spesifikasi JANGAN masuk build.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Kestrel Works

- Sumber: https://kestrelworks.example — dicek terminal 27 Nov 2026, homepage 1.053.180 byte, CSS 2 file, total 76.245 karakter.
- CSS: PERHATIAN — href di homepage MALFORMASI: satu atribut `href` berisi dua URL dipisah spasi (`/_next/static/immutable/chunks/0gv4dsbpxq99s.css /_next/static/immutable/chunks/25ewdk32jdtfl.css`); curl atas gabungan itu gagal (HTTP 000). Diambil terpisah 1× tiap file: file A `0gv4dsbpxq99s.css` (71.425 byte, HTTP 200) + file B `25ewdk32jdtfl.css` (4.820 byte, HTTP 200, CSS Swiper). Total 76.245 karakter — sama persis dengan blok `<style>` inline di homepage (76.245 karakter): CSS utama juga tertanam inline. Framework: Next.js.
- Font: `helveticaNow` (2×), `ballet` (2×), `ppEditorial` (2×); @font-face 10 entri: ballet, helveticaNow, novela, ppEditorial, someTypeMono (+ masing-masing "Fallback"). File woff2: `Ballet-s.p.2gah2wit9cwlq.woff2`, `HelveticaNowVar-s.p.0cv5f7n-e_n9f.woff2`, `Novela-s.p.27xpqqlfyt7-l.woff2`, `SometypeMono-s.p.3e2bdquepzn41.woff2`, `ppeditorialold-s.p.0tm0w7iw-o21z.woff2`.
- Warna token: hex tersering #434343 (28×), #fff (12×), #bdbdbd (12×), #1f1f1f (12×), #f5f5f5 (12×), #282828 (8×), #CE2B37 / #ce2b37 (6×, merah), #1e1e1e (6×), #000 (4×). Token warna bernama: tidak ada.
- Elemen utama / inline style: tombol menu (hamburger, 48px) `style="...transition:0.4s cubic-bezier(0, 0, 0, 1)..."` — itu transisi GARIS tombol, BUKAN panel menu (baris §8A 6), jadi 0.4s TIDAK dipetakan ke baris §8A manapun. Variabel `--default-transition-duration: .15s`.
- Durasi & easing:
  - Duration classes: 0 / 75 / 150 / 200 / 300 / 400 / 500 / 600 (kelas Tailwind generik).
  - Keyframes: `lion-runner-stride` (`0.32s steps(2, end) infinite` — animasi singa logo), `universe-lion-fill` (`2.25s ease-in-out forwards` — isi singa halaman Universe), `not-found-game-in` (`2.65s cubic-bezier(.2,0,0,1) forwards` — halaman 404, bukan homepage), `swiper-preloader-spin` (`1s linear infinite`, file B).
  - Easing: `ease` 24×, `linear` 12×, `ease-out` 4×, `ease-in` 1×, `ease-in-out` 1×; cubic-bezier `(.2,0,0,1)` 6×, `(0, 0, .2, 1)` 2×, `(.4, 0, .2, 1)` 2×.
- Layout & mobile: H1 class `sr-only` ("Kestrel Works"); container `max-w-56`, `max-w-5xl`, `max-w-[30rem]`, `max-w-[40%]`, `max-w-[95rem]`, `max-w-[calc(72vw-7rem)]`, `max-w-full`, `max-w-none`; grid `grid-cols-1`, `grid-cols-2`, `grid-cols-3`, `grid-cols-5`, `md:grid-cols-3`, `xl:grid-cols-5`. Breakpoint: 48rem / 64rem / 80rem / 96rem, 40rem, 767px. Font-size: 1em / 80% / 75% / 2rem / 5rem / 10px / 11px / 12rem (masing-masing 2× — duplikasi karena CSS ada dua kali: file + inline). Radius: 50% (2×).
- Yang BELUM TERAMATI: durasi semua baris §8A (preloader %, hero reveal, scramble "Mayweather", pinned Disciplines, kursor lingkaran, panel menu, blur logo, stagger quote) — semua digerakkan JS; lion 0.32s/2.25s milik elemen logo/universe, bukan baris §8A; tidak ada durasi §8A yang berubah dari inspeksi ini.
