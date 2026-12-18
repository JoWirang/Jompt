# Spesifikasi Replika 1:1 — Camber Design Craft — https://camberdesigncraft.example

Gabungan No. 938 (DPS batch 148, CSSDA; DPS #738). Diobservasi live 29 Nov 2026 ~15:47–16:00 local time, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua /whatwedo/. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner, pop-up, atau chat widget terlihat.

## 1. Identitas

- Nama situs: Camber Design Craft
- URL: https://camberdesigncraft.example
- Jenis: situs perusahaan biro iklan / branding (Camber Design Craft, 50th).
- Bahasa: Jepang + Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.
- PARTIAL: homepage di bawah header tampil putih kosong di browser (lihat §11 dan §12).

## 2. Struktur

- Header: "Camber Design Craft" biru di kiri atas, daftar menu tengah "Top", "What We Do", "Works", "Identity", "Company", "News", "Contact", "Camber Design Craft 50th", "URAMACHI" pink, kanan atas "港町, 北都" dan jam live.
- Karakter balon pink di kanan atas.
- Intro: "こんにちは、港町カンバーです。" dan "50thサイトできました。".
- Strip lebar di tepi bawah: "Communication. Brand. Contents." berulang.
- Area video showreel abu-abu di bawah intro (tidak diputar).
- Di bawah fold, homepage tampil putih kosong di screenshot — konten di bawah header TIDAK dibangun (lihat §11).
- Halaman kedua /whatwedo/ (internal, dibangun sebagai view kedua).
- Urutan halaman: header — intro — strip bawah — area showreel — (halaman putih kosong, tidak dibangun).

## 3. Warna

- Latar putih polos, teks isi hitam, biru untuk nama situs dan sebagian link, pink untuk "URAMACHI" dan karakter balon.
- Halaman What We Do menambah aksen turquoise pucat dan ilustrasi mobil turquoise kecil.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf polos, tegak, tanpa serif, judul display besar dan tipis di halaman kedua.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris dengan logo kiri, menu tengah, lokasi + jam kanan.
- Intro teks Jepang besar di tengah halaman.
- Strip bawah lebar penuh di tepi bawah.
- Area showreel abu-abu di bawah intro.
- Halaman What We Do: judul besar, paragraf, heading "Brand." dengan gambar, daftar layanan.

## 6. Komponen

- Header: "Camber Design Craft", "Top", "What We Do", "Works", "Identity", "Company", "News", "Contact", "Camber Design Craft 50th", "URAMACHI", "港町, 北都", jam live.
- Intro: "こんにちは、港町カンバーです。", "50thサイトできました。".
- Strip bawah: "Communication. Brand. Contents." berulang.
- Area showreel abu-abu (video, tidak diputar).
- Halaman kedua What We Do: "私たちができること", "What We Do.", "愛されるブランドを カルチャー視点でつくる。", "広告やコンテンツを中心に、戦略から実装まで。私たちは、ブランドと人のあいだに、長くつづく関係をデザインします。", heading "Brand." dengan gambar, daftar "Strategy", "Brand Building", "Contents", "Media / Promotion", "Global", "50th", jam yang sama di kanan atas.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Camber Design Craft" / "Top" / "What We Do" / "Works" / "Identity" / "Company" / "News" / "Contact" / "Camber Design Craft 50th" / "URAMACHI" / "港町, 北都"
- Intro: "こんにちは、港町カンバーです。" / "50thサイトできました。"
- Strip bawah: "Communication. Brand. Contents." (berulang)
- Halaman kedua: "私たちができること" / "What We Do." / "愛されるブランドを カルチャー視点でつくる。" / "広告やコンテンツを中心に、戦略から実装まで。私たちは、ブランドと人のあいだに、長くつづく関係をデザインします。" / "Brand." / "Strategy" / "Brand Building" / "Contents" / "Media / Promotion" / "Global" / "50th"

## 8. Animasi

- Jam kanan-atas: detik berdetak dalam satu load (15:51:24 → 15:51:31 dst) — jam live (Terverifikasi).
- Loading "50": besar "50" tertangkap setengah terisi biru dan setengah abu — mid-transition (Terverifikasi).
- Strip bawah "Communication. Brand. Contents.": posisi tidak bergeser antara dua capture sekitar 6 detik di viewport yang sama (BELUM).
- Hover "Camber Design Craft" dan "What We Do": tidak ada perubahan warna atau gerak yang terlihat (BELUM).
- Showreel: area video abu-abu di bawah intro, tidak diputar, tidak ada perubahan frame (BELUM).
- Scroll: konten homepage di bawah header putih kosong di screenshot, tanpa gerak/reveal yang teramati (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis | Jam kanan-atas | Detik berdetak dalam satu load (15:51:24 → 15:51:31 dst) | Terverifikasi | 1 detik (setInterval 1000 ms, HH:MM:SS) | Jam live |
| 2 | Load | Loading "50" | Besar "50" tertangkap setengah terisi biru dan setengah abu | Terverifikasi | mask reveal 1 detik cubic-bezier(.25,.46,.45,.94), SVG biru delay 0,35 detik | Mid-transition |
| 3 | Berjalan sendiri | Strip bawah "Communication. Brand. Contents." | Posisi tidak bergeser antara dua capture sekitar 6 detik di viewport yang sama | BELUM | tidak tercatat | Tanpa gerak terukur |
| 4 | Hover | "Camber Design Craft" dan "What We Do" | Tidak ada perubahan warna atau gerak yang terlihat | BELUM | tidak tercatat | Hover tanpa gerak |
| 5 | Berjalan sendiri | Showreel (area video abu-abu di bawah intro) | Tidak diputar, tidak ada perubahan frame yang teramati | BELUM | tidak tercatat | Video tidak diputar |
| 6 | Scroll | Konten homepage di bawah header | Putih kosong di screenshot, tanpa gerak/reveal yang teramati | BELUM | tidak tercatat | Halaman putih kosong |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- /whatwedo/ — https://camberdesigncraft.example
- "私たちができること" / "What We Do." / "愛されるブランドを カルチャー視点でつくる。" / "広告やコンテンツを中心に、戦略から実装まで。私たちは、ブランドと人のあいだに、長くつづく関係をデザインします。" / "Brand." (dengan gambar) / "Strategy" / "Brand Building" / "Contents" / "Media / Promotion" / "Global" / "50th" / jam yang sama di kanan atas.
- Halaman ini yang terbuka lewat tombol End saat scroll di bagian bawah homepage (bukan footer) — dibangun sebagai view kedua di file index.html yang sama (klik "What We Do" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: homepage di bawah header dirender PUTIH KOSONG di browser — JANGAN dibangun. Teks Works(58)/Identity/footer hanya ada di page data — JANGAN dikutip dan JANGAN dibangun.
- Jam live (§8A baris 1, Terverifikasi, durasi terisi dari terminal): build memakai JS asli — jam HH:MM:SS berdetak tiap 1 detik (setInterval 1000 ms). Jam sempat terbaca "00:00:00" di screenshot load 1 — dicatat di sini; build menampilkan waktu lokal saat ini.
- Loading "50" (§8A baris 2, Terverifikasi, durasi terisi dari terminal): build memakai mask reveal 1 detik cubic-bezier(.25,.46,.45,.94), lapisan biru mulai dengan delay 0,35 detik.
- Strip bawah (§8A baris 3, BELUM): build statis, tanpa gerak.
- Showreel (§8A baris 5, BELUM): dibangun sebagai area abu-abu berlabel (tidak diputar) + §11.
- Halaman kedua What We Do = top view (halaman ini yang terbuka lewat tombol End; bukan footer).
- Homepage tampil seperti daftar tak ber-gaya di atas halaman putih kosong di browser ini — dicatat di sini.
- Dua gambar dilaporkan pending di load pertama.
- Tidak ada cookie banner, pop-up, atau chat widget yang terlihat di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Konten homepage di bawah header (putih kosong di screenshot) — tidak dibangun.
- Teks Works(58)/Identity/footer (hanya di page data, tidak muncul di screenshot) — tidak dikutip, tidak dibangun.
- "Privacy Policy" dan "Information Security Policy" (hanya di page data halaman kedua di bawah fold, tidak tertangkap screenshot) — tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini.
- Tidak ada link privacy yang terlihat di screenshot homepage.
