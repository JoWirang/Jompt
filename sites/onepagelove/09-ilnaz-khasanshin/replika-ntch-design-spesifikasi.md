# SPESIFIKASI REPLIKA — Sora Takahashi Craft (soratakahashicraft.example)
# URL: https://soratakahashicraft.example
# JENIS SITUS: Portofolio (portfolio senior product designer — TV retro interaktif full-screen, canvas spasial yang bisa di-drag)
# Tanggal observasi: 22 Nov 2026, 14:44–14:59 WIB (research Fase 1) dan 19:30–19:44 WIB (Fase 0)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Research menegaskan: tidak ada hex yang terlihat di situs — warna dideskripsikan sebagaimana terlihat, jangan diinventarisasi.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2026-11-22.md (bagian 9 Sora Takahashi Craft — sumber utama isi/teks) dan ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md (bagian 09 — sumber jenis situs + peta situs)

---

## 1. IDENTITAS
- Nama situs: Sora Takahashi Craft — soratakahashicraft.example
- URL: https://soratakahashicraft.example
- JENIS SITUS: Portofolio — portfolio senior product designer (ex-Nordline, Pocketwire, fokus B2B SaaS / web3 / fintech) yang berbentuk TV retro interaktif full-screen, BUKAN halaman scroll konvensional. Portfolio adalah canvas spasial yang bisa di-drag. Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Tanggal observasi: 22 Nov 2026
- OPL: https://soratakahashicraft.example (published 10 Nov 2026; Next.js / React / Tailwind; typeface a rounded geometric sans; style Fun, Illustrative, Retro & Vintage; Dark, Yellow)

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage adalah canvas interaktif (TV retro full-screen + canvas proyek yang bisa di-drag), plus halaman anak case study di bawah /work/… Tidak ada login, paywall, atau langganan di mana pun; proyek "terkunci" di-gate oleh permintaan ("Request access"), bukan oleh sign-in yang terlihat di homepage.
- Halaman utama (ditiru dulu): Homepage — https://soratakahashicraft.example — TV retro interaktif full-screen + canvas proyek.
- Halaman anak: case study di bawah /work/… (mis. /work/nordline-groceries). Tile proyek yang tercatat di Fase 0 mencakup: Nordline, Pocketwire Wallet, Pocketwire Gifts, Paygate One, Coinwire Daily, Kitsune AI, MapTwo, B2B, dan proyek terkunci/NDA bertanda "Request access" — hanya tampilan luarnya yang bisa direplikasi.
- Urutan replikasi: Homepage, lalu 1 halaman case-study /work/nordline-groceries.
- Hierarki: homepage halaman primer; halaman /work/… halaman anak.
- Tautan eksternal / sosial (dari research): LinkedIn, Instagram, Dribbble, Behance, Telegram, Product Hunt, GitHub, CodePen, X, Threads, YouTube. URL tiap tautan sosial TIDAK tertangkap dalam observasi ini — jangan dikarang.
- Sifat konten: STATIS. Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed yang tercatat. Gambar proyek berupa still. Bahasa Inggris saja; tidak ada pemilih bahasa atau toggle gelap/terang. Latar hitam.
- KONFLIK BENTUK SITUS (lihat §12): Fase 0 mencatat homepage sebagai "halaman panjang" dengan hero ("hi, I'm Sora Takahashi Craft — a senior product designer"), Selected projects, "What I do" (layanan), Experience, Contact. Research (Fase 1) mencatat situs live adalah TV retro interaktif full-screen, bukan halaman scroll konvensional. Spesifikasi ini mengikuti research (Fase 1) sebagai otoritatif untuk bentuk dan isi.

## 3. PALET WARNA (perkiraan visual — TIDAK ADA hex yang terlihat di situs; semua nilai di bawah adalah perkiraan visual dari screenshot, bukan dari stylesheet)
- Latar halaman: hitam pekat ~#000000–#0A0A0A (perkiraan)
- Aksen kuning terang: ~#F5E617–#FFE600 (perkiraan) — dipakai pada: kata "Sora Takahashi Craft" di hero, logo mata kuning
- Aksen hijau: stiker diamond hijau "OPEN TO WORK" (perkiraan hijau terang; nilai hex tidak terverifikasi)
- Kartu proyek: satu kartu ungu terlihat mengintip dari tepi kanan di preview OPL (warna ungu tidak terverifikasi nilai hex-nya)
- Ilustrasi TV: kartun monokrom (hitam-putih) karakter anjing di komputer
- Teks utama: putih ~#FFFFFF (perkiraan)
- Teks sekunder: abu — tidak terverifikasi nilai persisnya

