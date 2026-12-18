# Spesifikasi Replika 1:1 — Dispatch Press Two — https://dispatchpresstwo.example

Gabungan No. 889 (DPS batch 138, SiteInspire; DPS #489). Diobservasi live 29 Nov 2026 ~14:31 Makkah, browser cloud, desktop, homepage dimuat 2×, scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. §8A 1/5.

## §1 Ringkasan

- Nama situs: Dispatch Press Two
- URL: https://dispatchpresstwo.example
- Jenis: studio desain — brand identity, print, digital, spatial.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Struktur: intro huruf saat load, lalu cover slideshow fullscreen auto-advance; klik gambar menutup cover dan menampilkan index alfabetis klien; tidak ada footer terlihat di screenshot.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Intro huruf: satu huruf hitam besar di layar putih ("h" di load pertama, "t" di reload, "e" dan "q" di load berikutnya) — loader, TIDAK dibangun.
- Cover slideshow fullscreen: gambar proyek menutupi seluruh viewport, hanya "B" putih kecil di kiri atas. Slide berganti otomatis.
- Index (setelah klik gambar slideshow): latar hitam, teks putih, navigasi atas "Brand identity / Print / Digital / Spatial / All projects" dan "Enquire", lalu daftar klien alfabetis.
- Tidak ada footer terlihat di screenshot mana pun.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): hitam dan putih mendominasi; cover berisi foto berwarna; satu foto memakai overlay letterform emas; satu slide layar hitam dengan monogram putih; satu slide layar hitam dengan teks putih terbalik "Atelier".
- Tipografi (dalam kata-kata saja, tanpa nama font): sans-serif polos besar untuk index; cover hampir tanpa teks; satu huruf hitam besar untuk intro huruf.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; inspeksi terminal DIBLOKIR (halaman bot-check), jadi tidak ada nilai hex atau font situs yang terukur — lihat section INSPEKSI TERMINAL.

## §4 Header

- Cover: hanya "B" putih kecil di kiri atas.
- Index: navigasi atas "Brand identity / Print / Digital / Spatial / All projects" dan "Enquire".
- Hover logo "B" kiri atas: tidak ada perubahan terlihat.
- Link index tidak bisa diklik sebelum cover di-dismiss — §11.

## §5 Hero

- Hero adalah cover slideshow fullscreen auto-advance (lihat §6).
- Slide yang terlihat di screenshot, berurutan: foto hitam-putih orang di sofa dengan overlay letterform emas; wanita berseragam putih di ruangan merah; galeri radio dan speaker Braun di meja putih; dua kartu undangan putih dengan radio Braun; layar hitam dengan monogram putih besar saling jalin; poster pixelated; foto sofa lagi dengan letterform emas berbeda; layar hitam dengan teks putih terbalik besar "Atelier"; interior restoran dengan neon; spread buku dengan huruf gambar tangan dan teks biru "YOU KNOW IT. WE GET IT." (sebagian terpotong).
- Scroll hanya memajukan slideshow di screenshot.

## §6 Section demi section

