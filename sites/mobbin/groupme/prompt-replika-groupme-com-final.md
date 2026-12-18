# Spesifikasi Replika 1:1 — Velora 69 — https://velora69.example

Gabungan No. 678 (DPS batch 96, Mobbin; DPS #478). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 3× (load 1 dan load 2 BERBEDA, jadi load ke-3 dilakukan; load 3 cocok dengan load 2), scroll atas-bawah-kembali, hover 2×, halaman kedua "Features". Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada tombol "Sign up" / "Log in" yang diklik. Tidak ada cookie banner atau pop-up yang terlihat.

## 1. Identitas

- Nama situs: Velora 69
- URL: https://velora69.example
- Jenis: aplikasi group chat (Microsoft).
- Bahasa: Inggris.
- Tidak ada login wall; tombol "Sign up" dan "Log in" tidak diklik.
- Tidak ada cookie banner yang terlihat.

## 2. Struktur

- Header pill gelap mengambang: logo "Velora 69" di kiri, "Features", "Updates", "Use cases", "Blog", tombol biru "Sign up" dan tombol outline "Log in" (tidak diklik).
- Hero: heading "Real chats happen here", sub-copy, tombol biru "Get App" dan tombol "Sign up", teks kecil "GET THE Velora 69 APP".
- Hero adalah carousel: "Slide 1 of 5" di load 2/3 menunjukkan foto konser dengan screenshot ponsel dan bubble chat; tombol abu-abu "Pause carousel" di kanan bawah hero.
- Setelah scroll, carousel maju ke "Slide 2 of 5" lalu "Slide 3 of 5" / "Image 4 of 5".
- Di bawah hero, scroll langsung ke footer — homepage tidak punya section tengah dalam screenshot.
- Footer hitam bertekstur bintik: stempel bundar "EST 2010" dengan logo smiley Velora 69, logo "Microsoft", ikon TikTok / X / Instagram.
- Halaman kedua "Features" → /404 (link rusak) — didokumentasikan saja, TIDAK dibangun, tidak ada halaman kedua pengganti; build homepage saja.
- Urutan halaman: header — hero carousel — footer.

## 3. Warna

- Latar hitam, judul putih tebal sans-serif, tombol biru terang, mock-up chat ponsel putih.
- Footer hitam bertekstur bintik.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul putih tebal sans-serif.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header pill mengambang di atas.
- Hero lebar penuh dengan foto dan kartu chat ponsel di atasnya.
- Tidak ada section tengah; footer langsung di bawah hero.
- Footer dengan stempel dan tautan.

## 6. Komponen

- Header: "Velora 69", "Features", "Updates", "Use cases", "Blog", tombol biru "Sign up", tombol outline "Log in".
- Hero: "Real chats happen here" — "Group chats that feel like group hugs. Keep your crew close, even when you're miles apart." — tombol biru "Get App" — tombol "Sign up" — teks kecil "GET THE Velora 69 APP".
- Carousel hero: "Slide 1 of 5" (foto konser dengan screenshot ponsel "Alex Carter 4m Daniela Cardona anyone here yet? we all went to get merch" dan ponsel kedua "Skyla J 4m Coachella highlights +1115 Add yours 86 74 54 32"), tombol abu-abu "Pause carousel" di kanan bawah hero. "Slide 2 of 5" (foto house party dengan kartu poll "study tomorrow night? The library / The Commons, Votes: 3 • Ended Nov 2 at 5 PM"), lalu "Slide 3 of 5" / "Image 4 of 5".
- Footer: stempel bundar "EST 2010" dengan logo smiley Velora 69, logo "Microsoft", ikon TikTok / X / Instagram, "© 2026 Microsoft", "Updates", "Terms", "Support", "Developers", "Your Privacy Choices", "Consumer Health Privacy", "Privacy & Cookies".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Velora 69" / "Features" / "Updates" / "Use cases" / "Blog" / "Sign up" / "Log in"
- Hero: "Real chats happen here" / "Group chats that feel like group hugs. Keep your crew close, even when you're miles apart." / "Get App" / "Sign up" / "GET THE Velora 69 APP"
- Carousel: "Slide 1 of 5" / "Alex Carter" / "4m" / "Daniela Cardona anyone here yet? we all went to get merch" / "Skyla J" / "4m" / "Coachella highlights" / "+1115" / "Add yours" / "86" / "74" / "54" / "32" / "Pause carousel" / "Slide 2 of 5" / "study tomorrow night?" / "The library" / "The Commons" / "Votes: 3 • Ended Nov 2 at 5 PM" / "Slide 3 of 5" / "Image 4 of 5"
- Footer: "EST 2010" / "Microsoft" / "© 2026 Microsoft" / "Updates" / "Terms" / "Support" / "Developers" / "Your Privacy Choices" / "Consumer Health Privacy" / "Privacy & Cookies"

## 8. Animasi

- Carousel hero: foto hero dan kartu chat/poll berubah ke slide berbeda di screenshot berurutan ("Slide 1 of 5" → "Slide 2 of 5" → "Slide 3 of 5" / "Image 4 of 5") — gerak Terverifikasi.
- Load hero: area gambar hitam/blank di load 1, lalu termuat penuh di load 2 — perbedaan loading, bukan gerak (BELUM).
- Hover "Blog": tampak bergaris bawah di screenshot hover, tanpa gerak (BELUM).
- Header pill atas tetap terlihat saat scroll (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis, setelah load halaman | Carousel hero ("Slide 1 of 5" → "Slide 2 of 5" → "Slide 3 of 5" / "Image 4 of 5") | Foto hero dan kartu chat/poll berubah ke slide berbeda di screenshot berurutan | Terverifikasi | tidak tercatat | TIDAK ADA FILL terminal; carousel di build = STAND-IN 8 detik/slide, dinyatakan di §11 |
| 2 | Load halaman | Gambar hero di load 1 | Area gambar hitam/blank, lalu termuat penuh di load 2 — perbedaan loading, bukan gerak | BELUM | tidak tercatat | Blank-to-loaded bukan gerak Terverifikasi |
| 3 | Hover pada "Blog" | Tautan nav "Blog" | Garis bawah muncul, tanpa gerak | BELUM | tidak tercatat | Perubahan hover tanpa gerak |
| 4 | Scroll | Header pill atas | Header tetap terlihat saat scroll | BELUM | tidak tercatat | Header sticky bukan gerak Terverifikasi |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- "Features" (nav atas) → https://velora69.example — link RUSAK.
- Halaman hitam, heading putih "#( not found", sub-copy "Chat, we have a problem", dan tautan "Go home" (tidak diklik). Header dan footer yang sama ditampilkan.
- Halaman kedua ini didokumentasikan saja; TIDAK dibangun dan TIDAK ada halaman kedua pengganti yang dibuka; build homepage saja.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Load 1 hero hitam/blank, load 2/3 termuat: build memakai keadaan menetap (load 2/3) — foto konser + kartu chat tampil; keadaan load 1 (hero hitam/blank) dicatat di sini (§11) dan di laporan-beda, tidak dibangun sebagai keadaan awal.
- Carousel hero (§8A baris 1, Terverifikasi, durasi "tidak tercatat"): STAND-IN — build memajukan slide carousel setiap 8 detik per slide ("Slide 1 of 5" → "Slide 2 of 5" → "Slide 3 of 5" → "Image 4 of 5" → kembali ke slide 1), dengan tombol "Pause carousel" yang menghentikan rotasi. Nilai 8 detik ini adalah stand-in yang DINYATAKAN di sini (§11 spec), di prompt final, dan di laporan-beda; §8A tetap "tidak tercatat" karena interval autoplay tidak tercatat di terminal (nilai kandidat 0.3s hanya melekat pada dot/tombol pause, bukan pada slide; interval autoplay tidak ada di HTML).
- Hover "Features" (2×) dan "Blog" (2×): "Blog" tampak bergaris bawah di screenshot hover; tidak ada panel yang terbuka dan tidak ada gerak.
- Halaman kedua "Features" → /404 (link rusak) — didokumentasikan saja, JANGAN buka halaman kedua pengganti; build homepage saja.
- Tidak ada section tengah di homepage — scroll dari hero langsung ke footer.
- Tidak ada cookie banner, pop-up, atau chat widget yang terlihat.
- Tidak ada form yang diisi; tidak ada sign-up / log-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman kedua "Features" → /404: heading "#( not found", sub-copy "Chat, we have a problem", tautan "Go home" — didokumentasikan saja, TIDAK dibangun (link rusak, bukan halaman kedua yang dibangun).
- Keadaan load 1 hero hitam/blank — dicatat di §11, tidak dibangun (build memakai keadaan menetap load 2/3).
- Slide 4 dan slide 5 carousel: hanya label "Image 4 of 5" yang terlihat; isi slide 4 dan 5 tidak teramati — tidak dibangun selain label slide.
- Foto konser, foto house party, dan screenshot ponsel di carousel — dibangun sebagai label placeholder [GAMBAR ...], bukan foto asli.
- Tidak ada banner cookie/privacy di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 345.262 byte, 1,37 detik. Cek silang curl parent: "Real chats happen here" 1×.

- CSS: tanpa stylesheet eksternal — 7 blok `<style>` inline di HTML (total 183.407 karakter, Framer). Tidak ada file CSS yang diunduh. Inline CSS tidak mengandung `transition`/`animation` dengan durasi kecuali yang disebut di bawah.
- Font: Inter / Inter Display / Inter Variable (dominan), Mona Sans + varian (hero: Mona Sans SemiBold Wide via `--font-selector`).
- Warna: #000 (bg), #fff, biru tombol #206CF8, #707070, #292929.
- Breakpoint: 340 / 512 / 960 / 1200 / 1240 / 1720 / 1880 px.
- Radius: 10px, 20px, 67px, 252px (container gambar hero, inline), inherit.
- Ukuran teks: body 16px; ukuran font hero tidak tercatat (heading berupa `<p>` RichTextContainer Framer, bukan `<h1>`; tidak ada tag `<h1>` di HTML).
- Container: max-width 1880px; tidak ada `grid-template-columns` (layout flex).
- CATATAN PEMETAAN §8A (1/4):
  - r1 (carousel — Terverifikasi): kandidat, BUKAN fill — carousel adalah code-component Framer; slide inline `opacity: 0`; dot `transition: all 0.3s ease`; tombol pause `transition: opacity 0.3s ease`; satu-satunya `"duration": 0.3` di motion JSON halaman (tween opacity, delay 0.9, ease [0.44,0,0.56,1]). Nilai kandidat: **0.3s ease** untuk pergantian slide. Ragu: .3s melekat eksplisit pada dot/tombol pause dan varian appear generik, bukan pada slide; **interval autoplay tidak tercatat** (3000/4000/5000/8000 tidak ada di HTML; "6000"/"7000" yang muncul tidak terkait carousel — id script Framer + id gradient SVG). Stand-in build (§11): carousel 8 detik/slide.
  - r2 (blank→loaded — BELUM): tidak tercatat, terminal-only — loading, bukan gerak; tidak ada durasi.
  - r3 (hover "Blog" — BELUM): tidak tercatat, terminal-only — underline hover Framer via var `--framer-link-hover-text-decoration-line`, tanpa transition-duration pada link.
  - r4 (sticky header — BELUM): mekanisme TERPETAKAN, durasi tidak tercatat, terminal-only — `.framer-1nwuncf { position: fixed; top: 20px; left: 10%; width: 80%; height: 70px; ... }` — header pill **fixed** (bukan sticky), tanpa transition.
