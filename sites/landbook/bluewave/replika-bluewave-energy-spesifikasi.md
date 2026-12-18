# Spesifikasi Replika 1:1 — Ridgeline Studio — https://ridgelinestudio.example

Gabungan No. 766 (DPS batch 114, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua /impact. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik. Tidak ada cookie / banner / pop-up yang terlihat di homepage maupun di halaman Impact.

## 1. Identitas

- Nama situs: Ridgeline Studio (wordmark "Ridgeline Studio")
- URL: https://ridgelinestudio.example
- Jenis: perusahaan pengembangan proyek solar dan penyimpanan energi (community solar, agrivoltaics).
- Bahasa: EN.

## 2. Struktur

- Header putih dengan huruf gelap di atas foto hero besar (panel surya, ladang hijau, sapi).
- Bagian biru-abu pucat: judul gelap besar, tombol putih, foto panel surya.
- Bagian putih dan biru pucat dengan foto-foto, judul biru besar.
- Bagian biru gelap dengan teks putih dan peta.
- Bagian FAQ putih.
- Bagian kontak biru gelap dengan tombol putih.
- Footer biru gelap dengan teks putih dan pucat.
- Urutan halaman: header — hero — Discover Our Solutions — Why Partner With Us — Project Map — Common Questions — Get In Touch — footer.

## 3. Warna

- Header putih dengan huruf gelap; hero foto panel surya, ladang hijau, dan sapi; bagian biru-abu pucat; judul biru besar; bagian biru gelap dengan teks putih; FAQ putih; kontak biru gelap dengan tombol putih; footer biru gelap dengan teks putih dan pucat.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark "Ridgeline Studio"; judul hero besar di atas foto; judul biru besar di bagian tengah; teks putih di bagian biru gelap.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: wordmark "Ridgeline Studio" di kiri, navigasi "SOLUTIONS" — "IMPACT" — "RESOURCES" — "COMPANY" — "CONTACT".
- Hero foto penuh lebar dengan judul dan subjudul di atas foto.
- Bagian "Discover Our Solutions": judul gelap besar, tombol putih "LEARN MORE", foto panel surya, tiga kartu solusi.
- Bagian "Why Partner With Us".
- Bagian "Project Map": bagian biru gelap dengan teks putih dan peta.
- Bagian "Common Questions": daftar pertanyaan FAQ.
- Bagian "Get In Touch": bagian biru gelap dengan tombol putih "GET IN TOUCH".
- Footer biru gelap: alamat, tautan, "PROJECT PORTFOLIO", baris hak cipta.

## 6. Komponen

- Header: "Ridgeline Studio" — "SOLUTIONS" — "IMPACT" — "RESOURCES" — "COMPANY" — "CONTACT".
- Dropdown SOLUTIONS (muncul saat hover): "Solar Development" — "Ridgeline Studio Storage" — "Working with Us".
- Hero: "Building Proven Solar and Storage Projects That Preserve Land and Power Communities" — "Ridgeline Studio prioritizes solar and storage solutions that protect working land while delivering Ridgeline Studio r[terpotong]" — tombol "LEARN MORE".
- Solutions: "Discover Our Solutions" — "Solar Development" — "Ridgeline Studio Storage" — "Farmers & Property Owners" — "Don't See What You're Looking For?".
- "Why Partner With Us".
- "Project Map" (bagian biru gelap + peta).
- FAQ: "Common Questions" — "What is Community Solar?" — "Who can develop solar on my land?" — "Will solar affect my land use?" — "How do I become a Ridgeline Studio land partner?".
- Kontak: "Get In Touch" — tombol "GET IN TOUCH".
- Footer: "116 Huntington Ave" — "Suite 601" — "Boston, MA 02116" — "News & Insights" — "FAQ" — "About Us" — "Team" — "PROJECT PORTFOLIO" — "© Copyright 2026. All Rights Reserved." — "All references to 'Ridgeline Studio' refer to the Ridgeline Studio family of companies."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Ridgeline Studio" / "SOLUTIONS" / "IMPACT" / "RESOURCES" / "COMPANY" / "CONTACT"
- Hero: "Building Proven Solar and Storage Projects That Preserve Land and Power Communities" / "Ridgeline Studio prioritizes solar and storage solutions that protect working land while delivering Ridgeline Studio r[terpotong]" / "LEARN MORE"
- Solutions: "Discover Our Solutions" / "Solar Development" / "Ridgeline Studio Storage" / "Farmers & Property Owners" / "Don't See What You're Looking For?"
- "Why Partner With Us"
- "Project Map"
- FAQ: "Common Questions" / "What is Community Solar?" / "Who can develop solar on my land?" / "Will solar affect my land use?" / "How do I become a Ridgeline Studio land partner?"
- Kontak: "Get In Touch" / "GET IN TOUCH"
- Footer: "116 Huntington Ave" / "Suite 601" / "Boston, MA 02116" / "News & Insights" / "FAQ" / "About Us" / "Team" / "PROJECT PORTFOLIO" / "© Copyright 2026. All Rights Reserved." / "All references to 'Ridgeline Studio' refer to the Ridgeline Studio family of companies."

## 8. Animasi

- Dropdown SOLUTIONS muncul instan saat hover (tidak ada slide/fade yang teramati). Hero headline dan subheading absen di load pertama, hadir setelah reload. Counter Impact menunjukkan "0". Header tercatat tetap di atas saat scroll.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / reload | Hero headline and subheading | Text absent on first load, present after reload | BELUM | tidak tercatat | Nilai terukur ada di terminal, tapi baris BELUM — terminal-only, bukan fill |
| 2 | Hover | SOLUTIONS menu | Dropdown appears instantly | BELUM | tidak tercatat | Nilai terukur ada di terminal, tapi baris BELUM — terminal-only, bukan fill |
| 3 | Scroll / load | Impact counters | Counters showed "0" | BELUM | tidak tercatat | Tidak ada kode count-up di homepage; halaman /impact bukan homepage |
| 4 | Scroll | Top navigation | Header remained at the top while scrolling | BELUM | tidak tercatat | Terminal: .navbar position:absolute (bukan fixed/sticky) — kontradiksi, lihat §11 |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- https://ridgelinestudio.example — dibangun sebagai view terpisah di file yang sama (nav "IMPACT" beralih ke view ini; tautan nav lain data-dead).
- Teks verbatim halaman Impact: "IMPACT" / "Proven Solutions, Measurable Impact" / "Metrics Show Our Impact" / "At Ridgeline Studio, our impact goes beyond megawatts. Our projects are designed to strengthen communities, protect working farmland and natural habitats, and support a more resilient Ridgeline Studio system. By prioritizing responsible development practices and long-term partnerships, we deliver meaningful benefits today and for generations to come." / "Our projects deliver measurable benefits for communities, landowners, and the grid." / "Ridgeline Studio IMPACT" / "0" / "MW of solar and storage operating and in construction" (counter menunjukkan "0" di screenshot — dibangun statis "0", bukan count-up).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Counter Impact menunjukkan "0": tidak ada kode count-up di homepage (kata "counter" 0× di homepage menurut inspeksi terminal); halaman /impact bukan homepage, jadi nilainya bukan nilai homepage. Counter dibangun statis "0" seperti teramati di screenshot.
- Kontradiksi header — observasi browser: header tetap di atas saat scroll. Inspeksi terminal: `.navbar` `position:absolute` (bukan fixed/sticky); tidak ada `position:fixed`/`sticky` pada header di main.css. Dicatat dua arah, tidak direkonsiliasi; build memakai `position:absolute` sesuai CSS terukur.
- Nilai IX2 hero (fade + naik) dan dropdown nav ada di terminal, tapi baris §8A terkait semuanya BELUM → terminal-only, tidak diisi ke §8A.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; semua baris §8A BELUM, durasi "tidak tercatat").

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada cookie / banner / pop-up yang terlihat di homepage maupun di halaman Impact — tidak ada yang perlu dicatat.
- Hover "LEARN MORE": di-hover 2×, tidak ada perubahan terlihat — tanpa efek hover di build.
- Halaman lain di luar /impact tidak dibuka.
