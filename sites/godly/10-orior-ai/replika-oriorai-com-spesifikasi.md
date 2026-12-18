# SPESIFIKASI REPLIKA — Stackline One
# URL: https://stacklineone.example
# JENIS SITUS: SaaS / landing page (generator konten karakter/UGC AI)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/godly-research-2026-11-22.md (bagian "10. Stackline One",
# dicek 22 Nov 2026, 14:44–15:01 WIB) dan
# ~/workspace/replika-website/godly-fase-0-batch1-2026-11-22.md (bagian "10. Stackline One",
# 22 Nov 2026, 19:17–19:19 WIB). Detail Stackline One:
# https://stacklineone.example (258.5K impressions, 4K outbound;
# Style: Minimal, Clean, Large Type; Interaction: Transitions; React/Next.js,
# Tailwind CSS, Motion, Radix UI, PostHog).

---

## 1. IDENTITAS
- Nama situs: Stackline One (Stackline One)
- URL: https://stacklineone.example
- JENIS SITUS: SaaS / landing page — generator konten karakter/UGC AI (membuat karakter fotorealistik yang konsisten di setiap foto dan video). Bukan toko, bukan blog, bukan portofolio, bukan dashboard.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Halaman utama (ditiru dulu): Homepage — https://stacklineone.example
- Halaman lain yang dicapai dari menu atas (teks + urutan persis): Community, Pricing, MCP, API, Blog. Path/URL persis tiap halaman menu TIDAK tercatat dalam observasi ini — jangan dikarang (lihat §12).
- Tombol di menu atas: "Start creating" — mengarah ke aplikasi kreasi. Aplikasi kreasi di balik "Start creating" berbasis akun/aplikasi — hanya tampilan luar yang bisa direplikasi tanpa sign-in. URL target tombol TIDAK tercatat — jangan dikarang.
- Footer (teks tautan persis): About, Blog, MCP, API, Privacy, Terms, Guidelines, tautan Chirper (Chirper), dan Download on the App Shelf. Path/URL persis tiap tautan footer TIDAK tercatat — jangan dikarang.
- Hierarki: homepage halaman primer; Pricing dan Community adalah halaman yang ditiru dulu bersama homepage (sesuai instruksi tugas); MCP, API, Blog, About, Privacy, Terms, Guidelines adalah halaman sekunder yang isinya TIDAK tercatat dalam observasi ini.
- Sifat konten: STATIS (copy marketing tetap + contoh gambar hasil AI). Satu-satunya elemen yang bergerak: marquee logo "Trusted by teams at" (dengan kontrol "Pause logos"). Tidak ada harga live, stok, feed, peta, audio, atau 3D di homepage. Tidak ada video player yang terverifikasi tampil di homepage (promosi pembuatan video hanya berupa teks/judul section — lihat §7). Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang saja, tidak ada toggle gelap/terang. Tidak ada halaman yang terkonfirmasi berada di balik login/paywall selain aplikasi kreasi di balik "Start creating".

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih bersih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Latar portrait hero: cream ~#F2EAD9–#EFE6D2 (perkiraan)
- Tombol "Start creating": hitam live ~#000000 (perkiraan); abu di preview Godly ~#6B6B6B–#9A9A9A (perkiraan) — spesifikasi ini mengikuti situs LIVE (hitam).
- Logo: hitam (asterisk/bunga hitam).
- Aksen warna lain: TIDAK tercatat — tidak ada aksen warna yang dicatat dalam observasi; jangan ditambahkan.

## 4. TIPOGRAFI
- Satu keluarga font: grotesque sans hitam, BOLD, ketat (tight), untuk headline dan isi. Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sans bold yang mirip.
- Berat font: bold (teramati) untuk headline hero ("The new era of influencing.") dan judul-judul section. Berat font isi/body TIDAK tercatat secara terpisah — jangan ditebak; pakai regular/bold sesuai konteks visual yang tercatat (headline bold).
- Alignment hero: TENGAH (centred).
- Radius sudut: tombol berupa pill rounded lembut (soft rounded pills) — sudut membulat besar pada tombol.
- Bayangan: TIDAK tercatat — jangan ditambahkan.
- Garis pemisah: TIDAK tercatat — jangan ditambahkan.