- Intro huruf: loader, TIDAK dibangun (§8A baris 2, BELUM).
- Cover slideshow: view pertama di build — slideshow auto-advance dengan slide teramati (§11, stand-in interval).
- Index: latar hitam, teks putih; navigasi "Brand identity / Print / Digital / Spatial / All projects" dan "Enquire"; daftar klien alfabetis (lihat §7).
- Hover index: "Design Museum" — preview muncul tengah-kanan, potret hitam-putih Dieter Rams dengan caption "Dieter Rams: Less and More", dan item daftar bergeser kanan. "Nick Hart" — preview muncul kiri bawah, potret blur dengan logo "NICK HART" di atasnya dan caption "Clothing brand".
- Halaman kedua Nick Hart: lihat §9.
- Footer: tidak ada yang terlihat.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Cover: "B" (kiri atas).
- Slide: "Atelier" (teks putih terbalik besar di layar hitam); "YOU KNOW IT. WE GET IT." (teks biru di spread buku, sebagian terpotong).
- Index — navigasi: "Brand identity" / "Print" / "Digital" / "Spatial" / "All projects" / "Enquire".
- Index — daftar klien alfabetis (hanya entri yang teramati; entri di bawah lipatan tidak terlihat): "Adidas" / "Alan Yau" / "Allude" / "Barbican" / "Black Eyewear" / "Boom Cycle" / "Boosey & Hawkes" / "Brixton Village" / "Clarks" / "Concord" / "David Collins Studio" / "Design Museum" / "Flint" / "Foster + Partners" / "Fringe Magazine" / "Good Fun Games" / "Google" / "H&M / Ikea" / "Historic Royal Palaces" / "Japan House" / "JUUL" / "King Krule" / "Kontor" / "Laurence King" / "Linden Staub" / "Monica Galetti" / "Mussel Music Management" / "Nahmad" / "Natural History Museum" / "Nick Hart" / "Nike" / "Nuno Mendes" / "Ollo" / "Pringle of Scotland" / "Searcys Group" / "Sony" / "Sutton Hotel Collection" / "The Hour" / "The Resident" / "Unmade" / "V&A".
- Preview hover: "Dieter Rams: Less and More" / "NICK HART" / "Clothing brand".
- Halaman kedua Nick Hart: "B Nick Hart" / "About" / "Brand identity".

## §8 Animasi & Interaksi

- Slideshow cover berganti slide otomatis tanpa scroll/klik — Terverifikasi (§8A baris 1), durasi tidak tercatat.
- Intro huruf muncul satu per satu per load — loader, BELUM, TIDAK dibangun.
- Frame "Atelier" terbalik: satu frame tertangkap, rotasi tidak teramati sebagai gerak kontinu — BELUM.
- Preview hover index muncul instan — BELUM.
- Klik gambar slideshow menutup cover dan menampilkan index — BELUM (instant swap).
- Hover tengah gambar slideshow: tidak ada perubahan terlihat; slide maju ke gambar restoran.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis | Slideshow fullscreen (gambar proyek) | Slide berganti antar screenshot dalam satu sesi tanpa scroll/klik — foto sofa, ruangan merah, galeri Braun, kartu undangan, monogram hitam, poster, sofa lagi, restoran, spread buku (9+ slide teramati) | Terverifikasi | tidak tercatat | Interval auto-advance dan durasi transisi tidak terukur; terminal DIBLOKIR (halaman bot-check "One moment, please…") — nilai 5000 dan spin 1s milik halaman challenge, JANGAN dipetakan ke baris ini; stand-in build 5 detik/slide dinyatakan di §11, bukan fill §8A |
| 2 | Load | Intro huruf (satu huruf hitam besar di layar putih) | Huruf muncul satu per satu ("h", "t", "e", "q" per load) | BELUM | tidak tercatat | Loader/preloader, dikecualikan; TIDAK dibangun |
| 3 | Tidak jelas | Slide hitam dengan teks "Atelier" terbalik | Satu frame terbalik tertangkap | BELUM | tidak tercatat | Rotasi tidak teramati sebagai gerak kontinu; satu frame |
| 4 | Hover pada nama klien di index | Preview gambar dan caption | Preview muncul instan (Design Museum: potret Dieter Rams; Nick Hart: potret blur + logo) | BELUM | tidak tercatat | Instant swap, tanpa gerak teramati |
| 5 | Klik pada gambar slideshow | Cover fullscreen | Cover hilang dan index muncul | BELUM | tidak tercatat | Instant swap |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## §9 Halaman Kedua

