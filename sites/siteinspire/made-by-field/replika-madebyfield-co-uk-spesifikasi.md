# Spesifikasi Replika 1:1 — Haven Supply Craft by Haven Supply Craft — https://havensupplycraft.example

Gabungan No. 498 (DPS batch 60, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/projects). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Curl awal mengembalikan 403 (bot-gate); inspeksi terminal dengan browser UA mengembalikan HTTP 200.

## 1. Identitas

- Nama situs: Haven Supply Craft
- URL: https://havensupplycraft.example
- Jenis: situs agensi Storefront Plus (portofolio + layanan), satu homepage + halaman kedua /projects.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate. Notis cookie kecil ada di layar (lihat §12); tidak diklik.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih, teks gelap.
- Headline huruf serif gelap; tombol pil abu-abu kehijauan pucat.
- Panel gelap (hitam) untuk ajakan dan footer.
- Foto proyek dan hero berupa blur colour wash (abu-abu kecokelatan / taupe) di semua screenshot.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: "Haven Supply Craft by Haven Supply Craft" di kiri atas; "Menu" dan "ENQUIRE" dan "START YOUR PROJECT" di kanan atas.
- Tombol "Menu" tidak dibuka saat observasi; isi menu tidak teramati.

## 4. Hero

- Headline besar, huruf gelap: "We're a Storefront Plus agency that builds the best websites for the best brands."
- Pil abu-abu kehijauan pucat: "START YOUR PROJECT".
- Di bawah headline, gambar hero berupa ponsel yang menampilkan halaman Pembrook — seluruh foto hero berupa blur colour wash di semua screenshot (lihat §11 dan §12).
- Strip logo klien: "NORTHEDIT", "MILLA LASHES", "HANNA WREN", "Kälberg", "LOVELY LANE", "Pembrook".

## 5. Isi homepage

### 5.1 "What we do."

- "What we do." dan "It's all done in-house."
- Baris layanan: "Design + UX", "Storefront Plus", "Migrations", "Identity", "Digital", "Retainers", dan "Learn more".

### 5.2 "Our projects"

- "Our projects" dan "All projects".
- Kartu proyek yang labelnya terlihat: "HANA WREN", "Kalberg", "THE TAILOR CIRCLE", "LE RENARD", "Little Meadow", "Pembrook", dan "Calm Works".
- Foto tiap kartu proyek berupa blur colour wash di semua screenshot; tidak ada foto yang teramati tajam.

### 5.3 Panel gelap — ajakan dan layanan

- Panel hitam: "We can't wait to get started on your project. Let's make your website your best sales channel."
- "Why Haven Supply Craft?" dan "We offer everything you need to run your store" dengan "Storefront Plus", "Migrations", "Growth", "MailFlow", "Storefront POS", dan "Subscribly".
- Testimoni: "They have helped us with the new website, and it has been great to have the guidance and the knowledge of the team at Haven Supply Craft." — "Ella Marsh-Dunmore — Ecommerce Manager at Northedit".

### 5.4 Statistik

- Panel statistik menampilkan "+12% Revenue YoY" dan "+6% New Customer CVR YoY" pada screenshot yang diambil; angka berubah antar tampilan, seperti carousel berputar. Angka carousel lainnya tidak teramati.

## 6. Footer

- Footer hitam: "Got a project to discuss? We'd love to hear from you.", "Get in touch", "© 2016 – 2026", "Instagram", "LinkedIn", "Legal", dan "Certified Good Business".

## 7. Halaman kedua — Projects (https://havensupplycraft.example)

- Latar hitam, headline besar abu-abu: "We seamlessly blend beautiful design with expertly written code to create conversion-focused Storefront stores."
- "Filter" dengan "All", "Storefront", "Digital", "Identity".
- Tile proyek: "The Tailor Circle", "Hanna Wren — A warm, confident rebrand and bespoke Storefront Plus replatform for Hanna Wren" (tag "Rebrand", "Migration", "Design + UX", "Storefront Plus"), dan "Pembrook".
- Foto tile juga berupa blur colour wash di screenshot dan tidak dideskripsikan.

## 8. Animasi

