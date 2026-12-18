# Prompt Final — Clearway 82 (batch 205, #1024)

Replika website https://clearway82.example (Clearway 82) — bedah saraf pelvis robotik. Semua copy ditulis dari laporan inspeksi visual batch 205 bagian #1024; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap (hero dari listing saja, atas halaman putih kosong di screenshot).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: "This Page isn't Available", tanpa H1.
- `contact.html` — halaman kontak nyata: H1 "Contact Us", email hello@clearway82.example.

## Struktur homepage
- Header/nav: Home, Pelvic Nerve Clearway 82, Training Programs, Applications, Our Mission, About Us, Contact Us, Book Appointment.
- Hero (listing saja + panel catatan): "Welcome to Clearway 82", H1 "Robotic Clearway 82", tombol "Explore More" / "Book Appointment", label slide "Robotic Posterior Femoral Cutaneous Nerve Clearway 82".
- H2 "What is Clearway 82?" + 3 H3 + "Learn More".
- H2 "How can Clearway 82 Help?", "Who is at Risk of Pelvic Nerve Pain?", "What to Expect", "Restoring Comfort and Confidence".
- H2 "FAQs" — 5 pertanyaan saja, jawaban "Answer not recorded".
- H2 "What Are the Benefits of Robotic Clearway 82?".
- H2 "Pelvic Nerve Conditions & Treatment" + 12 H3 kondisi.
- H2 "What Are Some Pelvic Nerve Treatment Options?" + panel gambar gagal muat (794 × 390).
- H2 "Training Programs" + H3 Robotic Clearway 82 / Fellowship Program / Neuropelveology Course + "View Training Programs".
- H2 "Need More Info?" + tombol "Request More Info" / "Request More Information".
- H2 "Our Mission" + panel gambar gagal muat (637 × 573).
- Footer: dua lokasi Hackensack (201-301-2772, 211 Essex St Suite 402) dan New York (212-540-3440, 1199 Park Ave #1A), "© Copyright 2026 Pelvic", "Privacy Policy", "Built with by DD.NYC®", Facebook / Instagram / YouTube. Tanpa email di footer.

## Gaya
- Latar putih; teks gelap; aksen oranye.
- Font: "Aspekta", sans-serif.
- Animasi terukur dari terminal: tidak ada @clearway82; transisi all 0,3 detik ease (tersering), 0,25 detik, 0,4 detik, opacity 0,15 detik ease.
- Breakpoint 640px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b205-base` tepat 1× di style.css.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 63.113 byte. CSS: 3 file (all.css 115.491 karakter, main.css 111.360 karakter, style.css 4.129 karakter), total 230.983 karakter.
- Font: "Aspekta", sans-serif.
- Keyframes: 0 — tidak ada `@clearway82` di CSS mana pun.
- Transisi terukur: `transition: all 0.3s ease` (16×); `all 0.25s` (12×); `all 0.4s` (12×); `opacity 0.15s` (8×); `all 0.5s` (8×); `color 0.18s ease`; `opacity 0.2s ease`.
- Easing tersering: ease (126), cubic-bezier(0.16, 1, 0.3, 1) (64), cubic-bezier(0.4, 0, 0.2, 1) (20), cubic-bezier(0.22, 1, 0.36, 1) (18).
- Raw: H1 "Fellowship in Pelvic Neurosurgery" (berbeda dari browser); 17 `<img>`; 0 `<video>`; 0 `<iframe>`; literal "USD" 0×.
- prefers-reduced-motion: 0 aturan.

## §12 Perbedaan dan hal yang menunggu Moy
Lihat §12 di `spesifikasi-neuropelvic-surgery.md` (H1 raw vs browser, duplikasi listing Training Programs, "Request More Information").
