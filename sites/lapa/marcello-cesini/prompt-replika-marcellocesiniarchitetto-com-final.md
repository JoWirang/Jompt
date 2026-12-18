# Prompt Replika 1:1 — Axis Collective One (axiscollectiveone.example)

Replika situs Axis Collective One (gabungan No. 417) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §13 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Axis Collective One (axiscollectiveone.example)

- Nomor gabungan: 417 (DPS-500 #217)
- Sumber: Lapa
- Jenis: Situs studio arsitektur.
- URL: https://axiscollectiveone.example
- Diobservasi live: 27 November 2026 (batch 44). Homepage dimuat 2× (muat awal + muat ulang), digulir dari atas ke bawah dan kembali, tautan/tombol utama di-hover 2×, satu halaman kedua dibuka (Projects / Progetti — https://axiscollectiveone.example). Tidak ada formulir yang diisi, tidak ada login, spanduk cookie dibiarkan tampil dan tidak diterima/ditolak.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Axis Collective One
- Deskripsi: situs studio arsitektur.
- Bahasa tampilan: Italia (dengan pilihan "Passa a EN").
- Judul halaman: "Axis Collective One Architetto".

## 2. Peta Situs

- Homepage: https://axiscollectiveone.example
- Halaman kedua yang dibuka: Projects / Progetti — https://axiscollectiveone.example
- Navigasi: "ABOUT", "PROJECTS", "NEWS", "CONTACT", "Passa a EN", "VIEW ALL PROJECTS", "BACK TO TOP", "TERMS OF SERVICE".

## 3. Header & Navigasi

- Logo raksasa "MCA" dan gambar hero di atas; navigasi tengah dengan nama, tautan, dan kontak.
- Tautan: "ABOUT", "PROJECTS", "NEWS", "CONTACT", "Passa a EN", "VIEW ALL PROJECTS", "BACK TO TOP", "TERMS OF SERVICE", "FILIPPO RUFFINI", "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example".
- Hover (masing-masing 2×): hover pada "PROJECTS" dan "ABOUT" dua kali tidak menunjukkan perubahan visual yang terlihat (lihat §8A #1).
- Spanduk cookie di kiri bawah menutupi sebagian layar (tidak ditutup/diterima) — HANYA §12, tidak dibangun.

## 4. Hero

- Logo raksasa "MCA" dan gambar hero.
- Perilaku pemuatan: pada muat awal, banyak gambar dilaporkan gagal dimuat (11 gambar), termasuk gambar hero; setelah digulir, gambar proyek kemudian tampil. Muat ulang mempertahankan posisi gulir di dekat footer.
- Kontradiksi yang dicatat apa adanya (lihat §12): laporan menyebut gambar hero yang gagal dimuat, sedangkan HTML situs menunjukkan hero adalah elemen video (`<video autoplay muted loop playsinline>`). Build menampilkan area hero sebagai placeholder netral — bukan video dan bukan gambar.

## 5. Bagian Homepage — Pengantar

- Bagian pengantar ada di homepage, diikuti tombol "VIEW ALL PROJECTS".
- Kutipan pengantar TIDAK dibangun: laporan dan HTML situs memuat dua kutipan yang sama sekali berbeda (lihat §12). Build menampilkan bagian pengantar TANPA teks kutipan.
- Teks tombol, verbatim: "VIEW ALL PROJECTS".

## 6. Bagian Homepage — Daftar Proyek

- Daftar proyek dengan gambar (gambar proyek sempat gagal dimuat saat pertama tampil, lalu tampil setelah digulir).
- Delapan nama proyek yang terkonfirmasi di homepage dan halaman /projects/ (cek fabrikasi terminal), verbatim:
  - "Linear Villa"
  - "La Foresteria – Palazzo Guazzoni Zaccaria"
  - "New Showroom"
  - "Christmas Time 2025"
  - "TT1 Apartment"
  - "VGC"
  - "Apartment Building"
  - "MV House"
- "Casa F." dan "Casa P." yang tercantum dalam laporan TIDAK dibangun sebagai nama proyek — keduanya tidak muncul di homepage maupun halaman /projects/ (lihat §12).
- "Palazzo" [terpotong] dalam laporan kemungkinan "Palazzo Guazzoni Zaccaria" — dicatat di §12, tidak dibangun sebagai entri terpisah.

## 7. Bagian Homepage — Layanan

- Bagian layanan ada di homepage. Lima layanan yang terkonfirmasi dari HTML situs (cek fabrikasi terminal), verbatim — hanya layanan 01 yang deskripsinya terkonfirmasi:
  - 01 "Progettazione Edilizia" — "Progettazione di un edificio da zero, assecondando le richieste del cliente ed elaborandole in una realtà appagante e funzionale."
  - 02 "Restauro e Ristrutturazione"
  - 03 "Design di Interni"
  - 04 "Visualizzazione Architettonica e Arte Digitale"
  - 05 "Progettazione Esecutiva e Direzione dei Lavori"
- Deskripsi layanan 02–05 tidak terkonfirmasi — tidak dibangun (lihat §12). Nama dan deskripsi layanan versi laporan ("Progettazione Architettonica", "Interior Design", "Restauro e Riqualificazione", "Direzione Lavori", "Dalla prima idea al progetto esecutivo, disegno spazi che uniscono estetica e funzione, curando ogni dettaglio per dare forma a luoghi unici e su misura.") TIDAK dibangun — tidak terkonfirmasi (lihat §12).

## 8. Bagian Homepage — Berita & Halaman Kedua (Projects)

- Bagian berita ada di homepage, dengan judul "NEWS".
- Tiga berita yang terkonfirmasi dari HTML situs (cek fabrikasi terminal), verbatim:
  - "Inaugurano le 3 nuove camere della foresteria Palazzo Guazzoni Zaccaria" (23 Ott 2026)
  - "TT1 Apartment" (10 Nov 2024)
  - "Digital Design Award – Project of the Week" (07 Mag 2024)
- Judul berita versi laporan ("Apertura Nuovo Showroom", "Nuovo Progetto a Milano", "Premio Architettura 2025") TIDAK dibangun — tidak muncul di HTML situs (lihat §12).
- Halaman kedua — Projects / Progetti, https://axiscollectiveone.example judul "Projects", paragraf pengantar (terlihat sebagian, [terpotong]), tombol filter "TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI", lalu grid kartu proyek empat kolom.
- Teks kartu yang terlihat dalam laporan, verbatim sesuai urutan baca: "LAVORI PERSONALI" / "PROJECT" / "2026" / "Linear Villa" / "La Foresteria – Palazzo Guazzoni Zaccaria" / "New Showroom" / "RENDER" / "PROJECT" / "2025" / "Christmas Time 2025" / "TT1 Apartment" / "VGC" / "Apartment Building" / "MV House". Pemetaan label (kategori/tahun) ke tiap kartu tidak dapat ditentukan dari laporan — build menampilkan kedelapan nama proyek tanpa memaksakan label per kartu.
- Gambar kartu sempat dilaporkan gagal dimuat saat pertama tampil, lalu tampil setelah digulir.
- Animasi halaman kedua: tidak terdeteksi; durasi tidak tercatat.

## 9. Footer

- Footer besar dengan logo "MCA" dan kolom navigasi/kontak.
- Teks footer, verbatim: "BACK TO TOP" / "Architecture" / "3D & Archviz | Digital Art" / "Via San Predengo 7" / "Cremona (CR) 26100" / "TERMS OF SERVICE" / "P.IVA: 01612530194" / "CREDITS:" / "FILIPPO RUFFINI".
- Kontak footer: "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example".

## 10. Animasi & Interaksi

- Tidak ada animasi yang terdeteksi secara jelas pada pengamatan ini — hover pada "PROJECTS" dan "ABOUT" dua kali tidak menunjukkan perubahan visual yang terlihat; tidak ada animasi gulir, putar, atau intro yang teramati; durasi tidak tercatat.
- Animasi halaman kedua (Projects): tidak terdeteksi; durasi tidak tercatat.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover nav PROJECTS/ABOUT: tidak ada perubahan visual | Hover 2×, navigasi homepage | BELUM TERAMATI (tidak ada perubahan visual) | tidak tercatat |
| 2 | Scroll: tidak ada animasi gulir yang teramati | Scroll, homepage | BELUM TERAMATI (tidak ada animasi) | tidak tercatat |
| 3 | Load: tidak ada animasi intro yang teramati | Load, homepage | BELUM TERAMATI (tidak ada animasi) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 3.

## 11. Warna & Tipografi

- Latar putih dan krem pucat; teks abu-abu gelap dan hitam; aksen oranye pada logo dan tombol.
- Huruf judul besar tipis dan elegan; huruf isi kecil polos.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 12. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tidak ada animasi yang terverifikasi di situs ini — build bersifat statis; tidak ada stand-in animasi.
- Area hero di build berupa placeholder netral (bukan video, bukan gambar): laporan menyebut gambar hero yang gagal dimuat, sedangkan HTML situs menunjukkan hero adalah elemen video — status media hero tidak pasti (lihat §12).
- Gambar proyek di build berupa placeholder netral (gambar asli tidak bisa dipakai di file mandiri; laporan menyebut gambar sempat gagal dimuat lalu tampil setelah digulir).
- Tombol filter Projects ("TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI") di build bersifat visual — pemetaan kategori ke tiap kartu tidak dapat ditentukan dari laporan, jadi filter tidak memfilter kartu.
- Spanduk cookie TIDAK dibangun (lihat §12).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Paragraf pengantar Projects [terpotong] tidak dilengkapi; judul proyek di luar delapan kartu pertama tidak teramati — tidak dikarang.
- Strip preview proyek homepage yang bergeser otomatis (`slide10`, 41.000ms/siklus) adalah temuan terminal SAJA — tidak dicatat laporan dan tidak teramati browser — jadi TIDAK dibangun sebagai animasi (pending verifikasi); build menampilkan strip proyek sebagai baris statis. Lihat section INSPEKSI TERMINAL pada prompt final.

## 13. Catatan — Tidak Terverifikasi / Hanya §12

- Spanduk cookie — HANYA §12, TIDAK di build. Teks verbatim: "Diamo valore alla tua privacy" / "Utilizziamo i cookie per migliorare la tua esperienza di navigazione, offrirti pubblicità o contenuti personalizzati e analizzare il nostro traffico. Cliccando “Accetta tutti”, acconsenti al nostro utilizzo dei cookie." / "Personalizza" / "Rifiuta tutto" / "Accettare tutto". Spanduk dibiarkan tampil dan tidak diterima/ditolak.
- FLAG 1 — "Casa F." / "Casa P." TIDAK ADA di homepage maupun halaman /projects/ (0 kemunculan di kedua file HTML, cek fabrikasi terminal). Keduanya TIDAK dibangun sebagai nama proyek; dicatat di sini sebagai dilaporkan tapi tidak terkonfirmasi. "Palazzo" [terpotong] dalam laporan kemungkinan "Palazzo Guazzoni Zaccaria".
- FLAG 2 — Kutipan intro BERBEDA dan saling bertentangan; TIDAK ADA yang dibangun sebagai kutipan intro:
  - Versi laporan: "L'architettura è l'arte di costruire spazi che raccontano storie. Ogni progetto è un'occasione per dare forma a idee, emozioni e visioni, trasformando il vuoto in luoghi che vivono e respirano con chi li abita."
  - Versi HTML situs: "L'architettura è parte integrante della vita e del mondo. L'architetto ha il compito di riporre tutto sé stesso nelle sue opere per renderle funzionali nel rispetto dell'ambiente, permettendo quindi all'uomo di convivere in armonia con esso."
  - Kedua wording dicatat di sini sebagai bertentangan, pending verifikasi; bagian pengantar di build TANPA teks kutipan.
- FLAG 3 — Nama + deskripsi layanan versi laporan TIDAK TERKONFIRMASI, tidak dibangun: "Progettazione Architettonica" / "Interior Design" / "Restauro e Riqualificazione" / "Direzione Lavori", dan deskripsi "Dalla prima idea al progetto esecutivo, disegno spazi che uniscono estetica e funzione, curando ogni dettaglio per dare forma a luoghi unici e su misura." (frasa "Dalla prima idea" 0 kemunculan di HTML). Layanan yang dibangun adalah 5 layanan terkonfirmasi di §7.
- FLAG 4 — Judul berita versi laporan TIDAK TERKONFIRMASI, tidak dibangun: "Apertura Nuovo Showroom" / "Nuovo Progetto a Milano" / "Premio Architettura 2025" (0 kemunculan di HTML). Berita yang dibangun adalah 3 berita terkonfirmasi di §8.
- Kontradiksi hero: laporan menyebut gambar hero (dan 11 gambar gagal dimuat termasuk gambar hero), sedangkan HTML situs menunjukkan hero adalah elemen video (`<video autoplay muted loop playsinline>`). Kedua versi dicatat apa adanya; build memakai placeholder netral.
- Kemungkinan ketidakcocokan versi: laporan mungkin mengamati versi situs yang berbeda dari HTML yang dicek terminal (kutipan, layanan, dan berita seluruhnya berbeda, sementara 8 nama proyek, filter, alamat, P.IVA, email, "Terms of service", dan CREDITS cocok) — dicatat di sini sebagai kemungkinan, pending verifikasi.
- Yang TIDAK diamati: isi lengkap paragraf pengantar Projects dan deskripsi layanan kedua sampai keempat, serta judul proyek di luar delapan kartu pertama.
- Temuan terminal SAJA (tidak dicatat laporan, tidak teramati browser, pending verifikasi): strip preview proyek homepage bergeser horizontal otomatis `slide10` 41.000ms/siklus (`animation: slide10 41s infinite`, keyframes `slide10`: `margin-left` 0 → -100% → … → -900%, 10 panel) — BUKAN baris §8A, TIDAK dibangun sebagai animasi.
- Teks spanduk cookie "Diamo valore alla tua privacy" tidak ada di HTML — wajar, karena spanduk dilayani script eksternal CookieYes, bukan dari HTML situs.
- "Axis Collective One Architetto" sebagai frasa utuh tidak ada di HTML (yang ada "Axis Collective One | Architetto" terpisah) — hanya soal pemisah.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://axiscollectiveone.example — dicek terminal 27 Nov 2026 ~22:40–22:55 Makkah, homepage 67.397 byte, HTTP 200, 1 file CSS Autoptimize (267.745 karakter: Bootstrap + tema + Swiper + Line Awesome + plugin). 7 blok `<style>` inline kecil (WordPress). Atribut `style=` di HTML: 49, tidak ada yang berisi transition/animation.
- Font: **PP Neue Montreal** ×5 (`@font-face`: PP Neue Montreal — font utama situs). **Line Awesome Brands** ×191, **Line Awesome Free** ×145 (font ikon, bukan teks). `swiper-icons` ×2. Stack Bootstrap: `var(--bs-font-sans-serif)`, monospace.
- Warna token (hex): 44 unik. Teratas: `#ff5a00` ×38 (oranye — aksen logo/tombol/judul proyek `.title{color:#ff5a00}`), `#fff` ×35, `#1f1f1f` ×27 (teks gelap), `#000` ×14, `#ddd` ×13, `#777` ×11, `#6c757d` ×4 (Bootstrap), `#dc3232` ×3, `#212529` ×3, `#0d6efd` ×2, `#d63384` ×2, `#dc3545` ×2.
- Durasi & easing (terukur dari CSS):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Strip preview proyek homepage: `<div class="preview-projects-inner n_10">` — `animation: slide10 41s infinite` (keyframes `slide10`: `margin-left` 0 → -100% → … → -900%, geser horizontal otomatis, 10 panel) | **41.000ms**/siklus, infinite | — | file CSS — TEMUAN TERMINAL SAJA: tidak dicatat laporan, tidak teramati browser, pending verifikasi; BUKAN baris §8A |
  | Tautan generik: `a{transition:all .2s ease}` | **200ms** | ease | file CSS — kandidat kasar untuk §8A #1 saja; tidak terikat spesifik ke hover nav desktop → §8A tetap "tidak tercatat" |
  | Menu mobile: overlay `transition:left .2s ease-in-out, right .2s ease-in-out, height .4s ease-in-out .2s, opacity ...`; item menu berjenjang delay 0,1s–1,9s | **200ms** / **400ms** (+ delay 100–1900ms) | ease-in-out | file CSS |
  | Tombol menu mobile: `transition:all .2s cubic-bezier(.1,.82,.76,.965)` | **200ms** | cubic-bezier(.1,.82,.76,.965) | file CSS |
  | Transisi generik lain | **300ms** ×13, **500ms** ×2 | ease / ease-in-out | file CSS |
  | `.la-spin` (putar ikon loading) | **2000ms** | linear | file CSS |
  | `.la-pulse` (steps) | **1000ms** | steps(8) | file CSS |
  | Spinner form (`blink`) | **2000ms** | — | file CSS |
  | Strip preview lain: `slide3` 12.300ms, `slide4` 16.400ms, `slide5` 20.500ms, `slide6` 24.600ms, `slide7` 28.700ms, `slide8` 32.800ms, `slide9` 36.900ms | 12.300–36.900ms/siklus | — | file CSS (keyframe `slide3`–`slide9`; homepage memakai `slide10`) |
- Easing lain: `ease` ×49 (termasuk di dalam `ease-in`/`ease-in-out`); `ease-in-out` ×32; `ease-in` ×39; `ease-out` ×6; `linear` ×10; `cubic-bezier(.77,0,.175,1)` ×4; `steps(8)` ×2 (`.la-pulse`).
- Keyframes (12): `spin` (rotate 0° → 360°, `.la-spin` 2s), `blink` (opacity 0 ↔ 1, spinner form 2s), `la-spin` (rotate 0 → 360°), `swiper-preloader-spin` (rotate 0° → 360°, preloader Swiper), `slide3`–`slide10` (`margin-left` 0 → -100% → … → -(n-1)00%, geser horizontal berjenjang).
- Layout: breakpoint `@media(min-width:992px)` ×31; `(min-width:768px)` ×25; `(min-width:1400px)` ×23; `(min-width:1200px)` ×21; `(min-width:576px)` ×8; `(min-width:1680px)` ×4; `@media print` ×2; `@media (prefers-reduced-motion:reduce)` ×2 (di dalamnya animasi dimatikan); `(max-width:360px)` ×1. Radius `100%` ×6, `10px` ×6, `20px` ×4, `0` ×3, `.375rem` ×2 (Bootstrap), `50%` ×2, `3px` ×1, `.1em` ×1. Ukuran teks: `2rem` ×14, `1.25rem` ×12, `.875rem` ×10, `1.5rem` ×10, `.625rem` ×9, `.75rem` ×9, `1rem` ×6, `1.15rem` ×4, `1.75rem` ×3, `3.5rem` ×3, `2.5rem` ×2, `2em` ×3, `8px` ×2, `11px` ×2. Judul proyek (`.title`): `3rem` → `3.5rem` (breakpoint).
- H1: **tidak ada tag `<h1>` di homepage** (0). Hero adalah `<video autoplay muted loop playsinline>` (bukan gambar statis seperti kesan laporan). Container: `container-fluid` ×9, `container-fluid-wrapper` ×8; grid Bootstrap (`row`, `col-md-6`, `col-lg-*`). Logo "MCA": file SVG (alt="MCA").
- Tidak ada animasi intro/load hero di CSS; 46 kemunculan kata "scroll" semuanya utilitas (scrollbar Swiper, `.no-scroll`, `.overflow-scroll`) — **bukan** animasi scroll-linked.
- Cek fabrikasi — SEBAGIAN COCOK, 4 FLAG (detail di §13 spesifikasi):
  - Cocok: 8 nama proyek di halaman /projects/ (HTTP 200, 117.087 byte) — Linear Villa, La Foresteria – Palazzo Guazzoni Zaccaria, New Showroom, Christmas Time 2025, TT1 Apartment, VGC, Apartment Building, MV House; filter Tutti / Lavori personali / Collaborazioni / Render / Design / Concorsi; alamat "Via San Predengo 7, Cremona (CR) 26100"; "P.IVA: 01612530194"; "CELL. +393386328482"; email hello@axiscollectiveone.example; "Terms of service"; "CREDITS:" + tautan filipporuffini.com; "Back to top"; "View all projects" (HTML: "View all<br>projects").
  - FLAG 1: "Casa F." / "Casa P." 0 kemunculan di homepage maupun /projects/.
  - FLAG 2: kutipan intro HTML ("L'architettura è parte integrante della vita e del mondo. L'architetto ha il compito di riporre tutto sé stesso nelle sue opere per renderle funzionali nel rispetto dell'ambiente, permettendo quindi all'uomo di convivere in armonia con esso.") sama sekali berbeda dari laporan.
  - FLAG 3: layanan asli 5 — 01 "Progettazione Edilizia" ("Progettazione di un edificio da zero, assecondando le richieste del cliente ed elaborandole in una realtà appagante e funzionale.") / 02 "Restauro e Ristrutturazione" / 03 "Design di Interni" / 04 "Visualizzazione Architettonica e Arte Digitale" / 05 "Progettazione Esecutiva e Direzione dei Lavori". Frasa "Dalla prima idea" 0 kemunculan.
  - FLAG 4: berita asli 3 — "Inaugurano le 3 nuove camere della foresteria Palazzo Guazzoni Zaccaria" (23 Ott 2026) / "TT1 Apartment" (10 Nov 2024) / "Digital Design Award – Project of the Week" (07 Mag 2024).
  - Bukan flag: teks spanduk cookie tidak ada di HTML — spanduk dilayani script eksternal CookieYes (`cdn-cookieyes.com`).
- Kaitan dengan §8A:
  - §8A #1 (hover nav PROJECTS/ABOUT: tidak ada perubahan visual) — BELUM TERAMATI, tetap tidak tercatat. CSS punya `a{transition:all .2s ease}` generik + transisi menu mobile 200/400ms, tapi tidak ada transisi yang terikat spesifik ke hover nav desktop → 200ms hanya kandidat kasar, jangan dipaksakan.
  - §8A #2 (scroll: tidak ada animasi gulir) — BELUM TERAMATI → konsisten. Tidak ada animasi scroll-linked di CSS (kata "scroll" hanya utilitas scrollbar/overflow).
  - §8A #3 (load: tidak ada animasi intro) — BELUM TERAMATI → konsisten untuk hero (tidak ada animasi load hero di CSS).
  - Di luar §8A — animasi otomatis yang TERUKUR dan tidak dicatat laporan: strip preview proyek homepage bergeser horizontal otomatis `slide10` **41.000ms/siklus** (`infinite`). Laporan menyatakan "tidak ada animasi yang terdeteksi" — strip ini berjalan otomatis di homepage dan luput dari observasi. Dicatat di sini sebagai temuan terminal SAJA, pending verifikasi; BUKAN baris §8A dan TIDAK dibangun sebagai animasi.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Axis Collective One sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan halaman berlatar putih dan krem pucat dengan teks abu-abu gelap dan hitam serta aksen oranye pada logo dan tombol: header dengan logo raksasa "MCA", navigasi tengah "Axis Collective One Architetto", "Passa a EN", "ABOUT", "PROJECTS", "NEWS", "CONTACT", "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example", dan area hero sebagai placeholder netral (bukan video, bukan gambar). Bagian pengantar TANPA teks kutipan (kutipan laporan dan kutipan HTML bertentangan — keduanya hanya di §13), dengan tombol "VIEW ALL PROJECTS". Strip proyek statis berisi delapan nama proyek terkonfirmasi ("Linear Villa", "La Foresteria – Palazzo Guazzoni Zaccaria", "New Showroom", "Christmas Time 2025", "TT1 Apartment", "VGC", "Apartment Building", "MV House") — JANGAN bangun "Casa F." atau "Casa P."; JANGAN bangun strip sebagai animasi geser otomatis (temuan terminal 41 detik/siklus pending verifikasi). Bagian layanan dengan lima judul terkonfirmasi ("Progettazione Edilizia" dengan deskripsi "Progettazione di un edificio da zero, assecondando le richieste del cliente ed elaborandole in una realtà appagante e funzionale.", "Restauro e Ristrutturazione", "Design di Interni", "Visualizzazione Architettonica e Arte Digitale", "Progettazione Esecutiva e Direzione dei Lavori") — JANGAN bangun nama/deskripsi layanan versi laporan. Bagian berita "NEWS" dengan tiga berita terkonfirmasi ("Inaugurano le 3 nuove camere della foresteria Palazzo Guazzoni Zaccaria" 23 Ott 2026, "TT1 Apartment" 10 Nov 2024, "Digital Design Award – Project of the Week" 07 Mag 2024) — JANGAN bangun judul berita versi laporan. Halaman Projects di bawahnya: judul "Projects", tombol filter "TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI" (visual saja), dan grid empat kolom berisi delapan kartu proyek (nama saja, placeholder netral). Footer besar dengan logo "MCA", "BACK TO TOP", "Architecture", "3D & Archviz | Digital Art", "Via San Predengo 7", "Cremona (CR) 26100", "TERMS OF SERVICE", "P.IVA: 01612530194", "CREDITS:", "FILIPPO RUFFINI". JANGAN bangun spanduk cookie — hanya §13. Tidak ada animasi di build (situs statis menurut observasi). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
