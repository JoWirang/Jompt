# Spesifikasi Replika — MetricFlow East

- **URL:** https://metricfloweast.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (Landing SaaS — satu halaman panjang)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## 1. IDENTITAS

- **Nama situs:** MetricFlow East
- **URL:** https://metricfloweast.example
- **JENIS SITUS:** Company profile / landing page (Landing SaaS)
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Satu halaman.** Halaman yang ditiru: homepage (https://metricfloweast.example) — termasuk anchor #about (https://metricfloweast.example), yang BUKAN halaman terpisah, melainkan halaman yang sama di-scroll ke seksi "ABOUT US".
- Halaman lain yang disebut di nav tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): "Rep agencies", "Manufacturers", "Blog", "Careers".
- Tidak ada halaman di balik login yang dibuka.

## 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama: sangat gelap, hampir hitam (hero dan sebagian besar seksi).
- Teks utama: putih.
- Panel seksi About: putih-krem pucat.
- Tombol "Book a demo" dan label kecil: hijau-lime pucat terang.
- Tombol "View open roles" dan ilustrasi kecil di bawah: oranye-merah terang.
- Ilustrasi ruangan (cutaway 3D isometrik plant / server room): dinding dan peralatan abu pucat, peralatan hijau, oranye dan kuning, lampu kecil menyala, alat pemadam kebakaran di dekat pintu; dalam mode "BY HAND" ilustrasi berubah abu pucat / monokrom.
- Header: gelap, hampir hitam, teks putih, garis pemisah tipis.

## 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: besar, tebal, rapat, bergaya sans polos.
- Label dan tabel schedule: typewriter monospaced kecil.
- Body copy: sans polos yang lebih kecil.
- Berat font yang teramati: heading tebal, body regular.

## 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop, latar sangat gelap hampir hitam.
- Header di atas: wordmark "MetricFlow East" kiri atas, nav di tengah, tombol pill "Book a demo" kanan atas; header gelap dengan garis pemisah tipis.
- Hero: heading besar di kiri, cutaway 3D isometrik plant / server room di kanan.
- Seksi "ONE JOB" dengan tab di atas demo schedule dua arah ("BY HAND" / "WITH MetricFlow East") dan ilustrasi ruangan yang berubah mengikuti switch.
- Seksi "WHO IT'S FOR" dengan switch audiens dan 3 accordion.
- Seksi "FEATURES" (5 fitur), "RESOURCES" (2 artikel), "ABOUT US" (panel putih-krem pucat, 4 prinsip), penutup, footer.
- Tidak ada loader yang tercatat, tidak ada banner cookie.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://metricfloweast.example)

1. Header/nav ("MetricFlow East"; "Rep agencies", "Manufacturers", "Blog", "About", "Careers"; tombol "Book a demo")
2. Hero ("Sell the system, not the SKU." + body terpotong + tombol "Book a demo" kedua + cutaway 3D isometrik)
3. Seksi "ONE JOB" ("Every product you can quote, found." + tab + demo schedule "SCHEDULE" + switch "BY HAND" / "WITH MetricFlow East")
4. Seksi "WHO IT'S FOR" ("For the people who sell." + switch audiens + 3 accordion)
5. Seksi "FEATURES" ("Every line, on every job." + 5 fitur)
6. Seksi "RESOURCES" ("Our insights and methodologies." + 2 artikel)
7. Seksi "ABOUT US" ("Why we build it this way." + intro + 4 prinsip)
8. Penutup ("Bid on the jobs you used to pass on." + tombol "Book a demo")
9. Footer ("© 2026 MetricFlow East. All rights reserved.")

## 7. PER SECTION

### Homepage — Header/nav

- Wordmark "MetricFlow East" kiri atas (huruf kecil, tebal, putih).
- Nav link: "Rep agencies", "Manufacturers", "Blog", "About", "Careers".
- Tombol pill hijau-pucat terang "Book a demo" kanan atas.
- Header gelap, hampir hitam, teks putih, garis pemisah tipis.
- "About" di header BUKAN halaman terpisah: membuka https://metricfloweast.example — halaman yang sama di-scroll ke seksi "ABOUT US". Judul tab tetap "MetricFlow East".

