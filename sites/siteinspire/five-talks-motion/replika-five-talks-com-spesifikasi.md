# Spesifikasi Replika 1:1 — Arjun Mehta 39

- **URL:** https://arjunmehta39.example (redirect ke https://arjunmehta39.example)
- **JENIS SITUS:** Situs event motion design — "Five Arjun Mehta 39 Motion", event untuk digital designer, developer, dan penggemar motion
- **Tanggal observasi:** 28 Nov 2026, ~03:07–03:20 Makkah, Env 1, live browser, load 2×
- **Sumber:** laporan inspeksi DPS batch 62 (laporan-inspeksi-batch-62-dps.md) — bagian No. 509 — + file terminal batch 62 (terminal-inspeksi-batch-62.md) — bagian 509
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di badan spesifikasi (described, no hex published). Nilai terukur dari inspeksi terminal (termasuk kode hex dan nama font) hanya ada di section INSPEKSI TERMINAL pada file prompt.
- **Catatan load:** homepage dimuat 2×. Tanpa modal cookie. Tanpa form yang diisi, tanpa login.

## 1. IDENTITAS

- Nama situs: Arjun Mehta 39
- URL: https://arjunmehta39.example (redirect ke https://arjunmehta39.example)
- Jenis situs: Situs event motion design — "Het motion-event voor digital designers, developers en vakfanaten"
- Tanggal observasi: 28 Nov 2026
- Judul tab: tidak tercatat di laporan
- Tidak ada login yang dicoba; tidak ada form yang diisi (tidak ada email yang dimasukkan ke newsletter).
- Embed video platform di bawah video event menampilkan "Video unavailable" / "This video is unavailable" dengan "Watch on the video platform" — dicatat sebagai artefak lingkungan browser observasi, masuk §12 SAJA, TIDAK dibangun di build.

## 2. PETA SITUS

