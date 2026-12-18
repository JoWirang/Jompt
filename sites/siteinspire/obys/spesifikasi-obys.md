# SPESIFIKASI REPLIKA — Beacon Labs 886 (#881, SiteInspire, batch 177)

## 1. IDENTITAS
- Situs: Beacon Labs 886 — https://beaconlabs886.example
- Nomor: #881 (fase 2 SiteInspire)
- Folder: `siteinspire/Beacon Labs 886/`
- Judul tab: homepage "Beacon Labs 886 Agency"; /pricing, /blog, /contact, /careers "404 — Beacon Labs 886 Agency"; /about "About - Beacon Labs 886 Agency".

## 2. RINGKASAN
Beacon Labs 886 adalah concept-driven design studio. Homepage TIDAK punya H1 dan TIDAK punya H2 — hanya daftar kerja 19 proyek yang looping. 4 dari 5 sub-halaman 404 (isi struktur hanya teks "404"); hanya /about yang live, tapi TIDAK PERNAH terlihat visual (layar hitam persisten, dua portrait founder tidak pernah decode walau setelah 15 detik tunggu). Black preloader/overlay di semua halaman saat load. TANPA cookie banner, TANPA video/iframe, TANPA harga, TANPA testimoni. Email satu-satunya: hello@beaconlabs886.example.