### Homepage — Hero

- Heading (level 1): "Sell the system, not the SKU." — ditampilkan di layar sebagai "Sell the system, not" di baris pertama dan "the SKU." di baris kedua, dengan spasi normal. (Ekstraksi browser merendernya "Sell the system, nottheSKU." — itu artefak ekstraksi, JANGAN ditiru.)
- Body teks, terpotong di ekstraksi: "MetricFlow East reads every project an MEP rep receives, quotes and prices every product, and enters the ord…" — terpotong di "ord"; tidak dilengkapi.
- Di bawahnya link/tombol "Book a demo" kedua.
- Di kanan: cutaway 3D isometrik besar dari plant / server room — dinding dan peralatan abu pucat, peralatan hijau, oranye dan kuning, lampu kecil menyala, alat pemadam kebakaran di dekat pintu.

### Homepage — Seksi "ONE JOB"

- Heading: "Every product you can quote, found."
- Body: "Your team quoted one line. MetricFlow East finds the rest of the system." (Ekstraksi merender "one line.MetricFlow East" tanpa spasi setelah titik; secara visual ada spasi.)
- Tab di atas schedule: "All" (terpilih), "Mechanical", "Electrical", "Plumbing", "Lighting".
- Demo schedule, "SCHEDULE", dengan switch dua arah "BY HAND" / "WITH MetricFlow East":
  - AC-1 — "CRAC units (2)" — $84,000
  - PP-1 — "CHW piping & valves" — dengan MetricFlow East "+$22,000"; by hand "—"
  - P-1 — "Pump skid & motor" — "+$12,400" / "—"
  - CT-1 — "Cable tray & cabling" — "+$7,800" / "—"
  - SG-1 — "Switchgear & panels" — "+$31,000" / "—"
  - UPS-1 — "UPS cabinet" — "+$48,000" / "—"
  - PDU-1 — "PDUs (2)" — "+$9,600" / "—"
  - L-1 — "Linear light fixtures" — "+$3,900" / "—"
  - RF-1 — "Airflow floor tiles" — "+$5,400" / "—"
  - WITH MetricFlow East (nilai settled): "QUOTE TOTAL" "$224,100", "9 line items", "2.7x SKU-only quote".
  - BY HAND (setelah mengklik "BY HAND"): semua baris kecuali AC-1 menampilkan "—", "QUOTE TOTAL" "$84,000" di screenshot, "1 line item", "Quoted by hand".
  - Catatan: di ekstraksi, "P-1" sempat disebut dua kali dengan kode yang sama ("Pump skid & motor"); item itu hanya terdaftar sekali dalam daftar lengkap 9 baris di atas. Klaim 2.7x konsisten secara aritmetik dengan total settled: 224.100 dibagi 84.000 adalah sekitar 2,67.
- Total beranimasi (count-up / count-down): pada load baru di tab kedua, total pertama kali tertangkap "$84,000" sementara "WITH MetricFlow East" sudah ditampilkan tertekan dan semua sembilan baris berharga terdaftar; sesaat kemudian, tanpa tindakan lebih lanjut, tampilan yang sama membaca "$224,100". Segera setelah mengklik "BY HAND", total yang diekstrak membaca "$84,485" sementara screenshot pada langkah yang sama menunjukkan "$84,000". Nilai settled adalah $84,000 by hand dan $224,100 dengan MetricFlow East; nilai "$84,485" dan "$84,000" yang tertangkap sesaat adalah momen di tengah animasi count, BUKAN angka settled.
- Mengklik switch juga mengubah ilustrasi ruangan: dengan MetricFlow East berwarna dengan peralatan menyala; by hand berubah abu pucat / monokrom, dengan satu label "$84,000" di satu unit, dan baris lain meredup.

### Homepage — Seksi "WHO IT'S FOR"