## 4. TIPOGRAFI
- Satu keluarga font yang tercatat: a rounded geometric sans sans — dipakai untuk UI dan daftar proyek.
- Karakter: sans-serif grotesque; berat font tidak terverifikasi secara spesifik — jangan menebak berat; pakai sans-serif yang mirip a rounded geometric sans dengan berat regular/medium sebagaimana teramati.
- Teks hero "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER" tampil huruf kapital semua.
- Radius sudut: tidak terverifikasi dari catatan — jangan dikarang.
- Bayangan: tidak terverifikasi dari catatan — jangan dikarang.
- Garis pemisah: tidak terverifikasi dari catatan — jangan dikarang.

## 5. LAYOUT UMUM
- Full-screen, BUKAN halaman scroll konvensional. Layar TV retro mengisi viewport.
- Layar TV: scan lines, vignette, chromatic-aberration colour fringing di tepi.
- Di dalam layar TV: kartun monokrom karakter anjing di komputer, teks "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER", panel "MENU", kontrol channel, dan label "OPEN TO WORK".
- Portfolio adalah canvas spasial yang BISA DI-DRAG (bukan di-scroll). Karena canvas di-drag bukan di-scroll, daftar proyek itu sendiri tidak terlihat di viewport saat kunjungan; hanya hero TV dan tepi satu kartu proyek yang terlihat.
- Situs awalnya tampil layar hitam polos dan ilustrasi TV baru muncul setelah klik halaman.
- Single-key shortcuts on by default ("Single-key shortcuts On / Help keys & gestures").

## 6. URUTAN SECTION PER HALAMAN
Homepage (bukan urutan scroll — urutan spasial di canvas, sebagaimana tercatat):
1. Layar hitam awal (sebelum klik)
2. TV retro interaktif full-screen — hero: kartun anjing monokrom + teks "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER" + panel "MENU" + kontrol channel + label "OPEN TO WORK"
3. Canvas proyek yang bisa di-drag — daftar proyek (filter, sorting, shortcut) — isi daftar tidak terlihat di viewport saat observasi (lihat §12)
4. Kontak — "hello@soratakahashicraft.example" + tautan sosial (posisi di canvas tidak terverifikasi)

Halaman case study /work/nordline-groceries: isi halaman TIDAK terekam dalam observasi ini — hanya URL-nya yang tercatat (lihat §12).

## 7. PER SECTION
### 7.1 Layar hitam awal
- Situs pertama kali tampil sebagai layar hitam polos.
- Ilustrasi TV baru muncul setelah klik halaman.
- TIDAK ADA teks, loader, progress bar, atau elemen lain yang tercatat di layar hitam awal — jangan dikarang.

### 7.2 TV retro (hero)
- Layar TV (scan lines, vignette, chromatic-aberration colour fringing di tepi) menampilkan kartun monokrom karakter anjing di komputer.
- Teks di layar TV, verbatim: "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER"
- Panel "MENU" — isi panel TIDAK terekam; hanya label "MENU" yang tercatat.
- Kontrol channel — bentuk dan label persisnya TIDAK terekam; hanya keberadaannya yang tercatat.
- Label "OPEN TO WORK" — tampil di TV; di preview OPL tampil sebagai stiker diamond hijau.
- Elemen lain di TV: kata "Sora Takahashi Craft" berwarna kuning di hero; logo mata kuning.
- Art oleh @soratakahashicraft (kredit art).
- TIDAK ADA tombol CTA yang tercatat di TV. TIDAK ADA form, popup, atau banner yang tercatat.

### 7.3 Daftar proyek (canvas spasial)
- Struktur daftar proyek yang diketahui dari research (sekitar 45 proyek), dengan batasan bahwa isi daftar TIDAK terlihat di viewport saat observasi — hanya hero TV dan tepi satu kartu proyek yang terlihat. Yang tercatat:
  - Nama proyek (contoh): NUTBUSH, GUMM, QORP, TANK, BUG, "Bankr", "Yeet", "Vault"
  - Proyek "Yeet" dan "Vault" bertanda locked.
  - Filter: "All / Design / Motion / 3D / Code / AI"
  - Sorting: "Newest / Oldest / A–Z / Z–A"
  - "Single-key shortcuts On / Help keys & gestures"
  - Satu kartu proyek berwarna ungu terlihat mengintip dari tepi kanan di preview OPL — nama proyek pada kartu itu TIDAK terverifikasi.
