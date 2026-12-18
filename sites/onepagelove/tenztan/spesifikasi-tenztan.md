# Spesifikasi — Harbor Craft 56 (batch 209, #1043)

Situs: https://harborcraft56.example — portfolio personal (galeri one-page).
Sumber: laporan inspeksi visual batch 209 (`inspeksi-visual-batch209-2026-11-28.md`, bagian #1043).

## §1 Ringkasan
Portfolio satu halaman: overlay loading biru "Harbor Craft 56 / INITIALIZE SYSTEM" dengan persentase naik, lalu hero ilustrasi anime (karakter rambut biru tua, kacamata, daun ginkgo emas), H1 "KAITO REVEL", seksi chapter (listing-only), galeri 6 kartu yang bergerak horizontal saat scroll vertikal, seksi Mochi AI interaktif, H1 "INFRASTRUCTURE" + 3 modul, form "START A PROJECT", footer. Semua 5 sub-halaman menyajikan hero homepage yang SAMA (bukan 404). Tanpa produk, harga, testimoni, alamat, atau telepon.

## §2 Struktur halaman
- `index.html` — homepage lengkap (DUA H1: "KAITO REVEL" + "INFRASTRUCTURE").
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — semuanya menyajikan hero homepage yang sama di atas (H1 "KAITO REVEL", subtitle, email, GitHub), TANPA konten halaman yang berbeda, tanpa 404, tanpa redirect + panel catatan.
- Judul tab semua halaman: "Harbor Craft 56".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall). Overlay loading sementara hilang sendiri setelah beberapa detik.

## §3 Homepage — top dan hero
- Overlay loading layar penuh biru saat load, reload, dan setiap sub-halaman: "Harbor Craft 56" + "INITIALIZE SYSTEM" + persentase naik (load pertama SEEN 4% lalu 100%; reload 33%; /pricing 53%, /about 13%, /blog 18%, /contact 16%, /careers 25% saat capture pertama). Hilang sendiri tanpa klik.
- Hero: ilustrasi anime (karakter rambut biru tua + kacamata, pakaian bermotif, panel biru, daun ginkgo emas); karakter Jepang putih besar "創造" di kanan, vertikal "SOUZOU" di sampingnya; "SCROLL" di tengah bawah; tombol "研 LAB" kanan bawah.
- H1: "KAITO REVEL" (SEEN).
- Copy pendek SEEN: "AI ENGINEER & FULL-STACK DEVELOPER"; "hello@harborcraft56.example"; "github.example/harborcraft56"; "SCROLL"; "SOUZOU"; "/ DESIGN / USABILITY / CREATIVITY /"; "AGE 23".
- Hero tetap di layar selama tiga scroll ~0,7 layar pertama (pinned); footer tercapai setelah ~30 langkah scroll.

## §4 Homepage — fitur, platform, keamanan, langkah
- Kata chapter H2 listing-only (tidak terbaca di screenshot, dibangun sebagai teks biasa + panel catatan): "ABOUT", "DEVELOPER", "CREATOR", "INNOVATOR", "FUSION", "Harbor Craft 56", "AI ART".
- Galeri "CRYSTALLIZE GALLERY" + "展示" — 6 kartu H3 SEEN: "LYRA AI", "SAKURA AI", "LYRA.LIFE" (teks kecil "We are coming to GDX"), "NINEFOLD LABS", "MULTIVERSE", "NOCTURNE". Galeri bergerak horizontal saat scroll vertikal. Urutan visual (Lyra AI dulu) berbeda dari listing (Sakura AI dulu).
- H2 "INTERACTIVE MOCHI AI" (SEEN): Mochi adalah AI companion interaktif yang menyapa pengunjung dan menawarkan percakapan; "AURAL LINK ESTABLISHED" + kontrol "AMBIENCE". Gambar Mochi berubah dari latar samar menjadi adegan ruangan dengan Mochi di meja.
- H1 "INFRASTRUCTURE" (SEEN) + 3 modul H3: "MOD.01 CREATIVE FRONTEND", "MOD.02 AI & COGNITIVE SYSTEMS", "MOD.03 PRODUCT INFRASTRUCTURE" (teks pendukung listing-only, diringkas).
- Layar transisi antar-seksi kosong/berdaun: panel pucat kosong setelah hero; satu layar penuh daun ginkgo tanpa teks; area pucat kosong di bawah galeri dan di bawah seksi Mochi (masing-masing beberapa langkah scroll).
- 1 gambar HTML dilaporkan pending saat load pertama (2339 × 1316); capture berikutnya 0 pending, 0 unavailable.

