# Spesifikasi Replika 1:1 — SyncHarbor Works

- **URL:** https://syncharborworks.example
- **JENIS SITUS:** Company profile / landing page (Applied AI for food and beverage)
- **Tanggal observasi:** 25 Nov 2026, 18:36–18:51 WIB (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: SyncHarbor Works
- URL: https://syncharborworks.example
- Jenis situs: Company profile / landing page (Applied AI for food and beverage)
- Tanggal observasi: 25 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://syncharborworks.example)
- Halaman kedua: Contact (https://syncharborworks.example) — dicapai via tombol "See demo" (CTA).
- Halaman di balik login: "Login" di header TIDAK diklik (tanpa sign-in, sesuai instruksi observasi); isi di balik login BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Hero: foto full-bleed biru gelap moody.
- Headline: serif putih besar.
- Halaman putih di bawah dengan sub-heading serif hitam.
- Tombol: biru royal.
- Panel CTA hampir hitam dan footer gelap.

## 4. TIPOGRAFI

(described, no font names published)

- Headline: serif, besar.
- Sub-heading: serif, hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Hero foto full-bleed dengan headline di tengah, rendah di gambar.
- Section isi di atas putih.
- Panel CTA hampir hitam dengan tombol biru di kanan.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://syncharborworks.example)
1. Header
2. Hero
3. Intro — "What we do"
4. Dua kartu (Forward Deployed Engineers / SyncHarbor Works AI OS)
5. Customer Stories (carousel tiga tile)
6. CTA — "From problem to value, in weeks."
7. Footer

### Halaman Contact (https://syncharborworks.example)
1. Header
2. Dua kolom: teks + quote Woods (kiri), form (kanan)
3. Footer halaman Contact tidak dideskripsikan terpisah di laporan — BELUM TERAMATI.

## 7. PER SECTION

### 7.1 Header
- Logo putih lowercase "SyncHarbor Works" kiri atas.
- "Login" / "Demo" kanan atas.
- Login TIDAK diklik (tanpa sign-in, sesuai instruksi).
- Banner privasi (kanan bawah): "By using this website, you accept our Privacy Policy." hanya tombol "Accept" — diklik, banner hilang.

### 7.2 Hero
- Eyebrow: "Applied AI for food and beverage".
- Headline verbatim: "Solving food and beverage hardest problems" (tanpa "the" — seperti tertulis di situs).
- Gambar: foto close-up blueberry biru gelap sedikit blur memenuhi seluruh layar.
- Headline di tengah, rendah di gambar.

### 7.3 Intro
- Judul: "What we do" — Teks: "SyncHarbor Works brings together the AI platform, deployment teams and strategic partnership to transform how food and beverage enterprises operate."

### 7.4 Dua kartu
- "Forward Deployed Engineers" — "Our forward deployed team partners with you to identify the most critical problems, build the agents, prove the value and let them run." (foto: wanita strategist bicara dengan pria di laptop).
- "SyncHarbor Works AI OS" — "Agentic operating system for food and beverage enterprise that connects data, identifies opportunities, suggests solutions and executes." (foto: monitor menampilkan dashboard SyncHarbor Works AI OS dengan prompt "What do you want to know?").

### 7.5 Customer Stories
- Tiga tile:
  - "Go Local" — "Go Local delivers fresher, faster, lower-cost assortment with SyncHarbor Works" (foto gudang malam).
  - "Woods Foodservice" — "Woods Foodservice scales with AI: £1.3M annual savings through streamlined operations" (foto gelap).
  - "The Wholesale Group" — "The Wholesale Group cuts £3.2M waste and unlocks 4,800 hrs with SyncHarbor Works AI" (blok cokelat / oranye).
- Klik "Next story" menggeser carousel ke kiri — Go Local bergerak keluar layar kiri dan panah "← Previous story" muncul; apakah ada story lain di luar tiga ini BELUM TERAMATI.

### 7.6 CTA
- Panel hampir hitam: "From problem to value, in weeks. We embed with your team and own the outcome, end to end." dengan tombol biru "See demo →" di kanan.

### 7.7 Footer
- Gelap, logo "SyncHarbor Works", Company (Careers, Login, Let's talk), Legal (Terms of Use, AI Policy, Privacy Policy), "© 2026 SyncHarbor Works / All rights reserved", "Back to top".
- Tidak ada harga.

### 7.8 Halaman Contact (via "See demo")
- Dua kolom. Kiri: "See how we turn data into insights and automations instantly." plus quote Woods: "We chose to work with SyncHarbor Works because they spent time inside the operation, sitting with each department, understanding where the friction actually was and what good looked like for Woods specifically. The agents were designed alongside the team, not dropped in on top of them." — Lana Bahikah, Deputy Director, Woods Foodservice (foto portrait kecil).
- Kanan: "Fill out the form" — Company email (wajib, placeholder "Enter the email you use for work *"), First name, Last name, tombol biru "Submit"; catatan "By submitting this form, I confirm that I have read and understood SyncHarbor Works's Privacy Statement."
- Form TIDAK diisi / dikirim.

## 8. KOMPONEN & INTERAKSI

- Banner privasi: tombol "Accept" diklik, banner hilang.
- Hero: teks fade in saat gambar tiba; hero image loading progresif.
- Customer Stories: carousel; klik "Next story" geser ke kiri, panah "← Previous story" muncul.
- CTA: tombol "See demo →" menuju halaman Contact.
- Form Contact: field Company email (wajib), First name, Last name, tombol "Submit" — TIDAK diisi / dikirim, jadi perilaku submit BELUM TERAMATI.
- "Login": TIDAK diklik.
- "Back to top": TIDAK diklik — perilaku BELUM TERAMATI.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hero text fade-in — teks fade in saat gambar tiba | Load halaman — Hero | Terverifikasi | tidak tercatat |
| 2 | Hero image loading progresif — teks abu-abu pucat di atas gambar yang belum termuat | Load halaman — Hero | Terverifikasi | tidak tercatat |
| 3 | Carousel slide saat klik "Next story" — Go Local bergerak keluar layar kiri, panah "← Previous story" muncul | Klik "Next story" — Customer Stories | Terverifikasi | tidak tercatat |
| 4 | Section muncul saat scroll | Scroll — halaman | Terverifikasi | tidak tercatat |
| 5 | Story lain di luar tiga yang tampil di carousel | Klik "Next story" — Customer Stories | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

1. Banner privasi muncul (kanan bawah) → klik "Accept" → banner hilang.
2. Klik "Next story" → carousel geser ke kiri (Go Local keluar layar kiri), panah "← Previous story" muncul.
3. Klik "See demo →" → halaman Contact (https://syncharborworks.example).
4. Form Contact: TIDAK diisi / dikirim — perilaku submit BELUM TERAMATI.
5. Klik "Login": BELUM TERAMATI (tidak diklik).
6. Klik "Back to top": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader (tanpa logo screen / spinner di kedua reload).
- Tidak ada harga di halaman yang dikunjungi.
- Tidak ada keranjang / checkout di halaman yang dikunjungi.
- Tidak ada popup / newsletter di halaman yang dikunjungi (selain banner privasi).

## 12. YANG BELUM PASTI

- Apakah ada story lain di luar tiga yang tampil di carousel: BELUM TERAMATI.
- Perilaku submit form Contact: BELUM TERAMATI (form tidak diisi / dikirim).
- Perilaku "Back to top": BELUM TERAMATI (tidak diklik).
- Isi di balik "Login": BELUM TERAMATI (tanpa sign-in).
- Tujuan tautan "Demo" di header: BELUM TERAMATI (tidak diklik terpisah; "See demo →" menuju Contact).
- Footer halaman Contact: BELUM TERAMATI terpisah.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