- Heading: "For the people who sell."
- Switch audiens: "Rep agencies" (tertekan) / "Manufacturers".
- Tiga heading expandable (accordion — mengklik satu heading mengembangkannya dan menutup yang lain; tidak ada gerakan di luar pembukaan yang terverifikasi):
  - "MetricFlow East finds every line on every project" — bullets: "Pre-bid spec opportunities", "Commercial bid packages", "BOM/Takeoff or product list"
  - "Quote complex systems or high volume SKUs" — bullets: "Cross, configure and validate specifications", "Add-ons, accessories", "Easy to audit"
  - "Work at the speed of your inbox" — bullets: "Automatically process inbound emails", "Reads links, docs, response threads", "Generate response for approval"

### Homepage — Seksi "FEATURES"

- Heading: "Every line, on every job."
- Lima heading fitur, masing-masing dengan paragraf pendek yang terpotong di ekstraksi browser pada titik yang dikutip — tidak dilengkapi:
  - "Product model" — "Custom models for complex product types (e.g. configured, kitted, cross-references) go beyond basic…"
  - "System model" — "MetricFlow East understands how products work together in systems — find missing or conflicted spec, tribal…"
  - "Auditing" — "Built to be rapidly verified. Finds a source for every spec, requirement, decision and compares for…"
  - "Document analysis" — "MetricFlow East OCR finds the details buried across spec, figures, email threads and technical documentation…"
  - "Orchestration" — "Runs 24/7 on your existing workflow — email, submittals, project management. For how sales engineeri…"

### Homepage — Seksi "RESOURCES"

- Heading: "Our insights and methodologies."
- Link: "View all articles ↗".
- Dua artikel, keduanya bertanggal 2025, excerpt terpotong:
  - "June 23, 2025" — "The systems behind common AI use cases" — "Demystifying AI use cases in manufacturing and distribution - how they work, where they break, and h…" — "READ MORE"
  - "June 16, 2025" — "Moving beyond automation to innovation" — "The current wave of AI adoption in manufacturing / distribution and what comes next" — "READ MORE"

### Homepage — Seksi "ABOUT US"

- Heading: "Why we build it this way."
- Tombol: "View open roles ↗".
- Intro, lengkap seperti terlihat di screenshot: "We build quoting software for the people who sell mechanical and electrical systems and the people who make them. Some of us did this work by hand first."
- Empat prinsip, lengkap:
  - "Bids go unopened" — "We started with the losses nobody can see. Not the bid that came second — the package nobody opened."
  - "Selling stays yours" — "What to sell, to whom, and when to walk away belongs to the person whose name is on it. We do not automate that."
  - "Nobody retrains" — "What an owner requires does not survive a form. We read it out of the work your team already finished, and leave it where you can correct it."
  - "Every claim shows its source" — "We would rather be checked than believed. Every line carries the sentence and the sheet behind it, and every number its dates."

### Homepage — Penutup

- Heading: "Bid on the jobs you used to pass on."
- Tombol: "Book a demo".

### Homepage — Footer

- "© 2026 MetricFlow East. All rights reserved."
- Tidak ada halaman pricing dan tidak ada harga selain jumlah demo schedule di atas.
- Tidak ada banner cookie di kedua load. Tidak butuh login.

## 8. KOMPONEN & INTERAKSI