## 5. LAYOUT UMUM
- Latar putih bersih, satu halaman panjang (homepage) dengan header di atas.
- Header: satu baris — logo kiri-atas, menu di tengah/kanan, tombol pill "Start creating" di kanan. Perilaku header saat scroll (fixed/menyusut/hilang) TIDAK tercatat — jangan ditebak.
- Hero: teks di tengah, portrait besar mengisi hero bawah (bagian bawah hero).
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK tercatat dalam angka — jangan dikarang; pakai proporsi yang terlihat dari deskripsi (layout putih bersih, type besar, portrait besar).
- Tidak ada loader yang tercatat (lihat §7.1).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (logo + nav Community / Pricing / MCP / API / Blog + tombol "Start creating")
2. Hero — "The new era of influencing." + subline + portrait besar
3. Marquee logo — "Trusted by teams at" + kontrol "Pause logos"
4. "One character. Endless content." — langkah bernomor ("01 Create with a prompt", "02 Create with a reference scene")
5. "See them in motion."
6. "Any vibe"
7. Showcase
8. Dance
9. "Create anywhere. Post everywhere." — tombol download App Shelf
10. Footer — About / Blog / MCP / API / Privacy / Terms / Guidelines, © 2026 Stackline One, tautan Chirper, Download on the App Shelf

Halaman Pricing: struktur section TIDAK tercatat (hanya namanya di menu). Halaman Community: struktur section TIDAK tercatat (hanya namanya di menu). Kedua halaman dibangun hanya dengan header + footer yang sama dan penanda isi yang belum tercatat (lihat §12) — JANGAN dikarang isinya.

## 7. PER SECTION
### 7.1 Loader
- TIDAK ADA loader yang tercatat dalam observasi. Tidak ada layar loading, warna latar loader, animasi, atau teks loader yang dicatat. Jangan membangun loader.

### 7.2 Header (satu baris)
- Kiri-atas: logo asterisk/bunga HITAM (simbol asterisk/bunga, tanpa teks wordmark yang tercatat).
- Menu, berurutan (versi LIVE): "Community" / "Pricing" / "MCP" / "API" / "Blog". Catatan: preview Godly hanya menunjukkan "Community" / "Pricing" / "Blog" — spesifikasi ini mengikuti menu LIVE yang lengkap (Community, Pricing, MCP, API, Blog).
- Kanan: tombol pill "Start creating" — ABU di preview Godly, HITAM di situs live. Spesifikasi ini mengikuti situs LIVE (hitam).
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live, hamburger (di ukuran desktop yang teramati). Perilaku saat scroll TIDAK tercatat.
- Href tiap item menu dan tombol TIDAK tercatat — jangan dikarang.

### 7.3 Hero
- Teks, verbatim, rata TENGAH:
  - Judul besar, bold hitam: "The new era of influencing."
  - Subline: "Create a photorealistic character, consistent in every photo and video."
- Gambar: SATU portrait besar, cropped, mengisi hero bawah — wanita berambut bob hitam, anting pearl drop dan kalung emas, di background cream. Portrait ini dilaporkan GAGAL DIMUAT dalam image check sesi observasi ini, walau layout/teks cocok dengan preview.
- Tombol: TIDAK ADA tombol yang tercatat di hero — satu-satunya tombol di area atas adalah "Start creating" di header.

### 7.4 Marquee logo — "Trusted by teams at"
- Label persis: "Trusted by teams at"
- Marquee logo (nama-nama persis, urutan seperti tercatat): Codewave, Northpass, Vibely, Fiora, Atomly, Velora, Hydra, Naturo, Meleo, Rideshore, Feedfield, Trabo (12 nama).
- Kontrol persis: "Pause logos" — kontrol untuk menghentikan marquee.
- Bentuk visual tiap logo (wordmark/gambar) TIDAK tercatat — direplikasi sebagai nama teks.

### 7.5 "One character. Endless content."
- Judul persis: "One character. Endless content."
- Langkah bernomor:
  - "01 Create with a prompt" — contoh prompt ditampilkan persis: "Sitting with legs crossed, hand under chin, near broken bricks."
  - "02 Create with a reference scene"
- Langkah bernomor 03 dan seterusnya: TIDAK tercatat — jangan ditambahkan. Isi/detail lain tiap langkah (gambar contoh, tombol) TIDAK tercatat — jangan dikarang.

### 7.6 "See them in motion."
- Judul persis: "See them in motion."
- Isi section (video contoh, teks tambahan, tombol): TIDAK tercatat — jangan dikarang. Section ini adalah promosi pembuatan video, sesuai catatan observasi.

### 7.7 "Any vibe"
- Judul persis: "Any vibe"
- Isi section: TIDAK tercatat — jangan dikarang.

### 7.8 Showcase
- Judul/nama section persis: "Showcase"
- Isi section (gambar contoh, teks, jumlah item): TIDAK tercatat — jangan dikarang.

### 7.9 Dance
- Judul/nama section persis: "Dance"
- Teks yang tercatat untuk section ini: "any move, any beat" (catatan observasi: promosi pembuatan video "Dance — any move, any beat").
- Isi lain section (video contoh, teks tambahan): TIDAK tercatat — jangan dikarang.