- Halaman kedua yang dibuka: Nick Hart — Clothing brand (https://dispatchpresstwo.example).
- Halaman terbuka mula-mula ke layar hitam seluruhnya, lalu termuat sebagai halaman putih: header "B Nick Hart", "About / Brand identity" (Brand identity merah) dan, setelah scroll, potret fashion hitam-putih.
- Tidak ada teks body terlihat di screenshot.
- Halaman kedua ini INTERNAL — dibangun sebagai view dalam file yang sama (view atas: halaman putih, header, potret sebagai placeholder) + §11.

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- STAND-IN (dinyatakan nilainya di sini, di §11 prompt final, dan di laporan-beda): slideshow cover butuh interval agar bisa auto-advance di build — dipakai stand-in 5 detik/slide. Nilai ini BUKAN nilai terukur situs; §8A baris 1 tetap "tidak tercatat" dan status Terverifikasi tidak berubah. Nilai 5000 dari halaman bot-check terminal TIDAK PERNAH dipakai sebagai interval ini — stand-in dipilih sebagai angka bulat netral untuk build, bukan dari halaman challenge.
- Intro huruf TIDAK dibangun (loader, §8A baris 2 BELUM) — huruf "h"/"t"/"e"/"q" per load tidak direplika.
- Frame "Atelier" terbalik: dibangun sebagai satu slide statis dengan teks "Atelier" terbalik (satu frame, §8A baris 3 tetap BELUM).
- Slideshow cover = first view di build (auto-advance, slide teramati); index terungkap saat klik gambar + §11.
- Link index tidak bisa diklik sampai cover ditutup — di build, index tersembunyi sampai cover di-dismiss dengan klik gambar; baru setelah itu nama klien bisa di-hover/diklik.
- Halaman Nick Hart terbuka hitam dulu — di build, view Nick Hart langsung tampil sebagai halaman putih (layar hitam sesaat saat muat tidak direplika); top view.
- Daftar klien — dibangun HANYA entri yang teramati (41 entri di §7); entri di bawah lipatan tidak terlihat dan tidak dikarang.
- Warna di build memakai warna bernama umum saja (black, white, dimgray, gold); warna-warna itu aproksimasi visual, bukan nilai terukur situs — terminal diblokir sehingga tidak ada nilai warna situs yang terukur.
- Tidak ada footer di build (tidak ada footer terlihat di situs).
- Tidak ada teks cookie/privasi terlihat di screenshot mana pun; tidak ada banner cookie yang dibangun.
- Cek silang curl parent: homepage HTTP 200, 12.090 B, "Dispatch Press Two" 1× — situs terkonfirmasi hidup; inspeksi terminal menerima halaman bot-check, bukan homepage asli.

## §12 Cookie & Data

- Tidak ada teks cookie/privasi terlihat di screenshot mana pun.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:37 Makkah (cara Moy: curl homepage 1× dengan browser user-agent, download CSS + bedah python3). File mentah di /tmp/bibliotheque-cek, dihapus setelah selesai.

- curl homepage: HTTP 200, 12.100 B, 0,98 detik — tetapi isi BUKAN homepage Dispatch Press Two.
- Yang diterima adalah halaman interstitial bot-check "One moment, please…" (judul `<title>One moment, please...</title>`), berisi spinner SVG + script ter-obfuscate.
- DIBLOKIR (terminal), STOP tanpa retry/bypass. Tidak ada CSS/JS situs asli yang berhasil diunduh; interval slideshow dan durasi transisi tidak dapat diukur dari terminal.
- PERINGATAN — JANGAN DIPETAKAN: nilai `setTimeout(function(){ window.location.reload(); }, 5000)` (reload otomatis setelah 5000 ms oleh halaman challenge) dan `.spinner { animation: spin 1s ease-out; }` + `@keyframes spin { 0% rotate(0deg) → 100% rotate(360deg) }` adalah milik halaman challenge, BUKAN milik situs Dispatch Press Two. Jangan jadikan `5000` sebagai interval slideshow r1, dan jangan jadikan `1s` sebagai durasi transisi/intro (r1/r2).
- Satu-satunya kemunculan "Dispatch Press Two"/"Dispatch Press Two" ada di dalam string script ter-obfuscate, bukan konten situs.
- Pemetaan §8A: tidak ada — r1 s.d. r5 semuanya tanpa pemetaan terminal. TERPETAKAN 889: (tidak ada).
- Tidak ada font, warna token, breakpoint, radius, atau ukuran teks situs yang terukur (situs diblokir terminal).
