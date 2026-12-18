# Spesifikasi Replika 1:1 — Monolith Atelier Collective — https://monolithateliercollective.example

Gabungan No. 610 (DPS batch 82, CSSDA; DPS #410). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat dan di-scroll 2× (scroll, End, PageDown), hover 2×, satu halaman kedua dibuka (Works, klik "WORKS"). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner terlihat di screenshot mana pun (tidak ada teks cookie yang dikutip).

## 1. Identitas

- Nama situs: Monolith Atelier Collective
- URL: https://monolithateliercollective.example
- Jenis: situs house of production / portofolio karya visual, satu homepage viewport tetap + halaman kedua Works (internal, carousel).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Struktur

- Homepage: satu section layar penuh saja — foto/video gelap sangat blur memenuhi viewport; satu baris navigasi horizontal sekitar sepertiga ke bawah; wordmark "Monolith Atelier Collective" di tengah tepi paling bawah.
- Tidak ada bar header atas, tidak ada footer, tidak ada section tambahan di bawah.
- Halaman kedua Works: kiri sekitar 60% gambar hero gelap blur yang sama dengan judul proyek di tengah dan "[HOUSE OF PRODUCTION]" di bawahnya; baris navigasi empat item yang sama di ketinggian yang sama; sisi kanan kolom filmstrip vertikal foto warna tajam berjalan atas ke bawah; tengah bawah counter ("1/6", "2/6", "4/6") dan wordmark "Monolith Atelier Collective"; background halaman di kanan hitam.
- Urutan halaman: homepage (satu viewport tetap) — halaman kedua Works.

## 3. Warna

- Background blur navy-hitam sangat gelap; satu aksen kuat merah jenuh (tas); abu-abu putih pucat di bawah (pita lantai).
- Semua teks putih.
- Halaman Works: hitam dan navy blur gelap di kiri, foto strip warna penuh di kanan.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Font sans-serif geometris bersih, semua huruf besar.
- Empat kata navigasi kecil, ringan sampai medium.
- "Monolith Atelier Collective" besar, berat/tebal; judul proyek di Works tebal.
- "[HOUSE OF PRODUCTION]" dan counter "n/6" lebih kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Homepage satu viewport tetap (100vh), tidak bisa di-scroll.
- Baris navigasi horizontal sekitar sepertiga ke bawah, dibaca kiri ke kanan.
- Wordmark "Monolith Atelier Collective" di tengah tepi paling bawah.
- Works: kiri sekitar 60% hero, kanan kolom filmstrip vertikal; counter dan wordmark di tengah bawah.

## 6. Komponen

- Navigasi homepage: "ABOUT" (paling kiri), "SERVICES" (tengah-kiri), "WORKS" (tengah-kanan), "TALENTS" (paling kanan).
- Wordmark: "Monolith Atelier Collective" (link home).
- Hero homepage: foto/video gelap sangat blur memenuhi viewport, menampilkan orang berpakaian hitam membawa tas merah jenuh, dengan pita lantai abu-abu putih pucat di sepanjang paling bawah.
- Works saat tiba: "RICHARD MILLE" / "SERENAY SARIKAYA" / "[HOUSE OF PRODUCTION]" / "1/6".
- Works setelah satu scroll ke bawah: "MAISON KITSUNÉ" / "CASETIFY" / "[HOUSE OF PRODUCTION]" / "4/6".
- Works setelah satu scroll ke atas: "DINH VAN" / "SS26" / "[HOUSE OF PRODUCTION]" / "2/6".
- Filmstrip kanan Works: foto warna tajam (deskripsi di §7).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot. Homepage HANYA berisi 5 kata:

- "ABOUT" / "SERVICES" / "WORKS" / "TALENTS" / "Monolith Atelier Collective"
- Tidak ada copy, headline, tombol, footer, atau teks cookie lain di homepage. Tidak ada H1 yang terlihat.

Works:

- "ABOUT" / "SERVICES" / "WORKS" / "TALENTS" / "Monolith Atelier Collective" (tetap terlihat di semua state)
- Item 1/6: "RICHARD MILLE" / "SERENAY SARIKAYA" / "[HOUSE OF PRODUCTION]" / "1/6"
- Item 2/6: "DINH VAN" / "SS26" / "[HOUSE OF PRODUCTION]" / "2/6"
- Item 4/6: "MAISON KITSUNÉ" / "CASETIFY" / "[HOUSE OF PRODUCTION]" / "4/6"
- Foto filmstrip (dideskripsikan, tidak dikutip): kaki bercelana hitam dan heels; wanita bergaun hitam duduk di kursi; siluet pria profil dengan rantai emas di background putih; wanita ber-knit chunky krem; wanita di mobil memegang phone case bermotif; wanita bercoat abu-abu, kacamata dan syal bermotif memegang tas hitam.
- Foto filmstrip terpotong tepi viewport apa adanya — gambar atas terpotong di tepi atas dan gambar bawah terpotong di tepi bawah di tiap tampilan.

## 8. Animasi

- Hero homepage adalah video/loop bergerak, bukan still — antar screenshot posisi figur berubah (kaki dan tangan muncul di kiri bawah di frame kemudian, tas sedikit berayun) sementara framing tetap sama. Pemicu: kontinu/autoplay saat load; elemen: gambar hero layar penuh; efek: gerakan lambat figur berjalan dengan motion blur — dibangun sebagai gerak animasi CSS (stand-in, nilai dinyatakan §11).
- Hover nav: item yang di-hover tetap tajam dan putih, sementara tiga item lain berubah blur dan abu-abu putih. Hover "ABOUT": "ABOUT" tajam, "SERVICES", "WORKS", "TALENTS" blur. Hover "WORKS": "WORKS" tajam, "ABOUT", "SERVICES", "TALENTS" blur. Kursor berubah jadi pointer. Perilaku hover blur sama di halaman Works.
- Scroll homepage: tidak ada — scroll ke bawah (2×), End, dan PageDown tidak menghasilkan gerakan sama sekali; viewport tunggal yang sama tetap terlihat.
- Scroll di Works: halaman sendiri tidak scroll; scroll memajukan carousel works (counter bergerak 1/6 → 4/6 saat scroll ke bawah, lalu 4/6 → 2/6 saat scroll ke atas).
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi di §8A "tidak tercatat".

### 8A. Daftar per-animasi

1. Video hero — homepage — video hero bergerak (loop) — Terverifikasi — tidak tercatat — Gerakan lambat figur berjalan dengan motion blur; tidak ada durasi CSS (kandidat terminal-only)
2. Hover — homepage — hover blur nav — BELUM — tidak tercatat — Perubahan state (tajam vs blur), tanpa gerak
3. Scroll — homepage — scroll homepage — BELUM — tidak tercatat — Tanpa gerakan
4. Scroll — Works — scroll memajukan carousel Works — Terverifikasi — tidak tercatat — Counter 1/6 → 4/6 → 2/6; tidak ada durasi scroll/carousel di CSS (kandidat terminal-only)
5. Hover — Works — hover blur di Works — BELUM — tidak tercatat — Perubahan state, sama seperti baris 2

Terverifikasi: 2 dari 5 baris (r1, r4). BELUM: 3 animasi (r2, r3, r5).

## 9. Halaman kedua

- Works — internal: https://monolithateliercollective.example (dicapai dengan klik "WORKS").
- Layout dan teks di §6–§7. Carousel 6 item, hanya item 1/6, 2/6, dan 4/6 yang terlihat.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "WORKS"; klik "Monolith Atelier Collective" kembali ke homepage). Scroll (wheel) di view Works memajukan carousel mengikuti urutan yang teramati: turun 1/6 → 4/6, naik 4/6 → 2/6.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage HANYA berisi 5 kata ("ABOUT", "SERVICES", "WORKS", "TALENTS", "Monolith Atelier Collective") — tidak ada teks lain yang dibangun di homepage.
- Tidak ada H1 yang terlihat di screenshot desktop; teks dominan adalah wordmark "Monolith Atelier Collective" di tengah bawah. Build memakai "Monolith Atelier Collective" sebagai wordmark, bukan sebagai H1.
- Hero video/loop — bangun sebagai gerak animasi + §11: video asli diganti animasi gerak CSS sebagai stand-in — figur (siluet gelap + tas merah) bergeser perlahan dari kiri ke kanan dan kembali, loop 12 detik; nilai 12 detik ini DINYATAKAN di sini (§11), di prompt, dan di laporan-beda. Durasi asli video/loop tidak tercatat. Latar hero dibuat sebagai bidang blur gelap (bukan foto asli).
- Hover blur nav (§8A r2, r5, BELUM): di build diimplementasikan sebagai hover state — item yang di-hover tetap tajam dan putih, item lain blur dan abu-abu putih — tanpa durasi.
- Carousel Works (§8A r4, Terverifikasi, "tidak tercatat"): di build scroll (wheel) memajukan carousel tanpa durasi; urutan state mengikuti pengamatan (turun 1/6 → 4/6, naik 4/6 → 2/6).
- Foto filmstrip di Works diganti placeholder berlabel dengan deskripsi foto dari §7 (bukan foto asli); dicatat sebagai stand-in visual di laporan-beda.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Item Works 3/6, 5/6, dan 6/6 — TIDAK terlihat di screenshot mana pun, judulnya tidak dilaporkan — tidak dibangun.
- Tidak ada cookie banner / pop-up newsletter / widget chat terlihat — tidak dibangun.
- Isi di balik "ABOUT", "SERVICES", dan "TALENTS" — tidak dibuka saat observasi (hanya "WORKS" yang dibuka sebagai halaman kedua) — tidak dibangun.
- Tidak ada teks yang terpotong mid-word di halaman Works; foto filmstrip terpotong tepi viewport apa adanya (dibiarkan terpotong di build).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 61.699 byte. Nuxt SSR shell — hampir semua konten dimuat JS/Prismic (`/_nuxt/BdVoUr2P.js`, `/_payload.json`, prismic.js). Judul: "Monolith Atelier Collective". CSS: `/_nuxt/entry.DgdDCu77.css` HTTP 200, 14.138 byte; `/_nuxt/MobileOverlay.CJ-LUufy.css` HTTP 200, 289 byte. Total 14.427 byte (14.427 karakter). Plus 7 blok `<style>` inline kecil di homepage (209–1.098 karakter).

