# SPESIFIKASI REPLIKA — Loom Works Co

- URL: https://loomworksco.example
- Jenis situs: Portfolio interaktif satu halaman (web & mobile developer) — “dunia yang bisa dijelajahi dengan berjalan”
- Tanggal observasi: 27 Nov 2026 (05:13–05:25 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Loom Works Co
- URL: https://loomworksco.example
- Jenis situs: Portfolio interaktif satu halaman
- Tanggal observasi: 27 Nov 2026 (05:13–05:25 +03), viewport desktop 1919×998

## §2. PETA SITUS

Situs adalah portfolio interaktif satu halaman; satu-satunya halaman yang dapat dijangkau yang teramati adalah hero homepage. Kelima path 404 host putih polos yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (hero saja yang tercapai visual) |
| Pricing | /pricing | 404 host (“This page doesn't exist”, 404 NOT_FOUND) |
| About | /about | 404 host (identik) |
| Blog | /blog | 404 host (identik) |
| Contact | /contact | 404 host (identik) |
| Careers | /careers | 404 host (identik) |

- TIDAK ADA header/nav konvensional (tidak ada logo, menu, atau nav link di atas — replika JANGAN buat header).
- TIDAK ADA dialog cookie di titik mana pun. TIDAK ADA harga/angka uang di mana pun.
- BATASAN PENTING: scrolling dicoba berulang kali dan TIDAK menggerakkan halaman — halaman tampak sebagai pengalaman fixed single-viewport yang perjalanan jalannya hanya dimulai melalui tombol “EXPLORE” (atau “Quick overview”), yang DILARANG diklik. Section “Intro”, “Projects”, “About”, “Contact” atau footer TIDAK dapat diverifikasi secara visual dan TIDAK diklaim telah dilihat — mereka ada di konten halaman tetapi tidak terlihat tanpa mengklik. Replika HANYA hero + anotasi terlihat yang menjelaskan batasan ini; JANGAN karang section di bawah/beyond hero.

## §3. PALET WARNA

- Langit: gradien biru pucat (#BFE3F2 perkiraan) dengan matahari kuning pucat
- Bukit: hijau sedang (#6FA96A perkiraan)
- Aksen: oranye/merah (rumah, badge) (#E86A2C perkiraan)
- Teks/tombol: charcoal gelap (#222222 perkiraan)
- Kartu: putih membulat

## §4. TIPOGRAFI

- Heading nama: sans-serif hitam tebal besar
- Subheading dan body: sans-serif hitam reguler lebih kecil
- “Scroll to walk” dan “Quick overview”: sans-serif gelap kecil

## §5. LAYOUT UMUM

- Satu viewport fixed full-screen: scene landscape ilustrasi full-screen; kartu putih membulat berpusat; strip wordmark teknologi di tepi bawah; “Scroll to walk” kiri bawah; tombol “Quick overview” kanan bawah; badge “Honors” Webcraft sudut kanan bawah.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Loader → hero scene ilustrasi full-screen + kartu putih berpusat + anotasi batasan.
- 404 (404.html): halaman error host putih polos.

## §7. PER SECTION

### Loader
- Loader screen polos: “Loom Works Co” dengan counter persentase dan progress bar horizontal (terlihat di 81%, lalu 93% saat load pertama; 99% setelah reload sebelum hero muncul). Durasi total TIDAK ditiming — replika pakai loader sederhana dengan counter 0→100% + progress bar + catatan.
- TIDAK ADA loading screen, spinner atau error lain yang muncul.

### Hero — scene ilustrasi full-screen
- Langit: gradien biru pucat dengan matahari kuning pucat (tengah-kanan atas), beberapa awan putih kecil, dan balon udara panas (kecil, tengah atas).
- Tengah: bukit hijau bergelombang, danau biru di kiri, jalan/setapak pucat berliku melintasi scene, pohon, semak dan bunga kecil.
- Bangunan/objek: rumah oranye kecil dengan atap cokelat di bukit kiri; figur karakter/avatar kecil berdiri di tengah-kanan di jalan; papan petunjuk kayu di kanan.
- Panel ilustrasi berlabel (bukan gambar asli). Browser sesekali melaporkan 7 gambar HTML sebagai “loading or decoding failed” di beberapa tampilan dan 7 decoded di tampilan lain, meskipun ilustrasi ter-render terlihat sepanjang waktu.
- Strip wordmark/logo teknologi kecil di tepi bawah, sebagian terpotong oleh tepi viewport: “Next.js”, “React”, “TypeScript”, “Node.js”, “NestJS”, “PostgreSQL”, “Supabase”, “Docker”, “Tailwind CSS”, “GraphQL”, “Figma”, “GSAP” — teks saja, jangan klaim logo asli.

### Hero — kartu putih membulat berpusat
- Heading: “Loom Works Co”
- Subheading: “A portfolio you can walk around”
- Paragraf diringkas: memperkenalkan Loom Works Co sebagai web dan mobile developer, ruang pribadinya, mengundang pengunjung menjelajahi karyanya, situs memiliki peta interaktif dengan lokasi yang bisa dikunjungi.
- Tombol pill gelap besar “EXPLORE” (ditandai disabled saat loader masih di 81%, tidak lagi disabled setelah loading selesai — TIDAK diklik, replika tampilkan tombol non-fungsional + catatan).

### Hero — string lain yang terlihat persis
- Kiri bawah: “Scroll to walk”
- Kanan bawah: tombol “Quick overview” (dengan ikon panah kecil — TIDAK diklik, replika tampilkan tombol non-fungsional + catatan)
- Tepi kanan jauh: huruf vertikal besar “W” (bagian dari scene ilustrasi, BUKAN kontrol)
- Sudut kanan bawah: badge “Honors” Webcraft (badge bundar oranye/merah kecil “Webcraft” / “Honors”)
- Konten halaman yang mendasari juga mencantumkan kontrol berlabel “Calidad” dan “Mapa” dan section berjudul “Intro”, “Projects”, “Quick overview”, “Contact”, “About” dan “Footer” — TIDAK SATU PUN terlihat di viewport 1919×998.

### 404 host (dipakai kelima path)
- Halaman error host putih polos yang sama (bukan desain portfolio): heading “This page doesn't exist”, teks “It may have been moved, removed, or never existed.”, kode “404 NOT_FOUND”, tautan footer “VIEW DOCUMENTATION” dan “COPY DEBUG PROMPT”.
- TIDAK ADA yang memuat konten, TIDAK ADA yang redirect, TIDAK ADA pricing, artikel, form kontak atau daftar pekerjaan.
- Request ID TIDAK direplikasi — hanya di spec §12: /pricing “iad1::hxncd-1795746206600-4923aaf2e162”, /about “iad1::9wmbb-1795746229181-b2c045997c8d”, /blog “iad1::h2gxh-1795746253903-87fbae539b62”, /contact “iad1::s6jrx-1795746266822-95848d2e7b38”, /careers “iad1::xbqhs-1795746289737-070367c5a9b7”.

## §8. KOMPONEN & INTERAKSI

- Loader: counter 0→100% + progress bar (JS), lalu hero muncul; tombol EXPLORE disabled saat loading, aktif setelahnya (tetap non-fungsional).
- Scene hero: statis (tidak ada gerakan yang dapat dibedakan di screenshot diam).
- Tombol “Quick overview”: non-fungsional.

## §9. ALUR

- Load → loader → hero fixed → (EXPLORE / Quick overview TIDAK diklik — perjalanan tidak dimulai) → kelima path = 404 host.

## §10. RESPONSIF

- Tidak teramati di luar viewport desktop 1919×998. Replika memakai layout desktop satu viewport (overflow hidden).

## §11. YANG TIDAK ADA

- TIDAK ADA header/nav, TIDAK ADA dialog cookie, TIDAK ADA harga, TIDAK ADA carousel, TIDAK ADA video, TIDAK ADA efek hover yang teramati, TIDAK ADA halaman /pricing /about /blog /contact /careers (hanya 404 host), TIDAK ADA section Intro/Projects/About/Contact/Footer yang terverifikasi visual.

## §12. YANG BELUM PASTI

- Cloud drift, karakter berjalan atau parallax TIDAK dapat dikonfirmasi dari stills (posisi identik di observasi berjarak beberapa menit); TIDAK ADA durasi animasi yang dapat diberikan.
- Scrolling TIDAK menggerakkan halaman (scroll 1 / 2 / 0,5 halaman, PageDown, ArrowRight ×3 — semua “outcome unknown (deadline)”, tampilan tetap di hero identik).
- 7 gambar HTML sesekali dilaporkan “loading or decoding failed” lalu 7 decoded, ilustrasi tetap ter-render terlihat.
- Request ID 404 host (lihat §7) TIDAK direplikasi di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader counter % + progress bar | Page load | Loader polos “Loom Works Co” + counter persentase + progress bar horizontal (terlihat 81%, lalu 93%; setelah reload 99% sebelum hero muncul) | boot-pulse 1.5s ease-in-out infinite alternate (.boot-mark); awan loader loading-drift 42s/52s/60s linear infinite; counter % JS, durasi total tidak tercatat | Terverifikasi |
| 2 | Tombol EXPLORE disabled lalu aktif | Page load | Tombol pill gelap “EXPLORE” ditandai disabled saat loader masih 81%, tidak lagi disabled setelah loading selesai | btnPulse 2.5s ease-in-out infinite (.cloud-btn.ready) | Terverifikasi |
| 3 | Cloud drift / karakter berjalan / parallax di hero | Page load / waktu | Matahari, awan, balon, bukit dan karakter di posisi identik di observasi berjarak beberapa menit — tidak dapat dikonfirmasi dari stills | wave-sway 11s/9s/13s ease-in-out infinite alternate (.wave-1/2/3); dog-breathe 3.2s + dog-wag 3.4s ease-in-out infinite; asap lh-puff 5.4s ease-out infinite (animasi ambient scene hero di CSS — observasi stills tidak dapat mengonfirmasi) | BELUM terverifikasi |
| 4 | Scroll menggerakkan halaman | Scroll | Scroll down 1 halaman, 2 halaman, 0,5 halaman, PageDown, ArrowRight ×3 — semuanya meninggalkan hero tidak berubah; halaman fixed single-viewport | tidak tercatat | TIDAK ada |
| 5 | Efek hover | Hover | Hovering tidak diuji — tidak ada interaksi pointer dengan kontrol yang diizinkan di luar scrolling | tidak tercatat | BELUM terverifikasi |
| 6 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | TIDAK ada |
| 7 | Video autoplay | Page load | TIDAK ADA video yang teramati | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