## §5 Homepage — CTA dan footer
- H2 "START A PROJECT" (SEEN): "Let's create something beautiful together." Form: "NAME", "EMAIL", "MESSAGE", tombol "TRANSMIT".
- Footer: H2 "STATUS" — "Based in Westmark." / "Available for freelance and For Hire."; "FEATURED ON PAGE GALLERY"; "Koujitsu ~"; H4 "SOCIALS" — LinkedIn / GitHub; H4 "EXPERIMENTS" — Harbor Craft 56 Lab; raksasa "Harbor Craft 56"; "© 2026 ALL RIGHTS RESERVED."; "DESIGNED & ENGINEERED IN THE DIGITAL REALM."; "BACK TO TOP ↑ ↑".
- Email hello@harborcraft56.example SEEN di hero, bukan di footer. Tanpa alamat jalan dan tanpa telepon.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — bukan halaman berbeda: URL tetap, judul "Harbor Craft 56", tidak ada 404, atas halaman = hero homepage yang sama (H1 "KAITO REVEL"). Tidak ada harga, rencana, posting blog, atau lowongan di atas halaman mana pun. Form kontak "START A PROJECT" ada di bawah homepage itu sendiri.

## §7 Warna dan tipografi (terukur dari terminal)
- Panel biru hero; daun ginkgo emas; teks terang di latar biru.
- Font: sans grotesk + sans Jepang + serif Jepang + dua font script (font web eksternal).
- Transisi tersering: 0,3s ease (30×); clip-path 0,7s / 1,1s cubic-bezier(0.77, 0, 0.18, 1); opacity/transform 0,6s cubic-bezier(0.25, 1, 0.5, 1).
- prefers-reduced-motion: ada di CSS.

## §8 Animasi — ringkasan
8 keyframes terukur di CSS (dropLine, fadeIn, labGlow, pulse, pulseScroll, soundBounce, spinText, typingBounce). Galeri scroll-driven horizontal; hero pinned; transisi antar-seksi melewati layar kosong berdaun. Animasi scroll-driven memakai GSAP (komentar di HTML).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loading overlay "Harbor Craft 56 / INITIALIZE SYSTEM" persentase naik lalu hilang | tidak tercatat (snapshot persentase tanpa interval; overlay JS-driven, tidak ada di HTML mentah) | tidak tercatat | Terverifikasi |
| 2 | Garis SCROLL hero (dropLine 2s cubic-bezier(0.77,0,0.175,1) infinite) | 2 detik | cubic-bezier(0.77, 0, 0.175, 1) infinite | Terverifikasi |
| 3 | Indikator scroll (pulseScroll 2s infinite) | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Glow tombol LAB (labGlow 2,6s ease-out 0,6s infinite) | 2,6 detik (delay 0,6 detik) | ease-out infinite | Terverifikasi |
| 5 | Chat Mochi fade-in (fadeIn 0,5s ease-out forwards) | 0,5 detik | ease-out forwards | Terverifikasi |
| 6 | Teks kursor Mochi berputar (spinText 10s linear infinite) | 10 detik | linear infinite | Terverifikasi |
| 7 | Titik mengetik (typingBounce 1,4s infinite ease-in-out both) | 1,4 detik | ease-in-out infinite both | Terverifikasi |
| 8 | Bar audio AMBIENCE (soundBounce 1s infinite alternate ease-in-out) | 1 detik | ease-in-out infinite alternate | Terverifikasi |
| 9 | Dot Page Gallery (pulse 2s infinite) | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 10 | Galeri bergerak horizontal saat scroll vertikal (scroll-driven, GSAP) | terkait posisi scroll (durasi mengikuti scroll) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing homepage dan semua sub-halaman; 0 SEEN.
- Iframe: 0 di listing; 0 SEEN.
- Gambar: 26 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build); 1 gambar pending saat load pertama.

## §10 Responsif
Galeri 1 kolom HP / 2 kolom 768px / 3 kolom 1024px (replica choice; breakpoint tidak terukur di CSS situs — grid di CSS situs memakai layout kustom). prefers-reduced-motion ada di CSS situs.

## §11 Catatan teknis
- Terminal OK: homepage 29.300 byte; 1 file CSS (style.css 81.088 karakter) + 1 blok inline `<style>` (override: #loader-layer display none, .scene opacity 1 — di dalam noscript).
- Raw: 1 `<video>` (/static/char/back2.webm, autoplay loop muted playsinline) vs 0 di listing; 26 `<img>`; 0 `<iframe>`; 0 literal "USD". Raw H1: 3 ("KAITO REVEL" dua kali — varian desktop + mobile — dan "INFRASTRUCTURE") vs 2 di browser.
- Loader "INITIALIZE SYSTEM" tidak ada di HTML mentah (di-render JS).

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: 1 `<video>` mentah (back2.webm, autoplay loop muted) vs 0 di listing — video tidak dibangun (0 elemen video di build), dicatat di sini.
- Raw H1 3 vs browser 2 — varian "KAITO REVEL" kedua adalah varian mobile (komentar HTML: "Added span tags so GSAP can target"); build mengikuti browser (2 H1).
- Urutan kartu galeri visual (Lyra AI dulu) vs listing (Sakura AI dulu) — build mengikuti urutan visual.
- Teks paragraf developer + teks pendukung modul listing-only (tidak terbaca di screenshot) — diringkas, bukan dikutip.
- Layar kosong antar-seksi dibangun sebagai panel berlabel (bukan area kosong tak berlabel).
