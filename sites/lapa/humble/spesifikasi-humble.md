# Spesifikasi Replika — Ridgeline 94 (#817)

- **Sumber:** Lapa
- **URL asli:** https://ridgeline94.example → dialihkan ke https://ridgeline94.example
- **Judul halaman (tab browser):** Ridgeline 94 — AI For Smart Manufacturing
- **Tanggal observasi:** 28 Nov 2026 (Agot, observasi visual langsung via browser + inspeksi terminal)
- **Slug folder:** `lapa/Ridgeline 94/`

## 1. Gambaran umum

Situs Framer untuk Ridgeline 94, sistem operasi AI untuk manufaktur pintar. Latar putih dominan, teks hitam, aksen oranye #ff4000. Tipografi besar dengan tracking lebar di beberapa heading, seluruh halaman satu kolom vertikal dengan jarak section yang lega. Tidak ada cookie banner, tidak ada elemen video maupun iframe yang tercantum di konten halaman browser — namun HTML mentah memuat 28 tag `<video>` (lihat §12).

## 2. Struktur halaman (index)

1. **Header**: tombol "60-Second Fit Test", link "Pricing", "Security", "About", "Book a Call".
2. **Hero**: subheading "The AI Operating System for Smart Manufacturing"; H1 "Your Factory's Next 10 Years of Productivity." (di HTML mentah H1 yang sama muncul 3× sebagai varian responsif). Visual hero berupa screenshot antarmuka produk dengan "Eva [the Assistant]" dan tile "Operation", "Procurement", "Sales", "Production", "Fulfillment", "Quality Control", plus tombol play melingkar hitam di tengah. Tombol play hero video tidak terkonfirmasi — dibangun sebagai panel berlabel, bukan video.
3. **Stats**: 21%+ Productivity Gains; 40-60% Reduction in Admin Time; 3-4 Weeks To Go Live; 50-100% ROI in Year One.
4. **"Meet Ridgeline 94"** (H2): modul-modul Sales, Procurement, Operations, Quality Control, dan Eva AI Assistant.
5. **"Conventional ERPs Are Slow, Complicated, and Expensive."** — section pinned; kartu-kartu edge-case muncul satu per satu saat scroll: MES, WMS, ERP, QMS, Spreadsheets, Paper.
6. **"Ridgeline 94 isn't a tool. It's a new Operating System for your factory."**
7. **"Why Ridgeline 94?"** — perbandingan Conventional ERP vs Ridgeline 94.
8. **"Every Ridgeline 94 Instance Includes"** — enam fitur, termasuk AI-Native, Human-in-the-Loop, Unlimited History.
9. **"In 2 Weeks: Go from Spreadsheets to a Live Factory OS"** — timeline (bagian bawah halaman sempat tampak putih kosong saat observasi).
10. **"Product Roadmap"** — kolom Shipped, In Progress, Planned, On The Horizon.
11. **FAQ** (H2 "FAQ"): 6 pertanyaan — "How is Ridgeline 94 different from an ERP?"; "How fast can we go live?"; "What if we already have an ERP?"; "Do we need to change how we work?"; "How does pricing work?"; "How does Ridgeline 94 handle security?" — jawaban tidak dibuka selama observasi (membutuhkan klik); dibangun sebagai daftar pertanyaan + panel catatan.
12. **Testimoni**: nama + peran saja — Adam H., Operations Manager; Michael H., Operations Manager; Sarah K., VP of Operations. Teks kutipan TIDAK dibangun.
13. **CTA** (H2 "Ready to run the numbers?") + tombol "Book a Call".
14. **Footer**: "On Demand Factory OS," / "Delivered Overnight."; link "About us", "Pricing", "Security", "Privacy Policy"; "© 2026 Ridgeline 94 Operations Corp."; ikon X dan LinkedIn; badge AICPA SOC.

## 3. Halaman sub

- **pricing.html** — H1 "Pricing & ROI". H2 "Ready to run the numbers?". Heading lain: "Your Workflows, Not Your Headcount", "The Sprint", "Pay for Value, Not Seats", "Built for Manufacturers, Not Enterprises", "ROI Calculator", "A Ridgeline 94 Instance Pays For Itself". Tidak ada harga tetap yang ditampilkan; The Sprint 100% refundable. Footer © 2025 Ridgeline 94 Operations Corp. (berbeda dari homepage © 2026 — dibangun sesuai halaman masing-masing).
- **about.html** — H1 "Make every factory on Earth intelligent." H2: "Radu Spineanu", "Mike Carroll", "Neil Nersesian", "Cristian Olarasu", "Join The Ridgeline 94 Team.", "Ready to run the numbers?". Angka "$4B" muncul di biografi PayPal — BUKAN harga, dibangun apa adanya sebagai angka biografi. Anggota tim: Radu Spineanu (Founder & CEO), Mike Carroll (Chief Revenue Officer), Neil Nersesian (Head of Engineering), Cristian Olarasu (Head of Design).
- **blog.html / contact.html / careers.html** — masing-masing hanya menampilkan "404" dan "Back to Homepage" plus footer standar, tanpa H1/H2. Dibangun persis seperti itu.

