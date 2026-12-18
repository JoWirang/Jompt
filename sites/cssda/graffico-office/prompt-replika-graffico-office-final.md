# PROMPT FINAL — REPLIKA Pebble Craft Collective

Bangun ulang website Pebble Craft Collective (https://pebblecraftcollective.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Situs ini adalah pengalaman 3D berat (React Three Fiber) — replika dengan panel/canvas berlabel jujur (animasi CSS sederhana), BUKAN WebGL penuh.

# SPESIFIKASI REPLIKA — Pebble Craft Collective

- URL: https://pebblecraftcollective.example
- Jenis situs: showcase / pengalaman 3D interaktif orang pertama (replika kantor studio Pebble Craft Collective, bukan toko atau situs layanan)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Pebble Craft Collective
- URL: https://pebblecraftcollective.example
- Jenis situs: showcase / pengalaman 3D interaktif orang pertama (replika kantor studio Pebble Craft Collective, bukan toko atau situs layanan)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Pebble Craft Collective | Pebble Craft Collective"

## §2. PETA SITUS

Situs SATU HALAMAN LIVE di host ini (homepage saja) + halaman 404 untuk semua path lain; halaman ter-link paling penting adalah https://pebblecraftcollective.example (situs studio terpisah).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404 (H1 "404", H2 "This page could not be found.", tanpa tombol/link) |
| About | /about | Diketik langsung — 404 (sama) |
| Blog | /blog | Diketik langsung — 404 (sama) |
| Contact | /contact | Diketik langsung — 404 (sama); tidak ada form |
| Careers | /careers | Diketik langsung — 404 (sama) |
| Pebble Craft Collective (situs studio) | https://pebblecraftcollective.example | Link "pebblecraftcollective.example" di homepage (dibuka via URL langsung, bukan diklik dari pengalaman) |

Catatan peta situs:

- Semua halaman 404 adalah halaman Next.js putih polos yang identik (H1 "404", H2 "This page could not be found.", tanpa tombol atau link).
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman 404, teks overlay |
| Hitam | #111111 | Teks utama |
| Abu-abu gelap | #2A2A2A | Canvas kantor 3D (perkiraan) |
| Abu-abu | #6B7280 | Teks sekunder |

## §4. TIPOGRAFI

- Font sans-serif untuk judul dan isi (teramati).
- H1 "Pebble Craft Collective - the Pebble Craft Collective studio in 3D" (ditampilkan sebagai "Pebble Craft Collective").
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu layar penuh: overlay intro/kontrol di atas canvas kantor 3D full-screen.
- Tidak ada header, menu nav, atau footer.
- Scrolling ke bawah 2 halaman tidak mengubah apa pun.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://pebblecraftcollective.example) — hanya satu section:

1. Overlay intro/kontrol di atas canvas kantor 3D full-screen — H1 "Pebble Craft Collective - the Pebble Craft Collective studio in 3D" (ditampilkan sebagai "Pebble Craft Collective"); subtext: studio 3D interaktif yang dijelajahi orang pertama dari browser; berjalan di antara dua workstation dan melihat-lihat ruang kerja; dibangun di Blender dengan baked lighting dan di-render di browser dengan React Three Fiber; tombol "ENTER THE Pebble Craft Collective"; "CONTROLS": "W" "A" "S" "D" — "Walk around · arrow keys too"; "Look around"; "Shift" — "Go faster"; "E" — "Interact · near highlighted objects"; "Esc" — "Release the cursor"; "Made by" + link "Pebble Craft Collective" + ", the studio this Pebble Craft Collective belongs to."; "The studio behind this Pebble Craft Collective" + link "pebblecraftcollective.example"; grup radio "Pebble Craft Collective desk radio": "Turning the radio on opens a direct browser connection to the selected third-party radio station."; tombol "Turn the radio on", "Previous station" [disabled], "Next station" [disabled]; "Radio volume" — 70; "Radio off."

Pebble Craft Collective (https://pebblecraftcollective.example): judul "Pebble Craft Collective | Sviluppo Web, Software & AI"; H1 "Web immersivo, software solido"; subtext "Esperienze web animate e 3D, software su misura e automazioni AI che fanno crescere il tuo business."; nav "Home" "Servizi" "Progetti" "Team" "Blog" "Contatti"; statistik "15+" "SETTORI", "5+" "ANNI".

## §7. PER SECTION

- Loader: teks "Pebble Craft Collective" / "LOADING THE Pebble Craft Collective" / counter persentase. Teramati di "0%" di load pertama, "64%" di tengah load pada reload 2, "97%" di reload 1, lalu "100%". Durasi tidak tercatat (tidak di-timing secara presisi); kedua reload selesai dalam hitungan detik.
- Overlay intro: H1, subtext, tombol "ENTER THE Pebble Craft Collective", "CONTROLS" (W/A/S/D, "Look around", "Shift", "E", "Esc"), "Made by" + link "Pebble Craft Collective", "The studio behind this Pebble Craft Collective" + link "pebblecraftcollective.example", grup radio "Pebble Craft Collective desk radio" (tombol "Turn the radio on", "Previous station" [disabled], "Next station" [disabled], "Radio volume" — 70, "Radio off.").
- Canvas 3D: kantor studio Pebble Craft Collective full-screen di belakang overlay intro; framing tampak tidak berubah antar screenshot yang diambil beberapa detik terpisah saat intro ditampilkan.
- Halaman 404: H1 "404"; H2 "This page could not be found."; tanpa tombol atau link.
- Harga: tidak ada harga, plan, mata uang, atau angka uang yang terlihat di mana pun yang diamati di pebblecraftcollective.example. (Di pebblecraftcollective.example saja, angka ilustratif muncul di dalam mock-up dashboard — "€180" "€151" "€240" "€320", "12.450€" — bukan daftar harga.)
- Video: tidak ada elemen video atau video embedded yang terlihat di pebblecraftcollective.example; visualnya adalah canvas 3D. Tidak ada autoplay, tidak ada durasi. (Audio saja: radio meja, mati secara default.)
- Cookie banner / pop-up / modal / form: di pebblecraftcollective.example tidak ada — tidak ada cookie banner, pop-up, modal, atau form yang terlihat. Tidak ada field form. Catatan, di situs terpisah pebblecraftcollective.example (tidak diklik): banner "Informativa sui Cookie" dengan tombol "RIFIUTA", "ACCETTA", "PERSONALIZZA".

## §8. KOMPONEN & INTERAKSI

- Loader "LOADING THE Pebble Craft Collective" + counter persentase (0% → 64% → 97% → 100%).
- Overlay intro/kontrol di atas canvas kantor 3D full-screen.
- Tombol "ENTER THE Pebble Craft Collective" (walkthrough tidak diklik/diuji).
- Grup radio meja ("Turn the radio on", "Previous station" [disabled], "Next station" [disabled], "Radio volume" — 70, "Radio off." — fungsi tidak diuji).
- Tidak ada animasi scroll, carousel, marquee, counter lain, fade, atau typing yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "LOADING THE Pebble Craft Collective" + counter persentase menghitung naik | Page load | Loader "Pebble Craft Collective" / "LOADING THE Pebble Craft Collective" + counter 0% → 64% → 97% → 100% | tidak tercatat | V |
| 2 | Canvas 3D kantor tampil di belakang overlay intro | Page load | Framing kantor 3D di belakang overlay intro tampak tidak berubah antar screenshot yang diambil beberapa detik terpisah | tidak tercatat | V |
| 3 | Walkthrough orang pertama "ENTER THE Pebble Craft Collective" | Klik "ENTER THE Pebble Craft Collective" | Walkthrough (WASD/arrow, mouse look, Shift, interaksi "E", Esc) tidak diklik/diuji | tidak tercatat | B |
| 4 | "Turn the radio on" / ganti stasiun / volume | Klik | Fungsi radio tidak diuji | tidak tercatat | B |
| 5 | Objek yang bisa diinteraksi di dalam kantor 3D | Klik "E" di dekat objek | Objek yang bisa diinteraksi tidak diuji | tidak tercatat | B |
| 6 | Link "Pebble Craft Collective" dan "pebblecraftcollective.example" dari dalam pengalaman | Klik | Link tidak diklik dari dalam pengalaman (pebblecraftcollective.example dibuka via URL langsung) | tidak tercatat | B |
| 7 | Sub-halaman pebblecraftcollective.example | Klik | Sub-halaman pebblecraftcollective.example tidak dibuka/diuji | tidak tercatat | B |
| 8 | Konten di balik overlay intro | Klik "ENTER THE Pebble Craft Collective" | Konten di balik overlay intro tidak terverifikasi | tidak tercatat | B |
| 9 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 10 | Cookie banner setelah masuk ke kantor | Klik "ENTER THE Pebble Craft Collective" | Apakah banner cookie muncul setelah masuk ke kantor belum terverifikasi | tidak tercatat | B |
| 11 | Durasi loader persis | Page load | Durasi loader tidak di-timing secara presisi (kedua reload selesai dalam hitungan detik) | tidak tercatat | B |
| 12 | Video | Page load | TIDAK ADA video — visualnya adalah canvas 3D | tidak tercatat | X |
| 13 | Scroll memunculkan section baru | Scroll | TIDAK ADA — scrolling 2 halaman tidak mengubah apa pun | tidak tercatat | X |
| 14 | Carousel | Otomatis / klik | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 15 | Marquee | Otomatis | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 16 | Counter animasi selain loader | Scroll | TIDAK ADA animasi counter lain yang teramati | tidak tercatat | X |
| 17 | Fade | Page load / scroll | TIDAK ADA fade yang teramati | tidak tercatat | X |
| 18 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 19 | Cookie banner di pebblecraftcollective.example | Page load | TIDAK ADA cookie banner yang terlihat di halaman yang dibuka | tidak tercatat | X |
| 20 | Form | Page load | TIDAK ADA form yang terlihat | tidak tercatat | X |
| 21 | Pop-up / modal | Page load | TIDAK ADA pop-up atau modal yang terlihat | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 19 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pebblecraftcollective.example — dicek terminal 27 Nov 2026, homepage 18.101 byte, CSS 1 file, total 35.843 karakter.
- Font: Shrikhand (display) + Work Sans (body, variable 100–900); woff2 `37118adc619b7803-s.p.3kq6k02b2ysv1.woff2` (Work Sans), `7dd9e3f8db56a270-s.p.39s7a4ecmnvyy.woff2` (Shrikhand).
- Warna token: #fff, #101011, #040f0f, #c0392b, #e7d7c1, #d4af37.
- Prompt box / elemen utama: tidak ada; H1 sr-only (visually hidden) di `#seo-scene-text`: "Pebble Craft Collective - the Pebble Craft Collective studio in 3D".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Entrance (`.gf-rise-in`, opacity 0 → 1, translateY 6px) | 0.18s | ease-out | CSS |
  | Indikator putar HP (`.gf-turn-phone`) | 2.6s, infinite | ease-in-out | CSS |
  | Transisi umum | — | — | tidak ada `transition:` sama sekali di CSS |
- Layout & mobile: breakpoint min-width 48rem (768px); `@media (hover:hover)`; `prefers-reduced-motion: reduce` ada (3 aturan).
- Yang BELUM TERAMATI: durasi loader counter (JS/React Three Fiber, tidak ada di CSS); durasi walkthrough / radio / interaksi 3D (JS/WebGL); tidak ada `transition:` di CSS situs ini.


## §9. ALUR

- Masuk kantor: klik "ENTER THE Pebble Craft Collective" (tidak diklik/diuji) → walkthrough orang pertama (WASD/arrow, mouse look, Shift, "E", Esc — tidak diuji).
- Mendengarkan radio: klik "Turn the radio on" (tidak diuji).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada header, menu nav, footer, link, copyright, atau detail kontak di pebblecraftcollective.example; tidak ada halaman live selain homepage (semua path lain 404); tidak ada harga; tidak ada video; tidak ada cookie banner, pop-up, modal, atau form; tidak ada animasi scroll, carousel, marquee, counter lain, fade, atau typing.

## §12. YANG BELUM PASTI

- "ENTER THE Pebble Craft Collective" dan walkthrough orang pertama (WASD/arrow keys, mouse look, Shift, interaksi "E" dengan objek yang di-highlight, Esc); "Turn the radio on" / ganti stasiun / volume; objek apa pun yang bisa diinteraksi di dalam kantor 3D; link "Pebble Craft Collective" dan "pebblecraftcollective.example" dari dalam pengalaman (pebblecraftcollective.example dibuka via URL langsung); semua sub-halaman pebblecraftcollective.example; konten apa pun di balik overlay intro; tampilan mobile/responsif; apakah pebblecraftcollective.example menampilkan banner cookie setelah masuk ke kantor; durasi loader persis.
- Walkthrough 3D direplika dengan panel/canvas berlabel jujur (animasi CSS sederhana), BUKAN WebGL penuh, karena walkthrough asli tidak diuji dan WebGL asli tidak dibangun.
