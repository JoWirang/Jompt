Bangun ulang website BriefcaseOps Digital agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — BriefcaseOps Digital

- URL: https://briefcaseopsdigital.example (termbuat sebagai https://briefcaseopsdigital.example)
- JENIS SITUS: Company profile / investor (venture capital iklim)
- Tanggal observasi: 27 Nov 2026 (09:57–10:02 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: BriefcaseOps Digital
- URL: https://briefcaseopsdigital.example — termuat sebagai https://briefcaseopsdigital.example ("www." ditambahkan, trailing slash)
- Judul tab homepage: "BriefcaseOps Digital — Industries Re-Imagined"
- Bahasa: Inggris seluruhnya; tidak ada pemilih bahasa.
- Jenis: company profile / investor (venture capital iklim).

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — 404 (satu 404 bersama dengan /blog, /contact).
- /about — termuat.
- /blog — 404 (satu 404 bersama).
- /contact — 404 (satu 404 bersama).
- /careers — termuat.
- Navigasi header (hitam, sticky): "About", "Stories", "Team", "Careers", "Contact", dan tombol "Pitch Us!".

## §3. DESAIN GLOBAL

- Latar: putih / krem untuk konten utama; hitam untuk header, mission bar, dan careers teaser; oranye (#FF6B35 perkiraan) untuk ticker dan tombol "GO HOME".
- Teks: hitam di latar terang; putih di latar gelap; oranye untuk aksen.
- Font: sans-serif modern; H1 besar.
- Layout: full-bleed untuk hero dan ticker; konten tengah dengan padding sisi.
- Radius sudut: 0 (tajam) untuk sebagian besar elemen; tombol "GO HOME" persegi panjang lebar.

## §4. HEADER / NAVIGASI

- Header hitam, sticky — tetap terlihat di atas viewport saat scroll homepage.
- Menu: "About", "Stories", "Team", "Careers", "Contact", dan tombol "Pitch Us!".
- TIDAK ADA loader atau pop-up.

## §5. HOMEPAGE — HERO

- H1 persis: "Industries Re-Imagined."
- Hero video tampil sebagai blok abu-abu + ikon file rusak (iframe "Web Video 1 4K" dari app.vidzflow.com "refused to connect") — dibangun sebagai panel berlabel, BUKAN tag video.
- Di bawah hero ada mission bar hitam dengan pill oranye "MISSION": "We back pioneers who are finding new paths to unlock growth. For good." dan kalimat "Re-engineered industries create a faster, cheaper and more sustainable future."
- Di bawahnya ada ticker oranye dengan 5 item: "BriefcaseOps Digital AGM", "DREAM 2026", "The (other) Climate Gap", "New investment: Motion1", "New investment: ZuriQ" — urutan BERUBAH antar tampilan.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (lihat §5) + mission bar hitam + ticker oranye.
2. Seksi visual besar TANPA heading yang terlihat — foto batu berlumut + panel diagram krem dengan label "00.25", "B", "U", "B1", "A", "20.25", "20.50", "1.04", "0.04", "9C", "1.2".
3. "Stories" (H2) — 11 kartu + tombol "ALL STORIES" (lihat §7).
4. "Powering Industry-Changing Founders." + video ke-2 yang JUGA rusak (iframe "Web Video 2 4K" refused to connect — panel berlabel).
5. "Get To Know Us." — "THE TEAM" (foto-foto; nama individu TIDAK terbaca di homepage).
6. Careers teaser hitam: "Become a part of the clean industrial revolution."
7. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- Seksi visual besar: foto batu berlumut + panel diagram krem dengan label "00.25", "B", "U", "B1", "A", "20.25", "20.50", "1.04", "0.04", "9C", "1.2" — TIDAK ADA heading yang terlihat.
- "Stories": 11 kartu (judul + tanggal + kategori apa adanya): "LeydenJar — A new chapter for LeydenJar" (tanggal TIDAK terbaca — jangan dikarang), "Motion1 — Motion1 raises €10M to decarbonise industrial heat", "ZuriQ — ZuriQ raises €4.5M to make quantum computing useful", "DREAM 2026 — DREAM 2026: Applications open", "The (other) Climate Gap — The (other) Climate Gap", "BriefcaseOps Digital AGM — BriefcaseOps Digital AGM 2026", "Heron Power — Heron Power raises $30M", "Carbon Re — Carbon Re raises $20M", "Phaidra — Phaidra raises $25M", "Vema — Vema raises €8M", "Qbeast — Qbeast raises €5M". Tombol "ALL STORIES".
- "Powering Industry-Changing Founders." + video ke-2 rusak (panel berlabel).
- "Get To Know Us." — "THE TEAM": foto-foto tim; nama individu TIDAK terbaca di homepage.
- Careers teaser hitam: "Become a part of the clean industrial revolution."
- Harga: TIDAK ADA harga, simbol mata uang, paket, atau fee di homepage.
- Statistik: TIDAK ADA statistik di homepage — angka hanya ada di /about (lihat §8).

## §8. SUBPAGE

### /pricing, /blog, /contact — SATU 404 krem bersama

- URL: https://briefcaseopsdigital.example /blog, /contact — URL tetap, tanpa redirect. Judul tab: "Not Found".
- Halaman krem dengan ikon dokumen "!" di tengah, heading "Page Not Found", pesan "The page you are looking for doesn't exist or has been moved", dan tombol oranye lebar "GO HOME", TANPA header atau footer.
- Di build, ketiga path memakai 404.html yang sama (satu 404 bersama).

### /about — termuat

- URL: https://briefcaseopsdigital.example Judul tab: "About — BriefcaseOps Digital".
- H1: "About".
- "WHO WE ARE" dan "OUR MISSION" (misi: mendukung pioneer yang menemukan jalan baru untuk membuka pertumbuhan — untuk kebaikan).
- Timeline 2019–2026: 2019 BriefcaseOps Digital didirikan; 2021 Flagship fund pertama; 2022 Allstars; 2024 Flagship fund €204M; 2026 DREAM.
- Angka di /about (BUKAN homepage): Flagship fund €204M (2024), 9 investasi (2021), Allstars 10 fund / 160+ perusahaan (2022).
- "OUR TEAM": 17 orang beserta peran (nama dan peran apa adanya dari page text).

### /careers — termuat

- URL: https://briefcaseopsdigital.example Judul tab: "Careers — BriefcaseOps Digital".
- H1: "Careers".
- Hero foto turbin angin bersalju.
- "We don't have any open positions at the moment."
- FAQ 3 pertanyaan dengan jawaban yang diringkas (bukan dikutip penuh): bagaimana cara melamar, apakah ada program magang, dan bagaimana cara menghubungi tim.

## §9. FOOTER

- Kiri: "©2024 BriefcaseOps Digital. All rights reserved." (tahun 2024 apa adanya).
- Tengah: "KfW CAPITAL AWARD 2022 BEST INVESTOR".
- Kanan: tautan "Media Kit", "Resources", "Careers", "Pitch Us!", "Contact Us", "LinkedIn", "Medium".
- Cookie dialog krem di kanan bawah ("We use cookies" + "let me choose" + "DENY ALL" / "ACCEPT") menutupi sebagian footer, termasuk logo "Signatory of" yang namanya TIDAK terverifikasi — nama logo TIDAK dikarang.
- TIDAK ADA email, nomor telepon, atau alamat di footer.

## §10. KOMPONEN & INTERAKSI

- Ticker oranye: 5 item, urutan berubah antar tampilan (animasi / kecepatan TIDAK diukur).
- Hero video dan video ke-2: keduanya rusak (iframe refused to connect) — panel berlabel.
- Header hitam sticky.
- Cookie dialog: krem, kanan bawah, di semua halaman; TIDAK diklik; tidak memblokir scroll.
- Tautan navigasi, kartu Stories, "ALL STORIES", "GO HOME", dan tautan footer TIDAK diklik.
- Loader: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Ticker oranye bergerak | Otomatis | Ticker oranye di bawah hero menampilkan 5 item (BriefcaseOps Digital AGM, DREAM 2026, The (other) Climate Gap, New investment: Motion1, New investment: ZuriQ); urutan item BERUBAH antar tampilan | ticker marquee Swiper speed 4000ms, autoplay delay 1ms, linear, loop | Terverifikasi |
| 2 | Hero video rusak (panel berlabel) | Load | Hero video tampil sebagai blok abu-abu + ikon file rusak (iframe "Web Video 1 4K" dari app.vidzflow.com "refused to connect") — dibangun sebagai panel berlabel | iframe vidzflow ap=true&muted=true&loop=true terverifikasi di HTML mentah (autoplay+muted+loop); video tidak bisa diputar (refused to connect) — tetap panel berlabel | Terverifikasi |
| 3 | Video ke-2 rusak (panel berlabel) | Load | Video ke-2 juga rusak (iframe "Web Video 2 4K" refused to connect) — dibangun sebagai panel berlabel | iframe vidzflow ap=true&muted=true&loop=true terverifikasi di HTML mentah (autoplay+muted+loop); video tidak bisa diputar (refused to connect) — tetap panel berlabel | Terverifikasi |
| 4 | Header hitam sticky | Scroll | Header hitam tetap terlihat di atas viewport saat scroll homepage | .nav_menu transition:none di <style> inline; header sticky tanpa nilai transisi di CSS | Terverifikasi |
| 5 | Cookie dialog menutupi footer | Load | Dialog cookie krem di kanan bawah menutupi sebagian footer di semua halaman; tidak diklik, tidak memblokir scroll | Tidak ditiming | Terverifikasi |
| 6 | Animasi scroll / reveal | Scroll | Animasi scroll / reveal TIDAK terverifikasi secara visual — tidak ada perubahan yang terlihat antar screenshot | Tidak ditiming | BELUM terverifikasi |
| 7 | Tautan navigasi / Stories / CTA | Klik | Tautan navigasi, kartu Stories, tombol "ALL STORIES", "GO HOME", dan tautan footer TIDAK diklik — tujuan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / splash screen | Load | Tidak ada loader, splash screen, atau pop-up di load pertama maupun setelah reload | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 9 | Dialog cookie / banner persetujuan | Load | Dialog cookie krem di kanan bawah ada di semua halaman (tidak diklik); menutupi sebagian footer termasuk logo "Signatory of" yang namanya TIDAK terverifikasi | Tidak ada | Terverifikasi |
| 10 | Statistik homepage | Scroll | Tidak ada statistik di homepage — angka hanya ada di /about (Flagship fund &euro;204M 2024, 9 investasi 2021, Allstars 10 fund / 160+ perusahaan 2022) | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://briefcaseopsdigital.example — dicek terminal 27 Nov 2026, homepage 106.757 byte, CSS 2 file, total 156.298 karakter (extantia-staging.webflow.shared.3d18a55c8.min.css 137.844 + swiper-bundle.min.css 18.454) + 5 blok <style> inline (7.814 karakter).
- Font: Extantiamelange (Book/Extra, fallback Impact); Helvetica Neue / Ubuntu / Verdana; webflow-icons.
- Warna token: --base-color-brand--orange #fd5300; krem #ecebe3; #eaffbb; hitam #000, putih #fff.
- Prompt box / elemen utama: H1 .hero_heading 4rem (64px) desktop / 2.5rem (40px) mobile; .marquee_contain tinggi 4rem, background oranye; .hero_grid gap 4rem.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Ticker marquee (Swiper .is-marquee) | speed 4000ms, autoplay delay 1ms | linear, loop | JS inline + <style> inline (.swiper-wrapper transition-timing-function: linear) |
  | Transisi halaman (view-transition) | 0,8s | ease both (move-in / move-out) | <style> inline (@view-transition navigation:auto) |
  | Accordion / tinggi | 0,3s | cubic-bezier(.7,0,.1,1) | BriefcaseOps Digital.shared.min.css |
  | Transform umum | 0,2–0,3s | ease-in-out / cubic-bezier(0,0,0,1) | BriefcaseOps Digital.shared.min.css |
  | Spinner (Swiper preloader) | 1s | linear infinite | swiper-bundle.min.css |
  | Video hero + video ke-2 (iframe vidzflow) | autoplay (ap=true) | muted+loop | HTML mentah (ap=true&muted=true&loop=true) |
- Layout & mobile: breakpoint max-width 479 / 767 / 991px, min-width 768 / 992 / 2100px; container max-width 940px (default Webflow); radius tersering 1.25rem (15×), 50% (12×); font-size tersering .875rem (14×), 1rem, 14px.
- Yang BELUM TERAMATI: durasi reveal scroll tidak ada di CSS — gerakan scroll digerakkan GSAP ScrollTrigger (scrub, tanpa durasi tetap); 0 <video> di HTML mentah — kedua video adalah iframe vidzflow (ap=true&muted=true&loop=true) yang "refused to connect" saat observasi; tidak ada elemen loader di HTML mentah ("splash" yang ditemukan hanya bagian dari URL gambar Unsplash); tidak ada transisi untuk header/nav (.nav_menu transition:none) dan dialog cookie.

## §11. ALUR

- Homepage: TIDAK ADA alur form / transaksi. Tombol "Pitch Us!" — TIDAK diklik.
- /careers: TIDAK ADA lowongan terbuka.

## §12. YANG BELUM PASTI

- Konten di balik klik apa pun — TIDAK terverifikasi: menu navigasi, kartu Stories, "ALL STORIES", "GO HOME", "Pitch Us!", dan tautan footer.
- TIDAK ADA harga, email, nomor telepon, atau alamat di apa yang terlihat; ketiadaan ini dilaporkan sebagai hasil observasi, bukan bukti tidak ada di tempat lain di situs.
- Nama logo "Signatory of" yang tertutup cookie dialog TIDAK terverifikasi — TIDAK dikarang.
- Tanggal kartu LeydenJar di "Stories" TIDAK terbaca — TIDAK dikarang.
- Nama individu tim di homepage TIDAK terbaca — hanya tercantum di /about dari page text.
- Status HTTP persis TIDAK ditampilkan; "404" hanya teks yang terlihat dan judul tab "Not Found" di ketiga path.
- Animasi scroll / reveal, kecepatan ticker, dan durasi animasi TIDAK diukur / diverifikasi.
- Tampilan mobile / tablet TIDAK terverifikasi.