## 4. H1 per halaman

| Halaman | H1 |
|---|---|
| index | Your Factory's Next 10 Years of Productivity. |
| pricing | Pricing & ROI |
| about | Make every factory on Earth intelligent. |
| blog | — (tidak ada, 404) |
| contact | — (tidak ada, 404) |
| careers | — (tidak ada, 404) |

## 5. Warna, font, ukuran (terukur dari HTML/CSS mentah)

- Latar: #fafafa / #fff; teks: #000 / #1c1c1c; aksen: #ff4000.
- Font: "Bricolage Grotesque" (H1, weight 500, 58px, line-height 1.1em), "Cal Sans", "Geist", "Inter", "Kode Mono", "Fragment Mono".
- Ukuran teks: body 13 / 14 / 16px; heading 24 / 26 / 32 / 34 / 36px; besar 42 / 44 / 50px.
- Radius: 40px / 24px / 100%. Breakpoint Framer: 809 / 1199 / 1439.
- Prefers-reduced-motion: tidak ada aturan.

## 6. Video / iframe / gambar

- Di konten halaman browser: tidak ada elemen video maupun iframe di halaman mana pun. Di HTML mentah: 28 tag `<video>` (Framer, autoplay muted loop playsinline, dengan poster; 56 `<source>`) dan 1 `<iframe>`. Konflik ini dicatat di §12; build TIDAK memakai elemen video (panel berlabel saja), mengikuti observasi browser.
- Gambar homepage: 4 pending saat load pertama, 4 unavailable saat scroll pertama, kemudian 0 unavailable. Gambar hero About sempat berupa persegi hitam lalu termuat (1 pending). Gambar dibangun sebagai panel berlabel, bukan `<img>`.

## 7. Cookie / harga

- Tidak ada cookie banner di halaman mana pun. Tidak ada harga tetap (pricing hanya menyebut The Sprint 100% refundable; "$4B" adalah angka biografi, bukan harga).

## 8. Animasi

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Scroll fade-in / reveal section | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Section pinned edge-case (kartu MES/WMS/ERP/QMS/Spreadsheets/Paper) | scroll-driven (pinned) | tidak tercatat | terverifikasi |
| 3 | Transisi warna (CSS) | 0.4 detik | cubic-bezier(.44,0,.56,1) | terverifikasi |
| 4 | Video di HTML mentah (28 tag video) | autoplay, loop (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |
| 5 | Heading letter-spacing lebar saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Gambar homepage | 4 pending load pertama, lalu 0 unavailable | tidak tercatat | terverifikasi |
| 7 | Gambar hero About | persegi hitam lalu termuat (1 pending) | tidak tercatat | terverifikasi |
| 8 | Halaman pricing | kosong lalu termuat saat dibaca ulang | tidak tercatat | terverifikasi |
| 9 | Video hero (tombol play) | tidak terverifikasi | tidak tercatat | tidak terverifikasi |
| 10 | Loader | 0 elemen loader di HTML mentah | tidak tercatat | terverifikasi |

- **§8A: 7V / 2B / 1X — filled 8/20**
- Nilai terminal: tidak ada keyframe sama sekali di CSS inline; satu-satunya transisi `color .4s cubic-bezier(.44,0,.56,1)`; easing lain: cubic-bezier(.44,0,.56,1) 2×, ease 1×.

## 9. Perbedaan / catatan

- ridgeline94.example dialihkan ke ridgeline94.example; build memakai domain ridgeline94.example.
- Footer © 2026 di homepage vs © 2025 di /pricing — dibangun sesuai halaman masing-masing.
- FAQ: hanya pertanyaan yang dibangun; jawaban tidak dibuka selama observasi.
- Testimoni: hanya nama + peran; teks kutipan tidak ditulis ulang.
- Bagian bawah timeline "In 2 Weeks" sempat tampak putih kosong — dibangun dengan panel catatan.

## 10. File yang dibangun

`spesifikasi-humble.md`, `prompt-final-humble.md`, `laporan-beda-humble.md`, `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html`, `style.css`, `script.js`.

## 11. Sumber & konflik

- Laporan inspeksi visual batch 164 (observasi Agot, 28 Nov 2026).
- Inspeksi terminal: homepage 793,048 byte; 0 CSS eksternal — 5 blok `<style>` inline, 228,405 karakter; 3 `<h1>` identik di HTML mentah (varian responsif); 28 `<video>`, 1 `<iframe>`, 0 "cookie", 0 "loader", 0 "USD".
- Konflik: 28 tag `<video>` ada di HTML mentah tetapi tidak satu pun tercantum di konten halaman browser — build mengikuti observasi browser (panel berlabel, bukan video) dan mencatat konflik ini.
