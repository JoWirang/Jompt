# Prompt Final Replika 1:1 — Cinder Works West

- **URL:** https://cinderworkswest.example
- **JENIS SITUS:** Company profile / landing page (wealth management)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:36 +03 (live browser, Env 1, desktop; homepage dimuat 2×, halaman About dibuka)
- **Sumber:** laporan inspeksi batch-49-dps (laporan-inspeksi-batch-49-dps.md) + terminal-inspeksi-batch-49.md + replika-compoundplanning-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di teks deskriptif (described, no hex published). Hex dan nama font HANYA di section INSPEKSI TERMINAL di bawah, dan hanya yang terukur dari CSS situs.

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Cinder Works West (https://cinderworkswest.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka dan harga disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA harga di situs ini — jangan dibuatkan. Teks disclosure legal di bawah footer TIDAK direproduksi (terpotong / terlalu kecil) — jangan dikarang.
5. JANGAN UBAH MODEL INTERAKSI. Rotasi highlight hero dan blur→sharp heading dibangun dengan nilai stand-in yang diungkap di §11 — jangan klaim interval/durasi itu pasti. Strip logo pers dibangun statis — gerakannya BELUM TERAMATI di browser.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + About. Jangan jadikan satu halaman.
7. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Highlight kuning hero harus berpindah antar lima kata saat waktu berjalan; heading "We focus on your finances" harus muncul blur lalu tajam saat scroll.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font di teks deskriptif. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published". Hex dan nama font HANYA di section INSPEKSI TERMINAL, dan hanya yang terukur dari CSS situs.
13. Durasi/easing animasi HANYA kalau teramati dan terverifikasi di browser; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. Nilai CSS terukur (misalnya press strip 200 s) TIDAK BOLEH dipindahkan ke §8A bila gerakannya tidak terverifikasi di browser.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
15. Teks yang hanya ada di page-data (tidak terlihat di screenshot) HANYA di §12 — JANGAN dibangun. Kontradiksi internal dicatat DUA ARAH, jangan direkonsiliasi.
16. Teks tampil di build HANYA copy situs — tanpa catatan Indonesia/meta ("[terpotong]", "Catatan:", dan sejenisnya JANGAN muncul sebagai teks tampil). Teks yang terpotong ditulis apa adanya (kata yang terlihat saja, tanpa dilengkapi). Label placeholder gambar "[GAMBAR] ..." BOLEH dipakai.
17. Caps di build ditulis LITERAL uppercase, jangan pakai CSS text-transform. Build: nol hex, nol nama font di font-family (pakai generic family saja), tanpa elemen audio.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Cinder Works West

- **URL:** https://cinderworkswest.example
- **JENIS SITUS:** Company profile / landing page (wealth management)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:36 +03 (live browser, Env 1, desktop; homepage dimuat 2×, halaman About dibuka)
- **Sumber:** laporan inspeksi batch-49-dps (laporan-inspeksi-batch-49-dps.md) + terminal-inspeksi-batch-49.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Works West (Cinder Works West Planning)
- URL: https://cinderworkswest.example
- Jenis situs: Company profile / landing page (wealth management)
- Tanggal observasi: 28 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://cinderworkswest.example)
- Halaman kedua: About (https://cinderworkswest.example) — dicapai dari navigasi Company.
- Halaman "For Clients", "For Advisors", "Dashboard", "Tax Filing", "Resources", "Company" (selain About), "Sign in": BELUM TERAMATI (tidak dibuka / tidak diklik saat observasi).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background utama: putih.
- Bar pengumuman: kuning pucat.
- Highlight kata hero yang berputar: kuning pucat.
- Header: teks hitam; tombol pill hitam dengan teks putih.
- Heading: serif hitam besar.
- Body: sans-serif hitam / abu-abu, lebih kecil.
- Kartu layanan: putih dengan bingkai tipis.
- Bentuk pita / loop abu-abu pucat besar di belakang section "How we measure success".
- Footer: hitam dengan teks putih.
- Logo pers: wordmark hitam kecil di atas putih.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar: serif hitam.
- Kata daftar rotasi hero: sans-serif.
- Body: sans-serif hitam / abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Bar pengumuman kuning pucat di atas header (sticky dengan header di atas setiap screenshot, termasuk di footer).
- Header putih; wordmark kiri, nav tengah, "Sign in" / "Get started" kanan.
- Hero dua kolom (teks kiri, kolase foto kanan).
- Strip logo pers horizontal.
- Strip foto full-width di bawah heading dua baris.
- Lima kartu layanan.
- Section advisor, lalu kartu gelap "How we measure success" di atas bentuk pita abu-abu pucat.
- Footer hitam.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cinderworkswest.example)
1. Bar pengumuman + Header
2. Hero
3. Strip logo pers
4. "We focus on your finances" / "so you can focus on life." + strip foto
5. Kartu layanan (Taxes, Investments, Retirement, Insurance, Estate Planning)
6. "Your partner for life" / "Meet your advisor"
7. "How we measure success" (kartu gelap di atas pita)
8. Footer

### Halaman About (https://cinderworkswest.example)
1. Bar pengumuman + Header (sama)
2. Label "ABOUT" + heading
3. Body (terpotong di screenshot)
4. Foto "Alex Farman-Farmaian" + caption
5. Kartu "Careers"

## 7. PER SECTION

### 7.1 Bar pengumuman
- Latar kuning pucat: "Introducing CompoundAI: the AI at the core of AdvisorHQ" dengan tombol pill hitam "Read the announcement".

### 7.2 Header
- Kiri: "Cinder Works West" (huruf kecil, wordmark serif hitam).
- Tengah: "For Clients" / "For Advisors" / "Dashboard" / "Tax Filing" / "Resources" / "Company".
- Kanan: "Sign in" / tombol pill hitam "Get started".
- "For Clients", "For Advisors", "Resources", dan "Company" adalah tombol dropdown (panah bawah / state tertutup).

### 7.3 Hero
- Kiri, teks sangat besar serif hitam:
  - Baris pertama: "Wealth management"
  - Lalu "for" diikuti daftar berputar, satu item per baris, sans-serif: "Founders" / "Business Owners" / "Professionals" / "Retirees" / "Families" — di screenshot pertama "Business Owners" di-highlight dengan latar kuning pucat; sekitar 4 detik kemudian "Families" yang di-highlight (lihat §8A.1).
- Di bawah: teks kecil "The modern wealth manager for ambitious people."
- Kanan: kolase tiga foto (seorang wanita tersenyum, seorang pria tersenyum, seorang pria yang lebih tua).
- Di bawah hero: "We help you build, manage, and protect your wealth, so you can focus on what matters most." / "Book a consultation".

### 7.4 Strip logo pers
- Band horizontal lebar berisi logo pers kecil (terlihat di screenshot, sebagian [terpotong] di tepi): "Forbes", "Barron’s", "The New York Times", "Bloomberg", "Business Insider", "The Wall Street Journal", "CNBC", "TechCrunch", "Fortune" — urutan persis di tepi kanan terpotong di screenshot.

### 7.5 "We focus on your finances"
- Heading besar hitam: "We focus on your finances" (baris pertama; di satu screenshot scroll baris pertama tampak blur / abu-abu sementara baris kedua tajam hitam — lihat §8A.2) / "so you can focus on life." (baris kedua, besar hitam).
- Strip foto horizontal berisi empat foto gaya hidup (seorang pria di balkon, seorang wanita di tepi laut, seseorang dengan lengan terangkat saat matahari terbenam, sepasang kekasih di pantai — dideskripsikan dari foto yang terlihat, tidak ada caption yang terbaca).

### 7.6 Kartu layanan
Lima kartu, masing-masing dengan tautan "Learn more":
- "Taxes" — "Taxes are likely your biggest expense. We find ways to legally reduce your taxes, so you can keep more of what you earn."
- "Investments" — "Investments are the core of any wealth plan. We help you choose the best investment strategy for your goals."
- "Retirement" — "You want to spend your time doing what you love. We help you make sure your money lasts as long as you do."
- "Insurance" — "Protecting your wealth is just as important as growing it. We help you protect your wealth from life’s unexpected events."
- "Estate Planning" — "How do you want to be remembered? We help you protect your legacy and pass it on to the people you love."

### 7.7 "Your partner for life" / "Meet your advisor"
- "Your partner for life" / "Meet your advisor" — "Our advisors are here to help you build a plan that works for you and your family." / tombol "Learn more" (di screenshot: "Meet your advisor" / "Learn more" — paragraf lengkapnya [terpotong] di satu tampilan).

### 7.8 "How we measure success"
- Kartu gelap di atas bentuk pita abu-abu pucat besar, dengan "Your personal family office" dan tombol "Get started" terlihat di bawah scroll (teks kartu sebagian [terpotong] / tertutup di screenshot).

### 7.9 Footer (hitam)
- Kolom "Resources" / "Investment Research" / "The Manual" / "The Archive" / "Offer Calculator".
- Kolom "Company" / "Team" / "About" / "Careers" / "Newsroom" / "FAQ".
- Kolom "Legal" / "Directory" / "Privacy" / "Terms of service" / "Security".
- Kolom "Competitors" / "Typical DIY" / "Typical Financial Advisor" / "Typical Robo Advisor".
- Kanan: "© Cinder Works West Planning. All rights reserved." dan tiga badge penghargaan: "AMERICA’S TOP RIAs 2026", "50 FASTEST GROWING RIAs 2026", "Forbes AMERICA’S TOP RIA FIRMS 2025".
- Teks disclosure legal yang panjang di paling bawah [terpotong] / terlalu kecil untuk dikutip verbatim dari screenshot dan tidak direproduksi di sini.

### 7.10 Halaman About — heading dan body
- Bar pengumuman dan header sama seperti homepage.
- Label kecil: "ABOUT".
- Heading besar: "Cinder Works West Planning is your digital family office."
- Body [terpotong] di screenshot; pembuka yang terlihat:
  - "Today, there is no Apple of wealth management–no leading service that every ambitious person uses be[terpotong]"
  - "We measure our success by the impact we have on our clients’ lives. Sometimes our impact is quite co[terpotong]"
  - "To achieve this, we provide a robust wealth management technology and service offering, enabling our [terpotong]"

### 7.11 Halaman About — foto dan kartu Careers
- Foto "Alex Farman-Farmaian" dengan caption "Co-Founder & CEO".
- Kartu pucat: "Careers" / "If solving these problems excites you, we’re growing quickly and looking for kind, ambitious people to join our team." / tombol pill hitam "Open positions".

## 8. KOMPONEN & INTERAKSI

- Header: "For Clients", "For Advisors", "Resources", dan "Company" adalah tombol dropdown (tidak dibuka saat observasi — isinya BELUM TERAMATI).
- "Sign in" adalah tautan — tidak diklik saat observasi.
- "Get started" adalah tombol utama hitam (di header dan di kartu gelap) — tujuannya BELUM TERAMATI (tidak diklik).
- "Read the announcement", "Book a consultation", dan "Learn more" per kartu layanan: BELUM TERAMATI tujuannya (tidak diklik).
- Strip logo pers: terlihat sebagai band statis di screenshot; gerakannya BELUM TERAMATI di browser.
- Tidak ada animasi hover yang terukur.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Rotasi highlight hero — highlight kuning pindah dari "Business Owners" ke "Families" | Waktu / autoplay, tanpa klik — daftar rotasi hero | Terverifikasi | tidak tercatat (langkah interval dan transisi persis tidak tertangkap; interval ~4 detik dari observasi browser tetap tidak terverifikasi dari code) |
| 2 | Heading "We focus on your finances" blur→sharp saat scroll | Scroll ke section — heading | Terverifikasi | tidak tercatat |
| 3 | Scroll sections (kartu layanan, strip foto, kartu gelap) | Scroll ke bawah / atas — section isi | BELUM TERAMATI | tidak tercatat |
| 4 | Reload homepage | Reload (load ke-2) — seluruh halaman | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

1. Klik "Company" → "About" (atau navigasi langsung) → membuka https://cinderworkswest.example → label "ABOUT", heading, body, foto "Alex Farman-Farmaian", kartu "Careers".
2. Alur "Sign in", "Get started", "Read the announcement", "Book a consultation", "Learn more", dan dropdown header: BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga di homepage maupun di halaman About. Tidak ada fee, harga paket, atau jumlah dolar yang terlihat di screenshot.
- Tidak ada banner cookie yang terlihat di screenshot mana pun.
- Tidak ada login prompt yang muncul; "Sign in" tidak diklik.
- Tidak ada popup / newsletter di halaman yang dikunjungi.
- Stand-in yang dipakai di build (diungkap jujur di sini):
  - Interval rotasi highlight hero: nilai interval di build adalah stand-in (tidak diklaim pasti) — observasi browser hanya mencatat highlight berpindah dari "Business Owners" ke "Families" sekitar 4 detik kemudian, tanpa interval langkah yang terverifikasi.
  - Durasi transisi blur→sharp heading "We focus on your finances": nilai di build adalah stand-in — durasi persis tidak tercatat.
  - Strip logo pers dibangun statis (tanpa gerakan) karena gerakannya BELUM TERAMATI di browser, meski CSS mengukur keyframes infinite-scroll 200 s — nilai itu hanya tercatat di INSPEKSI TERMINAL prompt.md, bukan sebagai durasi §8A.

## 12. YANG BELUM PASTI

- Isi dropdown "For Clients", "For Advisors", "Resources", dan "Company": BELUM TERAMATI (tidak dibuka).
- Tujuan "Sign in", "Get started", "Read the announcement", "Book a consultation", dan "Learn more": BELUM TERAMATI (tidak diklik).
- Urutan persis logo pers di tepi kanan: [terpotong] di screenshot.
- Paragraf lengkap "Meet your advisor" dan teks kartu "How we measure success": [terpotong] / tertutup di screenshot.
- Teks disclosure legal di bawah footer: [terpotong] / terlalu kecil untuk dikutip verbatim — tidak direproduksi.
- Body halaman About: hanya pembuka tiga paragraf yang terlihat, semuanya [terpotong].
- Durasi / easing rotasi highlight hero dan blur→sharp heading: tidak tercatat (durasi rotasi tidak ada di HTML mentah; logika rotasi di JS bundle).
- Kontradiksi internal (dicatat dua arah, tidak direkonsiliasi):
  - Arah browser: heading "We focus on your finances" / "so you can focus on life." terlihat di screenshot scroll, dengan baris pertama blur lalu tajam.
  - Arah terminal: teks "We focus on your finances" bahkan tidak ada di HTML mentah (dirender client-side), dan tidak ada class blur yang terpasang pada heading di HTML — yang ada hanya utilitas Tailwind .blur (8px) / .blur-sm (4px) di CSS tanpa pasangan elemen.
- Beberapa gambar masih loading saat disampel di area strip foto dan badge footer — ini observasi loading, bukan klaim gambar tidak ada.
- Tablet dan mobile: not verified.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cinderworkswest.example — dicek terminal 28 Nov 2026, homepage 187.301 byte, CSS 1 file (/_next/static/css/145984e5a9f50030.css, 130.610 byte / 130.611 karakter). 0 blok `<style>` inline. Tidak ada referensi woff2 di HTML mentah.
- Font: Monument Grotesk (sans, body/UI), LeMonde Livre (serif — headline "Wealth management"), Signifier (serif), IBM Plex Mono (mono). File woff2 tidak tercatat di HTML mentah.
- Warna token: skala abu Radix --gray1:hsl(0,0%,99%) s.d. --gray12:hsl(0,0%,9%) (+ varian gelap --grayDark1..12); --constrained-width:595px/640px/768px; --left-padding:1rem. Hex tersering: #fff (7x), #373737 (6x), #171717 (4x), #ededed (3x); highlight hero #FFE9BF (di HTML mentah, bukan CSS). Easing token: --ease-in-circ, --ease-out-circ, --ease-in-quart, --ease-out-quart (nilai cubic-bezier-nya tidak tercatat di CSS ini).
- Durasi & easing:
  - Menu dropdown (Radix) enter/exit: 250 ms ease (css, menu-content-enter/exit).
  - Menu fade-in/out: 100 ms ease (css, menu-fade-in/out).
  - Dialog show / hide: 400 ms / 150 ms var(--ease-out-circ) / var(--ease-in-circ) (css).
  - Drawer show / hide: 400 ms / 200 ms var(--ease-out-quart) / var(--ease-in-quart) (css).
  - Overlay show / hide: 400 ms / 150 ms var(--ease-out-circ) / var(--ease-in-circ) (css).
  - Tombol flashing (Button_flashing): 1.4 s linear infinite (css).
  - Spinner (spin): 1 s linear infinite (css).
  - Press-logo strip (infinite-scroll): 200 s linear infinite (+ reverse) (css).
  - Transisi generik: 150–500 ms ease / ease-out / cubic-bezier(.4,0,.2,1) (css).
  - Hero highlight rotate (Founders→…→Families): tidak tercatat (tidak tercatat).
  - Heading blur→sharp scroll reveal: tidak tercatat (tidak tercatat).
- Easing tersering: linear (15x), cubic-bezier(.4,0,.2,1) (12x), ease (12x). Class durasi Tailwind: .duration-150/200/300 (masing-masing 1x); transition-duration tersering .15s (12x).
- Keyframes: infinite-scroll (200s, press-logo strip), Button_flashing__pA449 (1.4s), spin (1s), menu-content-enter/exit-from-left/right (0.25s ease), menu-fade-in/out (0.1s ease), ui_dialogShow/Hide, ui_drawerShow/Hide, ui_overlayShow/Hide, rcToolTipZoomIn/Out.
- Layout & mobile: H1 hero `<h1 class="leading-[1.1] max-w-[600px]">` ("Modern wealth management for" + daftar rotasi di `<ul class="space-y-8 text-center text-xl sm:text-[26px] ...">`); tiap item rotasi `<li class="relative w-fit h-10 sm:h-[52px] px-0 sm:px-[10px]">` dengan highlight `<div class="absolute w-full h-full bg-[#FFE9BF] top-0 left-0" style="width:0%">` — lebar highlight dianimasikan JS (inline width:0%, tanpa setInterval/durasi di HTML mentah). H1 kedua `<h1 class="text-4xl">` ("How we measure success"). Container: max-w-[1300px] (halaman), max-w-[600px] (H1 hero), max-w-[500px]; padding px-6 / md:px-8 / lg:px-16 (HP 24px, desktop 64px); grid lg:grid-cols-3 (kartu layanan — HP/tablet tidak tercatat di HTML mentah); teks rotasi text-xl (HP) / sm:text-[26px]; H1 text-4xl (HP) / sm:text-5xl / lg:text-6xl / md:text-[52px]. Breakpoint: 640 / 768 / 1024 / 1280 / 1536px (+ 595/971/2200/2500px khusus). Radius tersering: 4px (5x), 8px (5x), lalu 14/16/20/24px. Font-size tersering: 40px (7x), 1.25rem (7x), 14px (6x). prefers-reduced-motion ada (3 kemunculan).
- Pemetaan ke §8A: 2/4 — rotasi highlight dan blur→sharp reveal tetap tidak tercatat dari CSS/HTML mentah. Yang terukur dan relevan: dropdown menu 250 ms ease / 100 ms fade, press-logo strip infinite-scroll 200 s linear infinite, dialog/drawer 400/150–200 ms. Jangan isi §8A.1/§8A.2 dengan angka-angka itu.
- Yang BELUM TERAMATI: durasi rotasi highlight hero tidak tercatat (tidak ada setInterval/angka ms di HTML mentah; logika rotasi di JS bundle Next.js); durasi heading blur→sharp tidak tercatat — teks "We focus on your finances" bahkan tidak ada di HTML mentah (dirender client-side), dan tidak ada class blur yang terpasang pada heading di HTML; yang ada hanya utilitas Tailwind .blur (8px) / .blur-sm (4px) di CSS tanpa pasangan elemen. Interval ~4 detik dari observasi browser tetap tidak terverifikasi dari code.