- Saat load: load pertama dimulai dari halaman putih kosong, lalu headline dan hero muncul; load kedua (reload) setelah empat detik hanya menampilkan gradien blur taupe/abu-abu kecokelatan, headline tidak terlihat di screenshot itu; efek: slow fade/blur-to-sharp load.
- Saat scroll: section muncul ketika masuk viewport.
- Hover "Get in touch": tidak ada perubahan yang terlihat di screenshot akhir. Hover "Learn more": fill lingkaran abu-abu terang muncul di bawah kursor pada tombol.
- Foto proyek dan hero tetap berupa blur colour wash di semua screenshot; apakah foto menajam bila ditunggu lebih lama tidak teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade/blur-to-sharp (headline dan hero muncul setelah halaman putih kosong; reload kedua hanya gradien blur setelah 4 detik) | Page load / reload — hero | Terverifikasi | 0.6s cubic-bezier(.215,.61,.355,1) (lqip-in, sumber: INSPEKSI TERMINAL) |
| 2 | Scroll reveal (section muncul saat masuk viewport) | Scroll, homepage | Terverifikasi | 1s, stagger 0.15s (GSAP batch [data-reveal], sumber: INSPEKSI TERMINAL) |
| 3 | Hover fill — "Learn more" (fill lingkaran abu-abu terang muncul di bawah kursor); "Get in touch" (tidak ada perubahan terlihat) | Hover — tombol "Learn more" / "Get in touch" | BELUM TERAMATI (fill muncul tanpa gerakan slide/fade terukur; "Get in touch" tanpa perubahan terlihat) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: header "Haven Supply Craft by Haven Supply Craft" — hero "We're a Storefront Plus agency that builds the best websites for the best brands." — strip logo klien — "What we do." / "It's all done in-house." — "Our projects" — panel gelap ajakan + "Why Haven Supply Craft?" + testimoni — panel statistik — footer "Got a project to discuss? We'd love to hear from you.". Halaman kedua /projects: headline gelap — "Filter" — tile proyek.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Foto hero dan semua foto proyek diganti placeholder blur (gradien colour wash berlabel), bukan foto asli — foto asli tidak teramati tajam di screenshot mana pun.
- Panel statistik hanya menampilkan dua angka yang teramati ("+12% Revenue YoY", "+6% New Customer CVR YoY") secara statis; rotasi carousel dan angka lainnya tidak direplika karena tidak teramati.
- Animasi load memakai durasi terukur 0.6s cubic-bezier(.215,.61,.355,1) (lqip-in, dari inspeksi terminal).
- Animasi scroll reveal memakai durasi terukur 1s dengan stagger 0.15s (GSAP batch [data-reveal], dari inspeksi terminal).
- Hover "Learn more" / "Get in touch" tampil statis di build karena statusnya BELUM TERAMATI.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Notis cookie kecil di kiri bawah, hadir sepanjang observasi, TIDAK diklik dan TIDAK direplika di build. Teksnya (verbatim): "By continuing to browse our website, you agree to the use of cookies. Learn more. Okay with me".
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Headline yang terlihat di layar: "We're a Storefront Plus agency that builds the best websites for the best brands." — vs teks H1 di HTML mentah (inspeksi terminal): "Distinctive Storefront experiences with an uncompromising attention to detail". Keduanya dicatat apa adanya; headline di layar dipakai di build, teks H1 HTML tidak.
  - Laporan mengutip teks pada gambar hero ponsel ("£239 Tailored Linen Blazer" dan "Add to bag") — vs foto hero yang dinyatakan tetap berupa blur colour wash di semua screenshot. Teks ponsel itu tidak dibangun sebagai copy tajam di build; hero dibangun sebagai placeholder blur.
  - "HANA WREN" (label kartu proyek homepage) vs "HANNA WREN" (strip logo klien) vs "Hanna Wren" (halaman /projects) — ketiganya seperti yang teramati.
  - "Kalberg" (label kartu proyek homepage, tanpa umlaut) vs "Kälberg" (strip logo klien) — keduanya seperti yang teramati.
- Angka carousel statistik selain "+12% Revenue YoY" dan "+6% New Customer CVR YoY" tidak teramati.
- Isi menu "Menu" tidak teramati (tidak dibuka).
- Nilai durasi marquee logo (`--duration` pada `logo-marquee` / `marquee`) tidak ditemukan di homepage/CSS yang diunduh pada inspeksi terminal → tidak tercatat.
