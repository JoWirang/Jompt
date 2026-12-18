# Laporan Beda — RelayFlow Press

- **URL:** https://relayflowpress.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://relayflowpress.example) sebagai view utama: header sticky (mark kelinci oranye + "RelayFlow Press" + nav + "Log In" + "Get a free trial →"), hero (heading dengan kata terakhir berputar quality / security / control + sub-copy + 2 tombol + carousel 5 panel workflow dengan link "Learn more" per panel), baris logo ("Trusted by over 3M developers at top engineering teams"), "RelayFlow Press in numbers" (4 statistik count up), "Reviews that move at the speed of AI" (+ 4 bullet fitur), "Built for modern engineering teams" (3 kartu), "Customer outcomes" / "Real results from real teams" (3 kartu outcome + atribusi role/perusahaan), "Shared Intelligence", "Get started in minutes" (CTA penutup), dan footer (5 kolom link + selector bahasa + blok newsletter + baris legal).
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://relayflowpress.example) sebagai view terpisah dalam satu file: heading + intro, toggle billing ("Annual Plans saves 20%" terpilih / "Monthly Plans"), kontrol "Collapse all", empat kartu plan (Essentials $24 / Team $48 / Advanced $72 / Enterprise Contact Us), seksi "On-Demand Products" (Deep Scan / Agent), tabel "Detailed Plan Comparison" lengkap, dan FAQ (12 pertanyaan saja, jawaban tertutup) + link "View all questions".
- §8A spek ↔ prompt final: IDENTIK (7 Terverifikasi / 11 BELUM TERAMATI, 18 baris).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna deskriptif; font hanya sans-serif generik).
- Durasi terukur dari inspeksi terminal: rotasi kata hero 6 detik per kata (kata berganti tiap ~2 detik); marquee baris logo 20 detik linear. Durasi lain masih "tidak tercatat".

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Kata terakhir hero | Berputar antara quality / security / control (load 1: "control", reload: "security", ekstraksi teks: ketiganya) | Kata berputar otomatis di antara ketiga kata, dengan jeda; tidak ada satu kata yang dipilih sebagai final | Sesuai aslinya. |
| 2 | Carousel 5 panel | Maju sendiri ke samping; panel berikutnya mengintip dari kanan; panel tumpang tindih di tepi kanan saat bergeser | Carousel auto-advance dengan panel berikutnya mengintip dari kanan; tiap panel membawa link "Learn more" data-dead | Efek klik "Learn more" BELUM TERAMATI, jadi data-dead. |
| 3 | Screenshot produk di panel carousel | Tiap panel membawa screenshot produk (gambar) | Panel deskriptif ("[screenshot produk: …]") | Tanpa aset eksternal; tidak ada gambar yang dikarang. |
| 4 | Baris logo | Logo hanya gambar, tidak ada nama brand sebagai teks | Baris teks "Trusted by over 3M developers at top engineering teams" + panel deskriptif "[logo perusahaan — gambar]" | Tidak ada nama brand yang dikarang. |
| 5 | Statistik count up | Angka menghitung naik saat seksi masuk viewport | Angka count up dari 0 ke nilai akhir saat seksi masuk viewport (3M+, 1.5M+, 10M+, 4.8/5) | Nilai akhir persis seperti di spek. |
| 6 | Mark kelinci header | Mark kelinci oranye (gambar) | Bentuk kelinci sederhana dari CSS (telinga + kepala) dengan label "[mark kelinci]" | Pengganti deskriptif; tidak ada gambar yang dikarang. |
| 7 | Grid halus hero | Grid halus pucat di latar hitam | Grid digambar dengan garis CSS samar di atas hitam | Implementasi, bukan nilai baru. |
| 8 | Notice cookie | Ada di teks halaman ("By clicking “Accept”, you agree to the storing of cookies…", tombol "Deny", "Manage Cookies", "Accept") tapi TIDAK terlihat di viewport mana pun | TIDAK ditampilkan di build sama sekali | Sesuai instruksi: masuk spek §12 saja, bukan di build. |
| 9 | Baris consent newsletter | Terpotong di ekstraksi teks di "You understand" | Ditampilkan persis sampai "You understand", tanpa dilengkapi | Tidak ada kalimat yang ditambah. |
| 10 | Bar kapabilitas plan | Essentials 2 dari 4, Team 3 dari 4, Advanced dan Enterprise 4 dari 4 (pembagian per kapabilitas TIDAK tercatat) | Bar 4 segmen dengan jumlah segmen terisi sesuai total tercatat (2/3/4/4), tanpa label kapabilitas mana yang terisi | Tidak ada pembagian yang ditebak. |
| 11 | Harga bulanan | Hanya harga tahunan yang ditampilkan saat observasi; harga bulanan BELUM TERAMATI | Toggle menampilkan "Annual Plans saves 20%" terpilih; harga tahunan ditampilkan; toggle "Monthly Plans" data-dead (tidak menampilkan harga bulanan) | Tidak ada harga bulanan yang dikarang. |
| 12 | Kontradiksi review | Homepage "reviews every pull request" vs limit Review Velocity 5*/8*/10*/12* per developer per jam + pertanyaan FAQ "If reviews are unlimited, why are there hourly review limits?" (jawaban tertutup) | Kedua sisi ditampilkan di tempatnya masing-masing; pertanyaan FAQ ditampilkan tanpa jawaban | Tidak direkonsiliasi, tidak dijawab. |
| 13 | FAQ Pricing | 12 pertanyaan, jawaban tertutup | 12 pertanyaan ditampilkan sebagai accordion tertutup; jawaban tidak ada | Tidak ada jawaban yang dikarang. |
| 14 | Atribusi kutipan customer | Hanya role/perusahaan ("Head of Engineering, Fintech", "CTO, SaaS", "VP Engineering, E-commerce"), tanpa nama personal | Atribusi ditampilkan persis seperti itu | Tidak ada nama yang ditambah. |
| 15 | Tombol CTA | "Get a free trial", "See it in action", "Start Your 14-Day Trial", "Try it Free", "Contact Us"/"Get in Touch", "Subscribe" — efek kliknya BELUM TERAMATI | Semua tombol data-dead | Tidak ada alur yang dikarang. |
| 16 | Judul tab | Homepage "RelayFlow Press \| Governance & Control for Agentic Development"; Pricing "RelayFlow Press Pricing \| AI Code Review Plans" | Judul tab tidak masuk build (hanya heading view) | Sesuai instruksi. |
| 17 | Warna | Latar hitam, teks putih, body abu pucat, aksen oranye, tombol CTA putih, kartu ber-border abu pucat | Nama warna deskriptif saja (black, white, lightgrey, orange) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA banner cookie — notice cookie hanya ada di teks halaman dan tidak terlihat di viewport mana pun.
- TIDAK ADA jawaban FAQ — semua jawaban tertutup saat observasi.
- TIDAK ADA isi dropdown "Product" / "Resources" — tidak dibuka saat observasi.
- TIDAK ADA kartu plan gratis — plan open-source hanya disebut di satu pertanyaan FAQ.
- TIDAK ADA harga bulanan — hanya harga tahunan yang tercatat.
- TIDAK ADA isi halaman lain yang disebut di nav/footer (Customers, Enterprise, Blog, Docs, dan seterusnya) — tidak dibuka saat observasi; link-nya data-dead.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
- TIDAK ADA nama brand di baris logo dan TIDAK ADA nama personal pada atribusi kutipan customer.
