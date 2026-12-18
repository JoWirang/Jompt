# Spesifikasi Replika 1:1 — Cairn Provisions North — https://cairnprovisionsnorth.example

Gabungan No. 590 (DPS batch 78, CSSDA; DPS #390). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll atas–bawah, hover 2×, reload 1×, satu halaman kedua dibuka (DESIGN, /#design-section). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Cairn Provisions North
- URL: https://cairnprovisionsnorth.example
- Jenis: situs digital tool 3-in-1 untuk real estate developers (design / estimate / shop), satu homepage panjang dengan panel horizontal + halaman kedua DESIGN (anchor /#design-section, URL sama).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero putih dengan kata raksasa "DESIGN" / "ESTIMATE" / "SHOP" dan blok kuning berisi H1.
- Section berlatar hitam: "REAL WORLD, REAL DATA" dengan kartu horizontal, section interiors, panel estimasi/pembelian/benefits horizontal, form demo, footer dengan peta dotted.
- Urutan halaman: header — hero — 3-in-1 — Real World, Real Data — interiors — estimasi/pembelian/benefits — demo form — footer.

## 3. Warna

- Hero putih; section berlatar hitam.
- Tombol dan blok kuning; grafis sphere emas; bentuk dotted abu-abu.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Kata raksasa memakai huruf tebal sangat besar.
- Isi memakai huruf polos.
- Label memakai huruf kecil dotted/pixel.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh dengan kata raksasa di latar dan blok kuning di kanan bawah.
- Section "Real World, Real Data" berupa panel horizontal panjang; scroll vertikal melompat antar panel horizontal.
- Form demo satu kolom dengan kolom NAME / COMPANY / E-MAIL.
- Footer dengan peta dotted.

## 6. Komponen

- Top bar: "CAIRN NORTH" / "EN/ES" / "BOOK A DEMO" (pill kuning) / tombol menu kotak kuning.
- Hero: kata raksasa "DESIGN" (kiri), "ESTIMATE" (tengah, bawah), "SHOP" (kanan); blok kuning berisi H1; daftar "■ CREATE HIGH-FIDELITY 3D INTERIORS" / "■ CALCULATE REAL PRICES" / "■ ORDER REAL PRODUCTS"; tautan "▶ WATCH A VIDEO"; tombol "BOOK A DEMO".
- Kartu "REAL WORLD, REAL DATA": "GLOBAL MAPS INTEGRATION", "PHOTOREALISTIC VISUALIZATION", "FULL CAMERA CONTROL" dengan ikon "FLYTHROUGH" / "WALKTHROUGH" / "FOCUS" / "ORBITAL MODE".
- Interiors: "LIMITLESS INTERIOR CUSTOMIZATION" / "INTERACTIVE INFRASTRUCTURE" / "FULL CUSTOMIZATION".
- Form demo: "SCHEDULE A DEMO" / "NAME" / "COMPANY" / "E-MAIL" / "SUBMIT".
- Footer: lihat §7.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "CAIRN NORTH" / "EN/ES" / "BOOK A DEMO" / (tombol menu kotak kuning)
- H1: "A NEXT-GEN DIGITAL TOOL FOR REAL ESTATE DEVELOPERS." (teks hitam di blok kuning, kanan bawah hero)
- Kata raksasa: "DESIGN" / "ESTIMATE" / "SHOP"
- "■ CREATE HIGH-FIDELITY 3D INTERIORS" / "■ CALCULATE REAL PRICES" / "■ ORDER REAL PRODUCTS" / "▶ WATCH A VIDEO" / "BOOK A DEMO" / "3-IN-1 SOLUTION FOR [terpotong]" (tepi bawah hero)
- "REAL WORLD, REAL DATA" / "GLOBAL MAPS INTEGRATION" / "The building is placed directly onto real-world terrain using live satellite data from a satellite map service — allowing your clients to explore the location in its actual urban context." / "PHOTOREALISTIC VISUALIZATION" / "Create realistic renders in real time to see your design come to life instantly." / "FULL CAMERA CONTROL" / "Fly, walk, focus, and adjust depth of field with intuitive camera settings — explore the space from any angle, just like in a real-time walkthrough." / "FLYTHROUGH" / "WALKTHROUGH" / "FOCUS" / "ORBITAL MODE"
- Interiors: "LIMITLESS INTERIOR CUSTOMIZATION" / "INTERACTIVE INFRASTRUCTURE" / "FULL CUSTOMIZATION"
- Demo: "MAXIMIZE THE POTENTIAL OF YOUR REAL ESTATE PROJECTS" / "SCHEDULE A DEMO" / "NAME" / "COMPANY" / "E-MAIL" / "SUBMIT" / "By submitting this form, you agree to our Privacy Policy and and allow us to contact you."
- Benefits (sebagian terlihat di strip horizontal): "KEY BENEFITS" / "FOR REAL ESTATE DEVELOPERS" / "[terpotong]closure" / "[terpotong]rtment in just [terpotong]"
- Footer: "3-IN-1 TOOL FOR REAL ESTATE DEVELOPERS." / "DESIGN ESTIMATE SHOP BENEFITS" / "EN/ES" / "hello@cairnprovisionsnorth.example" / "PORTVELL, CATALARA" / "CAIRN NORTH" / "Made by studio vell with [terpotong]"

## 8. Animasi

- Load: counter loading berupa angka abu-abu besar naik di layar putih kosong, lalu hero muncul.
- Scroll: section slide in horizontal saat scroll, dan scroll vertikal melompat antar panel horizontal panjang (beberapa panel terlewat terlalu cepat untuk dibaca di screenshot).
- Hover "BOOK A DEMO" dan "WATCH A VIDEO" 2×: tidak ada perubahan warna.
- Load hero: kata raksasa "DESIGN/ESTIMATE/SHOP" + blok kuning muncul setelah counter selesai.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris b di §8A.

### 8A. Tabel per-animasi

1. Load / loading counter — angka abu-abu besar naik (41/93/29/59) di layar putih kosong, lalu hero muncul — BELUM — Durasi: tidak tercatat — Keterangan: loading indicator, bukan animasi konten
2. Scroll / section — slide in horizontal saat scroll + scroll vertikal lompat antar panel horizontal — Terverifikasi — Durasi: 0.4 detik, ease power2.out, stagger 0.02 detik — Keterangan: reveal huruf teks saat masuk viewport (ScrollTrigger top 60%); lompatan antar panel horizontal tidak terpetakan durasinya
3. Hover / "BOOK A DEMO" dan "WATCH A VIDEO" — tidak ada perubahan — BELUM — Durasi: tidak tercatat — Keterangan: tidak ada perubahan warna, 2× hover
4. Load / hero — kata raksasa "DESIGN/ESTIMATE/SHOP" + blok kuning muncul setelah counter selesai — BELUM — Durasi: tidak tercatat — Keterangan: kemunculan pasca-loading

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- DESIGN — anchor internal: https://cairnprovisionsnorth.example
- Section "REAL WORLD, REAL DATA" yang sama, kini terlihat jelas, dengan sphere emas "DESIGN" di kiri, "ESTIMATE" dan "SHOP" di bawahnya, bangunan wireframe dengan pin berwarna, gambar tower fotorealistis, dan ikon kontrol kamera.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "DESIGN" di footer / tautan DESIGN; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hover "BOOK A DEMO" (§8A baris c, BELUM, tidak ada perubahan): CSS memiliki `.btn-yellow.hero{transition:all .2s}` + `.btn-yellow.hero:hover` (background kuning lebih gelap) dalam 0.2 detik menurut kode — tetapi observasi browser tidak melihat perubahan (perbedaan warna halus di stills). Untuk "WATCH A VIDEO" (tautan teks) tidak ditemukan aturan hover di CSS. Durasi ini TIDAK dipetakan ke baris (c); baris c tetap BELUM; konflik ini dicatat di sini dan diserahkan ke Moy/Jo. Di build, kedua elemen tidak diberi perubahan hover (sesuai observasi).
- Load counter (§8A baris a, BELUM): durasi loader 4 detik hanya terukur dari inline script GSAP (`loaderDuration = 4`, komentar kode "selalu 4 detik") — nilai terminal-only, TIDAK diisi ke §8A; baris a tetap BELUM (loading indicator). Di build, counter loader tidak dibangun sebagai counter live; hero tampil langsung dalam keadaan settled.
- Load hero (§8A baris d, BELUM): kandidat dari inline script — H1 hero memakai `text-split-delay="8"` dengan mekanisme yang sama seperti baris b (0.4 detik, power2.out, stagger 0.02 detik, delay 8) — tetapi kata raksasa `.text-75-caps` (DESIGN/ESTIMATE/SHOP) tidak terkonfirmasi memakai atribut `[text-split]`, jadi hanya kandidat, TIDAK dipetakan; baris d tetap tidak tercatat.
- Scroll (§8A baris b, Terverifikasi): reveal huruf teks saat masuk viewport — tiap huruf fade-in 0.4 detik, ease power2.out, jeda antar huruf 0.02 detik, ScrollTrigger start "top 60%". Lompatan antar panel horizontal itu sendiri tidak terpetakan — tidak ada durasinya di CSS maupun inline script (kemungkinan di `site-builder.js` eksternal, di luar cakupan inspeksi terminal).
- Reveal huruf di build memakai padanan cubic-bezier dari GSAP power2.out untuk transisi CSS (lihat laporan-beda); stagger 0.02 detik diterapkan per huruf via JS.
- Form demo tidak diisi — di build form bersifat statis; typo asli "Privacy Policy and and allow us to contact you" (double "and") dikutip verbatim.
- "WATCH A VIDEO" hanya di-hover, tidak diklik — video tidak teramati; lihat §12.
- Tidak ada jam live/counter lain; tidak ada video yang main; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Harga "Instant Project Estimation" dan "Furniture and Materials Purchase": hanya ada di page data — section itu terlewat oleh scroll horizontal, tidak ada harga euro yang dikutip dan tidak dibangun.
- Strip Benefits: hanya sebagian terlihat ("[terpotong]closure", "[terpotong]rtment in just [terpotong]") — strip tidak dibangun; teks terpotong tidak dilengkapi.
- Footer "Made by studio vell with [terpotong]": bagian terpotong tidak dilengkapi.
- "WATCH A VIDEO": hanya di-hover, tidak diklik — video tidak teramati dan tidak dibangun.
- Counter loading (angka 41/93/29/59): loading indicator — tidak dibangun sebagai counter live; hero tampil dalam keadaan settled.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