### 7.10 "Create anywhere. Post everywhere."
- Judul persis: "Create anywhere. Post everywhere."
- Tombol download App Shelf ada di section ini (teks tombol mengikuti footer: "Download on the App Shelf"). Jumlah dan bentuk persis tombol download di section ini TIDAK tercatat — jangan dikarang.

### 7.11 Footer
- Tautan, berurutan seperti tercatat: About, Blog, MCP, API, Privacy, Terms, Guidelines.
- Baris copyright persis: "© 2026 Stackline One"
- Tautan sosial: Chirper (Chirper) — teks/ikon persis TIDAK tercatat selain "tautan Chirper (Chirper)".
- Tombol/tautan: "Download on the App Shelf".
- Alamat email, nomor telepon, alamat fisik: TIDAK tercatat — jangan ditambahkan.

## 8. KOMPONEN & INTERAKSI
- Marquee logo: bergerak (scrolling) dengan kontrol "Pause logos" untuk menghentikannya. Model interaksi lain (kecepatan, arah, jeda otomatis) TIDAK tercatat.
- Tombol "Start creating": pill, hitam (live) — mengarah ke aplikasi kreasi (berbasis akun/aplikasi). Perilaku di dalam aplikasi TIDAK teramati.
- Tombol download App Shelf: teks "Download on the App Shelf". Target tautan TIDAK tercatat.
- Animasi/transisi: Stackline One mencatat Interaction: "Transitions" — detail transisi per elemen TIDAK tercatat; jangan ditambahkan animasi yang tidak tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo "Trusted by teams at" | auto | Logo bergerak terus ke KIRI dan looping: tampilan pertama vellum, hygo, Naturo Inc., MELEE, ridestore, feedforce + logo sebagian masuk dari kanan; setelah ~5 detik terbaca Naturo Inc., MELEE, ridestore, feedforce, traba, codeway (sebagian) — bergeser kiri sekitar dua posisi logo dalam ~5 detik, logo baru masuk dari kanan. Hover logo MELEE tidak menghentikannya di tes itu | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026, cloud browser, viewport 1920×999) |
| 2 | Hero pinned — portrait zoom + pill anotasi berurutan saat scroll | scroll | Hero pinned dan terikat scroll: scroll men-zoom portrait masuk dan menambahkan pill anotasi berurutan "Creating your character" → "Character set / Lock identity" → "Face matched" → "Hair matched" → "Eyes matched" → "Jewelry kept" → "Style set" | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 3 | Section step pinned "One character. Endless content." + progress bar | scroll | Scroll lebih jauh mencapai section step yang pinned "One character. Endless content." (01 "Create with a prompt", 02 "Create with a reference scene", dengan progress bar tipis di tepi kiri), lalu "See them in motion." ("Every result can become a video of your character, same face, now alive.") | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 4 | Kartu "See them in motion." ("Any vibe", "Showcase", "Dance") — tidak ada video yang main di sini | auto / hover | Kartu-kartu ("Any vibe — Lifestyle, fashion, whatever you picture.", "Showcase — Put any product in her hands.", "Dance — Any move, any beat.") adalah gambar statis di sesi ini: identik di screenshot berjarak 5 detik, tanpa tombol play, tanpa elemen video yang terdaftar; hover kartu "Any vibe" tidak menghasilkan perubahan terlihat dan tidak ada playback | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026 — tidak ada video yang main di sini, BUKAN berarti tidak ada video) |
| 5 | Load — tanpa preloader; portrait hero statis saat load | auto (load) | Tidak ada preloader atau layar kosong yang teramati; headline, sub-copy, tombol, dan portrait besar tampil saat tiba. Portrait hero statis selama tunggu 6 detik — tidak ada video yang main saat load | tidak tercatat | Terverifikasi (sumber: observasi live batch 19, 23 Nov 2026) |
| 6 | Kontrol "Pause logos" | klik | Kontrol untuk menghentikan marquee logo; checkbox "Pause logos" di DOM tidak bisa diklik — tidak terlihat di layar (klik ditolak, tidak terlihat), jadi pause tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah klik Pause menghentikan marquee (kontrol tidak terlihat di layar pada sesi ini) |
| 7 | Transisi halaman (Interaction: Transitions) | auto | Stackline One mencatat Interaction: Transitions; detail transisi per elemen tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: transisi apa yang ada per elemen |
| 8 | Animasi scramble/glitch dan count-up | auto | Tidak ada animasi scramble/glitch, odometer, atau count-up yang tercatat | tidak tercatat | BELUM TERAMATI — tidak ada scramble/glitch atau count-up yang teramati (perlu observasi ulang untuk memastikan) |
- State komponen: loading state, empty/no-data state, error state, hover state, active/selected state, disabled state — TIDAK ADA yang tercatat untuk situs ini. Jangan ditebak.
- Filter/sort/search, pagination, "load more", infinite scroll, accordion, carousel yang diklik, scroll-pinned, odometer, teks scramble/glitch: TIDAK ADA yang tercatat untuk situs ini.
- Gambar contoh hasil AI: ada di halaman (contoh gambar hasil AI dan promosi pembuatan video), tapi daftar/isi tiap gambar TIDAK tercatat selain portrait hero (§7.3). Gambar-gambar itu diganti pengganti paling mirip di replika dan dicatat sebagai perbedaan di laporan verifikasi.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur yang tercatat: klik menu → halaman terkait (Community, Pricing, MCP, API, Blog); klik "Start creating" → aplikasi kreasi (berbasis akun — isi di dalamnya tidak teramati); klik tautan footer → halaman terkait.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat dalam angka (tidak ada viewport desktop/tablet/mobile yang dicatat). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari deskripsi desktop. Tidak ada menu hamburger yang tercatat.
- Portrait hero dilaporkan gagal dimuat dalam image check sesi observasi — layout/teks tetap cocok dengan preview.

