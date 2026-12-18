# Prompt Replika 1:1 — OpenDesk Learn West — https://opendesklearnwest.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua internal (OUR STORY) didokumentasikan di §9 dan dibangun di build sebagai view kedua (klik "OUR STORY" di menu; klik "OpenDesk Learn West" kembali ke homepage).

# Spesifikasi Replika 1:1 — OpenDesk Learn West — https://opendesklearnwest.example

Gabungan No. 560 (DPS #360, batch 72 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:47 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 1× pada "Get in Touch" dan 1× pada "Change Country", satu halaman kedua dibuka (OUR STORY, internal). Teks HANYA dari screenshot (bukan page data). Form kontak TIDAK diisi, tidak ada login.

## 1. Identitas

- Nama situs: OpenDesk Learn West
- URL: https://opendesklearnwest.example
- Jenis: situs winery keluarga (Sauvignon Blanc Marlborough, Pinot Noir Central Otago), seksi full-screen dengan scroll-snap + halaman kedua Our Story internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman gelap (arang / hitam) dengan teks putih bergaya serif dan aksen emas.
- Ikon hamburger emas di kanan atas.
- Seksi full-screen dengan scroll-snap: OpenDesk Learn West (intro dua botol), Experience (kolase foto), Vineyards (gambar anggur hijau / anggur gelap), Contact Us (form + footer).
- Indikator vertikal 7 dot di tepi kanan.
- Alamat berubah per seksi: /experience/, /vineyards/, /contact-us/.
- Urutan halaman: OpenDesk Learn West — Experience — Vineyards — Contact Us.

## 3. Warna

- Latar gelap arang / hitam; teks putih.
- Aksen emas pada logo burung dan ikon hamburger.
- Foto full-bleed berwarna: kebun anggur, anggur, botol, dan orang.
- Tidak ada kode hex yang dicatat di observasi browser; inspeksi terminal DIBLOKIR (Cloudflare 520) sehingga tidak ada nilai hex terminal untuk situs ini.

## 4. Tipografi

- Teks display memakai huruf serif dengan spasi huruf lebar.
- Tidak ada nama font yang dicatat di observasi browser; inspeksi terminal DIBLOKIR sehingga tidak ada nama font terminal untuk situs ini.

## 5. Layout

- Seksi full-screen satu per satu (scroll-snap), satu seksi tampil penuh pada satu waktu.
- Indikator 7 dot vertikal di tepi kanan.
- Seksi OpenDesk Learn West: intro + dua botol berdampingan.
- Seksi Vineyards: gambar terbelah (anggur hijau / anggur gelap).
- Seksi Contact Us: form satu kolom + footer.

## 6. Komponen

- Wordmark "OpenDesk Learn West" dengan logo burung emas.
- Ikon hamburger emas (kanan atas).
- Indikator vertikal 7 dot (tepi kanan).
- Dua kartu wine: "MARLBOROUGH OpenDesk Learn West SAUVIGNON BLANC" dan "CENTRAL OTAGO OpenDesk Learn West PINOT NOIR", masing-masing dengan tautan "View tasting notes".
- Pemilih vintage: "Select a Vintage" / "2025 Sauvignon Blanc".
- Form kontak: "First Name" / "Last Name" / "Email Address" / "Message" / "SEND MESSAGE".
- "Change Country" dan "Our Office".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "THE LOVE FOR WINE & LAND"
- "OpenDesk Learn West is a family-run winery where a talent and love for great wine-making combines with a desire to preserve and enhance the land from which it comes. We craft exceptional Sauvignon Blanc from Marlborough, and elegant Pinot Noir from Central Otago, capturing the essence of New Zealand's finest grape growing regions in every bottle."
- "MARLBOROUGH OpenDesk Learn West SAUVIGNON BLANC"
- "CENTRAL OTAGO OpenDesk Learn West PINOT NOIR"
- "View tasting notes"
- "Select a Vintage" / "2025 Sauvignon Blanc"
- "CONTACT US" — "Get in Touch" — "We'd love to hear from you! Send us a message and we'll respond as soon as possible."
- "First Name" / "Last Name" / "Email Address" / "Message" / "SEND MESSAGE"
- "Our Office" / "Change Country" / "© 2026 OpenDesk Learn West"

## 8. Animasi

- Load: loading screen burung + outline emas + counter % ("12%" → "31%" → "100%"); load 1 menunggu >20 detik, load 2 >12 detik — itu waktu tunggu, BUKAN durasi animasi.
- Scroll: halaman snap ke seksi full-screen berikutnya, alamat berubah (/experience/, /vineyards/, /contact-us/), dot indicator pindah ke dot berikutnya.
- Hover 1× pada "Get in Touch" dan 1× pada "Change Country": tidak ada perubahan yang tertangkap di screenshot.
- Reload: loading screen kembali, lalu seksi Experience muncul kembali.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — loading screen burung + counter % | BELUM TERAMATI | tidak tercatat | Counter "12%" → "31%" → "100%"; tunggu >20 detik (load 1) / >12 detik (load 2) adalah waktu tunggu, BUKAN durasi |
| 2 | Scroll — snap ke seksi full-screen + dot indicator + alamat berubah | Terverifikasi | tidak tercatat | Snap ke seksi berikutnya; alamat berubah /experience/ /vineyards/ /contact-us/; dot pindah |
| 3 | Hover — "Get in Touch" / "Change Country" | BELUM TERAMATI | tidak tercatat | Di-hover 1× masing-masing; tidak ada perubahan yang tertangkap |
| 4 | Reload — loading screen dan seksi | BELUM TERAMATI | tidak tercatat | Loading screen kembali, lalu seksi Experience muncul kembali; ini pemuatan ulang, bukan gerakan terverifikasi |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- OUR STORY — internal: https://opendesklearnwest.example (dibuka lewat menu hamburger)
- Teks verbatim yang terlihat:
  - "OUR STORY"
  - "Generations in the making, OpenDesk Learn West was founded in 2009 to create exceptional OpenDesk Learn West from some of New Zealand's highest quality regions. Driven by one family's passion for great wine-making, our focus is on merging that vision with sustainable practices to craft OpenDesk Learn West that capture the essence of their environment, while improving the land that creates them. Great wine begins in the vineyard – we help it on its journey."
  - "Conservation" / "The Family"
- Item menu yang terlihat: "OpenDesk Learn West" / "EXPERIENCE" / "SERVING SUGGESTIONS" / "OUR STORY" / "VINEYARDS" / "CONTACT US".
- Halaman kedua ini dibangun di build sebagai view kedua (klik "OUR STORY" di menu; klik "OpenDesk Learn West" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- H1 "OpenDesk Learn West" adalah page title, TAPI tidak ada teks H1 yang terbaca di screenshot homepage — hanya wordmark "OpenDesk Learn West" + logo burung emas dan kata yang sama pada label botol. Di build, yang dibangun adalah wordmark "OpenDesk Learn West"; H1 tidak dikutip sebagai headline (lihat §12).
- Headline seksi Experience dan Vineyards tidak terbaca di screenshot — tidak dibangun sebagai teks (seksi dibangun dengan placeholder foto + label seksi).
- Body tasting-note untuk 2025 Sauvignon Blanc terpotong di screenshot — tidak dikutip lengkap dan tidak dilengkapi.
- Foto-foto (kebun anggur, anggur, botol, orang) memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Form kontak TIDAK diisi di observasi; di build dibangun statis (label dan kolom isian saja, tanpa pengiriman).
- Scroll-snap di build: seksi full-screen dengan scroll-snap + dot indicator 7 dot yang pindah mengikuti seksi aktif + label alamat yang berubah per seksi — tanpa durasi (durasi "tidak tercatat" di §8A).
- Inspeksi terminal DIBLOKIR Cloudflare 520 — tidak ada nilai terminal; observasi browser tetap berlaku (situs HIDUP, diobservasi penuh 2×).
- Tidak ada kontradiksi internal yang ditemukan dalam laporan observasi.

## 12. Yang TIDAK direplika / tidak teramati

- H1 "OpenDesk Learn West": page title saja, tidak ada teks H1 yang terbaca di screenshot homepage — tidak dibangun sebagai headline (hanya wordmark "OpenDesk Learn West").
- Headline seksi Experience: tidak ada teks headline yang terbaca di screenshot — tidak dibangun.
- Headline seksi Vineyards: tidak ada teks headline yang terbaca di screenshot — tidak dibangun.
- Body tasting-note 2025 Sauvignon Blanc: terpotong di screenshot ("Bursting with bright citrus, snow pea and pineapple on the nose. Intense and delicious, this wine sh...") — tidak dikutip lengkap, tidak dibangun.
- Seksi Serving Suggestions, Marlborough, dan Pinot Noir detail sebagai view full-screen terpisah: tidak teramati sebagai seksi terpisah — tidak dibangun.
- Loading screen burung + counter %: indikator loading (§8A BELUM TERAMATI), tidak direplika sebagai layar loading di build.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada video yang terlihat memutar; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3).

- HTTP: **520 Cloudflare** — ukuran balasan: **16 byte** (`error code: 520`), 1× percobaan, **TIDAK di-retry** (sesuai instruksi + catatan khusus: situs ini sudah 2× HTTP 520 saat curl sebelumnya).
- **BLOKIR terminal** — alasan: Cloudflare 520, bukan 403/429. Tidak ada file CSS yang bisa diunduh, tidak ada nilai terukur dari terminal.
- Blokir terminal TIDAK membatalkan observasi browser: laporan menyebut browser mengobservasi penuh 2× (load 1 >20 detik, load 2 >12 detik, semua seksi + halaman OUR STORY) — situs HIDUP, observasi browser berlaku.
- CATATAN PEMETAAN §8A (1/4): tidak dapat dibuat — tidak ada data terminal (loading screen burung + counter %, scroll-snap seksi full-screen, hover Get in Touch/Change Country, reload) — semua tetap "tidak tercatat" dari sisi terminal.
- Durasi terukur: TIDAK ADA. Font terukur: TIDAK ADA. Warna token terukur: TIDAK ADA. Breakpoint: TIDAK ADA. Ukuran teks: TIDAK ADA.
