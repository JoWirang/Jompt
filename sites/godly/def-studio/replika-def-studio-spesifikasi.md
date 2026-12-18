# Spesifikasi Replika 1:1 — mateocruztwo.example (808)

- **URL:** https://mateocruztwo.example
- **JENIS SITUS:** Studio desain / portofolio (UI UX, web development, visual identity)
- **Tanggal observasi:** 29 Nov 2026 ~11:48 Makkah (tugas browser 11:32–11:48, cloud Env 1)
- **Sumber:** laporan inspeksi DPS batch-122-dps-godly (laporan-inspeksi-batch-122-dps.md)
- **Status observasi:** PARTIAL 1/5
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: mateocruztwo.example
- URL: https://mateocruztwo.example
- Jenis situs: Studio desain / portofolio (UI UX, web development, visual identity)
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://mateocruztwo.example)
- Halaman kedua: Logofolio (https://mateocruztwo.example) — dicapai dari kartu "Logofolio".
- Tautan "store", "About", "Contact": tujuan tidak tercatat di laporan (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar hitam.
- Huruf: putih.
- Navigasi: sans-serif tipis raksasa.
- Tautan footer: sans-serif putih kecil.
- Artwork portofolio: warna-warni — oranye, ungu, merah, biru, dan kartu fotografis.

## 4. TIPOGRAFI

(described, no font names published)

- Navigasi: sans-serif tipis raksasa, ditumpuk di kiri atas.
- Tautan footer: sans-serif putih kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Navigasi raksasa di atas visual hero fullscreen.
- Grid portofolio dua kolom.
- Footer: satu baris berisi kalimat spesialisasi dan tautan.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://mateocruztwo.example)
1. Navigasi raksasa — "mateocruztwo.example", "portfolio", "store" — di atas visual hero fullscreen
2. Grid portofolio dua kolom — "Logofolio", "Audio visualizer", "Unlock the chinese inbound market", "Audio to video converter", "workmode.co"
3. Footer — kalimat spesialisasi + tautan

### Halaman Logofolio (https://mateocruztwo.example)
1. "Logofolio", "Name / Multiple owner", "Subject / Selected brand identity design", "Year / 2019", "Type of work / Brand identity"
2. Paragraf tentang Vokal

## 7. PER SECTION

### 7.1 Navigasi + hero
- Verbatim: "mateocruztwo.example", "portfolio", "store".
- Visual hero fullscreen (mockup ponsel).
- Teks di dalam mockup ponsel hero: "伦敦 London", "您想吃什么?", "提升", "Bennelong", "Gymnasium", "优惠", "附近 晚餐 咖啡", "Popular Area", "See all", "苏豪区 Soho", "1.3 km away", "Golden Ga..." [terpotong seperti terlihat], "Soho Branch".

### 7.2 Grid portofolio
- Verbatim: "Logofolio" — "Brand identity".
- Verbatim: "Audio visualizer" — "Brand identity, UI & UX, Web development".
- Verbatim: "Unlock the chinese inbound market" — "UI & UX Design".
- Verbatim: "Audio to video converter" — "Brand identity, UI & UX, Web development".
- Verbatim: "workmode.co" — "Find the best places to work nearby" — "Brand identity, UI & UX, Web development".
- Tiga kartu video ("Audio visualizer", "Unlock the chinese inbound market", "Audio to video converter") tampil hitam "Unable to play media" di browser observasi → placeholder berlabel (lihat §11).

### 7.3 Teks di dalam artwork kartu
- Verbatim, dikutip apa adanya: "Good Morning, John", "Today's Scan 132", "Today's Review 24", "Scans 413", "Reviews 58", "Senders 65%", "Customer origin", "China 82% 2985", "UK 10% 366", "Ireland 5% 45", "Others 2% 99", "DOWNLOAD 152 Mbps", "UPLOAD 84 Mbps", "SHOW MORE ∨", "Airport bar Noah", "DAILY DOSE OF PODCAST", "NEXT W... EPISODE" [terpotong seperti terlihat], "EMOTION", "ERTURE" [terpotong seperti terlihat], "COMING SOON".

### 7.4 Footer
- Verbatim: "We specialise in UI UX design, web development, and visual identity" — "About", "Contact", "hello@mateocruztwo.example", "Instagram", "Dribble" [seperti terlihat — typo asli].

### 7.5 Halaman Logofolio
- Verbatim: "Logofolio", "Name / Multiple owner", "Subject / Selected brand identity design", "Year / 2019", "Type of work / Brand identity", "Vokal makes it easy to create videos with waveforms and subtitles. Engage new listeners in your podcast, radio show and music across all social media platforms."

## 8. KOMPONEN & INTERAKSI

- Load: visual hero fade-in lambat; hitam dan kosong di load pertama, gambar ponsel samar setelah reload, lebih terang setelah menunggu.
- Otomatis: visual hero berganti antar kunjungan (mockup ponsel, lalu kolase sampul podcast, lalu ponsel lagi); pergantiannya sendiri tidak pernah terlihat.
- Scroll: kartu portofolio tanpa animasi reveal; kartu bergeser normal saat scroll. Scroll sekali melompat ke anchor #portfolio (lihat §11).
- Hover: tautan nav "portfolio" — tanpa perubahan terlihat.
- Load / play: tiga video portofolio menampilkan "Unable to play media" di browser ini; kartu tetap hitam.
- Tidak ada banner cookie di halaman yang dikunjungi.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Visual hero | Fade-in lambat; hitam dan kosong di load pertama, gambar ponsel samar setelah reload, lebih terang setelah menunggu lebih lama | Terverifikasi | opacity 0,6 detik | Fill dari inspeksi terminal |
| 2 | Otomatis | Visual hero | Berganti antar visual proyek (mockup ponsel, lalu kolase sampul podcast, lalu ponsel lagi) antar kunjungan; pergantiannya sendiri tidak pernah terlihat | BELUM | tidak tercatat | Beda antar load, bukan siklus |
| 3 | Scroll | Kartu portofolio | Tanpa animasi reveal; kartu bergeser normal | BELUM | tidak tercatat | Tidak ada reveal di screenshot |
| 4 | Hover | Tautan nav "portfolio" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Kode hover nav translateX(20px) 0,5 detik + warna aksen vs observasi tanpa perubahan — dua arah, lihat §11 |
| 5 | Load / play | Tiga video portofolio | "Unable to play media" di browser ini; kartu tetap hitam | BELUM | tidak tercatat | Video tidak main |

Terverifikasi: 1 dari 5 baris (r1). BELUM: 4 baris (r2, r3, r4, r5).

## 9. ALUR

1. Load halaman → visual hero hitam dan kosong, lalu fade-in.
2. Scroll sekali → lompat ke anchor #portfolio.
3. Scroll ke bawah → grid portofolio dua kolom, lalu footer.
4. Klik kartu "Logofolio" → halaman Logofolio (https://mateocruztwo.example).
5. Alur tautan "store", "About", "Contact": tidak tercatat di laporan (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA / STAND-IN / KOREKSI

- PARTIAL: tiga kartu video ("Audio visualizer", "Unlock the chinese inbound market", "Audio to video converter") tampil hitam "Unable to play media" di browser observasi — dibangun sebagai placeholder berlabel hitam dengan teks "Unable to play media", bukan artwork/video asli.
- r4 — DUA ARAH (tidak direkonsiliasi): kode situs memakai hover nav `translateX(20px)` 0,5 detik + warna aksen (`div#menu a:hover{transform:translateX(20px)}`, `transition:.5s ease`, `a:hover` memakai warna aksen — nilai di INSPEKSI TERMINAL), sementara observasi browser mencatat "no visible change" pada hover tautan nav "portfolio". Build mengikuti observasi (tanpa perubahan hover).
- Scroll sekali melompat ke anchor #portfolio — dibangun sebagai lompatan ke section portofolio pada scroll pertama.
- Teks di dalam artwork kartu dikutip apa adanya, termasuk angka statistik dan teks Cina + Inggris; teks terpotong ("NEXT W... EPISODE", "ERTURE", "Golden Ga...") tidak dilengkapi.
- Halaman Logofolio dibangun sebagai view terpisah dalam file yang sama.
- Tidak ada banner cookie di halaman yang dikunjungi (tidak ada tombol Accept/Allow yang diklik).

## 12. YANG BELUM PASTI

- Durasi r2, r3, r4, r5: tidak tercatat.
- Artwork asli tiga kartu video ("Audio visualizer", "Unlock the chinese inbound market", "Audio to video converter"): tidak terlihat karena "Unable to play media" — jangan dikarang.
- Tujuan tautan "store", "About", "Contact": tidak tercatat di laporan.
- Isi halaman portofolio selain Logofolio: tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Metode: curl homepage 1× dengan browser user-agent, 29 Nov 2026. Homepage HTTP 200, 14.026 B. CSS eksternal: tidak ada. 1× inline `<style>` 6.457 karakter (sebagian besar CSS Prism code-highlight generik — warna `#905`/`#690`/`#07a` dst. di situ bukan token situs). JS: 5 chunk `_nuxt` (2.498 + 4.018 + 189.720 + 70.349 + 95.912 B).
- Font: `synthese,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,"Open Sans","Helvetica Neue",sans-serif`.
- H1: `font-size:6em` (3,5em ≤765px). Grid `#portfolio` 2 kolom (`1fr 1fr`, gap 30px; 1 kolom mobile).
- Breakpoint: 765px.
- Warna token: `--bg-color:#000`, `--font-color:#efefef`, `--font-secondary-color:#747474`, `--tint-color:#fff`, `--bg-color-seondary:#1c1c1d`, hover accent `#7fffd4`.
- Durasi/easing terukur: `.hero-container{...opacity:1;transition:opacity .6s}`, `.hero-scroll{opacity:0}`; `.fade-enter-active{transition:opacity .5s}`; `.component-fade-enter-active{transition:opacity .4s ease}`; `.slide-fade-enter-active{transition:all .3s ease}`, leave 0,3 detik cubic-bezier(1,.5,.8,1) + `translateY(-20px)`; menu `transition:.5s ease` + hover `translateX(20px)`; `a:hover{color:#7fffd4;transition:.5s}`; `.portfolio-item a{transition:.5s ease}`; `.moving{transition:top .5s ease}` (hover `top:-5px`); `.nuxt-progress{transition:width .1s,opacity .4s}`.
- Video: hero `/_nuxt/videos/landing-cover.c2d121f.mp4` (mobile `<800px`: `landing-cover-mobile.mp4`), `loop autoplay muted playsinline`; 3 video kartu = `thatfix_cover`, `viva-cover`, `vokal_cover` (ketiganya yang "Unable to play media").
- r1 hero fade-in — TERPETAKAN (0,6 detik): inline style `.hero-container{height:100vh;position:relative;opacity:1;transition:opacity .6s}` + chunk `c5c143f.js`: `class:[{"hero-scroll":!e.showHero},"hero-container"]` dengan `updateScroll:function(){window.scrollY>310?this.showHero=!1:this.showHero=!0}`. Jadi opacity hero diatur transisi 0,6 detik. Catatan: mekanisme yang sama juga memudarkan hero saat scroll >310px; Vue fade 0,5 detik adalah transisi halaman, bukan hero.
- r2–r5 BELUM — terminal-only: r2 ganti visual antar kunjungan: tidak ada kode rotasi (0× "hero" di `762721a.js`; komponen slider di `540177e.js` punya default `interval:3e3` = 3000 ms, `speed:500` ms, `autoplay:true` — TAPI 0× "slider" di homepage → komponen library tidak dipakai homepage, meragukan, jangan dipakai sebagai nilai situs); r3 scroll: hero fade-out di atas 310px, 0,6 detik (kode) — soal kartu portfolio memang tidak ada reveal; r4 hover nav: temuan/koreksi — kode bilang `div#menu a:hover{transform:translateX(20px)}` + `transition:.5s ease` dan `a:hover{color:#7fffd4;transition:.5s}`, sementara observasi browser "no visible change" — discrepansi dicatat, keputusan parent (BELUM) tetap berlaku; r5 video: `loop autoplay muted`, tanpa durasi CSS; hover kartu `.moving` lift `top .5s ease`.