## 11. YANG TIDAK ADA
- Tidak ada harga live, stok, feed, peta, audio, atau 3D di homepage.
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada newsletter, langganan, keranjang, checkout, atau harga jual yang tercatat di homepage.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema terang saja).
- Tidak ada loader yang tercatat.
- Tidak ada tombol CTA yang tercatat di hero (selain "Start creating" di header).
- Tidak ada komentar, widget chat, atau tombol "back to top" yang tercatat.

## 12. YANG BELUM PASTI
- KONFLIK — Revisi 23 Nov 2026 (observasi live batch 19): (a) sub-copy hero live "Create a consistent AI character and grow your brand with photos and videos at scale across every platform." berbeda dari subline di §7.3 "Create a photorealistic character, consistent in every photo and video." — perlu verifikasi ulang mana yang benar / apakah copy berubah; (b) tombol hero "Start creating" / "Lock identity" teramati live, padahal §7.3 mencatat tidak ada tombol di hero — perlu verifikasi ulang; (c) hero pinned scroll-zoom + pill anotasi dan section step pinned dengan progress bar teramati live, padahal §2/§8 lama mencatat marquee sebagai satu-satunya elemen bergerak — klaim "satu-satunya" itu TIDAK terverifikasi di observasi 23 Nov; §7.3 belum diubah menunggu verifikasi ulang.
- Path/URL persis halaman Community, Pricing, MCP, API, Blog, About, Privacy, Terms, Guidelines — TIDAK tercatat; jangan dikarang. Halaman Pricing dan Community dibangun hanya sebagai kerangka (header + footer + penanda isi belum tercatat).
- Isi section halaman Pricing (paket, harga, fitur) — TIDAK tercatat sama sekali; jangan dikarang.
- Isi section halaman Community — TIDAK tercatat sama sekali; jangan dikarang.
- Isi section "See them in motion.", "Any vibe", Showcase, Dance di luar judul/teks yang tercatat di §7 — TIDAK tercatat; jangan dikarang.
- Langkah bernomor setelah "02 Create with a reference scene" (apakah ada langkah 03 dst) — TIDAK tercatat.
- URL target tombol "Start creating" dan tombol "Download on the App Shelf" — TIDAK tercatat.
- Bentuk visual tiap logo di marquee "Trusted by teams at" (apakah wordmark teks atau gambar logo) — TIDAK tercatat; direplikasi sebagai nama teks.
- Label kontrol marquee setelah dijeda (apakah berubah menjadi "Play logos" atau tetap "Pause logos") — TIDAK tercatat.
- Perilaku header saat scroll (fixed/menyusut/hilang) — TIDAK tercatat.
- Lebar maksimum container, padding sisi, dan jarak antar-section dalam angka — TIDAK tercatat.
- Nama font dan nilai hex — TIDAK dipublikasikan di mana pun (Stackline One maupun halaman live); semua hex di §3 adalah perkiraan visual.
- Layout tablet/mobile — belum terverifikasi.
- Aplikasi kreasi di balik "Start creating" — berbasis akun/aplikasi; hanya tampilan luar yang bisa direplikasi tanpa sign-in. Isi di dalam aplikasi TIDAK teramati dan TIDAK direplikasi.
- Portrait hero gagal dimuat dalam image check sesi observasi — deskripsi portrait (§7.3) bersandar pada preview Godly + catatan observasi, bukan pada render gambar yang berhasil dimuat di sesi itu.
- Konten dinamis: tidak ada konten dinamis yang tercatat di homepage; marquee adalah satu-satunya elemen bergerak yang tercatat.
- Foto/gambar berhak cipta: portrait hero dan contoh gambar hasil AI tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien cream sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
