# Spesifikasi Replika 1:1 — Klara Holm Works — https://klaraholmworks.example

Gabungan No. 576 (DPS batch 76, CSSDA; DPS #376). Diobservasi live 28 Nov 2026, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Klara Holm Works Studio", reload 1×, satu halaman kedua dibuka (Klara Holm Works Studio, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman. Load pertama menampilkan pemeriksaan browser otomatis "Checking your browser before accessing klaraholmworks.example", hilang setelah menunggu, lalu homepage dimuat.

## 1. Identitas

- Nama situs: Klara Holm Works (nama di daftar); headline situs menyebut "Klara Holm Works Kulbachnyi".
- URL: https://klaraholmworks.example
- Jenis: situs personal/portofolio satu halaman pendek, drum 3D (JS-rendered penuh; SSR hampir kosong).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu halaman pendek berlatar hitam (tema gelap), teks putih besar di tengah, baris layanan dim grey di bawah.
- Urutan halaman: hero (headline 3 baris) — daftar layanan (drum) — "Also building" / lokasi / musik — tautan sosial.
- Scroll melewati konten mencapai ruang hitam kosong.
- Tidak ada navigation bar yang terlihat.

## 3. Warna

- Latar hitam, huruf putih besar di tengah, baris kecil dim grey, baris kecil bergaya italic.
- Polos, minimal.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline huruf besar putih di tengah.
- Baris layanan huruf lebih kecil dim grey.
- Baris kecil bergaya italic.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom tengah, konten di tengah halaman.
- Drum 3D: baris-baris konten tersusun melingkar dan berputar mengikuti scroll.
- Halaman pendek; di bawah konten hanya ruang hitam kosong.

## 6. Komponen

- Headline 3 baris dengan tautan "Klara Holm Works Studio".
- Daftar layanan (drum): 6 layanan.
- Baris "Also building" / "AIM Fitness".
- Baris lokasi + jam lokal Bali.
- Paragraf musik + tautan playlist Spotify.
- Tautan sosial: Instagram / LinkedIn / TikTok.
- Tidak ada footer yang teramati.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1 (3 baris): "Hey, I'm Klara Holm Works Kulbachnyi. I run" / "Klara Holm Works Studio — a Digital" / "Design Agency."
- "***"
- "We do Product Design (UX/UI)."
- "We design logic, from CTA to Pixel-Perfect interfaces."
- Layanan lain (nama terkonfirmasi dari laporan spesialis / cross-check): "AI Sound & Audio Branding" / "Brand Identity Design" / "AI Video Generation & Direction" / "Web Development" / "Pitch Deck Design"
- "Also building" / "AIM Fitness"
- "Currently based in Bali."
- "Local time: 10:22 AM" (jam terlihat berubah 10:21 AM, lalu 10:22 AM, lalu 10:23 AM)
- "I study electronic music, do sound design, and try to release something worth listening to."
- "I listen to music on Spotify — check out my playlist."
- "Instagram" / "LinkedIn" / "TikTok"

## 8. Animasi

- Baris layanan: muncul dim grey lalu terang saat masuk view.
- Hover "Klara Holm Works Studio" 2×: underline muncul di bawah link.
- Scroll: konten slide up dan baris berikut fade in.
- Jam lokal Bali berubah 10:21 AM → 10:22 AM → 10:23 AM (terlihat berubah per menit).
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 1 dan baris 3 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load/scroll — baris layanan dim grey lalu terang saat masuk view | Terverifikasi | 0.4 detik (GSAP), ease power1.out | Opasitas tiap baris dihitung dari sudut rotasi drum |
| 2 | Hover "Klara Holm Works Studio" — underline muncul | BELUM | tidak tercatat | Hover state, tanpa gerakan |
| 3 | Scroll — konten slide up + baris berikut fade in | Terverifikasi | 0.4 detik (GSAP), ease power1.out | Rotasi drum 3D, bukan translateY |

Terverifikasi: 2 animasi. Belum: 1 animasi.

## 9. Halaman kedua

- Klara Holm Works Studio — EKSTERNAL: https://klaraholmworks.example
- Terlihat di screenshot: "PRODUCT DESIGN STUDIO", "Services", "Industries", "Works", "About", "Blog", "Contacts", "Contact Anna", "Business Developer", "Book a Call", huruf balok hitam besar "Klara Holm Works STUDIO", "UI/UX Product design", "Web design", "Branding", "Development", banner video hijau terang dan hitam dengan huruf neon [terpotong] dan "CROCS" [terpotong].
- Banner video dengan kontrol pause terlihat — tampak sedang main.
- Halaman kedua ini TIDAK dibangun (eksternal); hanya didokumentasikan di sini.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Nama di daftar "Klara Holm Works" vs headline situs "Klara Holm Works Kulbachnyi" — keduanya dicatat apa adanya; build memakai "Klara Holm Works Kulbachnyi" sesuai headline situs.
- Drum 3D: rotasi rotateX mengikuti scroll (scrollY × 0.25), tween GSAP 0.4 detik, ease power1.out; opasitas tiap baris dari sudut rotasi (fadeZone = angleStep × 3, kurva pow(..., 1.5)); radius 340px desktop / 220px mobile — nilai dari inspeksi terminal, lihat section INSPEKSI TERMINAL pada prompt final.
- Efek "slide up" pada §8A baris 3 adalah rotasi 3D drum, bukan translateY.
- Hover "Klara Holm Works Studio" (§8A baris 2, BELUM): di build diimplementasikan sebagai hover state — underline muncul saat di-hover — tanpa durasi. Kontradiksi: observasi browser melihat underline muncul saat hover, sementara inspeksi terminal menemukan tidak ada aturan :hover di CSS/JS situs dan CSS membuat semua link SELALU bergaris bawah — keduanya dicatat apa adanya; build mengikuti observasi browser.
- Jam Bali: di build jam nyata (zona Asia/Makassar di kode situs, sama dengan WITA/Bali) yang di-update tiap detik dan tampil sebagai "h:mm AM" sehingga terlihat berubah per menit; nilai awal yang teramati 10:21–10:23 AM tidak di-hardcode.
- Tema gelap/terang otomatis dari jam lokal (07:00–19:00 terang) — di build diimplementasikan mengikuti jam lokal penonton; tampilan yang teramati berlatar hitam (tema gelap), konsisten dengan jam lokal browser saat observasi (sebelum 07:00).
- Daftar layanan: hanya baris pertama ("We do Product Design (UX/UI)." + "We design logic, from CTA to Pixel-Perfect interfaces.") yang teks lengkapnya terlihat di screenshot; lima nama layanan lain terkonfirmasi sebagai copy homepage dari laporan spesialis (cross-check), deskripsi masing-masing tidak teramati.
- "***" dikutip apa adanya sebagai baris yang terlihat.
- Tautan "Klara Holm Works Studio" di H1 mengarah ke https://klaraholmworks.example (eksternal, halaman kedua tidak dibangun).
- URL tautan Instagram / LinkedIn / TikTok dan playlist Spotify tidak teramati — dibangun sebagai teks saja.
- Tidak ada video yang main di homepage; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Footer tidak teramati — tidak dikutip dan tidak dibangun.
- Halaman kedua Klara Holm Works Studio (eksternal) — didokumentasikan saja, tidak dibangun; banner video + kontrol pause di halaman kedua tidak dibangun.
- Pemeriksaan browser otomatis "Checking your browser before accessing klaraholmworks.example" pada load pertama — bukan konten situs, tidak dibangun.
- Deskripsi lima layanan selain Product Design (UX/UI) tidak teramati — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