- Demo schedule: switch dua arah "BY HAND" / "WITH MetricFlow East" — mengklik switch mengubah total (count-up / count-down antara $84,000 dan $224,100; nilai sementara "$84,485" tertangkap sesaat setelah klik "BY HAND") dan mengubah ilustrasi ruangan (berwarna + peralatan menyala ↔ abu pucat / monokrom + satu label "$84,000" di satu unit). Pada load baru, total pertama tertangkap "$84,000" lalu berubah jadi "$224,100" tanpa tindakan lebih lanjut (WITH MetricFlow East sudah tertekan).
- Accordion "WHO IT'S FOR": mengklik heading mengembangkannya dan menutup yang lain; tidak ada gerakan di luar pembukaan yang terverifikasi.
- Tab schedule ("All" terpilih, "Mechanical", "Electrical", "Plumbing", "Lighting") dan switch audiens ("Rep agencies" tertekan / "Manufacturers"): tampil di layar; efek kliknya BELUM TERAMATI.
- Klik nav ("Rep agencies", "Manufacturers", "Blog", "About", "Careers"), tombol "Book a demo" (header, hero, penutup), "View open roles ↗", "View all articles ↗", "READ MORE": efek kliknya BELUM TERAMATI.
- Tidak ada form, keranjang, atau checkout di situs ini.
- Tidak ada harga selain jumlah demo schedule.
- Tidak ada banner cookie.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Total schedule count-up / count-down ("$84,000" ↔ "$224,100"; nilai sementara "$84,485" tertangkap sesaat) | Switch "BY HAND" / "WITH MetricFlow East" — seksi schedule | Terverifikasi | tidak tercatat |
| 2 | Ilustrasi ruangan berubah: berwarna + peralatan menyala (WITH MetricFlow East) ↔ abu pucat / monokrom + satu label "$84,000" di satu unit (BY HAND) | Switch "BY HAND" / "WITH MetricFlow East" — seksi schedule | Terverifikasi | tidak tercatat |
| 3 | Accordion "WHO IT'S FOR" membuka satu heading, menutup yang lain | Klik — seksi "WHO IT'S FOR" | BELUM TERAMATI | tidak tercatat |
| 4 | Klik tab "All" (schedule) | Klik — seksi "ONE JOB" | BELUM TERAMATI | tidak tercatat |
| 5 | Klik tab "Mechanical" (schedule) | Klik — seksi "ONE JOB" | BELUM TERAMATI | tidak tercatat |
| 6 | Klik tab "Electrical" (schedule) | Klik — seksi "ONE JOB" | BELUM TERAMATI | tidak tercatat |
| 7 | Klik tab "Plumbing" (schedule) | Klik — seksi "ONE JOB" | BELUM TERAMATI | tidak tercatat |
| 8 | Klik tab "Lighting" (schedule) | Klik — seksi "ONE JOB" | BELUM TERAMATI | tidak tercatat |
| 9 | Klik switch audiens "Rep agencies" / "Manufacturers" | Klik — seksi "WHO IT'S FOR" | BELUM TERAMATI | tidak tercatat |
| 10 | Klik nav "Rep agencies" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 11 | Klik nav "Manufacturers" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Klik nav "Blog" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 13 | Klik nav "About" → scroll ke #about | Klik — header | BELUM TERAMATI | tidak tercatat |
| 14 | Klik nav "Careers" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 15 | Klik "Book a demo" (header, hero, penutup) | Klik — header / hero / penutup | BELUM TERAMATI | tidak tercatat |
| 16 | Klik "View open roles ↗" | Klik — seksi "ABOUT US" | BELUM TERAMATI | tidak tercatat |
| 17 | Klik "View all articles ↗" | Klik — seksi "RESOURCES" | BELUM TERAMATI | tidak tercatat |
| 18 | Klik "READ MORE" (artikel) | Klik — seksi "RESOURCES" | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 Terverifikasi, 16 Belum teramati. Semua durasi "tidak tercatat".

## 9. ALUR (jika ada)

- Tidak ada alur form / keranjang / checkout / pencarian di situs ini.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## 11. YANG TIDAK ADA

- Tidak ada harga selain jumlah demo schedule.
- Tidak ada form, keranjang, atau checkout.
- Tidak ada banner cookie.
- Tidak ada popup.
- Tidak ada newsletter.
- Tidak ada loader yang tercatat.

## 12. YANG BELUM PASTI

- Efek klik semua tombol dan link (lihat §8A baris 3–18).
- Isi halaman nav yang tidak dibuka ("Rep agencies", "Manufacturers", "Blog", "Careers").
- Efek klik tab schedule selain "All" (apakah memfilter baris schedule — BELUM TERAMATI).
- Isi tampilan switch audiens "Manufacturers" (BELUM TERAMATI).
- Durasi animasi count-up / count-down total schedule.
- Body hero terpotong di "enters the ord…" — tidak ada kelanjutan yang tercatat.
- Kelima paragraf fitur terpotong di titik yang dikutip — tidak ada kelanjutan yang tercatat.
- Kedua excerpt artikel terpotong — tidak ada kelanjutan yang tercatat.
- Di ekstraksi, "P-1" sempat disebut dua kali dengan kode yang sama; daftar lengkap 9 baris (§7) hanya mencantumkannya sekali — duplikasi itu artefak ekstraksi.
- Perilaku responsif tablet/mobile.
