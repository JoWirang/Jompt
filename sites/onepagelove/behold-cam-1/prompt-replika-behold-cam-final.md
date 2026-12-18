# Spesifikasi Replika 1:1 — Velora 59 — https://velora59.example

Gabungan No. 918 (DPS batch 144, OnePageLove; DPS #718). Diobservasi live 29 Nov 2026 ~15:16 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload) + scroll penuh atas-bawah, 2 ronde hover, halaman kedua Cookie Policy, reload akhir. Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. Teks HANYA dari screenshot (bukan page data).

## 1. Identitas

- Nama situs: Velora 59
- URL: https://velora59.example
- Jenis: situs produk kamera satwa liar (wildlife camera) — halaman peluncuran / pre-order Kickstarter.
- Bahasa: Inggris.

## 2. Struktur

- Halaman nyaris hitam. Di tengah atas: logo mark bertumpuk — kotak hitam dengan lingkaran mirip asterisk putih di atas kotak oranye koral dengan lingkaran mirip asterisk hitam.
- Hero: perangkat kamera 3D hitam besar dengan panel surya dan frame arm, memenuhi sebagian besar layar. Headline putih di atas perangkat: "The clever little / wildlife camera". Di tengah bawah: "Discover Velora 59® Velora 59" (teks kecil).
- Scroll ke bawah: perangkat berotasi menghadap viewer sebagai wajah kamera kotak oranye koral dengan lensa bundar hitam dan tulisan "Velora 59 CAM" di sekelilingnya.
- Teks di bawah: pengantar deteksi spesies + "Available to back on Kickstarter, right now." + tombol pill outline putih "Pre-order on Kickstarter".
- Lebih bawah: "Velora 59®" besar + paragraf manifesto + "MADE FOR ANIMALS" + "@velora59 hello@velora59.example".
- Footer kecil abu-abu di kiri bawah: "© 2026 Velora 59 / Privacy Policy / Terms of Service / Cookie Policy".
- Pill "Pre-order on Kickstarter" dan logo mark tetap menempel di tengah atas saat scrolling.
- Urutan halaman: logo mark — hero perangkat + headline — wajah kamera koral — teks deteksi spesies + pre-order — "Velora 59®" + manifesto — "MADE FOR ANIMALS" + kontak — footer.

## 3. Warna

- Halaman nyaris hitam; headline putih sans; wajah kamera oranye koral dengan lensa hitam.
- Tombol pill outline putih "Pre-order on Kickstarter".
- Footer teks kecil abu-abu.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline putih sans besar di atas perangkat; teks kecil untuk "Discover Velora 59® Velora 59".
- "Velora 59®" besar di section bawah; body copy kecil abu-abu/putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero layar penuh dengan perangkat 3D di tengah; headline menumpuk di atas perangkat.
- Section bawah: perangkat berotasi menjadi wajah kamera koral yang menghadap viewer.
- Pill pre-order dan logo mark fixed di tengah atas.
- Footer kecil di kiri bawah.

## 6. Komponen

- Logo mark: kotak hitam dengan lingkaran mirip asterisk putih di atas kotak oranye koral dengan lingkaran mirip asterisk hitam.
- Hero: perangkat kamera 3D hitam besar (panel surya + frame arm).
- Headline: "The clever little / wildlife camera".
- Link bawah hero: "Discover Velora 59® Velora 59".
- Wajah kamera koral: kotak oranye koral dengan lensa bundar hitam + "Velora 59 CAM" di sekelilingnya.
- Teks: "With automatic species detection and clear video, day and night — Velora 59® Velora 59 does the waiting so you can enjoy the watching", "Available to back on Kickstarter, right now.", tombol pill outline "Pre-order on Kickstarter".
- "Velora 59®" besar + "Most technology fights for your attention. Ours hands it back to the wild—to the fox in the hedge, the owl on the roof, the hidden life that shares your day but goes unnoticed."
- "MADE FOR ANIMALS" + "@velora59 hello@velora59.example".
- Footer: "© 2026 Velora 59 / Privacy Policy / Terms of Service / Cookie Policy".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Headline: "The clever little / wildlife camera"
- "Discover Velora 59® Velora 59"
- "With automatic species detection and clear video, day and night — Velora 59® Velora 59 does the waiting so you can enjoy the watching"
- "Available to back on Kickstarter, right now."
- "Pre-order on Kickstarter"
- "Velora 59®"
- "Most technology fights for your attention. Ours hands it back to the wild—to the fox in the hedge, the owl on the roof, the hidden life that shares your day but goes unnoticed."
- "MADE FOR ANIMALS"
- "@velora59 hello@velora59.example"
- Footer: "© 2026 Velora 59 / Privacy Policy / Terms of Service / Cookie Policy"
- Halaman Cookie Policy: "Velora 59®" / "Cookie Policy" / "Last updated: May 26, 2025" / "What Are Cookies?" / "Types of Cookies We Use" (Essential, Analytics, Marketing, Preference) / "How to Control Cookies"

## 8. Animasi

- Load 1 dimulai sebagai layar hitam utuh (satu gambar kecil masih loading), dan setelah sekitar 5 detik hero muncul dengan baris kedua headline blur; setelah sekitar 9 detik headline tajam penuh. Urutan hitam-lalu-blur-lalu-tajam yang sama berulang di reload akhir.
- Hover ronde 1 (pointer ke ujung kiri, lalu ujung kanan hero): perangkat tampak miring ke arah berlawanan — pointer-follow tilt terkonfirmasi.
- Hover ronde 2 ("Discover Velora 59® Velora 59"): tidak ada perubahan gaya terlihat pada link, tapi perangkat miring lagi saat pointer bergerak ke tengah bawah.
- Pose diam perangkat berbeda antar load (lebih tegak dan kecil di load 1, lebih besar dan lebih miring di load belakangan) — konsisten dengan perangkat yang merespons posisi pointer.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Headline "The clever little / wildlife camera" | Baris kedua blur di sekitar 5 detik setelah navigasi, tajam penuh di sekitar 9 detik | Terverifikasi | 1 detik/kata + stagger 0–0,4 detik + mulai 800 ms setelah mount (kata terakhir selesai 2,2 detik setelah mount) | Fade/blur tertangkap mid-transition di screenshot berurutan |
| 2 | Gerakan pointer | Perangkat Velora 59 tiga dimensi | Perangkat berotasi dan miring mengikuti pointer, miring ke satu arah saat pointer di ujung kiri dan ke arah berlawanan di ujung kanan | Terverifikasi | tidak tercatat | Damping λ=9, mekanisme saja — tanpa durasi tetap di kode |
| 3 | Scroll | Perangkat | Berotasi ke wajah kamera koral yang menghadap depan dan naik saat halaman di-scroll | BELUM | tidak tercatat | Scroll-driven |
| 4 | Scroll | Pill "Pre-order on Kickstarter" dan logo mark di tengah atas | Tetap menempel saat scrolling | BELUM | tidak tercatat | Sticky/fixed |
| 5 | Load | Seluruh halaman | Hitam utuh, lalu hero muncul | BELUM | tidak tercatat | Loader/preloader |
| 6 | Hover | Link "Discover Velora 59® Velora 59" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Tidak ada perubahan yang terlihat |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Cookie Policy (https://velora59.example internal) — top view: latar putih, teks hitam, wordmark "Velora 59®" di kiri atas dan logo asterisk melingkar di kanan atas; heading "Cookie Policy", "Last updated: May 26, 2025", section "What Are Cookies?", "Types of Cookies We Use" (Essential, Analytics, Marketing, Preference), dan "How to Control Cookies". Isi tiap section tidak tertangkap kata per kata di screenshot — hanya judul-judul section yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Headline dibangun dengan animasi blur→tajam per kata (fill §8A r1, CSS asli): tiap kata 1 detik ease-out, stagger 0–0,4 detik, mulai 800 ms setelah mount; kata terakhir selesai 2,2 detik setelah mount. Jendela teramati (~detik ke-5 blur, ~ke-9 tajam) adalah waktu load/hidrasi + jeda antar screenshot, BUKAN durasi animasi.
- Device dibangun dengan pointer-follow tilt JS ASLI: pointermove → target rotasi (maks yaw 5° / pitch 3°, clamp ±8°/±5°), smoothing per-frame damping λ=9 saat hover — tanpa durasi tetap.
- Loader TIDAK dibangun: build menampilkan hero hadir (tanpa layar hitam awal).
- Rotasi device saat scroll (§8A r3, BELUM, scroll-linked, bukan animasi waktu) → build menampilkan pose perangkat hero + wajah koral sebagai state section bawah, tanpa animasi waktu.
- Anomali: image-check browser melaporkan gambar logo atas sebagai gagal/tidak tersedia di beberapa view, padahal logo mark tampak ter-render di screenshot yang sama — diperlakukan sebagai flag image-check yang tidak dapat diandalkan, bukan logo yang hilang (di kode, ikon logo berganti acak tiap 150–200 ms saat loading/scroll).
- Pose diam perangkat berbeda antar load — konsisten dengan respons terhadap posisi pointer; build memakai satu pose diam.
- Tidak ada stand-in lain di build situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada yang diklik di halaman Cookie Policy.

## 12. Yang TIDAK direplika / tidak teramati

- Banner/panel cookie: tidak ada cookie modal, strip, atau banner yang muncul di load homepage mana pun, dan tidak ada yang diklik. Footer menautkan Privacy Policy, Terms of Service, dan Cookie Policy; halaman Cookie Policy menyatakan bahwa memakai website berarti menyetujui cookie — teks itu dicatat di sini, bukan dibangun sebagai banner.
- Layar hitam awal / loader (§8A r5, BELUM): tidak dibangun; hero langsung hadir.
- Isi kata-per-kata section Cookie Policy — hanya judul section yang terlihat di screenshot; isi section tidak dibangun.
- Hover link "Discover Velora 59® Velora 59" (§8A r6, BELUM): tidak ada perubahan terlihat — tidak dibangun sebagai efek hover.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:30 Makkah (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS/JS + bedah python3). Homepage HTTP 200, 21.255 B, 0,69 detik. Next.js; homepage shell + komponen presentasi lazy-load. Tidak diblokir.

- CSS: `/_next/static/css/608656b5b8147243.css` (17.783 B) + `7f14906a98feb522.css` (14.277 B). JS dibedah: `app/page-*.js` (12.298 B), `app/layout-*.js`, `webpack-*.js`, chunk `1255/1356/4bd1b696/6902`, dan lazy chunk `9082` (31.884 B, viewer 3D Three.js + GLB `/cam1-display.glb`), `9272` (67.712 B), `1831` (256.835 B), `6641` (247.221 B), `9367` (348.181 B).
- Durasi (CSS): `.2s` (8×), `.3s`, `.5s`, `.8s`, `.9s` (2×), `1s` (2×), `0s`.
- Keyframes: `wordBlurReveal` (0%: blur(10px) opacity 0; 50%: blur(5px) opacity .5; 100%: blur(0) opacity 1); `pulse` (50%: opacity .3); `fadeIn` (0%: opacity 0 translateY(-10px) → 100%: opacity 1 translateY(0)).
- Headline blur (a.css): `.blur-text-animation {filter:blur(10px); opacity:0}`; `.blur-text-animation .word {display:inline-block; filter:blur(10px); opacity:0; animation:wordBlurReveal 1s ease-out forwards; animation-delay:var(--delay,0s); animation-play-state:paused}`; `.blur-text-animation.animation-started .word {animation-play-state:running}`; `.blur-text-animation.animation-started {opacity:1; filter:blur(0); transition:opacity .5s ease-out, filter .5s ease-out}`. Delay per kata di HTML: `--delay:0s / 0.1s / 0.2s / 0.3s / 0.4s` (5 kata: "The / clever / little / wildlife / camera"). Pemicu di `page.js`: `setTimeout(()=>f(!0),800)` — animasi mulai 800 ms setelah mount (setelah gambar siap); kata terakhir selesai 800+400+1000 = 2.200 ms setelah mount.
- Loader (a.css + page.js): `.page-loader {position:fixed; inset:0; z-index:90; background:hsl(0,0%,7%); transition:opacity .9s ease}`; `.is-done {opacity:0; pointer-events:none}`. Ikon logo: 5 varian (`01–05_cam_logo.svg`) diacak `setInterval(...,200)` selama loading (dan tiap `150 ms` saat scroll); `.behold-cam-1-icon.is-loading/.is-placed {transition:top .9s ease, margin-top .9s ease, transform .9s ease}` (ikon pindah dari tengah ke posisi atas, 0,9 detik). Logo `.behold-cam-1-icon` `position:fixed`, header presentasi `position:fixed`, `.workspace {position:sticky; top:0; height:100svh}`.
- Pointer tilt device (chunk 9082, Three.js): `pointermove` → target rotasi via `Math.tanh(offset / (0.18 × ukuran)) × yaw/pitch`, batas `w={yaw:degToRad(5), pitch:degToRad(3)}` (maks 5°/3°), clamp ±8°/±5°; smoothing per-frame `THREE.MathUtils.damp(..., lambda 9 saat hover / 6 saat idle / 11 saat drag, dt ≤ 0.05 detik)`; `OrbitControls enableDamping=true, dampingFactor=.075`; pointer keluar/up → target kembali (0,0); `prefers-reduced-motion: reduce` menonaktifkan. Tanpa durasi tetap di kode (damping eksponensial; λ=9 → konstanta waktu ≈0,11 detik — turunan matematis, bukan nilai di kode).
- Rotasi scroll (chunk 9082 + page.js): `page.js` menyimpan `scrollY` via rAF scroll listener; rotasi device = fungsi progress scroll via `lerp`/`smootherstep`, mis. `lerp(-.25,-.17,a)`, `lerp(-.43,-.32,a)`, `lerp(.32,.25,a)`; mode "combined": `lerp(-.25,0,smootherstep(r,0,.94))`, `lerp(-2.4,0,smootherstep(r,0,.86))`, `lerp(.32,0,...)` — scroll-linked, tanpa durasi waktu.
- Lain: `.discover-link` muncul: `opacity:0; transform:translateY(20px); transition:opacity .8s ease-out .3s, transform .8s ease-out .3s` → `.discover-visible {opacity:1; transform:translateY(0)}`; `.discover-link:hover {opacity:.7}` (transition opacity .3s ease pada deklarasi awal, ditimpa deklarasi kedua `.8s ease-out .3s`). `.waitlist-btn` hover `transition:background .2s, color .2s`; `.about-link`/`.footer-link` hover `transition:color .2s ease`; toggle `transition:background .2s / transform .2s`; backdrop blur panel `blur(10px/12px/18px)`; smooth-scroll klik: 4.000 ms (ease-out quart) dan 1.000 ms (dua varian scroll-to di page.js).
- Easing: ease, ease-out.
- Font: `Instrument Sans` (9× di a.css; `--font-instrument-sans:"Instrument Sans",sans-serif`); fallback `Arial,Helvetica,sans-serif`.
- Warna: `#FFF`, `#B8B8B8`, `#dce1e4`, `#aaa29b`, `#e7ddd1`, `#67747d`, `#e9edf0`, `#2b5d51`, `#264e43`, `#c05131` (coral), `#f4f0eb`, `#1b252b`, `#427b72`, `#285e50`; token b.css: `--primary-color:#000; --secondary-color:#fff; --accent-color:#007aff; --behold-green:#e9efe6; --dark-grey:#666`; bg body `#f7f7f7`.
- Breakpoint: `min-width:768px`, `max-width:650px`, `max-width:900px`, `min-width:1500px`, `max-width:991px`; `prefers-reduced-motion:reduce` (nonaktifkan transisi/animasi).
- Radius: `50%`, `56px` (waitlist pill), `30px`, `12px`, `10px`, `7px`, `6px`, `5px`.
- Ukuran teks: 11/12/13/14/16/18px dominan; heading `clamp(24px,3vw,40px)`, 42/32/29/28/26/25/24px; b.css: `--desktop-h2:3rem; --desktop-h3:1.3125rem; --desktop-reg:1rem; --mobile-h2:1.75rem; --mobile-h3:1.125rem; --mobile-reg:.875rem; --font-body:1rem; --font-caption:.875rem; --font-small:.75rem; --font-price:1.75rem`.
- CATATAN PEMETAAN §8A (otoritas parent — hanya r1 yang mengisi kolom Durasi §8A; semua nilai lain TIDAK mengisi Durasi; status §8A tidak berubah kecuali yang diputuskan parent):
  - r1 (headline blur→tajam saat load, Terverifikasi) → FILL. `wordBlurReveal` 1 detik ease-out per kata + stagger `--delay` 0–0,4 detik + start delay 800 ms setelah mount + transisi container 0,5 detik ease-out (opacity + filter). Durasi §8A: "1 detik/kata + stagger 0–0,4 detik + mulai 800 ms setelah mount (kata terakhir selesai 2,2 detik setelah mount)". Caveat: jendela teramati (~detik ke-5 blur, ~ke-9 tajam) = waktu load/hidrasi + jeda antar screenshot, BUKAN durasi animasi — animasi per kata hanya 1 detik; kata terakhir selesai 2.200 ms setelah mount.
  - r2 (device miring mengikuti pointer, Terverifikasi) → mekanisme terkonfirmasi penuh di chunk 9082: `pointermove` → target yaw/pitch via tanh (maks 5°/3°) → smoothing per-frame `damp` λ=9 (hover). Elemen (device 3D) + efek (miring berlawanan saat pointer kiri vs kanan) cocok persis dengan observasi. Tanpa durasi tetap di kode (damping eksponensial, λ=9 → konstanta waktu ≈0,11 detik, turunan matematis). Durasi §8A tetap "tidak tercatat".
  - r3 (rotasi device saat scroll, BELUM) → terminal-only. Rotasi = fungsi progress scroll (`lerp`/`smootherstep`, lihat di atas); scroll-linked, tanpa durasi waktu.
  - r4 (pill + logo sticky, BELUM) → terminal-only, tanpa nilai. Header `position:fixed`; `.workspace` `position:sticky; top:0; height:100svh`; logo `position:fixed`. Transisi ikon .9 detik (lihat r5) adalah gerakan loader, bukan sticky.
  - r5 (layar hitam awal, BELUM) → DITOLAK sebagai fill. `.page-loader` (hsl(0,0%,7%), nyaris hitam) fade-out opacity 0,9 detik ease saat `.is-done`; urutan: logo acak tiap 200 ms → (gambar siap + 800 ms) → loader fade 0,9 detik + ikon pindah ke atas (top/margin-top/transform 0,9 detik) + headline mulai. Caveat: 0,9 detik = durasi fade-out; total durasi layar hitam tergantung waktu load. Catatan: pergantian logo tiap 150–200 ms menjelaskan anomali laporan (image-check logo "failed" — src ikon berganti terus saat loading/scroll). Durasi §8A tetap "tidak tercatat". Loader TIDAK dibangun.
  - r6 (hover link "Discover Velora 59® Velora 59", BELUM) → kandidat, DITOLAK sebagai fill. Aturan hover ADA: `.discover-link:hover {opacity:.7}`, dengan transisi opacity .8 detik ease-out + delay .3 detik (dan transform .8 detik ease-out .3 detik saat muncul). Keraguan: observer melihat TANPA perubahan — opacity .7 pada teks putih kecil kemungkinan terlalu halus untuk terlihat di screenshot; efek hover tidak terkonfirmasi visual meski durasi terukur. Durasi §8A tetap "tidak tercatat".