## 3. STRUKTUR NAVIGASI
- Header: logo "Beacon Labs 886®" + "Work", "About" + jam CET live + tombol "Contact".
- Bottom bar fixed: kontrol view "Vertical", "Horizontal", "Grid" di kiri bawah; "All rights reserved. ©2026 Beacon Labs 886" di kanan bawah — ini footer sepanjang halaman.
- Footer: "Contact:" hello@beaconlabs886.example; link "Beacon Labs 886", "Work", "About". TANPA alamat jalan / nomor telepon.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, inline &lt;style&gt;): --white #fff, --black #000; body background #fff, teks #000.
- Font (terminal): "Beacon Labs 886" (file ObysSans4.woff2), body font-family Beacon Labs 886, serif.
- Durasi/easing (terminal): BELUM TERAMATI — tidak ada file CSS yang direferensikan di HTML mentah; inline &lt;style&gt; 1.893 karakter tidak memuat durasi/easing/keyframes (hanya @beaconlabs886-face, token warna, preloader fixed #preloader z-index 9996 + #preloader-bg hitam, progress bar #prg 2.5px).
- H1 mentah: 0; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 38 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (logo, nav, jam CET, tombol Contact).
2. Paragraf intro kanan atas (diringkas — terpotong di view setelah "Each project bec").
3. Daftar kerja 19 proyek (looping).
4. Bottom bar fixed.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing sendiri adalah 404.
- Tidak ada statistik harga; award counts di /about bukan harga.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA — tidak ada elemen H1 di struktur homepage, tidak ada H1 terlihat. Nama proyek besar adalah link, bukan heading.
- H2: TIDAK ADA di homepage.
- Copy (diringkas): header "Beacon Labs 886®", "Work", "About", jam "CET 3:53 PM" saat sudah render (placeholder "CET 00:00 AM" saat load dan setelah reload, sebelum jam berjalan), tombol "Contact". Paragraf intro: studio dibentuk orang-orang yang peduli mendalam soal desain dan proses di baliknya; tiap proyek menjadi bab baru. Bottom bar: "Vertical", "Horizontal", "Grid", "All rights reserved. ©2026 Beacon Labs 886". Homepage adalah daftar kerja, bukan halaman hero-and-sections: tidak ada hero headline, section services, pricing, testimoni, atau contact section yang terlihat.
- Proyek (19, berurutan): "01 Makhno — Interior, Art Direction, 3D"; "02 Source Unknown — Branding, Web Design/Dev, 3D"; "03 Autex — Branding, Product, Web Design/Dev"; "04 Odin's Crow — Web Design/Dev, Branding"; "05 NDA — Branding, Web Design/Dev, 3D"; "06 100% — Branding, Web Design/Dev, 3D"; "07 Beacon Labs 886 — Branding, Web Design/Dev, 3D, Motion, Video"; "08 St. Vincent — Branding, Web Design/Dev"; "09 Buro247 — Branding, Web Design/Dev, 3D"; "10 I am — Web Design/Dev, Branding"; "11 Takt — Web Design/Dev, Art Direction"; "12 Rejoice — Web Design/Dev, Art Direction, 3D"; "13 Salience Labs — Technology, Web Design/Dev, 3D"; "14 RAKETA — Branding, Web Design/Dev"; "15 Dasha — Branding, Web Design/Dev"; "16 Porsche Taycan — Art Direction, 3D, Motion, Video"; "17 Odesa — Branding, Web Design/Dev, 3D"; "18 The Future — Art Direction, Web Design/Dev, 3D"; "19 Peter Lindbergh — Art Direction, Web Design/Dev, 3D". 19 proyek yang sama berulang di struktur (10 repetisi terekspos); scroll looping: setelah "Peter Lindbergh" (19) daftar kembali ke "Makhno", "Source Unknown", "Autex". Tidak ada footer section terpisah yang tercapai; bottom bar fixed adalah footer sepanjang halaman.
- Video/iframe: TIDAK ADA di halaman mana pun; tidak ada yang dimainkan.
- Loading: load pertama screenshot seluruhnya hitam untuk lima view pertama, walau struktur daftar kerja lengkap sudah ada. Oval tipis putih ber-outline (dua bentuk crescent/bracket, mark situs) terlihat di tengah layar hitam, dengan angka kecil di tepi kanan (mis. "31" di halaman 404). Black state bertahan lewat load awal dan dua scroll 0,7 layar pertama. Image counts (decoded / pending / unavailable): load awal 0 / 38 / 0; setelah scroll ke-1 16 / 22 / 0; setelah scroll ke-2 34 / 4 / 0; observasi berikutnya 38 / 0 / 0 — masih screenshot hitam; setelah scroll ke-3 halaman pertama render terlihat (background abu-abu muda/putih, header, daftar proyek, gambar tengah), semua view homepage setelahnya 38 / 0 / 0. Reload: homepage kembali ke black state penuh, 38 / 0 / 0 — jadi black state adalah overlay/preloader, bukan image loading saja. /pricing 404: 0 / 0 / 0, screenshot hitam, hanya "404" di struktur. /about: 0 / 2 / 0 saat load, dan tetap 0 / 2 / 0 setelah 15 detik tunggu; screenshot tetap hitam seluruhnya dan dua pending image (keduanya di posisi kanan atas yang sama, 463 × 601 px — dua portrait founder) tidak pernah decode selama observasi. /blog, /contact, /careers 404: 0 / 0 / 0, screenshot hitam. Tidak ada unavailable (broken) image di view mana pun (0 unavailable). Area blank adalah black preloader/transition screen di semua halaman saat load, dan di /about setidaknya 15 detik, bukan ikon missing-image.
- Animasi/gerakan: daftar kerja homepage scroll vertikal di kolom tengah, proyek yang di tengah berubah saat halaman di-scroll (mis. "Source Unknown", lalu "Salience Labs", "Porsche Taycan", "Peter Lindbergh", lalu looping ke "Autex"). Bentuk bracket/parenthesis hitam besar membingkai gambar proyek di tengah dan bergerak mengikuti scroll; daftar proyek kiri menyorot proyek yang di tengah dengan warna hitam sementara yang lain tetap abu-abu pucat; angka kecil di tepi kanan berubah mengikuti proyek di tengah (mis. "13", "16", "19"). Jam header menampilkan waktu CET saat ini setelah berjalan ("CET 3:53 PM" selama scroll), setelah placeholder "CET 00:00 AM" saat load dan setelah reload. Tidak ada durasi animasi yang diukur untuk semua ini. Di layar loading hitam, tidak ada gerakan yang terlihat antar screenshot selain angka di tepi kanan.
- Scrolling: bekerja; tidak ada elemen yang mengunci scroll.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Testimoni: tidak ada di halaman mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Black preloader/overlay state on every page at load | black screen persisted through the initial load and the first two 0.7-screen scrolls; page first rendered visibly only after the 3rd scroll; /about still black after a 15-second wait (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Scroll-linked work-list change (centred project, bracket shapes, right-edge number) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Header clock CET live (placeholder "CET 00:00 AM" at load, then live time) | tidak tercatat (jam berjalan, interval tick tidak terverifikasi) | tidak tercatat | terverifikasi |
| 4 | Transisi CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 6 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 7 | 38 &lt;img&gt; di HTML mentah | 38 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | Tidak ada animasi timed lain teramati | tidak ada gerakan teramati di still screenshot selain perubahan terikat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kontrol view "Vertical" / "Horizontal" / "Grid" dibangun sebagai teks statis (tidak diklik).
- Jam CET dibangun sebagai teks statis "CET 3:53 PM" + panel catatan placeholder "CET 00:00 AM".
- Panel preloader hitam dibangun sebagai panel berlabel (bukan overlay yang menutupi halaman).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://beaconlabs886.example title "404 — Beacon Labs 886 Agency". 404. Isi struktur hanya teks "404". Screenshot hitam. TANPA H1, harga, testimoni.
- /about — final URL https://beaconlabs886.example title "About - Beacon Labs 886 Agency". Live, satu-satunya halaman live. TANPA H1 yang teridentifikasi di view. Heading (level tidak dibedakan) dibangun sebagai H2: "Services:", "Industries:", "Selected Awards:", "Latest Public Speeches:", "Featured Press:", "Socials:", "Typography:". Founder: Viacheslav Olianishyn (Design Director), Olha Olianishyna (Managing Director). Intro diringkas: Beacon Labs 886 adalah concept-driven design studio yang didirikan Olha dan Viacheslav Olianishyn pada 2018, tim kecil di bawah 10 orang, bekerja pada desain sebagai bahasa dan proyek di mana desain mengubah cara sesuatu dipersepsikan. Services: Art Direction, 3D, Branding, Web Design/Dev, Video, Motion, Product. Industries: Technology, Automotive, Interior, Fashion, Beauty, Media, E-commerce. Awards: Awwwards Site of the Day ×3 (2021, 2019, 2018); Awwwards Site of the Month ×2 (2021, 2020); Awwwards Developer Award ×2 (2021, 2020); FWA of the Day ×2 (2020, 2019); The Webby Awards — Honoree (2020); Behance Featured ×3 (2019, 2018, 2017); CSSDA WOTD ×2 (2020, 2019). Speeches: "How to get hired in design?" (2025); "On the way to Beacon Labs 886" (2025); "How to lead a small team to big results" (2024). Press: Clutch, Awwwards, CSS Design Awards, Webflow, Behance, 99 Percent, Dribbble, DesignRush. Socials: Instagram, X, LinkedIn, Behance, Dribbble. Typography: PP Neue Montreal. Seluruh konten /about dibaca dari struktur halaman, BUKAN terlihat visual — screenshot tetap hitam dan dua portrait founder tidak pernah decode.
- /blog — final URL https://beaconlabs886.example title "404 — Beacon Labs 886 Agency". 404, isi struktur hanya "404". Screenshot hitam.
- /contact — final URL https://beaconlabs886.example title "404 — Beacon Labs 886 Agency". 404, isi struktur hanya "404". Screenshot hitam.
- /careers — final URL https://beaconlabs886.example title "404 — Beacon Labs 886 Agency". 404, isi struktur hanya "404". Screenshot hitam.

## 10. FOOTER
- Semua halaman: "Contact:" hello@beaconlabs886.example; link "Beacon Labs 886", "Work", "About"; bottom bar fixed "Vertical · Horizontal · Grid" + "All rights reserved. ©2026 Beacon Labs 886". TANPA alamat jalan / nomor telepon di halaman mana pun.

## 11. CATATAN TERMINAL
- Homepage 90.245 byte (curl 28 Nov 2026, HTTP 200). TIDAK ada file CSS yang direferensikan di HTML mentah — BELUM TERAMATI untuk nilai CSS (durasi, easing, keyframes, font file, token warna, breakpoint, radius, ukuran teks, class H1/container/grid). Inline &lt;style&gt; 1.893 karakter terukur: @beaconlabs886-face "Beacon Labs 886" (ObysSans4.woff2), --white #fff, --black #000, body font-family Beacon Labs 886, serif, preloader fixed.
- 0 &lt;video&gt;, 0 &lt;iframe&gt;, 38 &lt;img&gt;, 0 &lt;h1&gt;, 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- /about seluruhnya dari struktur (tidak pernah terlihat visual) — lihat §9; level heading /about tidak dibedakan di laporan, dibangun sebagai H2 + catatan.
- Paragraf intro homepage diringkas (terpotong di view setelah "Each project bec").
- Tidak ada H1 di situs ini — jangan membangun H1 di halaman mana pun.
- Tidak ada harga, testimoni, cookie banner, video/iframe di situs ini.
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 4.
