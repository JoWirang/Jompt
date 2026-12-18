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
