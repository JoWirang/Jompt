# Prompt Replika 1:1 — Arunika Prime — https://arunikaprime.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Arunika Prime — https://arunikaprime.example

Gabungan No. 324 (DPS batch 25, Landbook). Diobservasi live 27 Nov 2026 (15:48–16:00 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login. Cookie banner dibiarkan terlihat (lihat bagian 12).

## 1. Identitas

- Nama situs: Arunika Prime
- URL: https://arunikaprime.example
- Jenis: situs e-commerce perhiasan fine (genderless), satu homepage + halaman kedua About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; cookie banner ada (bagian 12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Fotografi hitam-putih dengan bar pengumuman dan panel cookie cokelat-muda/terakota berdebu (dusty pink/terracotta).
- Navigasi serif elegan kecil huruf kapital; wordmark "Arunika Prime" di tengah, huruf serif polos tinggi.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar pengumuman: "FREE INTERNATIONAL SHIPPING FOR ORDERS OVER USD 3,500 | "SAWASDEE" FOR 10% OFF YOUR FIRST ORDER".
- Header: "SHOP" "CAMPAIGNS" "ABOUT" "PRESS" "STORE" "STOCKISTS", pemilih mata uang "USD", "SEARCH" "LOGIN" "BAG ( )".
- Hover "SHOP" 2×: hover pertama membuka mega-menu putih besar ("SHOP ALL" "NEW ARRIVALS" "PERSONALIZE" "NECKLACES" "EARRINGS" "EAR CUFFS" "BRACELETS" "RINGS" "ENGAGEMENT & WEDDINGS" "BESPOKE" "APPAREL", kampanye "SPRING/SUMMER 2027" "SPRING/SUMMER 2026" "PRE-SPRING/SUMMER 2026" "FALL/WINTER 2025" "PRE-FALL/WINTER 2025" "SUMMER/SPRING 2025" "ALL CAMPAIGNS", plus gambar unggulan "SEMI TEXTURED BABY SEAMLESS LINK NECKLACE"); hover kedua dilaporkan "covered" oleh panelnya sendiri yang terbuka. Tidak ada gerakan geser/fade yang teramati saat menu terbuka.

## 4. Hero

- Foto gelap dan murung: pasangan di bawah kerudung (veil). Load pertama: seluruh viewport berupa bidang kosong cokelat-muda/terakota selama beberapa detik sebelum foto muncul (hero memuat lambat). Saat reload, foto muncul langsung.
- Wordmark hero berupa huruf putih raksasa, terpotong di tepi kanan ("PATTARAPHA" terlihat, huruf terakhir terpotong).
- Chevron bawah kecil di tengah bawah hero. Teks vertikal di sisi: "JEWELRY THAT FEELS GOOD ON YOUR SKIN".
- Scrollbar horizontal terlihat di bawah viewport — halaman lebih lebar dari viewport.

## 5. Isi homepage

### 5.1 Ubin besar dan produk

- Dua ubin besar: "NEW ARRIVALS" "SHOP NOW" (foto tangan menguleni adonan, memakai perhiasan perak) dan "SHOP ALL" "SHOP NOW" (close-up tangan memakai cincin).
- Baris produk di bawah heading "NEW ARRIVALS": "STONED BUA SIGNET RING, BLACK ONYX" "$310.00" "SILVER", "BUA LOY NECKLACE (3 CHARMS)" "FROM:$350.00" "SILVER" (catatan: "FROM:$350.00" tanpa spasi setelah titik dua), "BUA LONG EARRINGS" "FROM:$150.00" "SILVER", "BUA HOOP CHAIN BRACELET" "FROM:$450.00" "SILVER" "GOLD", masing-masing diikuti "THIS PRODUCT HAS MULTIPLE VARIANTS. THE OPTIONS MAY BE CHOSEN ON THE PRODUCT PAGE".
- Ubin lanjutan: "APPAREL" "SHOP NOW", "ENGAGEMENT & WEDDINGS" "SHOP NOW", "PERSONALIZATION" "SHOP NOW".

### 5.2 Pernyataan merek

- Pernyataan merek dengan kata-kata berjarak: "IN THAI, “Arunika Prime” MEANS BEAUTIFUL SKIN. OUR GENDERLESS COLLECTIONS ARE DESIGNED AND CRAFTED WITH LOVE IN BANGKOK, THAILAND. WE PRODUCE OUR JEWELRY IN LIMITED QUANTITIES, HONORING THE STORIES BEHIND OUR DESIGNS AND THE CRAFTSMANSHIP OF OUR LOCAL ARTISANS."
- Tautan kategori: "EARRINGS" "RINGS" "BRACELETS" "NECKLACES" "LOCKETS".

### 5.3 "AS SEEN IN"

- Carousel pers "AS SEEN IN" "1 / 4"–"4 / 4" dengan kutipan "“Arunika Prime COMBINES EXPERIMENTAL FINE JEWELRY WITH THE BEAUTY OF MINIMALISM.”" / "“MY JEWELRY IS PRODUCED IN SMALL BATCHES USING BEAUTIFUL CRAFTSMANSHIP, BY LOCAL ARTISANS WHO HAVE B" (terpotong, tidak dilengkapi) / "“Arunika Prime IS INFLUENCED BY MANY TRAVELS BUT ALWAYS CARRIES THE SOUL OF THAI ROOTS”" / "“Arunika Prime IS THE SUSTAINABLE JEWELRY BRAND LOVED BY BELLA AND GIGI HADID”".

### 5.4 Footer

- "NEWSLETTERS" "BY SIGNING UP YOU AGREE WITH OUR" "PRIVACY POLICY." "TERMS & CONDITIONS" dan "COPYRIGHT 2026 © Arunika Prime ALL RIGHTS RESERVED.SS" — "SS" di akhir tampil persis seperti yang terlihat.

## 6. Footer

- Sama seperti 5.4: "NEWSLETTERS" "BY SIGNING UP YOU AGREE WITH OUR" "PRIVACY POLICY." "TERMS & CONDITIONS" / "COPYRIGHT 2026 © Arunika Prime ALL RIGHTS RESERVED.SS".

## 7. Halaman kedua — About (https://arunikaprime.example)

- Heading "ABOUT", dengan foto kecil hitam-putih di tengah: kalung yang dikenakan di torso telanjang.
- Teks body ada di halaman tetapi tidak terlihat pada tangkapan pertama — halaman tampak sebagian besar putih hanya dengan gambar kecil itu — jadi teks body hanya data halaman (§12), tidak direplika di build.
- Cookie banner juga ada di halaman ini.

## 8. Animasi

- Hero memuat setelah bidang pink kosong selama beberapa detik pada load pertama, langsung pada reload — memuat lambat, bukan animasi.
- Mega-menu SHOP terbuka pada hover pertama, tanpa gerakan geser/fade yang teramati.
- Hover ubin "NEW ARRIVALS": tidak ada perubahan warna atau gambar yang jelas tercatat (tautan "SHOP" dan judul ubin "SHOP ALL" tampak biru-abu pucat pada tampilan itu, tetapi tidak dapat dikonfirmasi sebagai keadaan hover).
- Carousel pers "AS SEEN IN": ada ("1 / 4"–"4 / 4"); pergantian slide tidak teramati (tidak diklik).
- Chevron bawah hero: ada; efek scroll tidak teramati.
- Tidak ada fade-in saat scroll yang terlihat (konten muncul saat di-scroll ke sana; tidak ada fade atau gerakan yang teramati).
- Satu durasi dapat dipetakan pasti ke baris §8A dari inspeksi terminal: chevron bawah hero 2s ease-in-out infinite (ca3_fade_move_down, sumber: INSPEKSI TERMINAL). Durasi baris lain "tidak tercatat". Nilai CSS terukur lainnya ada di section INSPEKSI TERMINAL pada prompt.md.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero image loads in after a solid pink blank | Page load, hero | BELUM TERAMATI (blank for several seconds on first load, immediate on reload — slow load, not an animation) | tidak tercatat |
| 2 | SHOP mega-menu opens | Hover, "SHOP" | BELUM TERAMATI (large white panel opened on first hover; no sliding/fading motion observed) | tidak tercatat |
| 3 | NEW ARRIVALS tile hover effect | Hover, category tile | BELUM TERAMATI (no clear change recorded) | tidak tercatat |
| 4 | "AS SEEN IN" press carousel, "1 / 4"–"4 / 4" | Click/swipe, press section | BELUM TERAMATI (present; slide change not observed, not clicked) | tidak tercatat |
| 5 | Down chevron, hero bottom centre | Scroll cue, hero | BELUM TERAMATI (present; scrolling effect not observed) | 2s ease-in-out infinite (ca3_fade_move_down, sumber: INSPEKSI TERMINAL) |
| 6 | Scroll reveal of tiles, products and statement | Scroll, whole homepage | BELUM TERAMATI (content appeared as scrolled into view; no fade or motion observed) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 6 animasi.

## 9. Alur

Homepage: bar pengumuman — header "Arunika Prime" — hero (wordmark terpotong, chevron bawah, teks vertikal) — ubin "NEW ARRIVALS" / "SHOP ALL" — baris produk "NEW ARRIVALS" — ubin "APPAREL" / "ENGAGEMENT & WEDDINGS" / "PERSONALIZATION" — pernyataan merek — tautan kategori — carousel "AS SEEN IN" — footer. Halaman kedua About: heading "ABOUT" — foto kecil hitam-putih.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero, foto produk, dan foto ubin diganti placeholder berlabel (bukan foto asli).
- Bidang pink kosong saat hero memuat lambat tidak direplika sebagai efek; foto ditampilkan langsung sebagai placeholder berlabel.
- Wordmark hero "Arunika Prime" direplika terpotong di tepi kanan ("PATTARAPHA" terlihat), seperti yang teramati; halaman lebih lebar dari viewport sehingga scrollbar horizontal muncul di build.
- Animasi chevron bawah hero di CSS situs adalah 2s ease-in-out infinite (ca3_fade_move_down, terukur via inspeksi terminal), tetapi gerakannya tidak teramati di browser, jadi chevron ditampilkan statis di build (status BELUM TERAMATI).
- Teks yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie banner (kanan bawah, dibiarkan terlihat): "WE USE COOKIES ON OUR WEBSITE TO GIVE YOU THE MOST RELEVANT EXPERIENCE BY REMEMBERING YOUR PREFERENCES AND REPEAT VISITS. BY CLICKING “ACCEPT ALL”, YOU CONSENT TO THE USE OF ALL THE COOKIES. HOWEVER, YOU MAY VISIT “COOKIE SETTINGS” TO PROVIDE A CONTROLLED CONSENT." Tombol: "COOKIE SETTINGS" (abu-abu) dan "ACCEPT ALL" (cokelat-muda/terakota).
- Teks alternatif logo: "HOMEPAGE Phattaraphan logo" — "Phattaraphan" dieja dengan "Ph" pada label itu, sementara merek yang terlihat adalah "Arunika Prime".
- Teks body halaman About hanya data halaman (tidak terlihat di layar): "IN THAI, “Arunika Prime” (PRONOUNCED PAT-TA-RA-PUN) TRANSLATES TO “BEAUTIFUL SKIN.”" / "Arunika Prime: REDEFINING CONTEMPORARY THAI JEWELRY" / "Arunika Prime IS A BANGKOK-BASED GENDERLESS FINE JEWELRY BRAND THAT BLENDS EDGINESS WITH WEARABILITY," (terpotong) / "DESIGN ETHOS & INSPIRATION" / "CRAFTSMANSHIP & SUSTAINABILITY" / "SIGNATURE COLLECTIONS & MATERIALS" / "Arunika Prime’S IMPACT" / "BIOGRAPHY Arunika Prime" / "Arunika Prime SALIRATHAVIBHAGA WAS BORN AND RAISED IN BANGKOK, THAILAND. TRAINED AS A BENCH JEWELER AN" (terpotong) / "Arunika Prime GRADUATED FROM PRATT INSTITUTE IN NEW YORK CITY WITH HIGHEST HONORS AND AN OUTSTANDING S" (terpotong).
- Semua teks yang ditandai terpotong berasal dari ekstraksi teks browser yang terpotong, bukan dari kelengkapan situs.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://arunikaprime.example — dicek terminal 27 Nov 2026, homepage 115.471 byte, CSS 6 file, total 178.254 karakter. Catatan metode: homepage menulis `<link rel='stylesheet' href='...'>` kutip tunggal, sehingga regex kutip-ganda hanya menemukan 2 file library; 4 file tema diunduh lewat regex kutip-tunggal; 23 file CSS plugin tercatat namanya, tidak diunduh.
- Font: "beauregular" (serif, display utama, 37× `font-family: "beauregular", serif`) + Roboto (sans-serif, 11×). @font-face di style.css: `beauregular` dari `assets/fonts/beau-webfont.woff2` (+ .woff). Tidak ada file `*_Variable*.woff2`.
- Warna token: tidak ada token `--ds-...` / `--v0-...`; tidak ada `--default-transition-duration`. Hex tersering di 4 file tema (data terukur, hanya untuk teks prompt — jangan dipakai di build): `#000` 63×, `#fff` 59×, `#C79A87` 19× (cokelat-muda/rose — aksen utama), `#ddd` 13×, `#aa8170` 4×, `#f7f7f7` 3×, `#D3BB8A` 1×.
- Elemen utama: inline `style="...transition..."` = 0 di homepage; kata `transition` dan `animation` di seluruh homepage = 0 (semua animasi di file CSS eksternal). H1: tidak ada tag `<h1>` di homepage (0). Tidak ada class Tailwind (`max-w-[...]`, `grid-cols-*` = tidak tercatat). Slider: Swiper (8× `swiper-slide`, 2× `swiper-wrapper`).
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| Transisi default tema | `.4s` (8×, tanpa easing) | — | `transition: .4s` — style.css |
| Transisi umum | `.5s` (4×), `.5s ease` (2×), `all .5s` (2×) | ease | style.css |
| All | `.2s ease-in-out` (4×), `all .2s` (2×), `background-color .2s ease` (2×) | ease-in-out / ease | style.css |
| Opacity | `.5s ease` (2×), `.3s ease` (2×), `0.5s cubic-bezier(0.215,0.61,0.355,1)` (2×) | ease / `cubic-bezier(0.215,0.61,0.355,1)` | style.css |
| All panjang | `1.5s` (2×) | `cubic-bezier(0.075,0.82,0.165,1)` | `all 1.5s cubic-bezier(0.075, 0.82, 0.165, 1)` — style.css |
| Hamburger (transform) | `.15s` (6×), `0s` + delay `.1s` (6×) | `cubic-bezier(.645,.045,.355,1)` | hamburgers.min.css |
| Hamburger top/bottom | `.1s ease` + delay `.1s`; `.1s`/`.12s`/`.13s`/`.2s` | `cubic-bezier(.165,.84,.44,1)`, `cubic-bezier(.895,.03,.685,.22)`, `cubic-bezier(.33333,.66667,.66667,1)` | hamburgers.min.css |
| **Scroll-down arrow / chevron (`ca3_fade_move_down`)** | **`2s ease-in-out infinite`** | ease-in-out | `animation: ca3_fade_move_down 2s ease-in-out infinite` pada aturan panah scroll (`left: 50%; bottom: 0px`, komentar `/*animated scroll arrow animation*/`) — style.css (dicek ulang dari CSS, 27 Nov 2026) |
| Swiper preloader spin | `1s linear infinite` | linear | `swiper-preloader-spin 1s linear infinite` — swiper-bundle.min.css |
| Fancybox rotate/dash | `2s linear` / `1.5s ease-in-out`, infinite | linear / ease-in-out | fancybox.css |
| Fancybox fade/zoom | `.15s` / `.1s` / `.2s ease` | ease | fancybox.css |

- Layout & mobile: Breakpoint @media (file tema): 1024px 6×, 1200px 1×, 991px 1×, 767px 1×, 640px 1×; blok `<style>` inline: 480px 2×, 768px 1×. Border-radius tersering: 0 14×, 100% 3×, 4px 3×, 5px 2×, 100px 1×, 10px 1×, 50% 1×. Font-size tersering: 12px 35×, 14px 26×, 16px 15×, 20px 8×, 22px 7×, 24px 7×, 30px 5×, 18px 5×. Mobile/tablet/desktop: breakpoint 640/767/991/1024/1200px + file responsive.css khusus; nilai per elemen HP vs desktop tidak dipetakan dari class (bukan Tailwind).
- Yang BELUM TERAMATI: 23 file CSS plugin tidak diunduh (hanya dicatat namanya); durasi animasi Swiper di JS (hanya preloader spin 1s yang tercatat dari CSS); ukuran H1 (tidak ada H1); grid/container (bukan Tailwind).
