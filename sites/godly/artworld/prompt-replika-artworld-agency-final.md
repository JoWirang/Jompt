# Prompt Replika 1:1 — Julian Weber North — https://julianwebernorth.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Julian Weber North — https://julianwebernorth.example

Gabungan No. 346 (DPS batch 30, Godly). Diobservasi live 27 Nov 2026 (16:22–16:40 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada nama artis (Marc Hibbert dan The Masons), satu halaman kedua dibuka (Marc Hibbert). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Julian Weber North
- URL: https://julianwebernorth.example
- Jenis: situs agency manajemen artis (artist management agency), satu homepage + halaman artis.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; nama artis dalam huruf serif hitam besar, bergantian tegak dan miring.
- Wordmark "Julian Weber North" di bawah dalam huruf sans-serif hitam tebal raksasa, membentang selebar halaman, sebagian terpotong di tepi bawah.
- "Info" di kanan bawah dalam huruf serif miring hitam kecil.
- Saat hover nama artis: latar halaman berubah cokelat gelap, nama artis lain meredup jadi abu-abu, nama yang di-hover berubah putih dan miring; gambar preview portrait muncul di tengah halaman.
- Overlay "Info": latar hitam layar penuh, teks putih; "Julian Weber North" dalam sans-serif tebal, sisanya dalam serif miring besar.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header, menu, atau footer konvensional di homepage.
- Kiri atas: daftar vertikal nama artis; tiap nama artis adalah tautan (contoh Marc Hibbert ke https://julianwebernorth.example).
- Kanan bawah: "Info" — kontrol yang bisa diklik dan membuka overlay layar penuh.
- Tidak ada menu, search, atau tombol lain yang terlihat.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah daftar nama artis di atas dan wordmark "Julian Weber North" raksasa di bawah.

## 5. Isi homepage

- Daftar nama artis, berurutan: "Marc Hibbert", "The Masons", "Gergana Dineva", "Yannis Davy Guibinga", "Zed Nelson", "Sam Airey", "Sarah Hopp", "Cihan Kucukler", "Lasse Gilling", "Saba Latifi", "Ben Toms", "Thomas Rousset", "Michael Cullen", "Daniel Regan", "Mattia Parodi".
- Nama-nama tampil bergantian tegak dan miring.
- Di bawah daftar: wordmark "Julian Weber North" membentang selebar halaman, sebagian terpotong di tepi bawah screenshot.
- Kanan bawah: "Info".
- Scroll ke bawah dan ke atas tidak menghasilkan gerakan terlihat — homepage adalah satu viewport.
- Hover nama artis (di-hover 2×, Marc Hibbert dan The Masons): gambar preview portrait di tengah muncul di atas halaman, latar halaman berubah cokelat gelap, nama artis lain meredup jadi abu-abu, dan nama yang di-hover berubah putih dan miring. Apakah preview fade-in atau muncul seketika tidak terukur dari stills.
- Foto preview saat hover Marc Hibbert: portrait wanita berjaket kulit cokelat dengan latar cokelat.
- Overlay Info (dibuka dengan mengklik "Info"): latar hitam layar penuh, teks putih, dengan "Close" miring kecil di kanan bawah. Teks verbatim: "Julian Weber North is an Artist Management Agency, launched in 2017 we develop, promote and counsel creators of exceptional ability to partner with the world's leading creative clients." — "Julian Weber North" dalam sans-serif tebal, sisanya dalam serif miring besar. Lalu "Instagram", lalu kantor-kantor: "NYC", "98 4th Street, Ste 214", "Brooklyn, NY 11231", "+1 212 520 7864", "hello@julianwebernorth.example"; "LDN", "Unit 10 Suna House, 65", "Rivington Street, EC2A 3QQ", "+44 020 7916 7326", "hello@julianwebernorth.example"; "PARIS", "14 rue Notre-Dame de Nazareth", "75003 Paris, France", "+33 6 44 13 69 41", "hello@julianwebernorth.example". Tim, tiap nama diikuti peran dan tautan "Email" miring: NYC — "Meghan Fitzgerald-Brown", "Founder –"; "Kelly Penford", "Founder –"; "Alejandro Cabezut", "Casting Director –"; "Shawni Ingersoll", "Senior Agent, New York –"; "Andiyah Patrick", "Senior Producer, New York –". LDN — "Rose Clayton", "Director, London –"; "Kit Pak-Poy", "Director of Production –"; "Joseph Bernard", "Art Director –"; "Ollie Skinner", "Junior Agent, London –". PARIS — "Anna Strause", "Head of Strategy & Operations –"; "Ruby Kiwinda", "Agent –".

## 6. Footer

- Tidak ada footer yang terlihat di homepage.

## 7. Halaman kedua — Marc Hibbert (https://julianwebernorth.example)

- Halaman putih, kolom kiri berisi teks, foto portrait kanan atas, galeri karya di bawah lipatan.
- Kiri atas: "Back" miring. Heading: "Marc Hibbert", subheading "PHOTOGRAPHER / DIRECTOR".
- Bio verbatim (seperti ditampilkan di teks halaman; baris terpotong oleh tool browser, tidak dilengkapi di sini): "Photographer Marc Hibbert has finely honed his craft for over a decade, capturing the essence of hum[an]…", "With a contemporary perspective deeply rooted in authentic photography, Marc directs his lens toward[s]…", "Adept in both film and digital mediums, he seamlessly integrates these genres, adding a distinctive…", "At the heart of Marc's visual language lies his meticulous process and thorough preparation, integra[ting]…", "Marc's contributions extend to prestigious publications such as Italian and British Vogue, Re-Editio[n]…".
- Lalu "CONTACT", tautan "Instagram", "Website", "Contact Agents", "Download Selects" (dengan ikon download).
- Galeri, masing-masing tautan dengan grup bernomor: galeri pertama "1 / 7 … 7 / 7" (judul tidak tampil); "PRESENT SPACE | FEAR OF GOD", "1 / 9 … 9 / 9"; "T-MAGAZINE", "1 / 5 … 5 / 5"; "PRESENT SPACE", "1 / 6 … 6 / 6"; "MARINA RAPHAEL", "1 / 10 … 10 / 10".
- "Info" juga ada di kanan bawah halaman ini.
- Scroll ke bawah di halaman ini dengan tool browser tidak menggerakkan viewport di sesi ini, meski galeri tercantum di halaman di bawah lipatan — dicatat seperti teramati, bukan sebagai cacat halaman.
- Foto: kanan atas, portrait seseorang berkaos biru pucat dan jeans dengan latar merah-putih.

## 8. Animasi

- Load (kedua load): tidak ada fade, slide, atau gerakan lain yang tertangkap; halaman tampil sudah lengkap di screenshot pertama tiap load.
- Hover nama artis: perubahan keadaan/animasi nyata — gambar preview portrait di tengah muncul di atas halaman, latar halaman berubah cokelat gelap, nama artis lain meredup jadi abu-abu, dan nama yang di-hover berubah putih dan miring. Apakah preview fade-in atau muncul seketika tidak terukur dari stills.
- Klik nama artis: di sesi ini klik diterapkan tapi halaman tidak bernavigasi; halaman artis dicapai lewat navigasi langsung ke URL-nya. Ini dicatat sebagai perilaku teramati, bukan sebagai tautan rusak.
- Klik "Info": overlay hitam layar penuh muncul di screenshot berikutnya; tidak ada slide atau fade yang tertangkap.
- Scroll: tidak ada gerakan dan tidak ada animasi scroll di homepage (satu viewport). Tidak ada skeleton loading, loop, atau micro-animasi yang teramati.
- Durasi hover dari inspeksi terminal: opacity/color 0.5s ease, preview transform 0.3s cubic-bezier(0.77, 0, 0.18, 1) (lihat section INSPEKSI TERMINAL pada prompt.md) — nilai ini jelas milik animasi hover yang terlihat di browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hover nama artis: gambar preview portrait muncul di tengah halaman, latar halaman berubah cokelat gelap, nama artis lain meredup jadi abu-abu, nama yang di-hover berubah putih dan miring | Hover, nama artis di daftar homepage | Terverifikasi | 0.5s ease (opacity/color); preview transform 0.3s cubic-bezier(0.77, 0, 0.18, 1) |
| 2 | Klik "Info": overlay hitam layar penuh muncul | Klik, kontrol "Info" kanan bawah | BELUM TERAMATI (overlay muncul di screenshot berikutnya; tidak ada slide atau fade yang tertangkap) | tidak tercatat |
| 3 | Load: halaman tampil sudah lengkap di screenshot pertama | Load, homepage | BELUM TERAMATI (tidak ada fade, slide, atau gerakan lain yang tertangkap) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: daftar nama artis — hover nama (preview portrait + latar cokelat gelap + nama lain meredup) — klik "Info" (overlay hitam layar penuh, "Close" menutupnya) — klik nama artis (di sesi ini tidak bernavigasi; halaman artis dicapai lewat navigasi langsung ke URL-nya). Halaman artis: "Back" kembali ke homepage; "Info" di kanan bawah membuka overlay yang sama.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS preloader/introLoader/slide daftar artis (hide 0.8s delay 2.8s, intro 0.5s delay 0s/2s, slide daftar 0.5s delay 2s, player-wave 2s, rotate-device-fade-in 0.6s) hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan load apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.
- Foto preview portrait saat hover dan foto portrait halaman artis diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Judul galeri pertama halaman artis tidak tampil ("1 / 7 … 7 / 7") — BELUM TERAMATI, jangan dikarang.
- Penugasan tegak/miring tiap nama artis tidak terekam satu per satu di laporan — build menampilkan nama bergantian tegak dan miring mulai dari tegak.
- Klik nama artis tidak bernavigasi di sesi observasi — dicatat sebagai perilaku teramati, bukan tautan rusak; di build, klik "Marc Hibbert" menampilkan tampilan halaman artis, nama lain adalah tautan data-dead.
- Scroll halaman artis tidak menggerakkan viewport di sesi observasi — dicatat seperti teramati, bukan sebagai cacat halaman.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS preloader/intro/slide (lihat section INSPEKSI TERMINAL pada prompt.md): `.preloader` hide 0.8s delay 2.8s; `#introLoader.play-animation` 0.8s + 0.5s, delay 0s + 2s, cubic-bezier(0.9, 0, 0.1, 1); `.first-session .home-artists` slide 0.5s delay 2s; `.player-wave.playing` 2s infinite linear; `rotate-device-fade-in` 0.6s ease-in forwards. Browser tidak melihat gerakan load apa pun — nilai ini tidak direplika sebagai animasi di build.
- Judul galeri pertama halaman Marc Hibbert tidak tampil di laporan — hanya "1 / 7 … 7 / 7" yang terekam.
- Klik nama artis tidak bernavigasi di sesi observasi (halaman artis dicapai lewat navigasi langsung ke URL-nya).
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://julianwebernorth.example — dicek terminal 27 Nov 2026, homepage 42.416 byte, CSS 9 file (8 lokal + 1 CDN), total 151.339 karakter. Blok `<style>` inline: 2 (1 kosong, 1 hanya 55 karakter, tanpa nilai animasi). Inline `style="...transition..."`: tidak ada.
- File CSS: index.css 19.189, default.css 31.541, home.css 9.835, artist.css 16.139, about.css 4.486, overview.css 5.418, portfolio-select.css 1.830, video.css 44.877 (library video.js), swiper.css 18.065 (library Swiper CDN).
- Font: **Cardinal Fruit** (+ Italic) = `--head-serif`; **Cardinal Classic** (+ Italic) juga terdaftar; **Graphik Light** = `--sans`; **Graphik Extralight** = `--sans-extralight`. File font di `../fonts/` (woff2/woff/ttf, nama file hash). H1 `class="logo"` berisi gambar (logo.svg desktop + symbol.svg mobile, alt "Logo") — bukan teks.
- Warna token: `#fff` 32×, `#73859f` 13×, `#000` 11×, `#2b333f` 7×, `rgba(43,51,63,.7)` 6×, `rgba(0,0,0,.5)` 5×.
- Ukuran teks (variabel, berubah per breakpoint): --small-font 12px/14px; --content-font 14px/17px/18px; --body-font 20px/23px/24px; --title-font 28px/38px.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Transisi terbanyak | 500ms ×49 (opacity/color), 800ms ×21, 300ms ×18 |
| `.artist-name` (nama artis, hover) | opacity 0.5s ease, color 0.5s ease |
| Preview hover (`.artist-cover img.hovered`) | transform 0.3s cubic-bezier(0.77, 0, 0.18, 1) |
| Kontainer preview (opacity) | 0.5s cubic-bezier(0.77, 0, 0.18, 1) |
| `.preloader` (hide) | duration 0.8s, delay 2.8s |
| `#introLoader.play-animation` (move + intro) | duration 0.8s + 0.5s, delay 0s + 2s, cubic-bezier(0.9, 0, 0.1, 1), forwards |
| `.first-session .home-artists` (slide, translateY(-100%)→0) | duration 0.5s, delay 2s, backwards, cubic-bezier(0.9, 0, 0.1, 1) |
| `.player-wave.playing` (circle, scale 0.5) | 2s infinite linear |
| `rotate-device-fade-in` | 0.6s ease-in forwards |
| Easing tema tersering | cubic-bezier(0.77, 0, 0.18, 1) ×18; cubic-bezier(1, 0, 0.47, 1.01) ×18 (transform 0.8s); cubic-bezier(0.65, 0.05, 0.36, 1) ×13; cubic-bezier(0.9, 0, 0.1, 1) ×4 |
| Library (terpisah, bukan nilai tema) | video.js: vjs-spinner-spin 1.1s cubic-bezier(.6,.2,0,.8) infinite, vjs-spinner-show 0s linear .3s forwards; Swiper: swiper-preloader-spin 1s linear infinite |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: breakpoint min-width 769px/2100px, max-width 768px/1280px/1440px. Grid: 1fr, 1fr 1fr, repeat(auto-fit, minmax(150px, 1fr)). Radius: 50% ×3, 2px ×3. Container max-width 1280px/1440px (dari media query).
- Yang BELUM TERAMATI: durasi 69s dan 6s yang sempat muncul di hitungan kasar ternyata artefak regex (tidak ada kemunculan literal di CSS) — bukan durasi animasi. Browser TIDAK melihat animasi load (preloader/intro/slide) — halaman tampil sudah lengkap di screenshot pertama; nilai CSS di atas tetap dicatat, tapi status §8A diputuskan dari pengamatan browser: yang jelas cocok hanya hover preview (0.5s); preloader/intro/slide tetap BELUM TERAMATI di browser.
