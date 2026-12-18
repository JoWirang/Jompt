# Spesifikasi Replika 1:1 — Atlas Courses Ocean / Atlas Courses — https://atlascourses.example

Gabungan No. 619 (DPS batch 84, CSSDA; DPS #419). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2× (setelah 2 percobaan awal gagal, lihat §11), di-scroll penuh atas–bawah, hover 2×, reload 1×, tidak ada halaman kedua internal. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada banner cookie yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Atlas Courses
- URL: https://atlascourses.example (canonical; varian www https://atlascourses.example dialihkan ke canonical)
- Jenis: situs scrollytelling satu halaman panjang (cerita visual tentang plastik di laut), tanpa halaman kedua internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie.

## 2. Struktur

- Hero layar penuh: foto botol plastik remuk setengah tenggelam di laut saat matahari terbenam, judul besar di atas, tombol "Menu" kanan atas, teks di kiri bawah, tengah bawah, dan kanan bawah.
- Section tenggelam: botol tenggelam di bawah air, kartu statistik muncul di kanan.
- Section tengah lanjutan: botol makin tenggelam / fragmentasi dan dampak pada hewan, dilewati saat scroll — teksnya tidak terbaca di screenshot (lihat §12).
- Penutup: pernyataan penutup di atas foto terumbu karang.
- Footer: di atas foto terumbu karang, mengulang judul, diikuti kredit dan tautan.
- Urutan halaman: hero — botol tenggelam + kartu statistik — section tengah (teks tidak terbaca) — penutup di atas terumbu karang — footer.

## 3. Warna

- Putih (judul dan teks di atas foto), laut hijau kebiruan (teal) di permukaan yang menggelap menjadi hampir hitam saat botol tenggelam, kartu statistik gelap dengan teks putih.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul memakai huruf sans-serif tebal membulat sangat besar, putih.
- Teks kecil di hero dan kartu statistik memakai huruf sans-serif biasa, putih.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh (100vh), foto full-bleed.
- Botol di tengah layar saat tenggelam; kartu statistik di kanan, satu kartu per tampilan.
- Penutup dan footer di atas satu foto terumbu karang yang sama.
- Tombol "Menu" berupa pill berbingkai putih, kanan atas.

## 6. Komponen

- Hero: "Atlas Courses" (judul besar, putih, di atas); "Menu" (pill berbingkai putih, kanan atas); "Nothing disappears. It disperses." (kiri bawah, putih); "Scroll down to continue" (tengah bawah); "Plastic rarely draws attention. Its presence unfolds gradually" (kanan bawah).
- Statistik: kartu gelap di kanan dengan angka dan teks putih (isi di §7).
- Penutup: pernyataan penutup di atas terumbu karang (isi di §7).
- Footer: judul diulang besar, kredit, dan tautan (isi di §7).
- Satu-satunya elemen interaktif yang terlihat: "Menu" di kanan atas dan "Back to top" / "Privacy Notice" di bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "Atlas Courses"
- "Menu"
- "Nothing disappears. It disperses."
- "Scroll down to continue"
- "Plastic rarely draws attention. Its presence unfolds gradually"
- Statistik: "It's often seen as just a bottle" (teks putih di atas air hijau kebiruan gelap, botol di tengah)
- "460 mln tonnes of plastic are produced every year" (pada kartu gelap, kanan, botol besar di tengah)
- "22 mln tonnes of plastic leak into the environment every year" (layout sama)
- "5.25 trn pieces of plastic float in the ocean" (layout sama; "trn" seperti yang terlihat)
- Penutup: "Plastic in the ocean is never an accident. The choice is ours."
- Footer: "Atlas Courses" (diulang, sangat besar, putih, di atas terumbu karang)
- "All content is based on public sources and is not educational or scientific"
- "If you're interested in this format of storytelling — get in touch"
- "Back to top"
- "Design by Lev Arkadin & Mira Solenko"
- "Art direction by Driftline Studio"
- "Privacy Notice"
- "This website is non-commercial and created for demonstration purposes only"
- "Built with SiteKit"
- "Development by Tomas Velin"

## 8. Animasi

- Scroll: botol tenggelam, air menggelap dari teal menjadi hampir hitam, kartu statistik fade in di kanan saat botol turun.
- Hero: gambar air / matahari terbenam yang lembut (foto).
- Hover: tidak ada perubahan terlihat pada tombol "Menu" maupun gambar botol.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal, dan untuk situs ini tidak ada fill §8A (kedua baris Terverifikasi berstatus KANDIDAT terminal-only).

### 8A. Daftar per-animasi

1. Scroll — botol tenggelam + air menggelap — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: digerakkan a scroll-trigger library (JS); durasi CSS terukur (0,35 detik pada menu, 300 ms generik builder) bukan milik elemen botol
2. Scroll — kartu statistik fade in — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: digerakkan a scroll-trigger library (JS); state awal opacity 0 ada di CSS tanpa durasi; durasi CSS terukur bukan milik kartu statistik
3. Hover — tombol "Menu" / gambar botol — BELUM — tidak tercatat — Tidak ada perubahan terlihat saat hover

Terverifikasi: 2 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- TIDAK ADA halaman kedua internal. Situs ini satu halaman scrollytelling.
- Satu-satunya tautan relevan di footer, "get in touch", adalah EKSTERNAL: https://atlascourses.example — dicatat di sini saja, isinya tidak diobservasi, tidak dibangun.
- "Privacy Notice" adalah tombol/dialog di halaman yang sama, bukan halaman terpisah, dan tidak dibuka saat observasi — lihat §12.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Pemuatan awal GAGAL 2× di browser: percobaan pertama "This site can't be reached" / "atlascourses.example's DNS address could not be found" / "ERR_NAME_NOT_RESOLVED"; percobaan ulang (Reload) "ERR_CONNECTION_RESET". Varian www https://atlascourses.example berhasil dimuat dan dialihkan ke canonical https://atlascourses.example Dua pemuatan sukses yang dicatat adalah pemuatan www/redirect itu ditambah satu reload berikutnya. Situs HIDUP (curl terminal HTTP 200).
- Botol dan foto laut/terumbu karang adalah foto asli situs — build memakai placeholder berlabel, bukan foto asli.
- Tenggelamnya botol + menggelapnya air + fade in kartu statistik (§8A baris 1–2) dibangun JS scroll-linked, tanpa durasi (tidak tercatat).
- Hover "Menu" dan botol (§8A baris 3, BELUM): di build diimplementasikan sebagai hover state tanpa perubahan terlihat — tanpa durasi.
- Tidak ada form yang diisi; tidak ada login.

## 12. Yang TIDAK direplika / tidak teramati

- Teks section tengah (botol makin tenggelam / fragmentasi dan dampak pada hewan) — tidak terbaca di screenshot — tidak dibangun; section tengah di build hanya menampilkan kelanjutan tenggelamnya botol tanpa teks.
- "Privacy Notice" — dialog di halaman yang sama, tidak dibuka saat observasi — isinya tidak diketahui, tidak dibangun sebagai dialog; tombolnya di footer dibangun sebagai label saja.
- Tautan eksternal "get in touch" (https://atlascourses.example) — hanya didokumentasikan di §9, isinya tidak diobservasi, tidak dibangun.
- Tidak ada banner cookie yang terlihat — tidak dibangun.
- Tidak ada halaman kedua internal — tidak dibangun.
