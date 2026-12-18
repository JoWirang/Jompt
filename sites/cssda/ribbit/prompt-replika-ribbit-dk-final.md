# Prompt Final Replika 1:1 — Folio System Craft

- **URL:** https://foliosystemcraft.example
- **JENIS SITUS:** studio motion / agensi animasi
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda (laporan-inspeksi-batch-16.md) + replika-ribbit-dk-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Folio System Craft (https://foliosystemcraft.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA cookie banner sama sekali di kedua halaman — jangan ditambahkan. TIDAK ADA isi strip kolase yang terlihat (6 gambar "pending") — jangan dikarang. TIDAK ADA label kategori untuk pill filter "2" di halaman Projects — jangan ditebak.
5. JANGAN TAMBAH HARGA ATAU TEKS. Kontradiksi tombol "BOOK A MEETING": ada di data halaman kanan atas TAPI TIDAK terlihat di screenshot hero (sudut kanan atas kosong) — catat KEDUA observasi; di build, tombol TIDAK ditampilkan di hero homepage, hanya di halaman Projects (pill hijau) dan footer (pill kuning) sesuai yang terlihat. Jam footer "Local time" adalah jam live (05:52 → 05:53) — nilai di build adalah snapshot saat observasi.
6. JANGAN UBAH MODEL INTERAKSI. Preloader lavender "Howdy" di setiap load; video showreel hero bergerak; kartu proyek memudar masuk dari pucat di halaman Projects; header menciut menjadi pill putih saat scroll ("CONTACT" tertumpuk logo); accordion "Our Services:" 6 tombol SEMUA tertutup (tidak dibuka).
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + halaman Projects. Jangan jadikan satu halaman.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Folio System Craft

- **URL:** https://foliosystemcraft.example
- **JENIS SITUS:** Studio motion / agensi animasi (company profile + portofolio proyek)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-16-cssda (laporan-inspeksi-batch-16.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Folio System Craft
- URL: https://foliosystemcraft.example
- Judul tab: "Folio System Craft"
- Jenis situs: Studio motion / agensi animasi (company profile + portofolio proyek)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://foliosystemcraft.example)
- Halaman kedua: Projects (https://foliosystemcraft.example) — dicapai dari nav "PROJECTS" / link "ALL PROJECTS".
- Halaman lain ("ABOUT", "PROCESS", "CONTACT", halaman proyek individual) TIDAK dibuka saat observasi — isinya BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero lavender pucat, halaman Projects putih, footer cokelat gelap, tombol miring hijau dan kuning, teks hitam.
- Preloader: layar lavender / ungu solid, "Howdy" samar di tengah.
- Hero: lingkaran konsentris oranye dan ungu (terowongan), astronot, satelit, karakter 3D warna-warni (hijau, kuning, pink).
- Header saat scroll: pill putih.
- Kartu "Hi energy": latar hitam penuh teks berulang "SUPERFOODS"; kartu "TOIOMI": hitam dengan huruf biru; kartu "Birdie": interior lengkung putih + burung kuning.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar: serif elegan ("All Projects", "Hi energy", "Birdie").
- Navigasi dan isi: sans-serif polos; "BOOK A MEETING": sans-serif bold.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Preloader di awal setiap load: layar lavender / ungu solid — load pertama tidak ada yang lain terlihat; reload samar-samar "Howdy" di tengah (sekitar 8 detik).
- Header: logo "Folio System Craft" kiri atas (link "Return to homepage"); nav "HOME", "PROJECTS", "ABOUT", "PROCESS", "CONTACT". Saat scroll header menciut menjadi pill putih berisi lingkaran logo, link "PROJECTS ABOUT PROCESS CONTA…" dan lingkaran logo kedua yang menumpuk / memotong "CONTACT".
- Hero: video showreel fullscreen (tombol "Play showreel") di latar lavender pucat.
- Di bawahnya: "Featured project" (heading "Hi energy TOIOMI Birdie" + 3 kartu + "ALL PROJECTS"), "From Idea to Done.", "Our Services:" (6 tombol accordion tertutup + "SEE PROCESS"), strip kolase / gambar lebar di atas footer (gambar masih loading — 6 gambar "pending"), footer cokelat gelap.
- Halaman Projects: H1 "All Projects" + pill filter + 4 kartu proyek yang memudar masuk dari sangat pucat saat load + footer yang sama.
- Thumbnail showreel kecil dengan tombol play menempel di kanan atas dalam tampilan scroll.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://foliosystemcraft.example)
1. Preloader lavender ("Howdy" samar, ~8 detik)
2. Header (logo "Folio System Craft" + "HOME" / "PROJECTS" / "ABOUT" / "PROCESS" / "CONTACT")
3. Hero video showreel fullscreen ("Play showreel" + teks melengkung "Folio System Craft is a")
4. "Featured project" (heading "Hi energy TOIOMI Birdie" + 3 kartu + "ALL PROJECTS")
5. "From Idea to Done."
6. "Our Services:" (6 accordion tertutup + "SEE PROCESS")
7. Strip kolase / gambar lebar di atas footer (6 gambar "pending", hanya 1 bentuk 3D terlihat)
8. Footer cokelat gelap ("We are gone for today." + "Local time" live + "BOOK A MEETING")

### Halaman Projects (https://foliosystemcraft.example)
1. Header (sama; tombol "BOOK A MEETING" pill hijau terlihat jelas kanan atas)
2. H1 "All Projects" + pill filter ("All 4", "Brand video 1", "2", "Animated Identities 1")
3. 4 kartu proyek (memudar masuk dari sangat pucat)
4. Footer cokelat gelap (sama)

## 7. PER SECTION

### 7.1 Preloader (homepage)
- KEDUA load diawali layar lavender / ungu solid — pada load pertama tidak ada yang lain terlihat; pada reload samar-samar terlihat "Howdy" di tengah (preloader, sekitar 8 detik).

### 7.2 Header (homepage)
- Logo, verbatim: "Folio System Craft" (lowercase, titik di atas huruf i berbentuk mata katak / oval) kiri atas, link "Return to homepage".
- Link nav, berurutan, verbatim: "HOME", "PROJECTS", "ABOUT", "PROCESS", "CONTACT".
- Tombol pill hijau miring, verbatim: "BOOK A MEETING" — PENTING KONTRADIKSI (dicatat KEDUA observasi, jangan dipilih salah satu): tombol ini ada di data halaman di kanan atas TAPI di screenshot hero sudut kanan atas KOSONG dan tombol TIDAK terlihat; tombol baru terlihat jelas di halaman Projects (kanan atas, pill hijau) dan di footer (pill kuning).
- Saat scroll, header menciut menjadi pill putih berisi lingkaran logo, link "PROJECTS ABOUT PROCESS CONTA…" dan lingkaran logo kedua yang menumpuk / memotong "CONTACT" — dalam keadaan scroll itu "CONTACT" tidak terbaca penuh.
- Tanpa search, cart, akun, atau ikon bahasa.

### 7.3 Hero (homepage)
- Video showreel fullscreen (tombol "Play showreel") di latar lavender pucat: lingkaran konsentris oranye dan ungu (terowongan), astronot melayang di kiri, satelit kanan atas, dan karakter 3D warna-warni (hijau, kuning, pink) di kiri.
- Teks melengkung di bawah, verbatim: "Folio System Craft is a".
- Data halaman juga mencantumkan kata, verbatim: "Curious", "Fullservice", "Motion", "Agency" dan link "Folio System Craft WHO?".

### 7.4 "Featured project" (homepage)
- Judul, verbatim: "Featured project" — heading, verbatim: "Hi energy TOIOMI Birdie" dengan tiga kartu proyek berdampingan:
  - "Hi energy" (kaleng minuman biru — "Natural Energy Drink", "Hi", "LOW CARB ENERGY", "Blackberry & Lime" — di latar hitam penuh teks berulang "SUPERFOODS")
  - "TOIOMI" (kartu hitam dengan huruf biru "TOIOMI")
  - "Birdie" (interior lengkung putih dengan burung kuning kecil)
- Link / tombol, verbatim: "ALL PROJECTS".

### 7.5 "From Idea to Done." (homepage)
- Judul, verbatim: "From Idea to Done."
- Teks, LENGKAP, verbatim: "We take care of the entire process from idea to finished result with everything that entails from art direction, copywriting, storyboard, music and sound effects."

### 7.6 "Our Services:" (homepage)
- Judul, verbatim: "Our Services:" — enam tombol accordion, semua tampil tertutup (tidak dibuka), masing-masing dengan deskripsi yang terlihat di data halaman, verbatim:
  - "Explainer videos" — "Simplifying the complex with animated stories that stick. Perfect for making "Aha!" moments happen."
  - "Animated identities" — "Bring your brand to life with dynamic logos and visuals that move with personality."
  - "Title sequences" — "Start strong! Eye-catching intros that set the tone for your content."
  - "Advertisements" — "Captivating motion ads that turn heads and drive action, all in style."
  - "SoMe content" — "Scroll-stopping motion content made to wow your social media followers."
  - "Scalable motion systems" — "Flexible animations that grow with you, ensuring consistency across every platform."
- Link, verbatim: "SEE PROCESS".

### 7.7 Strip kolase / gambar lebar (homepage)
- Strip kolase / gambar lebar di atas footer — gambarnya masih loading (6 gambar dilaporkan "pending") saat bagian bawah halaman dicapai; hanya bentuk 3D bergaris kuning-putih yang terlihat di tengah area cokelat yang kosong — jangan karang isi strip ini.

### 7.8 Footer (homepage)
- Footer cokelat gelap, verbatim: "We are gone for today." / "Leave us a message:" / "hello@foliosystemcraft.example" / "+45 81 11 81 86" / "Local time: 05:52 (GMT+1)" (jam yang ditampilkan berubah antar tampilan: 05:52, lalu 05:53 — jam live, catat sebagai jam live bukan nilai statis) / tombol kuning miring "BOOK A MEETING" / "INSTAGRAM" / "LINKEDIN" / "Esromgade 15, 2200 Copenhagen N. Denmark" / "2026 Folio System Craft ApS. All rights reserved." / "Privacy Policy".
- Thumbnail showreel kecil dengan tombol play menempel di kanan atas dalam tampilan scroll.

### 7.9 Halaman Projects (https://foliosystemcraft.example)
- Judul tab: "Projects - Folio System Craft".
- Heading (H1), verbatim: "All Projects".
- Pill filter, verbatim: "All 4", "Brand video 1", satu pill yang hanya menampilkan "2" (label kategorinya hilang / tidak tampil baik di data halaman maupun screenshot — jangan ditebak), "Animated Identities 1".
- Empat kartu proyek, yang memudar masuk dari sangat pucat saat load, verbatim:
  - "Hi energy" — "Brand video" (kaleng biru di latar hitam "SUPERFOODS")
  - "Birdie" — "Brand video" (burung kuning di relung lengkung putih)
  - "Octocube" — "Web animation" (foto hutan dengan logo putih, sebagian di bawah lipatan)
  - "TOIOMI" — "Animated brand assets"
- Footer cokelat yang sama seperti homepage ("We are gone for today.", "hello@foliosystemcraft.example", "+45 81 11 81 86", "Local time: 05:53 (GMT+1)", "BOOK A MEETING", "INSTAGRAM", "LINKEDIN", "Esromgade 15, 2200 Copenhagen N. Denmark", "2026 Folio System Craft ApS. All rights reserved.", "Privacy Policy").

## 8. KOMPONEN & INTERAKSI

- Header menciut menjadi pill putih saat scroll (link "CONTACT" tertumpuk / terpotong oleh lingkaran logo).
- Preloader lavender "Howdy" di setiap load.
- Video showreel hero bergerak (adegan astronot / terowongan); tombol "Play showreel".
- Kartu proyek memudar masuk dari pucat di halaman Projects.
- Tombol "BOOK A MEETING" (pill hijau di header halaman Projects; pill kuning di footer; TIDAK terlihat di screenshot hero homepage — lihat §7.2).
- Accordion "Our Services:" (6 tombol, semua tertutup — tidak dibuka).
- Link "ALL PROJECTS" / "SEE PROCESS" / "Folio System Craft WHO?".
- Thumbnail showreel kecil + tombol play menempel kanan atas dalam tampilan scroll.
- Jam footer "Local time" adalah jam live (berubah 05:52 → 05:53 antar tampilan).
- Tidak ada cookie banner sama sekali di kedua halaman.
- Tidak ada form yang diisi.
- Tidak ada pembelian yang dilakukan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Preloader lavender "Howdy" samar di tengah (~8 detik, diukur) | Load — homepage | Terverifikasi | tidak tercatat |
| 2 | Video showreel hero bergerak (adegan astronot / terowongan) | Load — hero homepage | Terverifikasi | tidak tercatat |
| 3 | Kartu proyek memudar masuk dari sangat pucat saat load | Load — halaman Projects | Terverifikasi | 1000ms ease-in-out (.fade.in; + delay variabel) |
| 4 | Header menciut menjadi pill putih saat scroll ("CONTACT" tertumpuk logo) | Scroll — header | Terverifikasi | 400ms (menciut; max-width, --expo) / 1 detik (mengembang) |
| 5 | Accordion "Our Services:" terbuka (6 tombol) | Klik — "Our Services:" | BELUM TERAMATI | tidak tercatat |
| 6 | Tombol "BOOK A MEETING" diklik / alur booking | Klik — header / footer | BELUM TERAMATI | tidak tercatat |
| 7 | Strip kolase / gambar lebar di atas footer termuat penuh | Scroll — atas footer homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Buka homepage → preloader lavender ("Howdy" samar, ~8 detik) → header ("Folio System Craft" + nav) → hero video showreel ("Play showreel" + "Folio System Craft is a") → "Featured project" ("Hi energy TOIOMI Birdie" + 3 kartu + "ALL PROJECTS") → "From Idea to Done." → "Our Services:" (6 accordion tertutup + "SEE PROCESS") → strip kolase (6 gambar "pending", hanya 1 bentuk 3D terlihat) → footer cokelat gelap ("We are gone for today." + "Local time" live + "BOOK A MEETING").
2. Buka halaman Projects → header (tombol "BOOK A MEETING" pill hijau terlihat jelas) → H1 "All Projects" + pill filter ("All 4", "Brand video 1", "2", "Animated Identities 1") → 4 kartu proyek (memudar masuk dari pucat) → footer cokelat gelap (sama).
3. Alur accordion "Our Services:", "BOOK A MEETING", "ALL PROJECTS" / "SEE PROCESS" / "Folio System Craft WHO?", filter Projects, thumbnail showreel: BELUM TERAMATI (tidak diklik / tidak dibuka).
   - CATATAN: tombol header "BOOK A MEETING" tidak terlihat di screenshot hero (hanya di data halaman); di pill header saat scroll, "CONTACT" tertumpuk dan terpotong oleh lingkaran logo; strip kolase di atas footer masih loading (6 gambar pending); di halaman Projects, satu pill filter hanya menampilkan angka "2" tanpa nama kategori, dan kartu "Octocube" sebagian di bawah lipatan.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA cookie banner sama sekali di kedua halaman.
- TIDAK ADA tombol "BOOK A MEETING" yang terlihat di screenshot hero homepage (hanya ada di data halaman) — jangan dipaksakan tampil di hero.
- TIDAK ADA isi strip kolase yang terlihat (6 gambar "pending") — jangan dikarang.
- TIDAK ADA label kategori untuk pill filter "2" di halaman Projects — jangan ditebak.
- Tidak ada form yang diisi.
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.

## 12. YANG BELUM PASTI

- Visibilitas tombol header "BOOK A MEETING" di hero homepage: ada di data halaman, TIDAK terlihat di screenshot hero — kedua observasi dicatat, tidak diselesaikan.
- Isi strip kolase di atas footer: 6 gambar masih loading ("pending"), hanya 1 bentuk 3D bergaris kuning-putih terlihat — jangan dikarang.
- Label kategori pill filter "2" di halaman Projects: hilang / tidak tampil di data maupun screenshot — jangan ditebak.
- Kartu "Octocube" sebagian di bawah lipatan — isi lengkapnya tidak terlihat.
- Isi halaman "ABOUT", "PROCESS", "CONTACT", halaman proyek individual: BELUM TERAMATI (tidak dibuka).
- Alur accordion, "BOOK A MEETING", "ALL PROJECTS" / "SEE PROCESS" / "Folio System Craft WHO?", filter Projects, thumbnail showreel: BELUM TERAMATI (tidak diklik).
- Jam footer "Local time" adalah jam live (05:52 → 05:53) — nilai di build adalah snapshot saat observasi.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing animasi: kartu proyek (1000ms) dan header pill (400ms/1 detik) terukur dari inspeksi terminal (lihat §8A baris 3–4); sisanya tidak tercatat (hanya waktu preloader ~8 detik yang diukur — ditulis di teks seksi, bukan sebagai durasi di §8A).


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foliosystemcraft.example — dicek terminal 27 Nov 2026, homepage 31.884 byte, CSS 1 file, total 103.884 karakter (`Assets/Css/global.css?v=23_1a`).
- Font: 'FKGroteskNeue', 'FKTEcho'.
- Warna token: tidak ada token `--ds-...`; hex tersering: #FFF (30×), #A9A9A9, #B9AAA3, #000, #D9D9D9.
- Elemen utama: tidak ada inline `style="...transition..."`; tidak ada H1 di HTML mentah; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: `.fade.in { opacity 1s ease-in-out var(--delay) }` (class `fade` dipakai 26× di homepage; `.fade.fast.in { opacity .4s ease-out }`) → kartu proyek memudar masuk = **1000ms ease-in-out (+ delay variabel)** (dipakai §8A baris 3). Header: `header .menu nav { max-width 1s var(--expo) }` dan `header .menu.collapsed:not(.open) nav { max-width .4s var(--expo) }` → header menciut jadi pill = **400ms (menciut) / 1 detik (mengembang)**, `--expo: cubic-bezier(0.16, 1, 0.3, 1)` (dipakai §8A baris 4). Lainnya: `.zoom.in img { transform 1.5s var(--quart), opacity .4s ease-out }`; `--quart: cubic-bezier(0.165, 0.84, 0.44, 1)`. Tidak ada `@keyframes`.
- Layout & mobile: tidak ada breakpoint min-width di CSS; radius tersering 8px (21×), 12px (14×), 6px (11×); font-size tersering 1.2rem/1.0rem.
- Yang BELUM TERAMATI: durasi preloader lavender "Howdy" ~8 detik (diukur visual; tidak ada aturan preloader di CSS); durasi accordion "Our Services:" dan alur "BOOK A MEETING".

# INSTRUKSI BUILD

Bangun situs HANYA dari spesifikasi di atas, sebagai HTML + CSS + JS dalam satu file (index.html). Homepage + halaman Projects sebagai view terpisah dengan navigasi yang berfungsi (nav "PROJECTS" / link "ALL PROJECTS" membuka view Projects). Homepage: preloader lavender ("Howdy" samar), header (logo "Folio System Craft" + nav "HOME" / "PROJECTS" / "ABOUT" / "PROCESS" / "CONTACT" — TANPA tombol "BOOK A MEETING" di hero, sesuai screenshot; header menciut menjadi pill putih saat scroll dengan "CONTACT" tertumpuk lingkaran logo), hero video showreel fullscreen (blok placeholder lingkaran konsentris oranye dan ungu + astronot + satelit + karakter 3D + tombol "Play showreel" + teks melengkung "Folio System Craft is a" + kata "Curious", "Fullservice", "Motion", "Agency" + link "Folio System Craft WHO?"), "Featured project" (heading "Hi energy TOIOMI Birdie" + 3 kartu + "ALL PROJECTS"), "From Idea to Done." (teks LENGKAP), "Our Services:" (6 tombol accordion SEMUA tertutup + deskripsi dari data halaman + "SEE PROCESS"), strip kolase lebar di atas footer (blok placeholder cokelat kosong + 1 bentuk 3D bergaris kuning-putih di tengah — isi 6 gambar "pending", jangan dikarang), footer cokelat gelap ("We are gone for today." / "Leave us a message:" / "hello@foliosystemcraft.example" / "+45 81 11 81 86" / "Local time: 05:52 (GMT+1)" snapshot + tombol kuning miring "BOOK A MEETING" / "INSTAGRAM" / "LINKEDIN" / "Esromgade 15, 2200 Copenhagen N. Denmark" / "2026 Folio System Craft ApS. All rights reserved." / "Privacy Policy" + thumbnail showreel kecil + tombol play menempel kanan atas dalam tampilan scroll). Halaman Projects: header (tombol "BOOK A MEETING" pill hijau terlihat jelas kanan atas), H1 "All Projects", pill filter ("All 4", "Brand video 1", "2" TANPA label kategori, "Animated Identities 1"), 4 kartu proyek ("Hi energy" — "Brand video"; "Birdie" — "Brand video"; "Octocube" — "Web animation", sebagian di bawah lipatan; "TOIOMI" — "Animated brand assets") yang memudar masuk dari sangat pucat saat load, footer yang sama ("Local time: 05:53 (GMT+1)" snapshot). Foto/gambar berhak cipta diganti blok placeholder berwarna deskriptif dan dicatat sebagai perbedaan di laporan verifikasi. Warna di build memakai nama warna CSS deskriptif (bukan kode hex karangan) dan font memakai keluarga generik (serif / sans-serif). Durasi transisi di build adalah nilai placeholder karena tidak tercatat di observasi — catat di laporan verifikasi.

# BATASAN YANG JUJUR

- Tombol header "BOOK A MEETING" ada di data halaman tapi TIDAK terlihat di screenshot hero homepage — kedua observasi dicatat; build tidak menampilkannya di hero, hanya di halaman Projects dan footer sesuai yang terlihat.
- Isi strip kolase di atas footer: 6 gambar masih loading ("pending"), hanya 1 bentuk 3D bergaris kuning-putih terlihat — build tidak mengarang isinya.
- Label kategori pill filter "2" di halaman Projects hilang / tidak tampil di data maupun screenshot — build tidak menebaknya.
- Kartu "Octocube" sebagian di bawah lipatan — isi lengkapnya tidak terlihat.
- Isi halaman "ABOUT", "PROCESS", "CONTACT", halaman proyek individual tidak dibuka — build tidak menebaknya.
- Alur accordion, "BOOK A MEETING", "ALL PROJECTS" / "SEE PROCESS" / "Folio System Craft WHO?", filter Projects, thumbnail showreel tidak diklik — build tidak menebaknya.
- Jam footer "Local time" adalah jam live — nilai di build adalah snapshot saat observasi.
- Foto/gambar berhak cipta tidak disalin mentah — replika ini untuk belajar.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
