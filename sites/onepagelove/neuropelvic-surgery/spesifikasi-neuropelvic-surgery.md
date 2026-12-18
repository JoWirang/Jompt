# Spesifikasi — Clearway 82 (batch 205, #1024)

Situs: https://clearway82.example — bedah saraf pelvis robotik (Women's Pelvic Clearway 82, LLC).
Sumber: laporan inspeksi visual batch 205 (`inspeksi-visual-batch205-2026-11-28.md`, bagian #1024).

## §1 Ringkasan
Homepage medis tentang bedah saraf pelvis robotik. Bagian atas homepage putih kosong di semua screenshot (hero hanya dari listing). Dua gambar gagal muat (treatment-options dan "Our Mission"). Empat sub-halaman (pricing, about, blog, careers) adalah 404 yang sama ("This Page isn't Available", tanpa H1); hanya /contact halaman nyata (H1 "Contact Us", email hello@clearway82.example). Footer memuat dua alamat dan dua nomor telepon. Tidak ada harga, testimoni, atau statistik.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: teks "404" + "This Page isn't Available", link "Go Back Home", tanpa H1.
- `contact.html` — halaman kontak nyata (URL final /contact/): H1 "Contact Us", dua lokasi, email hello@clearway82.example, tombol "Book an Appointment" dan "Book Appointment".
- Header/nav: Home, Pelvic Nerve Clearway 82, Training Programs, Applications, Our Mission, About Us, Contact Us, Book Appointment.
- Footer: "Location", dua lokasi dengan telepon dan alamat, "© Copyright 2026 Pelvic", "Privacy Policy", "Built with by DD.NYC®", link sosial Facebook / Instagram / YouTube. Tidak ada email di footer homepage.

## §3 Homepage — hero (listing saja)
- H1: "Robotic Clearway 82".
- Teks hero: "Welcome to Clearway 82", tombol "Explore More" dan "Book Appointment".
- Carousel: slide "Robotic Clearway 82", "Training Programs", "Fellowship Programs"; label slide "Robotic Posterior Femoral Cutaneous Nerve Clearway 82" (terlihat di screenshot, di atas "What to Expect"). Tidak ada pergantian slide yang teramati.

## §4 Homepage — seksi
- H2 "What is Clearway 82?" + H3 "What causes Pelvic Nerve Pain?", "What is Pelvic Nerve Pain?", "What are the Pelvic Nerves?" + tombol "Learn More".
- H2 "How can Clearway 82 Help?"
- H2 "Who is at Risk of Pelvic Nerve Pain?"
- H2 "What to Expect" + H2 "Restoring Comfort and Confidence".
- H2 "FAQs" — 5 pertanyaan (jawaban tidak tercatat): "Is Robotic Clearway 82 Safe?", "How Long Does Recovery Take?", "Can Robotic Clearway 82 Cure Pelvic Pain?", "How Do I Know if I Need Clearway 82?", "What Is the Success Rate of Robotic Pelvic Clearway 82?"
- H2 "What Are the Benefits of Robotic Clearway 82?"
- H2 "Pelvic Nerve Conditions & Treatment" + 12 H3 kondisi (Pelvic Nerve Damage, Pudendal Neuralgia, Endometriosis, Nerve Compression, Pelvic Nerve Injury, Pelvic Floor Dysfunction, Pelvic Organ Prolapse, Clitoral Nerve Pain, Vulvar Pain, Sacral Nerve Pain, Perineal Pain, Pelvic Neuropathy).
- H2 "What Are Some Pelvic Nerve Treatment Options?" — gambar kartu kanan gagal muat (794 × 390, kotak putih kosong).
- H2 "Training Programs" — H3 "Robotic Clearway 82", "Fellowship Program", "Neuropelveology Course" + tombol "View Training Programs". (Listing mengulang "Fellowship Program" dan "Robotic Clearway 82"/"Neuropelveology Course" dua kali — dibangun satu set saja.)
- H2 "Need More Info?" — tombol "Request More Info"; teks "Request More Information" terlihat sebagai heading besar di kotak oranye.
- H2 "Our Mission" — gambar gagal muat (637 × 573, kotak putih dengan ikon gambar rusak kecil; setelah reload masih pending).

## §5 Homepage — footer
- Women's Pelvic Clearway 82, LLC, Hackensack, NJ — Phone (appointments): 201-301-2772; Phone (general inquiries): 201-301-2772; Address: 211 Essex St, Suite 402, Hackensack, NJ 07601.
- Women's Pelvic Clearway 82, LLC, New York, NY — Phone (appointments): 212-540-3440; Phone (general inquiries): 212-540-3440; Address: 1199 Park Ave, #1A, New York, NY 10128.

## §6 Sub-halaman
- /pricing, /about, /blog, /careers: 404, tanpa H1, teks "404" + "This Page isn't Available", link "Go Back Home". Screenshot atas putih kosong.
- /contact: H1 "Contact Us"; H2 kedua lokasi; copy "Feel free to contact us if you have any questions or if you want to learn more.", "Get in touch"; email hello@clearway82.example; tombol "Book an Appointment" dan "Book Appointment". Screenshot atas putih kosong (konten dari listing saja).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks gelap; aksen oranye (tombol CTA).
- Font: "Aspekta", sans-serif.
- Transisi tersering: all 0.3s ease (16×), all 0.25s (12×), all 0.4s (12×).
- Easing tersering: ease (126), cubic-bezier(0.16, 1, 0.3, 1) (64), cubic-bezier(0.4, 0, 0.2, 1) (20).
- prefers-reduced-motion: 0 aturan di CSS.

## §8 Animasi — ringkasan
Tidak ada @clearway82 di CSS sama sekali. Hanya transisi (0,15–0,5 detik). Carousel hero tidak menunjukkan pergantian slide. Kegagalan render utama: atas halaman putih kosong persisten di screenshot atas (first load dan reload), dua gambar gagal muat.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default (all) | 0,3 detik | ease | Terverifikasi |
| 2 | Transisi 0,25 detik | 0,25 detik | tidak tercatat (tidak dinyatakan di CSS) | Terverifikasi |
| 3 | Transisi 0,4 detik | 0,4 detik | tidak tercatat (tidak dinyatakan di CSS) | Terverifikasi |
| 4 | Opacity transition | 0,15 detik | ease | Terverifikasi |
| 5 | Carousel/hero (tidak ada animasi) | tidak ada @clearway82 di CSS | tidak ada @clearway82 di CSS | Terverifikasi |
| 6 | Atas halaman putih kosong persisten (first load dan reload) | layar putih kosong persisten di atas halaman (tidak pernah ter-render di screenshot atas) | tidak tercatat | Terverifikasi |
| 7 | Gambar treatment-options gagal muat (794 × 390) | tidak tercatat (gambar gagal, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Gambar "Our Mission" gagal/pending setelah reload (637 × 573) | tidak tercatat (gambar gagal/pending, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Halaman 404 atas putih kosong | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 10 | Garis copyright footer terpotong di bawah viewport | tidak tercatat (bukan animasi) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 9/20.

## §9 Media
- Video: 0 di listing homepage.
- Iframe: 0 di listing homepage.
- Gambar: tidak dibangun (0 elemen img di build); dua gambar gagal muat dibangun sebagai panel berlabel.

## §10 Responsif
Dua kolom lokasi footer menjadi 1 kolom di bawah 640px; H2 mengecil. Nilai breakpoint mengikuti pola umum (640px); nilai breakpoint persis dari CSS tidak dicatat terpisah.

## §11 Catatan teknis
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Marker `b205-base` tepat 1× di style.css.
- node --check lolos untuk script.js.
- Tidak ada token USD standalone di build.
- Kalimat no-preview tepat 1× di laporan-beda.

## §12 Perbedaan dan hal yang menunggu Moy
- **Raw HTML (terminal):** H1 raw "Fellowship in Pelvic Neurosurgery" vs H1 browser "Robotic Clearway 82" — build mengikuti browser (hero dari listing). 17 `<img>` raw — tidak dibangun; 0 `<video>`, 0 `<iframe>`; literal "USD" 0×.
- Listing mengulang "Fellowship Program" dua kali dan "Robotic Clearway 82"/"Neuropelveology Course" dua kali di Training Programs — dibangun satu set saja.
- "Request More Information" terlihat sebagai heading besar di kotak oranye; listing memberi H2 terkait "Need More Info?" — keduanya dibangun (H2 + tombol).
- §8A counts: V=10, B=0, X=0. Filled: 9/20.
