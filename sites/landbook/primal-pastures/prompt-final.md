# PROMPT FINAL — Pebble Craft One

Buat replika 1:1 situs Pebble Craft One (https://pebblecraftone.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header krem (wordmark "Pebble Craft One" di tengah, nav kiri, 3 ikon sage kanan) tetap terlihat di atas viewport di setiap screenshot saat scroll sebelum pop-up muncul | 0,3 detik ease (showCompactHeader/hideCompactHeader) | Terverifikasi |
| 2 | Announcement bar hilang saat scroll | Scroll | Announcement bar sage "Our warehouse will be closed through 11/30. Happy Thanksgiving!" hanya terlihat di atas halaman; hilang dari pandangan setelah scroll dimulai | tidak tercatat | Terverifikasi |
| 3 | Pop-up survey muncul saat scroll | Scroll | Pop-up "Answer one quick question for 10% off your first order." TIDAK ada saat load pertama; muncul sendiri sekitar langkah scroll ke-6 (area reviews/comparison), tanpa klik | tidak tercatat | Terverifikasi |
| 4 | Pop-up memblokir scroll visual | Scroll | Setelah pop-up muncul, percobaan scroll (termasuk 2× scroll 1 layar penuh) TIDAK menggerakkan viewport — halaman di belakang meredup dan tengahnya tertutup dialog | tidak tercatat | Terverifikasi |
| 5 | Pop-up muncul lagi segera setelah reload | Reload | Setelah reload, pop-up langsung hadir di tampilan yang sama (posisi scroll dipulihkan ke area reviews/comparison) dan tetap memblokir scroll | tidak tercatat | Terverifikasi |
| 6 | Marquee strip bergerak | Load / scroll | Strip marquee "4,000+ ★★★★★ REVIEWS / BORN, RAISED AND HARVESTED IN THE USA" terlihat sebagai teks berulang; gerakannya TIDAK terukur sebagai gerakan yang teramati | marquee speed 50 (data-marquee-speed=50, ticker.js) | BELUM terverifikasi |
| 7 | Carousel review auto-advance / geser | Scroll / waktu | Carousel "What customers are saying..." punya tombol "Previous slide" / "Next slide" yang TIDAK diklik; gerakan geser TIDAK terverifikasi | 0,6 detik cubic-bezier(.36,.66,.04,1) (transform); opacity 0,2–0,5 detik | BELUM terverifikasi |
| 8 | Jawaban FAQ 11 pertanyaan | Klik | 11 pertanyaan FAQ semuanya collapsed dan TIDAK diklik — jawabannya TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 9 | Pemicu / waktu muncul pop-up survey | Scroll / waktu | Apakah pop-up dipicu kedalaman scroll atau jeda waktu TIDAK terukur — hanya terlihat absen saat load dan hadir sejak sekitar langkah scroll ke-6 | tidak tercatat | BELUM terverifikasi |
| 10 | Form newsletter footer di-submit | Isi | Field email "Your email" + tombol "SIGN UP" di footer TIDAK diisi / dikirim — hasil submit TIDAK terverifikasi | tidak tercatat | BELUM terverifikasi |
| 11 | Animasi fade-in saat load / scroll | Load / scroll | Tidak ada gerakan fade-in yang terlihat jelas di screenshot; tidak bisa dikesampingkan dari foto diam | 0,7 detik ease-in-out (hero); headingFade 2 detik linear; fadeInUp 0,2–0,8 detik | BELUM terverifikasi |
| 12 | Loader / splash screen | Load | Tidak ada spinner, progress bar, atau layar loading saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 13 | Cookie banner / dialog | Load | Tidak ada banner persetujuan cookie di homepage maupun kelima path selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pebblecraftone.example — diperiksa 27 Nov 2026 via curl (terminal). Homepage 883.940 byte. 12 file CSS (11 file tema Shopify + 1 file carousel Judgme), total 579.260 karakter. Tidak ada situs yang diblokir.

Font: "ABC Marfa" (body/nav), "Libre Caslon Condensed" (heading, serif), "Rework Micro" (button/label).

Warna token: --COLOR-BG #f5f2e1 (krem, utama), #3e4728 (olive), #b0b49d; --COLOR-TEXT #0b0b0b / #262626; aksen #0032a1, #f0ffae.

Prompt box / elemen utama: header site-header--fixed, tinggi 60px. Slideshow hero: --autoplay-speed: 2200ms (inline), data-duration="4000". H1 .slide__heading: 48px (3rem) desktop / 40px (≤1439px) / 36px (≤767px). 0 `<video>` di HTML mentah. Seksi pop-up KOSONG di HTML mentah (`<!-- /sections/popups.liquid -->` — konten pop-up dirender JS).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header compact show/hide (showCompactHeader / hideCompactHeader) | 0,3 detik | ease | theme.css |
| Marquee strip (data-marquee-speed=50, ticker.js) | speed 50 | keyframe ticker translate3d −100% | HTML + theme.css |
| Carousel review Judgme (transform / flex-basis) | 0,6 detik | cubic-bezier(.36,.66,.04,1) | judgeme-carousels.css |
| Carousel review Judgme (opacity) | 0,2–0,5 detik | ease / ease-in-out | judgeme-carousels.css |
| Hero fade-in (data-aos=hero) | 0,7 detik | ease-in-out | theme.css |
| Heading reveal (headingFade) | 2 detik | linear both | theme.css |
| Fade-in stagger (fadeInUp, data-aos-order) | 0,2–0,8 detik | — | theme.css |
| Drawer keranjang (top, --drawer-transition) | 0,4 detik | cubic-bezier(.46,.01,.32,1) | dialogs.css |
| Transisi umum (--duration) | 0,1–0,45 detik | ease terbanyak (172×), cubic-bezier(.19,1,.22,1) 23× | theme.css |

Layout & mobile: breakpoint 767px / 479px / 1024px / 1440px; border-radius 6px, 1000px (pill), 50%.

Yang BELUM TERAMATI: durasi masuk pop-up survey (.modal tidak punya transition di seluruh CSS; hanya transform translateY(-20px) → 0 dan opacity 0 → 1); durasi buka/tutup accordion FAQ (section-accordions.css tanpa transition/animation; keyframe expandAccordion/collapseAccordion ada tanpa durasi yang terikat); pemicu/waktu muncul pop-up; durasi fade-in per elemen di luar hero.

Temuan: H1 "The cleanest meat in America" ADA di HTML mentah (`<h1 class="h1 slide__heading main-heading">`) — observasi browser mencatat tidak ada H1 di konten utama. Perlu verifikasi ulang saat observasi berikutnya; replika dan status §8A tidak diubah.
