# Spesifikasi Replika — Monolith Atelier Prime

- **URL situs:** https://monolithatelierprime.example
- **Nama situs:** Monolith Atelier Prime
- **Jenis situs:** Portofolio (studio desain interior / art direction)
- **Tanggal observasi:** Kamis, 26 November 2026, 12:52–12:55 +03 (09:52–09:55 UTC), observasi visual live desktop (viewport 1919×998)
- **Sumber observasi:** `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Monolith Atelier Prime"
- **Catatan:** nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- **Nama:** Monolith Atelier Prime
- **URL:** https://monolithatelierprime.example
- **Jenis situs:** Portofolio — studio desain interior / art direction Paris, didirikan oleh Giovanna de Bosredon.
- **Tanggal observasi:** 26 November 2026.

## 2. PETA SITUS

Situs ini adalah situs **DUA HALAMAN** saja:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://monolithatelierprime.example | Logo tengah "A" / URL langsung |
| About | https://monolithatelierprime.example | Link nav "INFO" di header |

Halaman yang **TIDAK ADA** (semua diam-diam redirect ke homepage, tanpa halaman 404, tanpa pesan):

| URL yang dicoba | Perilaku |
|---|---|
| https://monolithatelierprime.example | Redirect diam-diam ke https://monolithatelierprime.example |
| https://monolithatelierprime.example | Redirect diam-diam ke https://monolithatelierprime.example |
| https://monolithatelierprime.example | Redirect diam-diam ke https://monolithatelierprime.example |
| https://monolithatelierprime.example | Redirect diam-diam ke https://monolithatelierprime.example |

Tidak ada halaman proyek individual — slide carousel homepage BUKAN link ke halaman proyek. Tidak ada halaman sign-in, tidak ada halaman pekerjaan, tidak ada halaman kontak (kontak hanya email/alamat di kartu footer /about).

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Off-white / cream | #F4EFE8 (perkiraan) | Latar loader full-screen; latar halaman /about |
| Hitam | #111111 (perkiraan) | Kata "Monolith Atelier Prime" di loader; teks utama |
| Putih | #FFFFFF (perkiraan) | Teks overlay di atas foto carousel homepage |
| Abu-abu netral | #8A8A8A (perkiraan) | Teks sekunder / caption |

Tidak ada warna aksen kuat yang teramati. Situs didominasi foto proyek (diganti blok berlabel CSS di replika) dengan overlay teks minimal.

## 4. TIPOGRAFI

- **Font display / judul:** serif (italic serif untuk caption slide; serif raksasa untuk kata "Monolith Atelier Prime" di loader).
- **Font isi / label:** sans-serif untuk label nav, counter slide, dan teks isi /about.
- **Berat:** regular untuk teks isi; caption slide memakai italic serif.
- **Alignment:** caption slide di bawah gambar; nav overlay tersebar di empat sudut + tengah atas.
- **Ukuran relatif:** kata "Monolith Atelier Prime" di loader sangat besar (memenuhi lebar layar); judul section /about berukuran sedang; teks isi /about ukuran normal.
- **Line-height:** tidak tercatat.

## 5. LAYOUT UMUM

- **Homepage:** full-bleed, satu carousel gambar full-screen; tidak ada container, tidak ada section di bawah carousel, tidak ada footer.
- **/about:** halaman scroll normal dengan section berurutan dari atas ke bawah, diakhiri kartu footer besar "Monolith Atelier Prime".
- **Header:** overlay fixed di atas konten (tanpa menu konvensional), elemen tersebar: kiri atas, tengah atas, kanan atas, kiri bawah, kanan bawah.
- **Radius sudut:** tidak tercatat (tidak ada elemen membulat yang teramati).
- **Bayangan:** tidak tercatat.
- **Garis pemisah:** tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://monolithatelierprime.example)
1. Loader "Monolith Atelier Prime" (sesaat, di setiap navigasi)
2. Carousel gambar full-screen (14 slide) + caption slide + counter "01/14" + tombol "Previous slide" / "Next slide"
3. Header/nav overlay fixed (empat sudut + logo tengah)
4. (Tidak ada section lain — scrolling tidak melakukan apa-apa; tidak ada footer.)

### /about (https://monolithatelierprime.example)
1. Loader "Monolith Atelier Prime" (sesaat, di setiap navigasi)
2. Intro "Monolith Atelier Prime"
3. "Mission"
4. "Services"
5. "Meet Giovanna"
6. "Clients"
7. "Collaborations"
8. "Press"
9. Kartu footer besar "Monolith Atelier Prime" (kontak)

## 7. PER SECTION

### 7.1 Homepage — Loader
- Setiap navigasi (load homepage, reload, /about, dan setiap redirect) pertama menampilkan layar full-screen off-white/cream dengan satu kata serif hitam raksasa "Monolith Atelier Prime" di tengah, lalu hilang untuk menampilkan halaman.
- Durasi: tidak tercatat — sudah hilang pada observasi berikutnya beberapa detik kemudian di setiap kesempatan; tidak diukur waktunya.

### 7.2 Homepage — Header / nav (overlay fixed)
- Kiri atas: "@AUGURI_AUGURI" (link Instagram).
- Tengah atas: logo geometris "A" oval (link "Monolith Atelier Prime", mengarah ke home).
- Kanan atas: "INFO" (link ke /about).
- Kiri bawah: "@GIOVANNADEBOSREDON".
- Kanan bawah: "NEWSLETTER" (link Substack eksternal https://monolithatelierprime.example — membuka tab baru ke "Giovanna de Bosredon | Substack", yang menawarkan "Subscribe" / "Sign in" di Substack; BUKAN form on-site).
- Tidak ada menu konvensional, tidak ada tombol CTA lain.

### 7.3 Homepage — Carousel full-screen
- TIDAK ada H1 hero, subtext, atau tombol hero.
- Seluruh halaman adalah satu carousel gambar full-screen: **14 slide**, counter **"01/14"**, tombol **"Previous slide"** / **"Next slide"**.
- Caption slide dalam italic serif + sans-serif, contoh: "Project Les Sources de Caudalie / Photographed by Alexis Narodetzky".
- Mengklik "Next slide" mengganti gambar + caption dan meng-update counter (teramati: 01/14 → 02/14; Les Sources de Caudalie / Alexis Narodetzky → Les Sources de Caudalie / Clément Gérard).
- Scrolling tidak melakukan apa-apa — tidak ada section di bawah carousel dan tidak ada footer di homepage.
- Slide BUKAN link ke halaman proyek.
- Tidak ada footer, email, telepon, atau copyright di homepage.
- **5 proyek / 14 slide:**
  - Les Sources de Caudalie ×5 (Alexis Narodetzky ×4, Clément Gérard ×1)
  - Hôtel Folie ×3 (Nolwenn Pernin)
  - Hôtel Dalila ×2 (Jeanne Perrotte)
  - Laouadie ×2 (Clément Gérard)
  - Chanzy ×2 (Nolwenn Pernin, Ludovic Balay)
- Daftar slide (urutan persis di dalam tiap proyek tidak tercatat; urutan proyek mengikuti observasi):
  1. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  2. Les Sources de Caudalie — Photographed by Clément Gérard
  3. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  4. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  5. Les Sources de Caudalie — Photographed by Alexis Narodetzky
  6. Hôtel Folie — Photographed by Nolwenn Pernin
  7. Hôtel Folie — Photographed by Nolwenn Pernin
  8. Hôtel Folie — Photographed by Nolwenn Pernin
  9. Hôtel Dalila — Photographed by Jeanne Perrotte
  10. Hôtel Dalila — Photographed by Jeanne Perrotte
  11. Laouadie — Photographed by Clément Gérard
  12. Laouadie — Photographed by Clément Gérard
  13. Chanzy — Photographed by Nolwenn Pernin
  14. Chanzy — Photographed by Ludovic Balay
- Catatan jujur: urutan slide di dalam tiap proyek tidak tercatat dari observasi; daftar di atas mempertahankan jumlah dan fotografer per proyek seperti teramati, dan urutan antar-slide di dalam proyek yang sama adalah susunan replika, bukan urutan terverifikasi.

### 7.4 /about — Intro "Monolith Atelier Prime"
- Judul halaman: "About — Monolith Atelier Prime".
- Teks: "Monolith Atelier Prime is a Paris-based interior design and art direction studio founded by Giovanna de Bosredon."
- Teks: "Monolith Atelier Prime is a design studio where art direction and interior architecture converge."
- "Giovanna de Bosredon" (potret, caption "Giovanna, at home in Paris").

### 7.5 /about — "Mission"
- Teks: "Our mission is to turn every place into an experience — a living, breathing environment shaped by intention, guided by authenticity, and designed to spark emotion."

### 7.6 /about — "Services"
Daftar layanan (persis):
- Art Direction
- Architecture & Interior Design
- Branding & Graphic Design
- Graphic Identity
- Website Creation
- Artwork Direction / Curation
- Photography Direction
- Events
- Social Media
- Creative Consulting

### 7.7 /about — "Meet Giovanna"
- Teks: "Giovanna de Bosredon, founder and artistic director of Monolith Atelier Prime, is an interior architect and art director."
- Bio (diringkas dari observasi): lahir di Italia, berbasis di Paris; belajar fashion di Paris dan London, desain interior di Paris; bekerja di fashion/art direction di New York dan Paris; mendirikan Monolith Atelier Prime pada 2019.

### 7.8 /about — "Clients"
Daftar klien (persis seperti teramati):
- Les Sources de Caudalie
- Hôtel Folie
- Hôtel Dalila
- Mouture
- Marin Montagut
- Alfred Hôtel
- Sohoma
- Bienaimé
- Atalante Hôtels
- Grand Hôtel Richer
- Hôtel Le… / Biarritz (satu entri terpotong di teks halaman — jangan dikarang)
- Hôtel de l'Abbaye
- dan lainnya

### 7.9 /about — "Collaborations"
- Teks: "We build long-term relationships with photographers, artists, and craftsmen who share our values."

### 7.10 /about — "Press"
- Tab tahun: "2025", "2024", "2020" — hanya tab 2025 yang dilihat; tab 2024/2020 tidak terverifikasi.
- Outlet yang termasuk (tab 2025): AD, The New York Times, Vogue, GQ, Elle Décoration, The Times, AD Germany, Vanity Fair, Harper's Bazaar, Casa Vogue, Architectural Digest, L'Officiel, MilK Magazine, T Magazine, Air France Magazine, The Telegraph, Wall Street Journal, Condé Nast Traveler, Financial Times, Le Figaro, Madame Figaro, Glamour, Grazia, Marie Claire, IDEAT, Elle, Monocle.

### 7.11 /about — Kartu footer (besar "Monolith Atelier Prime")
- "Giovanna de Bosredon"
- "Founder & Artistic Director"
- "Monolith Atelier Prime"
- "Interior architecture, Art direction, Branding & Graphic design"
- "hello@monolithatelierprime.example"
- "+33 6 61 37 40 34"
- "10 rue Voltaire, 75011 Paris"
- "Instagram"
- Tidak ada baris copyright di kedua halaman.

## 8. KOMPONEN & INTERAKSI

- **Loader "Monolith Atelier Prime":** tampil di setiap navigasi pertama, lalu hilang. Durasi tidak tercatat.
- **Carousel homepage:** manual, tombol "Previous slide" / "Next slide"; gambar + caption + counter berubah saat tombol diklik. Autoplay TIDAK dikonfirmasi (counter belakangan terlihat di 12/14, mungkin menyiratkan autoplay, tapi tidak diukur waktunya atau dikonfirmasi — replika memakai carousel manual saja).
- **Link nav "INFO":** mengarah ke /about. **Logo tengah:** mengarah ke home.
- **"NEWSLETTER":** link eksternal ke Substack (https://monolithatelierprime.example), BUKAN form on-site.
- **Tab tahun "Press":** "2025", "2024", "2020"; hanya 2025 yang dilihat — tab 2024/2020 tidak terverifikasi.
- **Scroll:** homepage — scrolling tidak melakukan apa-apa; /about — scroll normal menampilkan section-nya.
- **Tidak ada:** video, form on-site, cookie banner, pop-up, modal, sign-in, harga, plan.

### §8A — Tabel gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "Monolith Atelier Prime" muncul lalu hilang | Setiap navigasi pertama (load, reload, /about, redirect) | Layar full-screen off-white/cream dengan satu kata serif hitam raksasa "Monolith Atelier Prime" di tengah, lalu hilang dan halaman tampil | tidak tercatat | V |
| 2 | Carousel berganti gambar + caption | Klik tombol "Next slide" / "Previous slide" | Gambar full-screen dan caption (italic serif + sans-serif) berganti ke slide berikutnya/sebelumnya | 1000ms cubic-bezier(.645,.045,.355,1) (transform .c-home-carousel_media); gambar 1200ms cubic-bezier(.455,.03,.515,.955) (transform img carousel, global.css) | V |
| 3 | Counter slide ter-update | Klik tombol "Next slide" / "Previous slide" | Counter berubah, teramati 01/14 → 02/14 | tidak tercatat | V |
| 4 | Section /about tampil saat scroll | Scroll halaman /about | Section-section tampil mengikuti scroll normal halaman | 600ms cubic-bezier(.215,.61,.355,1) (translateY 30px + opacity, class .u-anim; stagger 100ms per elemen, global.css) | V |
| 5 | Durasi / easing hilangnya loader | Setiap navigasi pertama | Waktu dan cara loader menghilang (fade atau potong langsung) | tidak tercatat | B |
| 6 | Jenis transisi antar-slide carousel | Klik tombol "Next slide" / "Previous slide" | Apakah slide berganti dengan fade, geser, atau potong langsung | Transform (geser), bukan fade — 1000ms cubic-bezier(.645,.045,.355,1) (media); gambar 1200ms cubic-bezier(.455,.03,.515,.955) | B |
| 7 | Autoplay carousel | Tidak ada pemicu yang dikonfirmasi | Counter belakangan terlihat di 12/14 — mungkin menyiratkan autoplay, tapi tidak diukur waktunya atau dikonfirmasi | tidak tercatat | B |
| 8 | Pergantian isi tab tahun "Press" (2024 / 2020) | Klik tab "2024" / "2020" | Hanya tab 2025 yang dilihat; isi dan perilaku tab 2024/2020 tidak terverifikasi | 600ms cubic-bezier(.215,.61,.355,1) (opacity, .c-about_press > *, global.css) | B |
| 9 | Hover state (link nav, tombol slide, slide) | Hover kursor | Perubahan visual saat hover tidak diuji | 600ms cubic-bezier(.215,.61,.355,1) (color/opacity — transisi umum hover, global.css) | B |
| 10 | Marquee / ticker teks berjalan | — | Tidak ada di situs | — | X |
| 11 | Animated counter (angka menghitung naik) | — | Tidak ada di situs; angka yang ada (counter slide, tahun, telepon) statis | — | X |
| 12 | Cookie banner / pop-up / modal muncul | — | Tidak ada di situs | — | X |
| 13 | Video autoplay / pemutaran video | — | Tidak ada elemen video di situs | — | X |

Terdokumentasi: 4 gerakan. Belum teramati: 9 gerakan/elemen.

## 9. ALUR

Tidak ada alur form, keranjang, checkout, atau pencarian di situs ini.
- Navigasi: klik "INFO" → /about; klik logo tengah → home; klik "NEWSLETTER" → tab baru Substack eksternal.
- Carousel: klik "Next slide" → slide berikutnya + caption baru + counter naik; klik "Previous slide" → slide sebelumnya + counter turun.
- Redirect: mengunjungi /pricing, /blog, /contact, atau /careers → diam-diam menampilkan homepage (tanpa 404, tanpa pesan).

## 10. RESPONSIF

- Hanya viewport desktop yang terverifikasi (1919×998).
- Layout mobile dan tablet: belum terverifikasi — tidak ditebak, tidak diisi asumsi.

## 11. YANG TIDAK ADA

- Tidak ada H1 hero, subtext, atau tombol hero di homepage.
- Tidak ada harga, nama plan, toggle billing, free plan, atau free trial di mana pun.
- Tidak ada halaman /pricing, /blog, /contact, /careers (semuanya redirect diam-diam ke homepage).
- Tidak ada video (0 elemen `<video>`).
- Tidak ada form on-site (termasuk form kontak dan form newsletter on-site).
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada sign-in / akun.
- Tidak ada daftar pekerjaan atau gaji.
- Tidak ada footer di homepage.
- Tidak ada baris copyright di kedua halaman.
- Tidak ada marquee, animated counter, atau autoplay yang terverifikasi.

## 12. YANG BELUM PASTI

- Durasi dan easing loader "Monolith Atelier Prime" (tidak tercatat; tidak diukur waktunya).
- Apakah carousel homepage maju otomatis (autoplay) — counter belakangan terlihat di 12/14, tapi tidak diukur waktunya atau dikonfirmasi; replika memakai carousel manual saja.
- Jenis dan durasi transisi antar-slide carousel.
- Isi tab tahun "Press" 2024 dan 2020 (hanya 2025 yang dilihat).
- Daftar klien lengkap di luar nama yang dikutip (satu entri terpotong di teks halaman: "Hôtel Le… / Biarritz").
- Urutan slide di dalam tiap proyek (jumlah dan fotografer per proyek terverifikasi; urutan antar-slide di dalam proyek yang sama tidak tercatat).
- Hover state untuk semua link dan tombol.
- Layout mobile / tablet.
- Halaman apa pun selain /, /about, /pricing, /blog, /contact, /careers (yang terakhir empat hanya terverifikasi sebagai redirect).
- Perkiraan hex warna adalah perkiraan visual, bukan nilai dari stylesheet.
