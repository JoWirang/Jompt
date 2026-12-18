# Prompt Replika 1:1 — SynthDrive Plus — https://synthdriveplus.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal didokumentasikan di §9 dan dibangun sebagai second view.

# Spesifikasi Replika 1:1 — SynthDrive Plus — https://synthdriveplus.example

Gabungan No. 893 (DPS batch 139, OnePageLove). Diobservasi live 29 Nov 2026 ~14:18–14:26 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh, hover 2× pada tombol dan kartu, satu halaman kedua dibuka (Twitter Screenshot API, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: SynthDrive Plus (oleh SynthDrive Plus).
- URL: https://synthdriveplus.example
- Jenis: landing page alat screenshot tweet — hero + band promo + grid apps + blog + contoh + footer.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Bar atas: "SynthDrive Plus by SynthDrive Plus", "Apps ⌄ Integrations ⌄ Blog", "Discover SynthDrive Plus", "Sign In", "Create account".
- Hero gradien pucat: kolom URL kiri ("Paste the tweet URL here" + tombol "Screenshot") dan tiga kartu tweet bertumpuk di kanan.
- Band gelap promo SynthDrive Plus, lalu section putih "What creators are saying", lalu "Other useful apps and integrations" (enam kartu), empat kartu blog, grid contoh screenshot tweet, band gelap kedua, kutipan Adam Durrant, section PRO, footer pendek.
- Urutan halaman: header — hero — band gelap — testimoni — apps — blog — contoh tweet — band gelap — kutipan — PRO — footer.

## 3. Warna

- Hero gradien biru-hijau sangat pucat, band navy gelap, section putih, tombol dan link biru terang, heading hitam, teks body abu.
- Peringatan PRO merah.
- Tombol kuning di halaman API ("→ Try the Twitter Screenshot API for FREE").
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## 4. Tipografi

- Heading sans bulat tebal, body sans reguler lebih kecil, kartu tweet gaya teks kecil Twitter.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## 5. Layout

- Hero dua kolom: kolom URL kiri, tiga kartu tweet bertumpuk kanan (kartu ketiga terpotong di tepi kanan).
- Band promo navy gelap dan section putih bergantian.
- Grid enam kartu apps, baris empat kartu blog, grid contoh screenshot tweet.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Bar atas dengan menu "Apps ⌄ Integrations ⌄ Blog" dan tombol "Sign In" / "Create account".
- Kolom URL "Paste the tweet URL here" dengan tombol biru "Screenshot" (kolom tidak diisi).
- Tiga kartu tweet hero bertumpuk: Guillermo Rauch, Adam Durrant, Ben.
- Band gelap: "Done screenshotting tweets? Now create viral ones." + checklist SynthDrive Plus + "Try SynthDrive Plus for free" + "30-day money-back guarantee".
- Section "What creators are saying" dengan dua kutipan.
- Enam kartu "Other useful apps and integrations".
- Empat kartu blog.
- Grid contoh screenshot tweet (Bereket, Subhendu, Yuyu, Dr. Abdullah X Ali, conrad, Rob Hope).
- Band gelap kedua: "Growing your audience and business on X?" + checklist + "Try SynthDrive Plus for free".
- Section PRO: "Get all the PRO features", "Fully professional and customized images", peringatan merah "Pro plan isn't maintained any longer. Please check SynthDrive Plus instead".
- Footer: "Copyright © 2026 SynthDrive Plus by SynthDrive Plus. All rights reserved."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bar atas: "SynthDrive Plus by SynthDrive Plus", "Apps ⌄ Integrations ⌄ Blog", "Discover SynthDrive Plus", "Sign In", "Create account"
- "Perfect and beautiful Twitter screenshots"
- "Capture and share professional screenshots of your tweets"
- "Paste the tweet URL here", tombol "Screenshot"
- Kartu tweet 1 — Guillermo Rauch: "This tool allows you to create .svg images from tweets that you can easily embed. So clever", "SynthDrive Plus.vercel.app", "1.4K Likes 177 Retweets", "9:11 PM · Jan 18, 2021 · Twitter Web App"
- Kartu tweet 2 — Adam Durrant: "I learn so much from the #seotwitter community so, I built seotwitter.com ... Props to @synthdriveplus & @synthdriveplus for your kindness!", "4:36 PM · Apr 11, 2021 · Twitter Web App"
- Kartu tweet 3 — Ben: "Just spotted the below was retweeted by @synthdriveplus one less job to do screenshotting tweets. Good find, bookmarked!", "8:46 AM · Jan 21, 2021 · Twitter Web App" (kartu ketiga terpotong di tepi kanan)
- Band gelap: "Done screenshotting tweets? Now create viral ones."
- "SynthDrive Plus is the AI-powered platform to write, schedule, and grow your X audience."
- Checklist: "AI-powered tweet writing that matches your voice", "Smart scheduling and automation", "Engagement tools and analytics", "Library of 3M+ viral tweets for inspiration"
- "Try SynthDrive Plus for free"
- "30-day money-back guarantee"
- "What creators are saying — “SynthDrive Plus completely changed how I create content on X. I went from 2K to 50K followers in 6 months.” — Growth creator, 50K+ followers"
- "“The AI suggestions are incredibly accurate. It feels like having a writing coach that knows X.” — SaaS founder, 30K+ followers"
- "Other useful apps and integrations"
- "Twitter Screenshot App — Take beautiful and professional Twitter screenshots using the browser. — Take Twitter screenshots"
- "Zapier Integration — Automate your Twitter screenshot flow using the SynthDrive Plus's Zapier integration. — Use integration"
- "Twitter Downloader — Download videos and images from Twitter easily. Your video or pic will generate instantly. — Download Twitter media"
- "Twitter Screenshot API — REST API for programmatically taking Twitter screenshots. Useful to automate your flow. — Check the API"
- "Twitter Quote Maker — Transform tweets into quotes. Create and share professional quote images from your tweets. — Create a tweet quote"
- "Twitter Card Validator — Validate how your website will be displayed when it is shared in a tweet. — Validate Twitter Card"
- Kartu blog: "Taking Branded Twitter Screenshots"; "Publishing tweets to Instagram using SynthDrive Plus and Zapier"; "Screenshot A Tweet and Turn It Into A Video To Post On Your Social"; "Screenshot A Tweet Using A Custom Theme In The SynthDrive Plus API"
- Grid contoh screenshot tweet: "Bereket", "Subhendu", "Yuyu", "Dr. Abdullah X Ali", "conrad", "Rob Hope"
- Band gelap kedua: "Growing your audience and business on X?"
- "SynthDrive Plus is the AI-powered, all-in-one X growth tool."
- Checklist: "AI-powered content creation that matches your voice", "Advanced scheduling and automations", "Engage with relevant accounts", "CRM and analytics to track growth"
- "Try SynthDrive Plus for free"
- "— Adam Durrant - Maker of seotweets.io" (atribusi kutipan panjang di bawah band kedua; isi kutipan tidak tertangkap verbatim — lihat §11)
- "Get all the PRO features"
- "Fully professional and customized images"
- Peringatan merah: "Pro plan isn't maintained any longer. Please check SynthDrive Plus instead"
- "Copyright © 2026 SynthDrive Plus by SynthDrive Plus. All rights reserved."

## 8. Animasi

- Tiga kartu tweet hero identik antar load dan tidak ada perubahan carousel, video, atau jam yang teramati.
- Hover, ronde 1: hover "Screenshot" lalu "Discover SynthDrive Plus" — tidak ada perubahan terlihat pada tombol mana pun.
- Hover, ronde 2: hover kartu "Twitter Screenshot App" — tidak ada perubahan; hover kartu blog pertama ("Taking Branded Twitter Screenshots") — seluruh kartu mendapat outline biru dan judul + teks body-nya bergaris bawah.
- Tidak ada video, slideshow, countdown, atau elemen bergerak yang teramati.

### 8A. Tabel per-animasi

Tidak ada baris §8A — tidak ada kandidat animasi yang teridentifikasi (kartu hero identik antar load, tanpa video/jam/carousel).

Terverifikasi: 0 animasi.

## 9. Halaman kedua

- Twitter Screenshot API — https://synthdriveplus.example — INTERNAL (tautan "Check the API" dari kartu "Twitter Screenshot API"). Dibangun sebagai second view dalam file yang sama.
- Terlihat di sana: "The easiest way for developers and businesses to take Twitter screenshots"; "Taking a screenshot of Twitter using the API is very simple. You can see some examples below using cURL or NodeJS."; tab "cURL" (terpilih) / "NodeJS"; blok kode diawali "$ curl https://synthdriveplus.example"; tombol kuning "→ Try the Twitter Screenshot API for FREE".
- View API dibuka dengan mengklik "Check the API"; kembali ke homepage dengan tautan kembali di view API.
- Tidak ada halaman kedua eksternal.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Load 1: kanan atas header hanya menunjukkan persegi panjang abu polos tempat kontrol sign-in berada; load 2 dan final reload "Sign In" dan "Create account" muncul, dan kolom URL menunjukkan outline fokus biru. Di build dipakai keadaan load 2 (kontrol sign-in terlihat).
- Kartu tweet ketiga (Ben) terpotong di tepi kanan di screenshot; di build kartu ditampilkan penuh dengan teks verbatim yang tertangkap.
- Kutipan panjang Adam Durrant di bawah band gelap kedua: laporan observasi hanya mencatat atribusinya ("— Adam Durrant - Maker of seotweets.io"), isi kutipan tidak tertangkap verbatim — jadi di build hanya atribusi itu yang ditampilkan, isi kutipan TIDAK dikarang.
- Contoh screenshot tweet (Bereket, Subhendu, Yuyu, Dr. Abdullah X Ali, conrad, Rob Hope) adalah gambar di situs asli; di build diganti placeholder berlabel "[GAMBAR] ..." dengan nama yang terlihat.
- Hover kartu blog memberi outline biru + underline judul dan teks body (teramati, tanpa gerak) — dibangun sebagai hover CSS instan (outline biru + underline judul), tanpa transisi; nilai transisi terminal 0.15s TIDAK dipakai (terminal-only, lihat section INSPEKSI TERMINAL). Isi teks body kartu blog tidak tertangkap verbatim di laporan observasi, jadi kartu blog dibangun hanya dengan judulnya, tanpa body yang dikarang.
- Warna di build memakai warna bernama umum sebagai aproksimasi (band navy gelap → "navy", tombol/link biru terang → "dodgerblue", hero gradien pucat → "aliceblue" ke "lightcyan", tombol kuning API → "gold", peringatan merah → "crimson"); ini aproksimasi, bukan nilai terukur situs. Nilai terukur hanya ada di section INSPEKSI TERMINAL.
- Tidak ada stand-in durasi: §8A 0 baris, tidak ada animasi di build, tidak ada angka waktu yang dipakai.
- Kolom URL tidak diisi; tombol "Screenshot", "Sign In", "Create account", "Try SynthDrive Plus for free", dan "Try SynthDrive Plus for free" dibangun sebagai tautan mati (data-dead). Tab "NodeJS" di view API dibangun sebagai tab mati — tidak ada isi kode NodeJS yang teramati; hanya blok kode cURL yang teramati yang ditampilkan.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie/privasi terlihat di screenshot homepage maupun halaman API.
- Tidak ada banner cookie, pop-up newsletter, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Gambar contoh screenshot tweet asli: aset gambar; di build diganti placeholder berlabel "[GAMBAR] ...".
- Tidak ada halaman/konten lain di luar homepage dan halaman API internal — tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:40 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 130.883 byte, 0,73 detik. Judul: `SynthDrive Plus - Tweet Screenshot Tool by SynthDrive Plus`. CSS utama: file Next.js `/SynthDrive Plus/_next/static/css/495ee8b397892294.css`, HTTP 200, hanya 89 byte (isinya satu aturan: `img.emoji{display:inline;height:1em;width:1em;margin:0 .05em 0 .1em;vertical-align:-.1em}`). Seluruh CSS situs ada inline di HTML: 127 blok `<style>`, total 83.637 byte (Chakra UI). 13 atribut `style=""` inline di HTML.

- Durasi (token Chakra, persis seperti di CSS): ultra-fast 50ms, faster 100ms, fast 150ms, normal 200ms, slow 300ms, slower 400ms, ultra-slow 500ms. Durasi lain yang muncul: `0.15s` dan `0.8s`.
- Easing (token Chakra): ease-in `cubic-bezier(0.4, 0, 1, 1)`; ease-out `cubic-bezier(0, 0, 0.2, 1)`; ease-in-out `cubic-bezier(0.4, 0, 0.2, 1)`.
- Keyframes: SATU — `@keyframes animation-14pkoxc` (skeleton shimmer: `from{border-color:var(--skeleton-start-color);background:var(--skeleton-start-color)}` → `to{border-color:var(--skeleton-end-color);background:var(--skeleton-end-color)}`), dipakai sebagai `animation:0.8s linear infinite alternate animation-14pkoxc` (class `.css-1r17dj`). Warna skeleton: start `var(--chakra-colors-gray-100)` / `gray-800`, end `gray-400` / `gray-600`.
- Transition terpakai: `transition:all 0.15s ease-in-out` pada 2 class (`.css-86pea4`, `.css-1e2lwgv`); selebihnya token Chakra — `transition-duration:var(--chakra-transition-duration-fast)` (150ms) dan `normal` (200ms) dengan `transition-property:var(--chakra-transition-property-common)` (background-color, border-color, color, fill, stroke, opacity, box-shadow, transform) dan `transition-timing-function:var(--chakra-transition-easing-ease-out)`.
- Inline style relevan: dropdown/popover `transform-origin:var(--popper-transform-origin);opacity:0;visibility:hidden;transform:scale(0.95) translateZ(0)` (keadaan tersembunyi, 2×).
- Font: `'Open Sans'` (body/heading via `var(--chakra-fonts-body)` / `var(--chakra-fonts-heading)`); mono `SFMono-Regular,Menlo,Monaco,Consolas,monospace`; fallback `system-ui,sans-serif`. H1 class `chakra-heading css-r8k5rn`, teks "Perfect and beautiful Twitter screenshots".
- Warna token (pilihan, dari palet Chakra): biru `#3182ce`, `#2b6cb0`, `#2b8fd4`; cyan `#00A3C4`, `#00B5D8`, `#0BC5EA`; teks `#171923`, `#1A202C`, `#2D3748`; navy gelap `#1A365D`, `#2a4365`, `#2c5282`, `#144462`.
- Radius (token Chakra): none 0; sm 0.125rem; base 0.25rem; md 0.375rem; lg 0.5rem; xl 0.75rem; full 9999px.
- Ukuran teks (token Chakra): 3xs 0.45rem; 2xs 0.625rem; md 1rem; lg 1.125rem; 2xl 1.5rem; 3xl 1.875rem; 4xl 2.25rem; 5xl 3rem; 6xl 3.75rem; 7xl 4.5rem; 8xl 6rem; 9xl 8rem.
- Container/grid: max-width token `container-sm/lg/xl`, `2xl/4xl/5xl`, `xl`; breakpoint `min-width: 30em / 48em / 62em / 80em` (plus `max-width: 29.98em` dan `47.98em`).
- CATATAN PEMETAAN §8A: §8A laporan 0 baris — tidak ada kandidat animasi. TERPETAKAN: tidak ada. TERMINAL-ONLY (JANGAN masuk §8A karena §8A 0 baris): skeleton shimmer `0.8s linear infinite alternate` — HANYA di CSS Chakra; tidak ada skeleton/loading yang teramati di browser (kartu hero identik antar load). `transition:all 0.15s ease-in-out` (2 class) — hover kartu di laporan memberi outline biru + underline instan, tanpa gerak tertangkap; nilai 0.15s tidak terverifikasi sebagai animasi teramati. Token durasi Chakra 50–500ms + ease-out `cubic-bezier(0, 0, 0.2, 1)` — default framework, bukan animasi situs yang teramati.
