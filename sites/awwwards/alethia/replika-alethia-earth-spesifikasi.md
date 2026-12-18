# Spesifikasi Replika 1:1 — Kestrel Works One

- **URL:** https://kestrelworksone.example
- **JENIS SITUS:** Landing teknologi iklim (carbon MRV / aMRV) / company profile + landing, banyak halaman (homepage + halaman teknologi aMRV)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-29-awwwards (laporan-inspeksi-batch-29.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **CATATAN KRITIS:** Homepage TIDAK PERNAH ter-render visual di kedua load — screenshot homepage tetap di layar loading hitam yang hanya menampilkan logo kecil putih berbentuk daun heksagonal di tengah, bahkan setelah menunggu 5 detik. Teks lengkap homepage ada di halaman (dikutip di §12), tapi secara visual tidak ada apa pun selain loader hitam yang pernah muncul. Halaman kedua (aMRV) ter-render normal. Preseden: an earlier case batch 15 (age gate) dan another case batch 26 (loader menutupi semua) — konten homepage yang tidak pernah terlihat visual masuk spek §12 SAJA (0 di build); build = layar loader hitam dengan logo daun heksagonal putih di tengah SEPERTI YANG TERLIHAT, plus halaman kedua aMRV sebagai view terpisah.

## 1. IDENTITAS

- Nama situs: Kestrel Works One
- URL: https://kestrelworksone.example
- Judul tab: "Kestrel Works One"
- Jenis situs: Landing teknologi iklim (carbon MRV), banyak halaman (homepage + halaman aMRV)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage (https://kestrelworksone.example) + halaman aMRV (https://kestrelworksone.example dibuka via kartu "AMRV TECHNOLOGY").
- Navigasi header (dari halaman, tidak terlihat di screenshot karena loader): "SOLUTIONS" (dropdown), "OUR TECH" (dropdown), "COMPANY", "RESOURCES" (dropdown) — isi dropdown BELUM TERAMATI.
- Nav footer mengulang: "SOLUTIONS / NATURE-BASED / SUPPLY CHAIN / OUR TECH / AMRV / BLOCKCHAIN / LINKEDIN / INSTAGRAM / RESOURCES / NEWS & MEDIA / RESEARCH & INSIGHTS / CASE STUDIES / LEGALS / PRIVACY POLICY / TERMS OF USE".
- Halaman yang ditiru dulu: homepage (sebagai layar loader yang terlihat) + halaman aMRV.
- Halaman di balik login: tidak ada login yang dibutuhkan untuk melihat situs; tidak ada halaman di balik login yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Layar loading homepage: latar hitam, logo kecil putih berbentuk daun heksagonal di tengah.
- Halaman aMRV (ter-render normal): latar hitam, heading sans-serif putih ekstra besar tebal, label pill highlight hijau pucat, body kecil putih-abu.
- Warna homepage di balik loader: TIDAK TERVERIFIKASI VISUAL (loader menutupi viewport) — tidak dikarang.

## 4. TIPOGRAFI

(described, no font names published)

- Halaman aMRV (ter-render): heading sans-serif putih ekstra besar tebal; body kecil putih-abu; label pill hijau pucat.
- Homepage: tipografi TIDAK TERVERIFIKASI VISUAL karena loader — tidak dikarang.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage: di KEDUA load, screenshot tetap di layar loading hitam dengan logo kecil putih berbentuk daun heksagonal di tengah, bahkan setelah menunggu 5 detik. Scroll menggerakkan konten di baliknya, tapi secara visual tidak ada apa pun selain loader hitam yang pernah muncul.
- Header/nav homepage (dari halaman, tidak terlihat di screenshot karena loader): kiri atas wordmark "Kestrel Works One" dengan logo daun heksagonal; "SOLUTIONS" (dropdown), "OUR TECH" (dropdown), "COMPANY", "RESOURCES" (dropdown); kanan atas "LET’S TALK" dengan tombol panah.
- Halaman aMRV: latar hitam, "Atmospheric MRV" putih besar, pill hijau pucat "OUR TECHNOLOGY", foto tumpukan cakram sensor gelap.
- Tidak ada harga di mana pun.
- Tidak ada banner cookie yang terlihat (loader menutupi viewport di homepage).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://kestrelworksone.example — seperti yang TERLIHAT visual)
1. Layar loading hitam + logo kecil putih berbentuk daun heksagonal di tengah (satu-satunya tampilan yang terverifikasi visual; tidak pernah hilang selama pengamatan)

### Homepage — urutan konten di balik loader (hanya dari teks halaman, TIDAK PERNAH terlihat visual — selengkapnya di §12)
1. Hero: "Real-time, defensible data for climate impact that holds up." + "Scroll to explore"
2. "THE PROBLEM" — "Climate Data Can’t Be Trusted" + "Legacy MRV is stuck on estimates" + "Climate Markets Demand Trust"
3. "EVERY SECOND" / "THE SCALE OF THE PROBLEM"
4. "THE RESULT" — "Climate Intelligence You Can Act On"
5. "THE OUTCOME" — "Clarity for Every Stakeholder"
6. "CLIMATE CREDIBILITY, AT SCALE" — "THE SCIENCE" — "Science You Can Defend. Results You Can Prove."
7. "KES TREL" / "CASE STUDIES" — "Built on Real Data" (3 kartu case study)
8. "NEWS & MEDIA" — "Discover the Latest From Kestrel Works One" (4 item NEWS + 1 RESEARCH)
9. Penutup: "Turn Climate Data Into Business Results" / "LET’S TALK"

### Halaman aMRV (https://kestrelworksone.example — ter-render normal)
1. Hero: "Atmospheric MRV" + pill "OUR TECHNOLOGY" + foto tumpukan cakram sensor gelap + "The Gold Standard of Carbon Measurement Operationalized" + "Scroll to discover"
2. "THE RESULT — Real-Time, Defensible Data that Turns Climate Ambition into Measurable Performance."
3. "Built on WCA-Trusted Science, aMRV isn’t Just Better —It’s the Benchmark" + "What is aMRV & Why It Matters" + tiga pilar (CONTINUOUS MONITORING / REGULATORY-GRADE REPORTING / TAMPER-PROOF VERIFICATION) + tabel live-reading
4. "Kestrel Works One’s aMRV Replaces Estimation with Evidence—Meeting Scientific and Regulatory Standards with Precision." + "Kestrel Works One’s Platform Extends from Field to Forest—Delivering Accuracy at Any Scale."
5. "HOW DOES AMRV WORK?" (langkah 04, 03, 02, 01 — bernomor tidak berurutan seperti ditampilkan) + label "FLUX PROCESSING / CARBON DIOXIDE FLUX / SOIL TEMP / PREASSURE"
6. "Legacy MRV Frameworks Leave Too Much to Chance." + "FOR DEVELOPERS" + "FOR CORPORATIONS"
7. "BENEFITS — Why aMRV Is Trusted By Science and Stakeholders" (01–05)
8. Footer (lokasi "Port Ellery, Northmere" dan "Valmarin, Westland" + nav footer)

## 7. PER SECTION

### 7.1 Homepage — layar loading (satu-satunya yang terverifikasi visual)

- Layar hitam penuh dengan logo kecil putih berbentuk daun heksagonal di tengah.
- Di KEDUA load, layar ini tidak pernah hilang — bahkan setelah menunggu 5 detik.
- Scroll menggerakkan konten di balik loader, tapi tidak ada konten yang pernah terlihat visual.
- Tidak ada teks lain yang terlihat di layar loading ini.

### 7.2 Halaman aMRV — hero

- Latar hitam, "Atmospheric MRV" putih besar, pill hijau pucat "OUR TECHNOLOGY", foto tumpukan cakram sensor gelap.
- "The Gold Standard of Carbon Measurement Operationalized"
- "Kestrel Works One brings the gold standard of carbon accounting—Atmospheric Monitoring, Reporting, and Verification (aMRV)—into real-world use."
- "Scroll to discover"

### 7.3 Halaman aMRV — THE RESULT

- Heading: "THE RESULT — Real-Time, Defensible Data that Turns Climate Ambition into Measurable Performance."
- "Built on WCA-Trusted Science, aMRV isn’t Just Better —It’s the Benchmark" [tanpa spasi sebelum "It’s" seperti ditampilkan].
- "What is aMRV & Why It Matters"
- "Flawed inputs create data gaps and unverifiable claims."
- "Kestrel Works One’s aMRV replaces estimation with evidence—capturing real-time GHG exchange through continuous, ecosystem-level measurement for climate strategies that can’t afford guesswork."
- Tiga pilar:
  - "CONTINUOUS MONITORING — Sensor-based observation updated every 10 seconds"
  - "REGULATORY-GRADE REPORTING — Ecosystem-specific outputs aligned with global standards"
  - "TAMPER-PROOF VERIFICATION — Algorithmic processing, blockchain-secured, audit-ready"
- Tabel live-reading: "MAIN TOWER / SENSOR TYPE / LAST MEASUREMENT / CO₂ / -1.042 ΜMOL M⁻² S⁻¹ / H₂O / 0.11 MM/H / CH₄ / 803.4 NG M⁻² S⁻¹".

### 7.4 Halaman aMRV — platform & cara kerja

- "Kestrel Works One’s aMRV Replaces Estimation with Evidence—Meeting Scientific and Regulatory Standards with Precision."
- "Kestrel Works One’s Platform Extends from Field to Forest—Delivering Accuracy at Any Scale."
- "HOW DOES AMRV WORK?" — langkah-langkah bernomor tidak berurutan seperti ditampilkan:
  - 04 "Seamless Scaling Across Landscapes — Field calibration and algorithms scale data—delivering site-specific carbon metrics."
  - 03 "Precision-Calibrated Tower Coverage — Tower height is optimized to measure broad, representative ecosystem-level flux footprints up to hundreds of hectares."
  - 02 "Gold-Standard Quantification — GHG exchange is calculated every 30 minutes using Eddy Covariance technology."
  - 01 "High-Frequency Atmospheric Monitoring — Kestrel Works One’s towers record GHG signals 10x per second—capturing continuous ecosystem data."
- Label: "FLUX PROCESSING / CARBON DIOXIDE FLUX / SOIL TEMP / PREASSURE" ["PREASSURE" dieja dengan S ganda seperti ditampilkan — typo, tidak diperbaiki].

### 7.5 Halaman aMRV — legacy MRV & audiens

- "Legacy MRV Frameworks Leave Too Much to Chance."
- "FOR DEVELOPERS — Enables Credit Issuance Tied to Real Ecosystem Performance"
- "FOR CORPORATIONS — Delivers Defensible Data for Insetting, Scope 3, and BVCM Strategies"

### 7.6 Halaman aMRV — BENEFITS

- Heading: "BENEFITS — Why aMRV Is Trusted By Science and Stakeholders"
- 01 "SCIENTIFICALLY DEFENSIBLE — Based on WCA-aligned instruments and protocols for real-time data points"
- 02 "OPERATIONALLY ACTIONABLE — Strategy and regulatory reporting-ready with regular 30-minute updates"
- 03 "TAMPER-PROOF & TRANSPARENT — Blockchain-backed records—immutable from collection to compliance"
- 04 "ECOSYSTEM-LEVEL PRECISION — Tracks complete carbon exchange across soil, vegetation, and atmosphere"
- 05 "SCALABLE BY DESIGN — From single hectares to full regions—enterprise-grade carbon data at any scale"

### 7.7 Halaman aMRV — footer

- Lokasi footer: "Port Ellery, Northmere" dan "Valmarin, Westland".
- Nav footer: "SOLUTIONS / NATURE-BASED / SUPPLY CHAIN / OUR TECH / AMRV / BLOCKCHAIN / LINKEDIN / INSTAGRAM / RESOURCES / NEWS & MEDIA / RESEARCH & INSIGHTS / CASE STUDIES / LEGALS / PRIVACY POLICY / TERMS OF USE".
- "© 2025 Kestrel Works One - All rights reserved"
- "Made by ++" [kredit setelah "Made by" hanya terbaca "++" seperti diekstrak].

## 8. KOMPONEN & INTERAKSI

- Homepage: layar loading hitam dengan logo daun heksagonal putih kecil di tengah — tidak pernah hilang di kedua load.
- Halaman aMRV: gambar cakram sensor besar dan headline ada saat load; "Scroll to discover" satu-satunya petunjuk gerak — tidak ada animasi bergerak yang terkonfirmasi di halaman ini selama pengamatan.
- Klik kartu "AMRV TECHNOLOGY" membuka halaman aMRV (https://kestrelworksone.example).
- Klik "LET’S TALK", dropdown nav ("SOLUTIONS" / "OUR TECH" / "RESOURCES"), "Read the case study", "Read more", "Explore the case studies", "Explore news & media", dan link footer: efek kliknya BELUM TERAMATI (tidak diklik saat observasi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Layar loading hitam dengan logo daun heksagonal putih kecil di tengah (tidak pernah hilang di kedua load) | Load — homepage | Terverifikasi | tidak tercatat |
| 2 | Halaman aMRV ter-render normal (gambar cakram sensor besar dan headline ada saat load) | Load — halaman aMRV | Terverifikasi | tidak tercatat |
| 3 | Klik kartu "AMRV TECHNOLOGY" membuka halaman aMRV | Klik — homepage | Terverifikasi | tidak tercatat |
| 4 | Teks homepage apa pun yang tampil secara visual (loader menutupi semua) | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi scroll homepage ("Scroll to explore") | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 6 | Gerakan di halaman aMRV ("Scroll to discover" satu-satunya petunjuk gerak; tidak ada animasi bergerak yang terkonfirmasi) | Scroll — halaman aMRV | BELUM TERAMATI | tidak tercatat |
| 7 | Klik "LET’S TALK" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik dropdown nav ("SOLUTIONS" / "OUR TECH" / "RESOURCES") | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik "Read the case study" / "Read more" / "Explore the case studies" / "Explore news & media" | Klik — homepage | BELUM TERAMATI | tidak tercatat |
| 10 | Klik link footer (nav footer, "LINKEDIN", "INSTAGRAM", "PRIVACY POLICY", "TERMS OF USE", dst.) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 11 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 8 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://kestrelworksone.example) → layar loading hitam dengan logo daun heksagonal putih kecil di tengah — tidak pernah hilang di kedua load, bahkan setelah menunggu 5 detik.
2. Klik kartu "AMRV TECHNOLOGY" → halaman aMRV (https://kestrelworksone.example) → "Atmospheric MRV" + "The Gold Standard of Carbon Measurement Operationalized" → "THE RESULT" → tiga pilar + tabel live-reading → "HOW DOES AMRV WORK?" (04, 03, 02, 01) → "Legacy MRV Frameworks Leave Too Much to Chance." → "BENEFITS" (01–05) → footer (lokasi Port Ellery + Valmarin).
- Tidak ada form yang diisi, tidak ada keranjang, tidak ada checkout di situs ini.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga di mana pun di situs ini.
- Tidak ada banner cookie yang terlihat (loader menutupi viewport di homepage).
- Tidak ada form yang diisi, keranjang, atau checkout.
- Tidak ada isi halaman di balik login (tidak ada login yang dibutuhkan).
- TIDAK ADA satu pun teks homepage yang tampil secara visual di build — seluruh teks homepage hanya ada di spek §12 (teks halaman, tidak pernah terlihat).

## 12. YANG BELUM PASTI

- SELURUH TEKS HOMEPAGE (hanya dari teks halaman — TIDAK PERNAH terlihat visual karena loader hitam; masuk spek §12 saja, 0 di build):
  - Hero: "Real-time, defensible data for climate impact that holds up." / "Kestrel Works One combines high-frequency atmospheric monitoring, AI modeling, and blockchain verification to turn ecosystem performance into trusted climate data — for investors, developers, and corporations."
  - "Scroll to explore"
  - "THE PROBLEM" — "Climate Data Can’t Be Trusted" / "Carbon accounting is broken — built on models, estimates, and fragmented data. The result: credits no one fully trusts and strategies no one can verify."
  - "Legacy MRV is stuck on estimates" / "Today’s carbon accounting relies on models, manual sampling, and delayed reporting. That means results that are incomplete, imprecise, and easy to challenge."
  - "Climate Markets Demand Trust" / "Carbon Markets — Built on Flawed Accounting"
  - "EVERY SECOND" / "THE SCALE OF THE PROBLEM" / "2.3 bn tCO₂e of nature-based carbon credits are estimated to be low-quality or over-credited, creating significant credibility risks." / "1.4 G" [baris ini hanya terbaca "1.4 G" seperti diekstrak — sisanya tidak terbaca].
  - "THE RESULT" — "Climate Intelligence You Can Act On" / "Kestrel Works One makes nature-based carbon performance measurable, auditable, and investable — combining science-grade atmospheric data with robust verification."
  - "THE OUTCOME" — "Clarity for Every Stakeholder" / "For Project Developers — Turn verified performance into premium credits. / For Corporates — Prove your nature-based strategy with real, auditable data. / For Investors — Know exactly what you’re funding — with science to back it."
  - "CLIMATE CREDIBILITY, AT SCALE" — "THE SCIENCE" — "Science You Can Defend. Results You Can Prove." / "Built on WCA-aligned science, our methodology combines physical measurements with machine learning to deliver transparent, traceable climate data."
  - "KES TREL" [dieja dengan spasi, huruf kecil di area case studies] / "CASE STUDIES" — "Built on Real Data" — "Real Data. Real Impact." / "Kestrel Works One’s work is built on real, sensor-based data from operating ecosystems." / "Explore the case studies"
  - Kartu case study: "CATTLE RANCHING / LIVESTOCK" — "Carbon footprint of cattle ranching, measured at the ecosystem level" — "0.4 tco2e" [huruf kecil "tco2e" seperti ditampilkan] dan "-4.3 tCO₂E" [huruf besar dengan subscript seperti ditampilkan] dan "Read the case study"; "WETLAND / WETLAND CONSERVATION" — "Wetland carbon: what’s actually happening beneath the surface"; "AGROFORESTRY / AGROFORESTRY" — "Agroforestry under measurement: carbon, soil & the full picture".
  - "NEWS & MEDIA" — "Discover the Latest From Kestrel Works One" / "Explore news & media" — "NEWS" — "KES TREL AT CLIMA30" — "What We’re Watching at CLIMA30: Trust, MRV & the Integrity Question" — "NOV 2025" — "Read more"; "NEWS" — "Kestrel Works One AT CLIMA30" — "Join Us at CLIMA30: Kestrel Works One at the Climate & Nature Stage" — "NOV 2025" — "Read more"; "NEWS" — "Kestrel Works One at CLIMA30" — "NOV 2025" — "Read more"; "NEWS" — "Kestrel Works One in Solmare" — "NOV 2025" — "Read more"; "RESEARCH" — "From Canopy to Balance Sheet: Why High-Integrity Carbon Credits Must Be Measured, Not Modeled" — "APR 2025" — "Read more".
  - Penutup: "Turn Climate Data Into Business Results" / "Make real progress with data you can verify, audit, and act on." / "LET’S TALK".
- Warna dan tipografi homepage: TIDAK TERVERIFIKASI VISUAL (loader menutupi viewport) — tidak dikarang.
- Header/nav homepage (wordmark "Kestrel Works One", "SOLUTIONS", "OUR TECH", "COMPANY", "RESOURCES", "LET’S TALK"): dari teks halaman, TIDAK PERNAH terlihat visual — tidak masuk build homepage.
- Kontradiksi frekuensi pengukuran dicatat kedua sisinya (tidak direkonsiliasi): homepage "Sensor-based observation updated every 10 seconds" vs halaman aMRV "Kestrel Works One’s towers record GHG signals 10x per second" dan "GHG exchange is calculated every 30 minutes using Eddy Covariance technology" / "regular 30-minute updates".
- Efek klik "LET’S TALK", dropdown nav, "Read the case study", "Read more", "Explore the case studies", "Explore news & media", dan link footer: BELUM TERAMATI.
- Tablet dan mobile: not verified.
