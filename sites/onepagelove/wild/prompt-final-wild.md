# Prompt Final — Lumen Craft 11 (Batch 198)

## Informasi situs
- Nomor: #989
- Situs: Lumen Craft 11 — lumencraft11.example
- Sumber: OnePageLove
- Judul tab: "Craft, engineered · Lumen Craft 11" (homepage); "404" (kelima sub-halaman).
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect; kelima sub-halaman memuat 404 polos di URL masing-masing.

## Struktur halaman
- index.html: homepage (H1 "CRAFT, ENGINEERED."; H2 "Born in Vienna, where craft is a discipline.", "AI is good at everything except the last 10 percent.", "Explore. Generate. Refine. Scale.", "The Brand Context Protocol.", "Move your organisation up the levels of AI.", "The tools are everywhere. The judgment isn't."; TANPA H3). pricing.html / about.html / blog.html / contact.html / careers.html: 404 polos (teks "404 — not found" kecil kiri atas, TANPA heading/nav/footer).
- Jumlah H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.

## Isi homepage
- Halaman putih; link "VIEW FULL SITE" di atas; H1 "CRAFT, ENGINEERED."; gambar hero pixel-mosaic (statis di screenshot) — panel berlabel; teks "A short point of view from us on what actually changed in how we work…".
- "A DESIGN & TECHNOLOGY PARTNER FOR MODERN BRANDS"; "Award-winning websites, apps, and digital content, built with craft and AI."
- Ringkasan (diringkas): studio mitra desain dan teknologi dari Wina; pendekatannya merujuk Wiener Werkstätte 1903; AI bagus menghasilkan volume dan draf pertama, tetapi bukan 10 persen akhir yang butuh penilaian; proses empat langkah Explore / Generate / Refine / Scale; Brand Context Protocol sebagai sumber tunggal untuk voice, desain, dan aturan merek (dengan Brand Truth, Skills, Output, Brand Check); adopsi AI dalam level L1 (Chats), L3 (Workflows), L5 (Agents); eksperimen sebagai lapisan ekspresi kreatif.
- Case studies (tanpa harga): Replit Agent 3, Serve Robotics, Unstructured, Ouster, IBM watsonx.data, The Ordinary, Montefiore Einstein, Tersa, Nutrafol. "Our first product." + "Read the full story".
- Eksperimen: Lumen Craft 11 Week Athens, Very fluffy, Active heads, A reliable asset pipeline. Link "play tetris".
- Footer: "Get in touch", email "hello@lumencraft11.example", alamat "Zieglergasse 65/2, 1070 Vienna."; TANPA telepon. Teks HANYA dari listing (dibangun + panel catatan): "We're a remote studio scattered across five time zones…" + "The nearest wildling is Felix in Los Angeles, about 490 km away."
- TANPA cookie banner/testimoni/harga. Jumlah video/iframe TIDAK diklaim dari observasi visual (listing tidak memberi hitungan terpisah).

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 polos — halaman putih kosong, teks kecil "404 — not found" kiri atas, TANPA heading, navigasi, footer, konten, atau gambar.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 10 `<video>` di HTML mentah, autoplay + loop + muted terukur (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (4 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 6 | Loader | tidak tercatat (tidak ada loader teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi heroIn (CSS inline) | 0,9 detik, delay 0,58/0,78 detik (terukur di CSS inline) | steps(6) (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS inline) | 0,15–0,55 detik (terukur di CSS inline, tanpa nilai tersering tunggal) | ease (terukur di CSS, tersering) | Terverifikasi |
| 9 | Carousel/slideshow | tidak ada carousel (terverifikasi) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK parsial. Homepage 139.917 byte; TIDAK ada file CSS eksternal — style situs hanya 1 blok `<style>` inline, 30.670 karakter.
- Jumlah mentah: 10 `<video>` (semua autoplay loop muted playsinline), 4 `<img>`, 1 `<h1>` ("CRAFT, ENGINEERED."), 0 `<iframe>`. Literal "USD": 0 kali.
- Keyframes terukur: heroIn 0,9 detik steps(6) delay 0,58/0,78 detik both; heroLine 0,95 detik steps(6) both; lineGrowX 0,9 detik cubic-bezier(.16,1,.3,1) delay 0,5 detik both; lineGrowY 0,85 detik cubic-bezier(.16,1,.3,1) delay 0,42 detik both; smHeart 1 detik ease-out forwards; smJump 0,62 detik cubic-bezier(.3,1.5,.5,1); ttOver 0,3 detik ease both; wSpin 0,9 detik steps(18).
- Transition terukur: 0,15–0,55 detik (background 0,15 detik; opacity 0,25 detik steps(3); transform 0,3–0,5 detik; height 0,55 detik cubic-bezier(.16,1,.3,1)); tanpa nilai tersering tunggal. Easing tersering: ease.
- Font: "Sneak".
- Yang BELUM TERAMATI: file CSS eksternal (tidak ada); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 10 `<video>` di HTML mentah (semua autoplay loop muted playsinline — 7 video case study + 3 video eksperimen), 4 `<img>`, 1 `<h1>` ("CRAFT, ENGINEERED." — sama dengan browser), 0 `<iframe>`. Browser tidak melihat video player; ubin case study/eksperimen dibangun sebagai nama saja + panel catatan, bukan sebagai panel video. Literal "USD": 0 kali di HTML mentah.
- Setelah satu reload, 1 gambar dilaporkan unavailable dan area eksperimen menunjukkan tiga kotak hitam solid tanpa teks/gambar — apakah kartu hitam disengaja atau konten gagal muat TIDAK bisa dipastikan secara visual; dicatat, BUKAN diklaim sebagai gagal muat.
- Teks footer "We're a remote studio…" + "The nearest wildling is Felix…" HANYA dari listing — dibangun + panel catatan.
- Kelima sub-halaman adalah 404 polos yang identik.