- Durasi / easing: TIDAK ADA SAMA SEKALI di CSS. entry.css: 0 `animation`, 0 properti `transition` (8 kemunculan kata "transition" semuanya nama class: `.overlay_transition`, `.overlay_blur_transition` — bukan deklarasi). overlay.css: 0 animasi/transisi. Blok inline: 0 keyframes, 0 animation, 0 transition. Yang ada hanya state transform statis (tanpa durasi): `.bg_img` transform scale(1.1); `.logo_loader` opacity 0, transform scale(.7) translateZ(0), width 450px; `.overlay_transition` transform translateY(-100%); `.trigger_menu` transform translateY(100%); `.inner_dots` transform translateY(100vh); `.blurry_fade` backdrop-filter blur(16px) saat aktif vs none; `.bg_c` will-change filter. Semua gerakan (loader, transisi overlay, blur) digerakkan JS/WebGL — tidak terukur dari CSS.
- Font: @font-face 'Frama' 400 (PPFramaText-Regular.woff2), 500 (PPFrama-Medium.woff2), 700/bold (PPFramaText-Bold.woff2), font-display swap; font-family lain: 'TaFontAToi,monospace', inherit. Tidak ada woff2 lain.
- Warna token/hex: --color-dark #060403, --color-light #fbfbfb; merah brand #ae0e0a (3×) / #ae0f0b (2×, background loader); #101010, #efeeee, #0000002b, #0000005c, #00000040, #0006, #e9eae400, #f000; #000 (9×), #fff (4×).
- Breakpoint: max-width 768px, 922px, 1000px, 1200px; min-height 1100px.
- Radius: 0, 1px (hampir tidak ada radius — desain tajam).
- Font-size: 8px, 10px, 11px, 12px, 64px (`.code`), inherit; h1–h5 display flex, font-size inherit, line-height 100%.
- H1 / container / grid: tidak ada `<h1>` di HTML statis; tidak ada grid-template-columns di CSS; max-width hanya muncul sebagai breakpoint media query. Elemen hero: `.webgl_canvas` fixed 100vh/100vw (z-index 2), `.bg_img` object-fit cover scale(1.1), `.overlay_opacity` background #0000005c opacity 50%.
- CATATAN PEMETAAN §8A: (r1) Video hero bergerak → KANDIDAT (bukan TERPETAKAN) — tidak ada tag `<video>` di homepage HTML; hero adalah canvas WebGL (`.webgl_canvas` fixed, 100vh) + `.bg_img` scale(1.1) statis; tidak ada satu pun durasi/animasi CSS untuk gerakan hero. (r4) Scroll memajukan carousel Works, counter 1/6→4/6→2/6 → KANDIDAT (bukan TERPETAKAN) — tidak ada markup Works/counter di HTML statis (konten dari Prismic via JS) dan nol nilai animasi/transisi di semua CSS; tidak ada durasi scroll/carousel yang terukur.