- Daftar proyek TIDAK di-scroll — canvas di-drag. Jangan membangun daftar ini sebagai halaman scroll konvensional.
- Detail tiap proyek (deskripsi, gambar, tanggal, klien) TIDAK terekam — jangan dikarang; di replika, proyek yang isinya tidak terekam hanya berisi penanda.

### 7.4 Kontak
- Email kontak (dari research): "hello@soratakahashicraft.example"
- Tautan sosial (dari research): LinkedIn, Instagram, Dribbble, Behance, Telegram, Product Hunt, GitHub, CodePen, X, Threads, YouTube — URL tiap tautan TIDAK tertangkap; jangan dikarang.
- Posisi/lokasi section kontak di canvas TIDAK terverifikasi.

### 7.5 Halaman case study /work/nordline-groceries
- URL tercatat: /work/nordline-groceries (dari Fase 0).
- Isi halaman (judul, teks, gambar, hasil) TIDAK terekam dalam observasi ini. Di replika, halaman ini hanya berisi penanda bahwa isinya tidak terekam.

## 8. KOMPONEN & INTERAKSI
- Model interaksi INTI: canvas spasial yang bisa di-drag — BUKAN scroll. Daftar proyek dijelajahi dengan drag, bukan scroll halaman. Jangan ubah model ini menjadi scroll.
- TV retro: scan lines, vignette, chromatic aberration di tepi; efek VHS distortion adalah interaksi inti.
- Klik halaman: memunculkan ilustrasi TV dari layar hitam awal.
- Keyboard: single-key shortcuts on by default ("Single-key shortcuts On / Help keys & gestures"). Shortcut spesifik per tombol TIDAK terekam — jangan dikarang.
- Filter proyek: "All / Design / Motion / 3D / Code / AI" — cara kerja filter (apakah mengubah isi canvas) TIDAK terverifikasi dari viewport observasi.
- Sorting proyek: "Newest / Oldest / A–Z / Z–A" — cara kerja sorting TIDAK terverifikasi dari viewport observasi.
- Proyek terkunci/NDA: hanya tampilan luarnya ("Request access") — isi di baliknya tidak bisa direplikasi.
- State komponen: loading state — situs awalnya layar hitam polos, TV muncul setelah klik (lihat §7.1). Empty/no-data state: tidak tercatat. Error state: tidak tercatat. Hover state: tidak diverifikasi sistematis. Active/selected state filter/sort: tidak terverifikasi. Pagination/load more/infinite scroll: tidak tercatat (canvas di-drag, bukan scroll).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load langsung ke hero yang bisa dipakai | load | Tab langsung terbuka ke hero yang bisa dipakai — kartun pria dengan laptop, "Sora Takahashi Craft — SENIOR PRODUCT DESIGNER", "12+ years experience — B2B SaaS, AI & fintech", "120+ Projects — 32 Happy Clients", "OPEN TO WORK", tombol "?" kuning kiri atas; tidak ada preloader text/logo/counter yang terlihat; bisa dipakai seketika saat load | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 2 | Tidak ada gerakan kontinu saat diam | auto | Dua screenshot berjarak 5 detik identik — tanpa video autoplay, marquee, drift, counter, atau rotasi; persegi glitch kecil di tepi kiri dan kanan tidak bergerak | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 3 | Wheel scroll tidak mengubah tampilan | wheel scroll | Wheel-scroll 1 halaman, lalu 3 halaman lagi, TIDAK menghasilkan perubahan terlihat — frame hero yang sama tetap pinned; ini board pan/zoom, bukan halaman scroll normal | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 4 | Pan board dengan ArrowDown | keyboard (ArrowDown) | ArrowDown menggeser board ke bawah ke board gelap yang hampir kosong (hanya top bar, "?", "Open to work" dan kontrol bawah yang terlihat, hero hilang); ArrowUp sekali tidak membawa hero kembali; reload mengembalikan hero | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 5 | Hover badge "OPEN TO WORK" | hover | Hover mengubah teks yang terlihat menjadi "SAY HELLO On LinkedIn" (state normal: "OPEN TO WORK Let's Talk"); badge diamond hijau kanan bawah | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 6 | Klik "?" membuka overlay HELP | klik | Klik "?" membuka overlay HELP dalam frame (bar kuning "000 — HELP", "THE BOARD IS ALIVE. — Clicking …", "THE BOARD IS HUGE", "ZOOM IN AND OUT", "SINGLE-KEY SHORTCUTS ON", plus "A project needs love, not just logic." / "Open to Work") | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 7 | Klik "CLOSE" menutup overlay HELP | klik | Klik "CLOSE" menutup overlay HELP dalam frame | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 8 | Hover tombol "?" | hover | Hover tombol "?" kuning kiri atas — tanpa perubahan terlihat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 9 | TV muncul setelah klik dari layar hitam | klik | Klaim lama: situs awalnya layar hitam polos; ilustrasi TV baru muncul setelah klik halaman | tidak tercatat | TIDAK terverifikasi di observasi (observasi 23 Nov 2026, batch 31) — live 23 Nov tab langsung terbuka ke hero yang bisa dipakai, tanpa layar hitam/preloader yang terlihat |
| 10 | Efek TV retro (scan lines, vignette, chromatic aberration, VHS distortion) | auto | Efek TV retro sebagai interaksi inti — tidak disebutkan/diukur dalam observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah scan lines, vignette, chromatic aberration dan VHS distortion ada pada hero live, dan catat perilakunya |
| 11 | Canvas spasial di-drag (drag-to-pan) | drag | Drag-to-pan: satu percobaan drag gagal menempatkan targetnya dan tidak diulang; Help overlay menyatakan "Wheel zooms, Drag pans, arrows pan, shortcuts on, Help: keys and gestures" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag board, catat arah/jarak dan apakah hero/proyek berpindah |
| 12 | Wheel zoom | wheel | Wheel zoom menurut Help overlay ("Wheel zooms") — tidak dites dalam observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: wheel zoom in/out, catat perubahan skala dan titik zoom |
| 13 | Shortcut "R" (Random project) | keyboard (R) | Menekan "R" (terdaftar di Help sebagai "Random project") tidak menghasilkan perubahan terlihat dalam tes ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan "R" lagi dari posisi board berbeda, catat apakah board berpindah ke proyek acak; hasil 23 Nov bukan bukti shortcut rusak |
| 14 | Klik link proyek / case study | klik | Link proyek di halaman ("Nordline — Nordline. … Interactive video game", "Nordline — Bankr AI …", "Nordline — Bankr Online", "About me", "Contacts") tidak bisa diklik pada zoom saat load — klik ditolak sebagai "covered"; mereka tidak terlihat di viewport yang termuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pan/zoom board sampai link proyek terlihat, lalu klik dan catat halaman tujuan |
| 15 | Filter proyek (All/Design/Motion/3D/Code/AI) | klik | Cara kerja filter tidak terverifikasi dari viewport | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap filter, catat perubahan isi canvas |
| 16 | Sorting proyek (Newest/Oldest/A–Z/Z–A) | klik | Cara kerja sorting tidak terverifikasi dari viewport | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap opsi sorting, catat perubahan urutan proyek |
| 17 | Shortcut spesifik per tombol (selain ArrowDown/ArrowUp dan "R") | keyboard | Shortcut spesifik per tombol tidak terekam; hanya "Single-key shortcuts On / Help keys & gestures" yang tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan tiap tombol sesuai Help, catat aksinya |
| 18 | Isi panel MENU / kontrol channel | klik | Isi panel MENU dan label kontrol channel tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka panel MENU, catat isi dan label kontrol channel |
| 19 | Kontrol zoom "0%" / "100%" | klik | Kontrol zoom "0%" / "100%" tidak dites dalam observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kontrol zoom, catat perubahan skala board |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya "alur" yang tercatat: (1) buka situs → layar hitam; (2) klik halaman → TV retro muncul; (3) drag canvas → jelajahi daftar proyek; (4) klik proyek → halaman case study /work/…; (5) proyek terkunci → tampil "Request access".
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop; ukuran persis tidak tercatat di research). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak, jangan diisi dengan asumsi.
- Perilaku mobile (apakah TV/canvas berubah, apakah ada menu) TIDAK terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada halaman scroll konvensional dengan section hero → selected projects → layanan → experience → kontak berurutan (bentuk itu hanya catatan Fase 0, bukan yang teramati live di research — lihat §12).
- Tidak ada form apa pun yang tercatat (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA yang tercatat di TV.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang yang tercatat.

## 12. YANG BELUM PASTI
- KONFLIK BENTUK SITUS — Fase 0 vs research (Fase 1): Fase 0 mencatat homepage sebagai halaman panjang yang bisa di-scroll: hero ("hi, I'm Sora Takahashi Craft — a senior product designer"), Selected projects, "What I do" (layanan), Experience, Contact (email hello@soratakahashicraft.example; sosial Telegram, X, LinkedIn, Dribbble, a résumé site). Research (Fase 1) mencatat situs live adalah TV retro interaktif full-screen, BUKAN halaman scroll konvensional. Spesifikasi ini mengikuti research (Fase 1) sebagai otoritatif untuk bentuk dan isi — TV retro interaktif adalah inti situs — dan perbedaan Fase 0 dicatat di sini, bukan diselesaikan diam-diam. Yang perlu dicek ulang di situs asli: apakah section "Selected projects", "What I do", "Experience", dan Contact dengan email hello@soratakahashicraft.example memang ada di suatu tempat di canvas / halaman (misalnya di balik drag atau di halaman lain), atau apakah catatan Fase 0 salah membaca struktur situs.
- Email kontak: research mencatat "hello@soratakahashicraft.example"; Fase 0 mencatat "hello@soratakahashicraft.example". Keduanya dicatat; mana yang tampil di situs live dan di mana letaknya perlu dicek ulang.
- Daftar sosial: research mencatat LinkedIn, Instagram, Dribbble, Behance, Telegram, Product Hunt, GitHub, CodePen, X, Threads, YouTube; Fase 0 mencatat Telegram, X, LinkedIn, Dribbble, a résumé site. Perbedaan (Behance, Instagram, Product Hunt, GitHub, CodePen, Threads, YouTube vs a résumé site) perlu dicek ulang; URL tiap tautan tidak tertangkap di kedua pass.
- Isi daftar proyek (~45 proyek): hanya nama-nama contoh (NUTBUSH, GUMM, QORP, TANK, BUG, "Bankr", "Yeet", "Vault") dan struktur filter/sorting yang tercatat; deskripsi, gambar, tanggal, dan urutan tiap proyek TIDAK terlihat di viewport saat observasi karena canvas di-drag. Jangan dikarang.
- Isi panel "MENU" dan label persis kontrol channel TIDAK terekam.
- Shortcut keyboard spesifik per tombol TIDAK terekam — hanya "Single-key shortcuts On / Help keys & gestures" yang tercatat.
- Isi halaman case study /work/nordline-groceries (dan semua halaman /work/… lainnya: Nordline, Pocketwire Wallet, Pocketwire Gifts, Paygate One, Coinwire Daily, Kitsune AI, MapTwo, B2B) TIDAK terekam — hanya URL contoh dan nama tile yang tercatat.
- Proyek terkunci/NDA: hanya tampilan luar "Request access" yang bisa direplikasi; isi di baliknya tidak diketahui.
- Warna: tidak ada hex yang terlihat di situs (ditegaskan research) — semua hex di §3 adalah perkiraan visual; nilai kuning, hijau "OPEN TO WORK", dan ungu kartu proyek tidak terverifikasi.
- Berat font a rounded geometric sans, radius sudut, bayangan, garis pemisah: tidak terverifikasi dari catatan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang tercatat — konten statis.
- Foto/gambar berhak cipta: kartun anjing monokrom (art oleh @soratakahashicraft) dan gambar proyek tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.

- KONFLIK 23 NOV (observasi live batch 31) — Layar hitam/klik-untuk-TV DIBANTAH: live 23 Nov tab langsung terbuka ke hero yang bisa dipakai, tanpa preloader atau layar hitam yang terlihat; hero live menampilkan kartun pria dengan laptop dan teks "Sora Takahashi Craft — SENIOR PRODUCT DESIGNER", "12+ years experience — B2B SaaS, AI & fintech", "120+ Projects — 32 Happy Clients" — berbeda dari hero spec (kartun anjing monokrom + "HELLO MY NAME IS Sora Takahashi Craft AND I'M A SENIOR PRODUCT DESIGNER"). Perlu observasi ulang untuk memastikan apakah situs berubah, atau tampilan live 23 Nov adalah state/view yang berbeda.
- KONFLIK 23 NOV (observasi live batch 31) — Wheel scroll TIDAK mengubah tampilan meski halaman adalah board besar; ini perilaku live board pan/zoom, bukan halaman rusak. Shortcut "R" tidak menghasilkan perubahan terlihat dalam tes ini — dicatat sebagai BELUM TERAMATI, bukan sebagai shortcut rusak. Link proyek ada di halaman tapi tidak terjangkau pada zoom/scroll saat load.
