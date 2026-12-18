# Spesifikasi Replika 1:1 — Henrik Solberg

- **URL:** https://henriksolberg.example
- **JENIS SITUS:** Portfolio (front-end developer, UI/UX designer & 3D web developer)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:45–08:47 +03 (overlay mentok, tidak lolos) dan Env 2 08:49–09:09 +03 (19 menit, 5 load — overlay flaky, homepage penuh terobservasi visual pada load yang lolos)
- **Sumber:** laporan inspeksi DPS batch 02 (laporan-inspeksi-batch-02-dps.md) — bagian No. 210 + suplemen Env 2
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Henrik Solberg
- URL: https://henriksolberg.example
- Jenis situs: Portfolio (front-end developer, UI/UX designer & 3D web developer)
- Tanggal observasi: 27 Nov 2026 (Env 1 + Env 2)
- Judul tab homepage: "Henrik Solberg | Front-End Developer, UI/UX Designer & 3D Web Developer"
- Judul tab halaman kedua: tidak ada halaman kedua terpisah — artikel journal terbuka sebagai overlay di alamat yang sama (https://henriksolberg.example); link "WORK" adalah anchor dalam halaman (#work), bukan halaman terpisah.

## 2. PETA SITUS

- Satu halaman utama (homepage) dengan banyak section yang digerakkan scroll (scroll sangat pinned — beberapa langkah scroll memajukan satu animasi pinned, bukan pindah ke section baru).
- Link "WORK" adalah anchor dalam halaman (#work), bukan halaman terpisah.
- Artikel journal "Motion Beyond Animation" terbuka sebagai overlay penuh layar di alamat yang sama (https://henriksolberg.example), ditutup dengan X kiri atas.
- Tautan navigasi "ABOUT", "SERVICES", "BLOG", "CONTACT US", "CLIPSTREAM", "SNAPGRAM", "SHOWREEL": tujuan tidak tercatat rinci di laporan selain sebagai anchor/lompatan ke section — "W O R K" dan "CONTACT US" melompat ke section tersebut saat diklik; sisanya BELUM TERAMATI.
- Overlay aktivasi: perilaku FLAKY (tidak stabil) — lihat §7.1 dan §12. Pada load yang lolos, overlay hilang sendiri dan homepage terlihat penuh; pada load yang mentok, overlay tetap di "000" meski diklik berulang.
- Tidak ada cookie banner / tombol cookie yang terlihat di load mana pun.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar utama: hitam.
- Teks: merah terang, putih, dan abu pucat.
- Foto: bernuansa merah (red-tinted).
- Overlay aktivasi: merah bertekstur, angka hitam tulisan tangan raksasa.
- Section statistik: latar merah bertekstur, angka tulisan tangan hitam, teks tebal hitam.
- Section "THIS WILL FEEL DIFFERENT": sans-serif tebal merah di atas hitam, kata "FEEL" dalam script merah besar, grafik seperti api merah.
- Services: script merah besar, foto kolase bernuansa merah, garis grid geometris merah, grafik merah berduri.
- Awards: terrain 3D merah low-poly; kartu award merah, biru pucat, dan ungu.
- Work "05 FINANCE": visual hijau terang (lime-green) pada foto ponsel — kontras dengan palet merah/hitam situs.
- Story: gambar falling-men bernuansa merah, televisi kecil tua dengan static.
- Ending: karangan bunga thorn merah, kata "ENDING." dalam script merah.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Heading kebanyakan kapital sans-serif tebal putih atau merah.
- Kata kunci dalam gaya script / tulisan tangan merah besar (mis. "FEEL", "ENDING.", kata-kata services "UI-UX" / "3D WEB" / "LEGACY").
- Counter aktivasi dan statistik: gaya tulisan tangan hitam di atas merah.
- Navigasi: kapital kecil putih berjarak (spasi antar huruf) — tampil sebagai "H O M E", "A B O U T", dst. (lihat §12 untuk kontradiksi dengan page text).
- Tanda tangan artikel: "Henrik Solberg" dalam script putih.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Overlay aktivasi penuh layar (merah bertekstur) menutupi homepage saat load; setelah lolos, homepage hitam tampil.
- Header: logo putih berduri seperti thorn di kiri atas; navigasi menempel di kanan atas dengan kapital kecil putih berjarak; lencana vertikal merah "W. Site of the Day" di tepi kanan pada beberapa tampilan.
- Hero: wajah pria di tengah di atas cahaya radial merah, grafik putih berduri menutupi mata, huruf putih raksasa melintasi layar; teks kiri dan teks kanan di kedua sisi.
- Strip berulang di bawah: "TENSION x IMMERSION x IMPACT x" (ditampilkan dengan pemisah "+" pada beberapa tampilan).
- Section berurutan: hero → marquee "IT WAS ALWAYS GOING TO BE THIS WAY." → "THIS WILL FEEL DIFFERENT" → statistik → kalimat transisi → services → story → lorem ipsum → work/gallery → process → visual journal → awards → ending → kontak (hanya page text, §12).
- Scroll sangat pinned: beberapa langkah scroll memajukan satu animasi pinned daripada pindah ke section baru; pada satu titik scroll bawah berulang tidak bergerak melewati interstitial "IT WAS ALWAYS GOING TO BE THIS WAY."; memakai link navigasi "W O R K" dan "CONTACT US" melompat ke section tersebut.
- Artikel journal terbuka sebagai overlay penuh layar di atas homepage.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://henriksolberg.example)
1. Overlay aktivasi (merah bertekstur, counter tulisan tangan hitam "000" → "100")
2. Header (logo thorn / navigasi berjarak / lencana "W. Site of the Day")
3. Hero — wajah pria, cahaya radial merah, huruf putih raksasa, teks kiri + kanan
4. Strip "TENSION x IMMERSION x IMPACT x" (berulang di bawah)
5. Marquee "IT WAS ALWAYS GOING TO BE THIS WAY."
6. "THIS WILL FEEL DIFFERENT" + grafik api
7. Statistik (10+ / 25+ / 6+) di atas latar merah bertekstur
8. Kalimat transisi "Design attracts attention. Development brings it to life. ..."
9. Services — bersiklus "UI-UX" / "3D WEB" / "LEGACY" + daftar skill
10. Story — "The fall was always part of the path. ..." + falling-men + televisi static
11. Blok "lorem ipsum" (kalimat pertama masuk build; kalimat kedua hanya §12)
12. Work / Gallery — "Gallery", "CONTRIBUTION", "VIEW", "01", item "05 FINANCE"
13. Process — intro + 4 langkah (Discovery, Creative Direction, Digital Craftsmanship, Launch & Evolution) di kedua sisi beam merah vertikal
14. Visual Journal — 3 kartu
15. Awards — "AWARDS & RECOGNIZATIONS" + 3 kartu bersiklus di atas terrain 3D merah
16. Ending — "EVERY GREAT STORY NEEDS A POWERFUL ENDING." + wreath "LET'S BE CREATIVE"
17. Kontak — hanya dari page text (§12), tidak masuk build

### Article overlay (alamat sama, https://henriksolberg.example)
1. Overlay artikel penuh layar (dibuka dari kartu "Motion Beyond Animation")
2. "June 12, 2026" + "Designing Through Motion" + paragraf artikel + tanda tangan "Henrik Solberg"
3. Ditutup dengan X kiri atas, kembali ke section journal

## 7. PER SECTION

### 7.1 Overlay aktivasi

- Layar penuh merah bertekstur; angka hitam tulisan tangan raksasa di tengah ("000" → "100" saat menghitung); di tengah bawah, huruf kapital kecil hitam sans-serif, terbelah dua baris: "CLICK ANYWHERE TO ACTIVATE THE EXPERIENCE".
- Perilaku yang teramati (FLAKY — dicatat apa adanya, lihat §12):
  - Env 1 load 1: counter naik "000" → "002" → "019" selama sekitar tiga menit percobaan klik.
  - Env 1 load 2: counter tetap "000" selama tunggu 20 detik dan tiga klik pada "000".
  - Env 2 load 1: overlay menunjukkan "099", lalu hilang sendiri tanpa klik; homepage terlihat.
  - Env 2 load 2 dan 3: tampilan yang dikembalikan sudah menunjukkan homepage; tidak ada overlay terlihat.
  - Env 2 load 4: overlay terlihat lagi ("091" di screenshot, "010" di page text pada momen berbeda — bukan nilai simultan); upaya klik gagal karena overlay sudah hilang saat klik ditempatkan.
  - Env 2 load 5 (uji klik yang menentukan): overlay tertangkap tepat di "000"; enam klik (pada "000", area merah kiri atas, teks bawah, area merah kanan atas, lalu dua klik lagi) + tunggu 60 detik — tidak ada perubahan; counter tetap "000", overlay tetap penuh layar.
  - Kesimpulan observasi: klik tidak pernah memajukan counter atau menghilangkan overlay pada load mana pun di mana klik benar-benar sampai ke overlay; overlay kadang hilang sendiri, kadang mentok di "000".
- Build memakai perilaku load yang lolos (counter 000 → 100 lalu overlay pergi dan hero terungkap, dipercepat wajar); perilaku mentok TIDAK dibuat di build — hanya didokumentasikan di sini dan di laporan beda.

### 7.2 Header / navigasi

- Logo putih berduri seperti thorn di kiri atas.
- Navigasi menempel di kanan atas, kapital kecil putih berjarak (tampilan visual): "H O M E", "A B O U T", "S E R V I C E S", "W O R K", "B L O G", "C O N T A C T U S", "C L I P S T R E A M", "S N A P G R A M", "S H O W R E E L".
- Lencana vertikal merah "W. Site of the Day" di tepi kanan pada beberapa tampilan.
- Klik "W O R K" melompat ke section work; klik "CONTACT US" melompat ke section kontak (lompatan, bukan animasi — lihat §8A).
- Hover 2× pada link "W O R K": tidak ada perubahan warna atau layout terlihat — BELUM TERAMATI (lihat §8A).

### 7.3 Hero

- Wajah pria di tengah di atas cahaya radial merah, grafik putih berduri menutupi mata, huruf putih raksasa melintasi layar.
- Teks kiri: "I create digital experiences that aren't just seen they're felt. From the first impression to the smallest interaction, I focus on making every experience clear, immersive, and memorable."
- Teks kanan: "VISUAL STORYTELLER", "UI/UX DESIGNER", "3D WEB DEVELOPER".
- Kata hero dari page text (Env 1): "TENSION", "IMMERSION", "IMPACT".
- Strip berulang di bawah (terlihat visual, Env 2): "TENSION x IMMERSION x IMPACT x" (ditampilkan dengan pemisah "+" pada beberapa tampilan — dicatat kedua bentuk pemisah, tidak didamaikan).
- Hero introduction: huruf dan gambar fade dan menajam masuk, sebagian blur dan terpotong di awal (lihat §8A).

### 7.4 Marquee — "IT WAS ALWAYS GOING TO BE THIS WAY."

- Heading raksasa berulang: "IT WAS ALWAYS GOING TO BE THIS WAY."
- Diulang empat kali di halaman (page text, Env 1).
- Bergerak horizontal melintasi layar, berubah posisi dan terpotong antar tampilan (lihat §8A).
- Pada satu titik scroll bawah berulang tidak bergerak melewati interstitial ini; memakai link navigasi melompat melewatinya.

### 7.5 "THIS WILL FEEL DIFFERENT"

- Heading: "THIS WILL FEEL DIFFERENT" — "FEEL" dalam script merah besar, sisanya sans-serif tebal merah di atas hitam, dengan grafik seperti api merah.
- Teks: "I DON'T JUST BUILD WEBSITES I CREATE EXPERIENCES THAT PEOPLE ENJOY EXPLORING. FROM THE FIRST IMPRESSION TO THE SMALLEST INTERACTION, I CARE ABOUT THE DETAILS THAT MAKE A WEBSITE FEEL SMOOTH, MEMORABLE, AND WORTH COMING BACK TO."
- Section meluncur / fade masuk saat scroll dan grafik api muncul (lihat §8A).

### 7.6 Statistik

- Latar merah bertekstur, angka tulisan tangan hitam dan teks tebal hitam:
  - "10+ EACH ONE DIFFERENT. EACH ONE DEMANDING SOMETHING SHARPER."
  - "25+ EACH ONE PUSHED BEYOND THE OBVIOUS."
  - "6+ LEARNING FAST. MOVING FASTER."
- Tidak ada label untuk ketiga angka itu menghitung apa (dicatat di laporan).
- Angka dan teks muncul di atas latar merah saat scroll masuk ke section (lihat §8A).
- Kontradiksi: page text Env 1 menulis angka dengan spasi digit ("1 0 +", "2 5 +", "6 +"); tampilan visual Env 2 menulis "10+", "25+", "6+". Build memakai bentuk visual "10+", "25+", "6+".

### 7.7 Kalimat transisi

- Kalimat merah di atas hitam: "Design attracts attention. Development brings it to life. I combine both to create websites that not only look exceptional but also feel fast, intuitive, and memorable."
- Env 1 page text memotong kalimat ini ("...that not...") — versi lengkap di atas dari observasi visual Env 2.

### 7.8 Services

- Bersiklus saat scroll melalui "UI-UX", "3D WEB" dan "LEGACY" dalam script merah besar, dengan foto kolase bernuansa merah, garis grid geometris merah dan grafik merah berduri.
- Panel crossfade dan meluncur, gambar tengah berganti, garis grid mengembang (lihat §8A).
- Skill yang terdaftar: "UIUX", "3D Web development", "Problem Solver", "User Research", "Frontend Engineering", "Three.js/WebGL", "GSAP Animation", "Performance Optimization".
- Kata layanan dari page text (Env 1): "UI-UX", "3DWEB", "LEGACY" — dicatat sebagai varian penulisan ("3DWEB" tanpa spasi vs "3D WEB" di Env 2).
- Panel falling-men / Legacy: gambar tengah bernuansa merah berganti dan static televisi ditampilkan saat scroll (lihat §8A).
- Gambar yang gagal load: pada satu tampilan services jumlah gambar gagal naik menjadi sepuluh, termasuk ikon layanan — nama file tidak diketahui, BELUM TERAMATI (lihat §12).

### 7.9 Story + lorem ipsum

- Story: "The fall was always part of the path. And from that point, everything began to rebuild with intention.", dengan gambar falling-men dan televisi kecil tua dengan static.
- Blok "lorem ipsum" PERTAMA (terlihat secara visual sebagian; masuk build): "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius corrupti non ipsa molestiae voluptate"
- Blok "lorem ipsum" KEDUA — hanya dari page text, TIDAK masuk build (lihat §12): "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum voluptatibus quisquam similique. Necessitatibus, natus? Odio magni rerum, optio unde adipisci expedita quod ab dolores quis dolorem recusandae quidem doloremque dolorum!"

### 7.10 Work / Gallery

- Heading: "Gallery", "CONTRIBUTION", "VIEW", "01".
- Satu item work terlihat secara visual: "05", "FINANCE", "A futuristic finance platform combining glowing green visuals, intuitive dashboards, and seamless banking for modern users.", dengan tangan memegang ponsel yang menampilkan aplikasi keuangan hijau limau.
- Proyek yang ditampilkan berganti saat scroll atau saat klik "W O R K" di navigasi (lihat §8A).
- Item "CODEFORGE" — hanya dari page text, TIDAK masuk build (lihat §12): "CODEFORGE", "A bold creative agency website featuring futuristic Golden and purple visuals, seamless animations, and immersive" (terpotong di page text).
- Kontradiksi penomoran: page text Env 1 menamai item kerja "Work 0", "Work 1", "Work 3", "Work 5", "Work 9" (nomor 2, 4, 6, 7, 8 hilang); Env 2 mengonfirmasi visual hanya "05 FINANCE". Hanya "05 FINANCE" yang masuk build sebagai item terkonfirmasi.

### 7.11 Process

- Intro: "From the First Idea to the Final Frame Every Step Is Crafted to Create an Unforgettable Digital Experience."
- "Every project is approached with intention, not assumptions. Through strategy, design, and development, each stage is carefully crafted to create digital experiences that are visually striking, technically refined, and built to leave a lasting impression."
- Empat langkah, typo dan huruf kecil dipertahankan persis:
  - "Discovery — Every great story begins with understanding. i explore your vision, audience, and goals to uncover the foundation for an experience that feels authentic and unforgettable."
  - "Creative Direction — Ideas take shape through thoughtful research, wireframes, viual exploration, motion concepts, and design systems. Every decision is intentional, ensuring the experience is both visually compelling and purpose-driven." ["viual" sic]
  - "Digital Craftsmanship — With strategy and design in place, i transform concepts into immersive digital experiences. Every interaction, animation, and line of code is crafted for performance, accessibility, and lasting impact."
  - "Launch & Evolution — A successful launch is only the beginning. i monitor performance, refine the experience, and continuously evolve the product to keep it relevant, engaging, and aligned with your business goals."
- Beam merah vertikal di tengah; langkah fade masuk di kedua sisi beam saat beam maju (lihat §8A).

### 7.12 Visual Journal

- Heading: "VISUAL JOURNAL"
- "A collection of design experiments, creative processes, front-end discoveries, and visual stories. Every project begins with an idea, evolves through exploration, and becomes an experience worth sharing."
- Tiga kartu terlihat secara visual:
  - "Motion Beyond Animation", "July 1, 2026"
  - "The Psychology of Dark Interfaces", "June 14, 2026"
  - "Designing Experiences, Not Websites", "May 22, 2026"
- Klik kartu pertama membuka article overlay (lihat §7.15).
- Hover 2× pada kartu journal pertama: tidak ada perubahan warna atau layout terlihat — BELUM TERAMATI (lihat §8A).

### 7.13 Awards

- Heading: "AWARDS & RECOGNIZATIONS" [sic — ditampilkan dua kali di page text; ejaan asli dipertahankan, jangan diperbaiki].
- Teks: "Forged in obsession, shaped in darkness, and recognized beyond the screen. These awards mark the moments when the work became impossible to ignore."
- Di atas terrain 3D merah low-poly, tiga kartu award bersiklus saat scroll:
  - Merah: "Site of the Day. Sep 26, 2026 Henrik Solberg. By Henrik Solberg"
  - Biru pucat: "Honors. Aug 19, 2026 Henrik Solberg. By Henrik Solberg"
  - Ungu: "Developer Award. Sep 26, 2026 Henrik Solberg. By Henrik Solberg"
- Masing-masing ditandai "Pinnacle. winners" dengan kalimat sertifikat berawal "2026 Official Certificate. The Pinnacle jury is proud to declare this website … in recognition of the great talent and effort invested in its creation." (disalin sampai titik potong "…", tidak dilengkapi).
- Kartu meluncur dan berputar ke tengah, bersiklus melalui Site of the Day, Honors dan Developer Award (lihat §8A).

### 7.14 Ending

- "EVERY GREAT STORY NEEDS A POWERFUL ENDING.", dengan "ENDING." dalam script merah, dan karangan bunga thorn merah berisi "LET'S BE CREATIVE".
- Wreath dan heading muncul dan membesar ke tampilan saat scroll / klik "CONTACT US" (lihat §8A).
- Page text Env 1 menampilkan heading ini dalam bentuk berjarak ("E V E R Y G R E A T S T O R Y N E E D S A P O W E R F U L E N D I N G .") — varian tampilan page text; build memakai bentuk normal "EVERY GREAT STORY NEEDS A POWERFUL ENDING." yang terkonfirmasi visual di Env 2.

### 7.15 Article overlay — "Motion Beyond Animation"

- Dibuka dengan klik kartu journal pertama; overlay penuh layar di alamat yang sama (https://henriksolberg.example), bukan alamat baru; ditutup dengan X kiri atas, kembali ke section journal.
- "June 12, 2026"
- "Designing Through Motion"
- Teks: "Motion is more than animation—it is a storytelling tool that transforms ordinary interfaces into memorable digital experiences. Every transition, hover effect, and scroll interaction guides the user's attention while creating rhythm, emotion, and clarity. By carefully balancing timing, easing, and visual hierarchy, designers can make products feel intuitive, immersive, and alive. Thoughtful motion not only enhances usability but also builds stronger emotional connections between users and digital products, turning simple interactions into engaging journeys that leave a lasting impression."
- Ditandatangani "Henrik Solberg" dalam script putih, di samping gambar batu gelap dengan tepi merah bercahaya.
- Kontradiksi tanggal: kartu journal menulis "July 1, 2026" sementara artikelnya sendiri menulis "June 12, 2026" — dicatat kedua-duanya, tidak didamaikan.

## 8. KOMPONEN & INTERAKSI

- Overlay aktivasi: counter tulisan tangan hitam menghitung "000" → "100", lalu overlay pergi dan hero terungkap; perilaku flaky (kadang hilang sendiri, kadang mentok di "000", klik tidak pernah membantu) — lihat §7.1 dan §12.
- Hero introduction: huruf heading putih raksasa, potret dan teks pengantar fade dan menajam masuk, sebagian blur dan terpotong di awal.
- Marquee "IT WAS ALWAYS GOING TO BE THIS WAY.": bergerak horizontal melintasi layar, berubah posisi dan terpotong antar tampilan.
- Section "THIS WILL FEEL DIFFERENT": meluncur / fade masuk saat scroll; grafik api muncul.
- Statistik "10+", "25+", "6+": muncul di atas latar merah saat scroll masuk ke section.
- Services carousel: panel crossfade dan meluncur, gambar tengah berganti, garis grid mengembang; panel falling-men / Legacy: gambar tengah berganti, static televisi ditampilkan.
- Work showcase: proyek yang ditampilkan berganti saat scroll atau klik "W O R K".
- Process beam: beam merah vertikal di tengah; langkah fade masuk di kedua sisi beam saat beam maju.
- Awards: kartu meluncur dan berputar ke tengah, bersiklus melalui Site of the Day, Honors dan Developer Award.
- Ending wreath: wreath dan heading muncul dan membesar ke tampilan.
- Article overlay: panel artikel penuh layar terbuka saat klik kartu journal, ditutup dengan X kiri atas.
- Hover 2× pada link "W O R K" dan kartu journal pertama: tidak ada perubahan terlihat — BELUM TERAMATI.
- Klik "W O R K" dan "CONTACT US": melompat ke section (lompatan, bukan animasi) — BELUM TERAMATI sebagai animasi.
- Scroll sangat pinned: beberapa langkah scroll memajukan satu animasi pinned; scroll bawah berulang sempat tidak bergerak melewati interstitial marquee.
- Tidak ada cookie banner / tombol cookie yang terlihat di load mana pun.
- Tidak ada form yang diisi; form kontak hanya dari page text (§12).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Counter overlay aktivasi naik "000" → "100", lalu overlay merah bertekstur pergi dan hero terungkap (perilaku flaky: kadang mentok di "000" dan klik tidak membantu — lihat §7.1) | Load — overlay aktivasi | Terverifikasi | tidak tercatat |
| 2 | Hero introduction: huruf heading putih raksasa, potret dan teks pengantar fade dan menajam masuk, sebagian blur dan terpotong di awal | Load setelah overlay — hero | Terverifikasi | tidak tercatat |
| 3 | Marquee "IT WAS ALWAYS GOING TO BE THIS WAY." bergerak horizontal melintasi layar, berubah posisi dan terpotong antar tampilan | Load / scroll — marquee | Terverifikasi | tidak tercatat |
| 4 | Section "THIS WILL FEEL DIFFERENT" meluncur / fade masuk saat scroll; grafik api muncul | Scroll — section "THIS WILL FEEL DIFFERENT" | Terverifikasi | tidak tercatat |
| 5 | Statistik "10+", "25+", "6+" dan caption-nya muncul di atas latar merah bertekstur | Scroll — section statistik | Terverifikasi | tidak tercatat |
| 6 | Services carousel: panel "UI-UX" / "3D WEB" / "LEGACY" crossfade dan meluncur, gambar tengah berganti, garis grid mengembang | Scroll — services | Terverifikasi | tidak tercatat |
| 7 | Panel falling-men / Legacy: gambar tengah bernuansa merah berganti dan static televisi ditampilkan | Scroll — story / Legacy | Terverifikasi | tidak tercatat |
| 8 | Work showcase: nomor work, judul dan foto berganti, misalnya ke "05 FINANCE" dengan foto ponsel | Scroll / klik "W O R K" — work | Terverifikasi | tidak tercatat |
| 9 | Process beam: beam merah vertikal di tengah maju; empat teks langkah fade masuk di kedua sisi beam | Scroll — process | Terverifikasi | tidak tercatat |
| 10 | Kartu award meluncur dan berputar ke tengah, bersiklus melalui Site of the Day, Honors dan Developer Award | Scroll — awards | Terverifikasi | tidak tercatat |
| 11 | Ending wreath: wreath thorn merah dan "EVERY GREAT STORY NEEDS A POWERFUL ENDING." muncul dan membesar ke tampilan | Scroll / klik "CONTACT US" — ending | Terverifikasi | tidak tercatat |
| 12 | Article overlay: panel artikel penuh layar terbuka saat klik kartu journal dan tertutup dengan X kiri atas | Klik kartu journal — article overlay | Terverifikasi | tidak tercatat |
| 13 | Hover pada link navigasi "W O R K" dan kartu journal pertama (2× masing-masing) — tidak ada perubahan warna atau layout terlihat | Hover 2× — navigasi, journal | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 12 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

- Load → overlay aktivasi (counter 000 → 100, lalu pergi; kadang mentok — lihat §7.1) → hero introduction (fade/menajam) → scroll (marquee bergerak horizontal) → "THIS WILL FEEL DIFFERENT" (slide/fade masuk) → statistik (muncul di latar merah) → kalimat transisi → services (carousel crossfade/slide) → story + lorem ipsum → work/gallery (showcase berganti) → process (beam maju, langkah fade masuk) → visual journal (3 kartu) → awards (kartu bersiklus) → ending (wreath muncul/membesar) → kontak (hanya page text).
- Klik kartu journal pertama → article overlay "Motion Beyond Animation" (alamat sama) → tutup dengan X kiri atas → kembali ke section journal.
- Klik "W O R K" / "CONTACT US" di navigasi → melompat ke section tersebut (lompatan, bukan animasi).
- Scroll sangat pinned: beberapa langkah scroll memajukan satu animasi pinned; scroll bawah berulang sempat tidak bergerak melewati interstitial marquee.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner / tombol cookie di load mana pun.
- Tidak ada halaman kedua terpisah (artikel journal adalah overlay di alamat yang sama; "WORK" adalah anchor #work).
- Tidak ada login atau pembelian di halaman yang diobservasi.
- Tidak ada newsletter atau kolom pencarian di homepage.
- Tidak ada label untuk angka statistik 10+ / 25+ / 6+ (menghitung apa tidak tercatat di laporan).

## 12. YANG BELUM PASTI

- Perilaku overlay aktivasi (FLAKY — dicatat apa adanya, tidak didamaikan):
  - Env 1 load 1: counter naik "000" → "002" → "019" selama sekitar tiga menit percobaan klik.
  - Env 1 load 2: counter tetap "000" selama tunggu 20 detik dan tiga klik pada "000".
  - Env 2 load 1: overlay menunjukkan "099", lalu hilang sendiri tanpa klik.
  - Env 2 load 2 dan 3: homepage sudah terlihat langsung, tidak ada overlay.
  - Env 2 load 4: overlay terlihat lagi ("091" di screenshot, "010" di page text pada momen berbeda — bukan nilai simultan).
  - Env 2 load 5: overlay mentok di "000" meski enam klik dan tunggu 60 detik.
  - Klik tidak pernah memajukan counter atau menghilangkan overlay pada load mana pun di mana klik benar-benar sampai ke overlay.
- Kontak / form — hanya dari page text, TIDAK terlihat secara visual, TIDAK masuk build, TIDAK diisi: "ONLINE", "Let's Connect", "GET IN TOUCH", field "Your Good Name", "Your Number", "Your Email", "Please type your concern here!", tombol "Submit".
- Kalimat "lorem ipsum" kedua — hanya dari page text, TIDAK masuk build: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum voluptatibus quisquam similique. Necessitatibus, natus? Odio magni rerum, optio unde adipisci expedita quod ab dolores quis dolorem recusandae quidem doloremque dolorum!"
- Item work "CODEFORGE" — hanya dari page text, TIDAK masuk build: "CODEFORGE", "A bold creative agency website featuring futuristic Golden and purple visuals, seamless animations, and immersive" (terpotong di page text).
- Prefiks kartu journal dari page text Env 1 ("Fall Star", "Dark Interface", "Visual Story" sebelum judul kartu) — tidak terkonfirmasi visual di Env 2; tidak masuk build.
- Gambar yang gagal load / pending: dua gagal + dua pending pada setiap load (area kiri atas, paling atas, posisi hero); tiga gagal pada load "000" yang mentok; sampai sepuluh gagal pada satu tampilan services termasuk ikon layanan — nama file tidak diketahui, BELUM TERAMATI.
- Tujuan tautan navigasi "ABOUT", "SERVICES", "BLOG", "CLIPSTREAM", "SNAPGRAM", "SHOWREEL": BELUM TERAMATI (hanya "W O R K" dan "CONTACT US" yang teramati melompat ke section).
- Hover pada link "W O R K" dan kartu journal pertama: BELUM TERAMATI (2× masing-masing, tidak ada perubahan terlihat).
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Label navigasi tampil berjarak di layar ("H O M E", "A B O U T", dst.) sementara page text menulis tanpa spasi ("HOME", "ABOUT", dst.).
  - Statistik: page text Env 1 menulis angka dengan spasi digit ("1 0 +", "2 5 +", "6 +"); tampilan visual Env 2 menulis "10+", "25+", "6+".
  - Strip hero: "TENSION x IMMERSION x IMPACT x" (pemisah "x") vs pemisah "+" pada beberapa tampilan.
  - Penomoran work: "Work 0", "Work 1", "Work 3", "Work 5", "Work 9" (nomor 2, 4, 6, 7, 8 hilang) vs hanya "05 FINANCE" yang terkonfirmasi visual.
  - Heading "AWARDS & RECOGNIZATIONS" (ejaan asli, dua kali di page text).
  - "viual exploration" (huruf hilang) di langkah Creative Direction.
  - Paragraf process memakai huruf kecil "i" ("i explore", "i transform", "i monitor") sementara sisa copy memakai huruf besar "I".
  - Dua blok "lorem ipsum" utuh di samping copy selesai.
  - Tanggal journal: kartu "July 1, 2026" vs artikel "June 12, 2026".
  - Heading ending: "EVERY GREAT STORY NEEDS A POWERFUL ENDING." (visual) vs bentuk berjarak di page text ("E V E R Y G R E A T S T O R Y N E E D S A P O W E R F U L E N D I N G .").
  - Counter overlay berperilaku berbeda antar load (naik ke "019" / "099" / "091" lalu hilang sendiri, atau mentok di "000").