- Homepage (https://arjunmehta39.example) — halaman utama, semua section di bawah ini
- Halaman kedua: Daan Hollander (https://arjunmehta39.example) — didokumentasikan di §7.8 dan direplika sebagai view terpisah di file yang sama
- Tautan navigasi lain yang TIDAK dibuka saat observasi (tujuan/isi tidak tercatat): "Programma", "FAQ" — hanya labelnya yang tercatat; "Het event", "Sprekers", "Locatie" adalah anchor ke section homepage

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar sangat gelap (navy gelap/hitam), teks putih.
- Kuning terang untuk pill tombol dan badge bundar.
- Blob lingkaran besar bergradien ungu-ke-teal yang menumpuk di atas heading.
- Teks marquee raksasa berupa outline (garis luar) — bukan teks solid.
- Tombol newsletter "Abonneer op onze nieuwsbrief" berwarna putih.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Sans condensed tebal untuk marquee raksasa dan nama-nama speaker.
- Sans kecil untuk body.
- Tidak ada nama font atau berat font yang terpublikasi di badan spesifikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Top bar: wordmark bertumpuk "five Arjun Mehta 39 motion" (kiri), navigasi "Het event", "Sprekers", "Locatie", "Programma", "FAQ", dan pill kuning "Uitverkocht" (kanan).
- Hero: marquee raksasa teks outline, tanggal event, dan paragraf intro.
- Seksi: "Het event" (foto, badge bundar, video), "Sprekers", marquee topik, "Locatie"/"Sponsors", footer.
- Blob gradien ungu-ke-teal menumpuk di atas/di sekitar heading dan bergerak mengikuti scroll.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur; nilai terminal ada di section INSPEKSI TERMINAL pada file prompt).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://arjunmehta39.example)
1. Top bar — "five Arjun Mehta 39 motion" | "Het event" "Sprekers" "Locatie" "Programma" "FAQ" | pill kuning "Uitverkocht"
2. Hero — marquee raksasa + "Arnhem – 1 juni 2023" + intro event
3. "Het event" — foto event, badge bundar kuning "Uitverkocht", video "MAGMA / POM POM / 9 DEC", kalimat terpotong
4. "Sprekers" — daftar speaker
5. Marquee topik — "…tion – Graphics in Motion –" (terpotong di kedua tepi)
6. "Locatie" / "Sponsors" — tombol "Meer over de locatie", logo sponsor
7. Footer — "Updates!", newsletter, "Contact", "Event by NINE", tautan, badge "Uitverkocht" kedua

### Halaman kedua — Daan Hollander (https://arjunmehta39.example)
1. "Hello Hollander"
2. Nama raksasa "Daan Hollander"
3. "Tech+Type+Motion"
4. Paragraf bio (baris terakhir terpotong)
5. Tautan "Website", "Instagram", "Vimeo" + catatan "De talk van Daan is in het Engels."

## 7. PER SECTION

### 7.1 Top bar
- Wordmark bertumpuk "five Arjun Mehta 39 motion" di kiri.
- Navigasi: "Het event", "Sprekers", "Locatie", "Programma", "FAQ".
- Pill kuning "Uitverkocht" di kanan.

### 7.2 Hero
- Marquee raksasa teks outline. Di screenshot hanya awalnya yang terlihat: "slap on some mot..." (terpotong di tepi kanan layar). Daftar frasa lengkap marquee ini berasal dari inventaris H1 di HTML situs (inspeksi terminal — 40× H1, semuanya teks marquee berulang):
  - "Emotion through motion – Let's slap on some motion lotion – Static identities are dead – Do the loco motion – I like to move it move it – Make it pop"
- Tanggal event: "Arnhem – 1 juni 2023".
- Paragraf intro, verbatim:
  - "Het motion-event voor digital designers, developers en vakfanaten. Ontdek hoe onze wervelende sprekers brands, websites en typografie in beweging brengen."

### 7.3 "Het event"
- Foto-foto event (tidak dideskripsikan rinci di laporan; build memakai placeholder berlabel tanpa gambar).
- Badge bundar kuning "Uitverkocht" mengelilingi ikon tiket.
- Video dengan poster "MAGMA / POM POM / 9 DEC" dan tombol pause (video memutar — lihat §8A baris 6).
- Kalimat di bawah video, terpotong di tepi bawah screenshot:
  - "In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van" (terpotong — kalimat tidak lengkap, jangan dilengkapi)
- Embed video platform di bawahnya menampilkan "Video unavailable" dan "This video is unavailable" dengan "Watch on the video platform" — artefak lingkungan, §12 SAJA, TIDAK dibangun.

### 7.4 "Sprekers"
- Heading: "Sprekers".
- Daftar speaker (nama + afiliasi seperti yang teramati):
  - "Daan Hollander" — "Hello Hollander"
  - "Joris Mertens" — "BRIGHT°FORM"
  - "Vera van der Sluis" — "Civic Media Lab"
  - "Frans Smeets" — "MAGMA"
  - "Saskia van den Hoek" — "MAGMA"
  - "Maarten van Dijk" — "Momento"
- Catatan di bawah daftar, verbatim:
  - "Alle Arjun Mehta 39 zijn in het Nederlands, behalve de talk van Daan (Engels)."

### 7.5 Marquee topik
- Marquee topik, terpotong di kedua tepi screenshot:
  - "…tion – Graphics in Motion –" (terpotong di kedua tepi — teks lengkap tidak tercatat, jangan ditebak)

### 7.6 "Locatie" / "Sponsors"
- Tombol: "Meer over de locatie" (tidak diklik saat observasi).
- Heading: "Sponsors".
- Logo sponsor yang terlihat di screenshot (sebagian terpotong): "Framewise", "Bright Tuesday", "Five Figures".
- Di build, logo sponsor hanya berupa nama teks — tanpa gambar logo.

### 7.7 Footer
- "Updates!"
- "Op de hoogte blijven over Five Arjun Mehta 39?"
- Tombol putih: "Abonneer op onze nieuwsbrief" (tidak ada email yang dimasukkan).
- "Volg op Instagram"
- "Contact"
- "Vragen over Arjun Mehta 39?"
- "hello@arjunmehta39.example"
- "Ticket kopen"
- "Event by"
- "NINE"
- "UX & Branding agency Nine combineert onderzoek, design en technologie tot gebruiksvriendelijke prod" (terpotong — kalimat tidak lengkap, jangan dilengkapi)
- Tautan: "Het event", "Sprekers", "Locatie", "FAQ", "Sponsor worden", "Vorige editie (2022)", "English"
- "Emotion through motion"
- "Five Arjun Mehta 39 Motion"
- Badge bundar kuning "Uitverkocht" kedua (sama seperti di §7.3).

### 7.8 Halaman kedua — Daan Hollander (https://arjunmehta39.example)
- "Hello Hollander"
- Nama raksasa: "Daan Hollander"
- "Tech+Type+Motion"
- Paragraf bio, verbatim (baris terakhir terpotong di tepi bawah):
  - "Daan is een motion graphic and 3d artist uit Hamburg met een focus op de combinatie van typografie en abstracte, algoritme gedreven, generatieve designs. Hij was onderdeel van het MOTION festival en featured in Tilted Magazine. Tijdens zijn talk neemt Daan je mee in zijn motion design proces." (baris terakhir terpotong — jangan dilengkapi)
- Tautan: "Website", "Instagram", "Vimeo".
- Catatan: "De talk van Daan is in het Engels."

### 7.9 Preloader — dibangun (lihat §8A baris 1)
- Layar kuning full-screen dengan teks "five Arjun Mehta 39 motion", menutupi halaman saat load, lalu berganti ke hero gelap.
- Di build, preloader kuning tampil saat load lalu memudar (fade) — durasi memudarnya tidak tercatat, memakai placeholder (lihat laporan-beda).

### 7.10 Blob gradien — dibangun (lihat §8A baris 4)
- Lingkaran/blob besar bergradien ungu-ke-teal yang menumpuk di atas/di sekitar heading dan bergerak mengikuti scroll.
- Di build, blob berupa lingkaran bergradien ungu-ke-teal yang bergeser mengikuti posisi scroll (via JavaScript).

## 8. KOMPONEN & INTERAKSI

- Preloader kuning full-screen "five Arjun Mehta 39 motion" saat load, lalu berganti ke hero gelap — TERVERIFIKASI.
- Marquee hero raksasa dan marquee topik: gerakan geser horizontal TIDAK terkonfirmasi dari screenshot — dibangun STATIS (tanpa animasi geser).
- Badge bundar kuning "Uitverkocht" berputar — TERVERIFIKASI, 68 detik linear infinite (svg di dalamnya 30 detik linear infinite reverse).
- Blob gradien ungu-ke-teal bergerak mengikuti scroll — TERVERIFIKASI (tidak ada perubahan bentuk yang terukur antar screenshot).
- Hover tombol putih "Abonneer op onze nieuwsbrief" (2×): tidak ada perubahan terlihat di screenshot — BELUM TERAMATI sebagai perubahan.
- Video event memutar (ditandai tombol pause pada posternya) — TERVERIFIKASI. Build tidak memutar video sungguhan (tanpa aset video) — area video berupa placeholder berlabel dengan tombol pause.
- Tidak ada form yang diisi, tidak ada login yang dicoba saat observasi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Preloader kuning full-screen "five Arjun Mehta 39 motion" menutupi halaman saat load, lalu berganti ke hero gelap | Page load / reload — seluruh halaman | Terverifikasi | tidak tercatat |
| 2 | Marquee hero raksasa + marquee topik bergeser horizontal | Load / otomatis — hero + marquee topik | BELUM TERAMATI | tidak tercatat |
| 3 | Badge bundar kuning "Uitverkocht" berputar mengelilingi ikon tiket (orientasi berbeda antar screenshot) | Otomatis — "Het event" + footer | Terverifikasi | 68 detik linear infinite |
| 4 | Blob gradien ungu-ke-teal bergerak mengikuti scroll (tidak ada perubahan bentuk yang terukur antar screenshot) | Scroll — di atas/di sekitar heading | Terverifikasi | tidak tercatat |
| 5 | Hover tombol putih "Abonneer op onze nieuwsbrief" (2×) — tidak ada perubahan terlihat di screenshot | Hover — footer | BELUM TERAMATI | tidak tercatat |
| 6 | Video event memutar (ditandai tombol pause pada poster "MAGMA / POM POM / 9 DEC") | Otomatis — "Het event" | Terverifikasi | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

- Load → preloader kuning full-screen "five Arjun Mehta 39 motion" → hero gelap: marquee raksasa (statis di build) + "Arnhem – 1 juni 2023" + "Het motion-event voor digital designers, developers en vakfanaten. Ontdek hoe onze wervelende sprekers brands, websites en typografie in beweging brengen." → "Het event": foto, badge "Uitverkocht" berputar, video "MAGMA / POM POM / 9 DEC" (tombol pause), "In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van" (terpotong) → "Sprekers": Daan Hollander, Joris Mertens, Vera van der Sluis, Frans Smeets, Saskia van den Hoek, Maarten van Dijk + "Alle Arjun Mehta 39 zijn in het Nederlands, behalve de talk van Daan (Engels)." → marquee topik "…tion – Graphics in Motion –" (terpotong) → "Locatie"/"Sponsors": "Meer over de locatie", "Framewise", "Bright Tuesday", "Five Figures" → footer: "Updates!", "Op de hoogte blijven over Five Arjun Mehta 39?", "Abonneer op onze nieuwsbrief", "Volg op Instagram", "Contact", "Vragen over Arjun Mehta 39?", "hello@arjunmehta39.example", "Ticket kopen", "Event by NINE", tautan, "Emotion through motion", "Five Arjun Mehta 39 Motion", badge "Uitverkocht" kedua.
- Klik nama "Daan Hollander" → halaman Daan Hollander: "Hello Hollander" + "Daan Hollander" + "Tech+Type+Motion" + bio (terpotong) + "Website", "Instagram", "Vimeo" + "De talk van Daan is in het Engels."
- Tombol "Meer over de locatie", "Ticket kopen", "Abonneer op onze nieuwsbrief", pill "Uitverkocht", dan tautan "Programma"/"FAQ" tidak diklik/diisi saat observasi — tujuannya tidak tercatat; di build inert.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (1919×998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada video yang memutar di build (build tanpa aset video sama sekali — area video berupa placeholder berlabel dengan tombol pause; tidak ada tag video/audio, tidak ada autoplay).
- Embed video platform "Video unavailable" TIDAK ada di build (masuk §12 saja — artefak lingkungan).
- Tidak ada gambar/foto di build (foto event dan logo sponsor hanya berupa placeholder/nama teks).
- Marquee TIDAK bergerak di build (dibangun statis — gerakan tidak terkonfirmasi).
- Tidak ada perubahan hover pada tombol newsletter di build (hover tanpa perubahan teramati).
- Badge "Uitverkocht" berputar 68 detik — svg di dalam badge berputar 30 detik reverse (lihat §8A baris 3 dan catatan di bawah ini): di build, teks melingkar badge berputar 68 detik linear infinite, dan ikon tiket di tengahnya berputar 30 detik linear infinite reverse.

## 12. YANG BELUM PASTI

- Embed video platform "Video unavailable" / "This video is unavailable" dengan "Watch on the video platform" — artefak lingkungan browser observasi, BUKAN elemen desain situs; TIDAK dibangun; JANGAN dinyatakan video situs asli tidak tersedia.
- Gerakan marquee (hero + topik): tidak terkonfirmasi dari screenshot — dibangun statis. Nilai marquee dari inspeksi terminal (32 detik / 48 detik linear infinite) adalah TERMINAL-ONLY (lihat section INSPEKSI TERMINAL pada file prompt) dan TIDAK masuk §8A, karena gerakan marquee tidak terkonfirmasi sebagai gerakan yang teramati.
- Hover tombol newsletter: nilai 0.2s ease-in-out dari inspeksi terminal adalah TERMINAL-ONLY dan TIDAK masuk §8A — nilai itu milik class tombol umum situs dan belum terkonfirmasi 1:1 ke tombol putih "Abonneer op onze nieuwsbrief" (varian putihnya belum terkonfirmasi ke HTML); observasi mencatat hover tanpa perubahan terlihat.
- Durasi preloader (baris 1), blob (baris 4), dan video (baris 6): tidak tercatat — tidak ada durasi CSS untuk ketiganya di inspeksi terminal.
- Blob: gradien ungu-ke-teal tidak ada di CSS situs (ada di JS komponen); tidak ada keyframes/transition CSS untuk blob.
- Nilai terminal lain yang tidak dipetakan ke §8A: unblur 1 detik linear, pulse 3 detik ease-out infinite, logoShadow 0.75 detik, click 0.6 detik ease-out — lihat section INSPEKSI TERMINAL pada file prompt.
- Kalimat "In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van" terpotong di tepi bawah screenshot — lanjutannya tidak tercatat, jangan dilengkapi.
- Marquee topik "…tion – Graphics in Motion –" terpotong di kedua tepi — teks lengkapnya tidak tercatat, jangan ditebak.
- Paragraf bio Daan Hollander terpotong di baris terakhir — lanjutannya tidak tercatat, jangan dilengkapi.
- Paragraf footer "UX & Branding agency Nine combineert onderzoek, design en technologie tot gebruiksvriendelijke prod" terpotong — lanjutannya tidak tercatat, jangan dilengkapi.
- Logo sponsor "Bright Tuesday" terpotong sebagian di screenshot; daftar sponsor lengkap tidak tercatat.
- Foto-foto event tidak dideskripsikan rinci di laporan; build memakai placeholder berlabel.
- Tujuan tautan "Programma", "FAQ", "Meer over de locatie", "Ticket kopen", "Sponsor worden", "Vorige editie (2022)", "English", "Volg op Instagram", dan tautan "Website"/"Instagram"/"Vimeo" di halaman Daan — tidak diklik, tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut di luar nilai terminal: tidak tercatat di laporan observasi.
