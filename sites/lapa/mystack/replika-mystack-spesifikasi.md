# Spesifikasi Replika — Driftless Systems (#112, Batch 23, Proyek 2145 Template)

- URL situs: https://driftlesssystems.example
- JENIS SITUS: SaaS / company profile — platform tunjangan kesehatan (ICHRA) untuk employer dan broker (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop 11:43–11:47 +03, tanpa sign-in, pembelian, pengisian/pengiriman form, pemutaran video, dan tanpa klik tombol cookie/consent)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md`, section "## Driftless Systems" (satu-satunya sumber kebenaran visual)
- Catatan: nilai hex di bawah ini adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Driftless Systems (merek tampil sebagai "Stack"; judul browser homepage: "Stack Health")
- URL: https://driftlesssystems.example
- Jenis situs: SaaS / company profile — platform tunjangan kesehatan (ICHRA)
- Judul homepage: "Stack Health"
- Tanggal observasi: 26 November 2026

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman yang dibuka dan dibaca live:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://driftlesssystems.example | — |
| Brokers | https://driftlesssystems.example | Header "Broker solutions" |
| Privacy Policy | https://driftlesssystems.example | Footer "Privacy Policy" |
| Terms of Use | https://driftlesssystems.example | Footer "Terms of Use" |
| Careers | https://driftlesssystems.example (subdomain) | Footer "Careers" |
| Detail role Senior Software Engineer | https://driftlesssystems.example | Careers, link "VIEW ROLE" |
| 404 (Framer) | https://driftlesssystems.example /about, /blog, /contact, /careers | Diketik langsung (semuanya Framer 404) |

Halaman di balik sign-in (https://driftlesssystems.example) tidak dibuka — tidak tercatat. Halaman "BOOK A CONSULT" (HubSpot) tidak dibuka — tidak tercatat.

## 3. PALET WARNA (perkiraan visual)

- Latar utama: putih (#ffffff, perkiraan visual)
- Teks utama: hitam / hampir hitam (#111111, perkiraan visual)
- Teks sekunder: abu-abu gelap (#555555, perkiraan visual)
- Tombol utama: pill hitam dengan teks putih (#111111, perkiraan visual)
- Aksen: hijau muda / mint pada elemen kalkulator dan kartu contoh (perkiraan visual #d8f3dc) — dipakai secukupnya pada panel kalkulator dan contoh karyawan
- Garis pemisah: abu-abu muda (#e5e5e5, perkiraan visual)
- Latar footer: putih, teks kecil abu-abu (perkiraan visual)

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, bold (teramati), headline besar rata kiri
- Font isi: sans-serif, regular, ukuran isi normal
- Font label/eyebrow: sans-serif kapital kecil (mis. "STEP 1", "OUR TRUSTED PARTNERS")
- Alignment: rata kiri untuk sebagian besar teks; hero rata kiri
- Berat font: headline tebal (teramati), isi regular; jangan ditebak di luar yang teramati

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section bertumpuk vertikal dari atas ke bawah
- Header satu baris: logo "stack" kiri, link "Broker solutions" dan "Sign in", tombol pill hitam "INSTANT QUOTE" kanan
- Banyak heading terduplikasi di accessibility tree (dup=1/2), mengindikasikan section horizontal-scroll — mekanisme pastinya tidak terverifikasi (lihat §8A baris 4)
- Footer: hanya disclaimer + tiga link + baris copyright
- Radius sudut: besar (pill) pada tombol utama; kecil–sedang pada kartu (perkiraan visual)
- Tidak ada loader; halaman tampil langsung

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://driftlesssystems.example)

1. Header/nav (logo "stack", "Broker solutions", "Sign in", tombol "INSTANT QUOTE")
2. Hero — DUA VARIAN H1 teramati di dua load (lihat §12, Diskrepansi Hero):
   - Varian A (load pertama 11:43): "Health insurance, finally built for you."
   - Varian B (setelah reload 11:47): "We're putting an end to the Brutal Renewal." + kura-kura garis melambai + speech bubble "ADIOS!" + subtext "You know what's absurd? A surprise 20% hike on your team's group plan. But that's commonplace today. That's why we built Stack." + "INSTANT QUOTE"
3. "Set a budget. Skip the headache." — "Give your team an allowance for health benefits and they'll choose a plan that's right for them. You [are in control — terpotong di tampilan]"
4. "STEP 1 — You set the budget." — "Set your benchmark plan and contribution to see your budget. You're in total control."
5. Kalkulator budget homepage (lihat §7.5)
6. "STEP 2 — Your team shops for benefits." — "Each employee builds a stack of health benefits that's right for them." + contoh Maria R. (lihat §7.6)
7. "OUR TRUSTED PARTNERS" + tombol "WATCH video" (tidak diklik/diputar)
8. Gambar jalan/rooftop lebar penuh
9. "We built Stack to give you and your team control." — tiga kartu (lihat §7.9)
10. Testimonial "Doug Buckley, Black Kahawa Coffee" (teks kutipan tidak sepenuhnya terlihat di tampilan — tidak tercatat)
11. "We win when you and your team are happy." — "We're not selling your team a plan. We're helping them find the right one." / "No conflicts." / "No asterisks." / "Just someone in your corner."
12. "INSURANCE CARRIERS AVAILABLE THROUGH STACK" (nama carrier tidak tercantum di tampilan teks — tidak tercatat)
13. "We make an instant impact" — lima testimonial (lihat §7.12)
14. CTA akhir "You've got a business to run. Let Stack handle the benefits part." + "INSTANT QUOTE"
15. Footer (lihat §7.13)

### 6.2 Brokers (https://driftlesssystems.example)

1. Header/nav (sama seperti homepage)
2. Hero: H1 "ICHRA made easy." + subtext "Stack handles the tactical work of enrollments, payments and plan selection so you can better serve [your clients — terpotong]" + tombol "BOOK A CONSULT" dan "WATCH A DEMO"
3. "The small group market is a grind." — tiga kartu (lihat §7.15)
4. Kalkulator budget + contoh Maria yang sama seperti homepage, DENGAN DEFECT LIVE (lihat §7.16 — jangan "diperbaiki")
5. "We built the best ICHRA product on the market." — "More for every dollar." / "The most complete tool in the market."
6. "Tech when you want it. Humans when you need them." (Enrollments, Payments, Care navigation)
7. "You own the client. We handle the rest."
8. "YOUR COMP — Consulting fees you set — Customized per client. No more racing to the bottom on group commissions."
9. "YOUR ROLE — Client quoting, renewals, and owning the relationship."
10. "OUR ROLE — Everything else." — "Enrollments, payments, plan selection, care navigation, carrier calls. We'll take that off your plat[e]."
11. "We win when you and your clients are happy." — "We're not selling your clients a plan. We're helping them find the right one." / "No conflicts." / "No asterisks." / "Just someone in your corner."
12. "Ready to build your advising business?" + "WATCH A DEMO"
13. Footer identik dengan homepage

### 6.3 Privacy Policy (https://driftlesssystems.example)

1. Header/nav
2. H1 "Privacy Policy", "Last Updated: September 23, 2026"
3. 16 section (lihat §7.17)
4. Footer identik dengan homepage

### 6.4 Terms of Use (https://driftlesssystems.example)

1. Header/nav
2. H1 "Terms of Use", "Last Updated: September 23, 2026"
3. Section I–XIV (lihat §7.18)
4. Footer identik dengan homepage

### 6.5 Careers (https://driftlesssystems.example)

1. H1 "Careers at Stack"
2. Intro: "We're building a small, fast team that ships real product for real employers. No layers, no noise — just good people doing good work."
3. "Open roles" (4 role, lihat §7.19)
4. Detail role Senior Software Engineer (lihat §7.20)
5. Footer: "driftlesssystems.example", "hello@driftlesssystems.example", "© 2026 Stack Healthcare Inc."

### 6.6 404 Framer (/pricing, /about, /blog, /contact, /careers di domain utama)

1. Judul "Page Not Found | Framer"
2. Teks "That page doesn't exist or is private." + link "Go home"

## 7. PER SECTION

### 7.1 Header (semua halaman domain utama)

- Logo kiri atas: "stack" (teks)
- Link: "Broker solutions" (./brokers), "Sign in" (https://driftlesssystems.example — tidak dibuka)
- Tombol pill hitam: "INSTANT QUOTE" dengan panah (tidak ada href di DOM; tidak diklik, jadi tujuan/alurnya tidak tercatat)
- TIDAK ada link Pricing, About, Blog, atau Contact di header atau footer.

### 7.2 Hero homepage — Varian A (load pertama, 11:43)

- H1: "Health insurance, finally built for you."
- Detail subtext/tombol varian A selain H1: tidak tercatat secara terpisah di laporan observasi.

### 7.3 Hero homepage — Varian B (setelah reload, 11:47)

- H1: "We're putting an end to the Brutal Renewal."
- Ilustrasi: kura-kura garis (line-art) yang melambai, dengan garis gerak statis di dekat tangan yang melambai
- Speech bubble: "ADIOS!"
- Subtext: "You know what's absurd? A surprise 20% hike on your team's group plan. But that's commonplace today. That's why we built Stack."
- Tombol: "INSTANT QUOTE"

### 7.4 Section "Set a budget. Skip the headache." / STEP 1 / STEP 2

- "Set a budget. Skip the headache." — "Give your team an allowance for health benefits and they'll choose a plan that's right for them. You [are in control — terpotong di tampilan]"
- "STEP 1 — You set the budget." — "Set your benchmark plan and contribution to see your budget. You're in total control."
- "STEP 2 — Your team shops for benefits." — "Each employee builds a stack of health benefits that's right for them."

### 7.5 Kalkulator budget — homepage

- "Total Monthly Budget $ 3,744"
- "12 employees"
- "OH"
- "Benchmark Plan $ 390" (target)
- Opsi plan: Bronze / Silver / Gold
- "Employer Contribution 80%" (nilai slider 80)
- Slider tidak digeser saat observasi; apakah nilai berubah saat interaksi tidak tercatat.

### 7.6 Contoh karyawan Maria R. (homepage dan /brokers)

- "Maria R. / Designer / Full-Time / $575/mo / Total Allowance"
- "Maria's Stack"
- "Stackables: Whoop, Carbon Health, More"
- "Stack Save HSA — $50 Employer + $50 Maria / Pre-Tax Savings"
- "Stack Pay — 0% Interest / Pay over time / Coming Soon"
- "Dental Plan, Family Plan, Health Plan, Silver HMO Family Plan"

### 7.7 "OUR TRUSTED PARTNERS"

- Heading: "OUR TRUSTED PARTNERS"
- Tombol: "WATCH video" (tidak diklik/diputar; sumber video, panjang, dan perilaku autoplay tidak tercatat)
- Nama-nama partner: tidak tercatat di tampilan teks.

### 7.8 Gambar jalan/rooftop lebar penuh

- Gambar besar lebar penuh di bawah "OUR TRUSTED PARTNERS": jalan/rooftop (gambar diam di screenshot). Detail isi gambar selain itu tidak tercatat.

### 7.9 "We built Stack to give you and your team control."

- Tiga kartu:
  1. "You set the budget." — "Pick a monthly amount you can contribute. That's your number. It doesn't move unless you want it to."
  2. "Your team builds their plan." — "Stack guides each employee to coverage that fits them like their favorite pair of pants. If they're [terpotong]"
  3. "The plan goes with them." — "If someone leaves your team, the plan leaves with them, because it's their plan. That's how insuranc[e — terpotong]"

### 7.10 Testimonial Doug Buckley

- Atribusi: "Doug Buckley, Black Kahawa Coffee"
- Teks kutipan: tidak sepenuhnya terlihat di tampilan — tidak tercatat.

### 7.11 "We win when you and your team are happy."

- "We're not selling your team a plan. We're helping them find the right one."
- "No conflicts."
- "No asterisks."
- "Just someone in your corner."

### 7.12 "We make an instant impact" — lima testimonial

1. "I renewed the same plan four years in a row because changing felt impossible. Stack makes it feel possible." (Owner, GENERAL CONTRACTOR (9 EMPLOYEES))
2. "Our renewal rates have been 15 to 20% year over year, which is just asinine, but you know, that's life." (Head of HR, ARCHITECTURE FIRM (28 EMPLOYEES))
3. "It's all just so much busy work." (Owner, LAW FIRM (4 EMPLOYEES))
4. "We've been hit the last two years with 20% increases in terms of our premiums, year over year, and [terpotong]" (Head of HR, CREATIVE AGENCY (70 EMPLOYEES))
5. "[There are real challenges to fitting a one-size-fits-all type of deal for our overall demographic.]" (Head of HR, PIZZA CHAIN (110 EMPLOYEES))

### 7.13 CTA akhir homepage + Footer homepage

- CTA: "You've got a business to run. Let Stack handle the benefits part." + tombol "INSTANT QUOTE"
- Footer disclaimer: "Stack Healthcare, Inc. is a financial technology company and is not a bank. Stack Healthcare, Inc. partners with Stripe Payments Company for money transmission services and account services with funds held at Fifth Third Bank N.A., Member FDIC. Stack Premium Payments Visa® Commercial cards are issued by Celtic Bank."
- Link footer: "Privacy Policy" (./privacy-policy), "Terms of Use" (./terms-of-use), "Careers" (https://driftlesssystems.example)
- "© 2026 Stack Healthcare, Inc. All rights reserved."
- TIDAK ada email, telepon, atau alamat pos di footer homepage.

### 7.14 Hero /brokers

- H1: "ICHRA made easy."
- Subtext: "Stack handles the tactical work of enrollments, payments and plan selection so you can better serve [your clients — terpotong]"
- Tombol: "BOOK A CONSULT" (href https://driftlesssystems.example — tidak dibuka), "WATCH A DEMO" (tidak ada href di DOM; tujuan tidak tercatat, tidak diklik)

### 7.15 "The small group market is a grind." — tiga kartu

1. "I'm drowning in admin." — "Renewals. Enrollments. Carrier calls. You didn't get into this to be a paper-pusher. Stack takes much of the ops off your plate."
2. "Commission keeps shrinking." — "The world is changing. Partner with Stack to change with it by transforming your comp model from transactional to consultative."
3. "I can't compete on product." — "ICHRA is growing. Group is struggling. The math is changing. Stack gives you the product to win and delight your clients."

### 7.16 Kalkulator budget — /brokers (DEFECT LIVE, JANGAN "DIPERBAIKI")

Nilai yang teramati di /brokers pada 26 Nov 2026, 11:46–11:47, adalah defect live situs asli — replika menampilkan nilai ini apa adanya:

- "Total Monthly Budget $ NaN"
- "undefined employees"
- "Benchmark Plan $ undefined target"
- "Employer Contribution 70%" (nilai slider 70)
- Contoh Maria yang sama seperti homepage (§7.6).
- Catatan: defect ini adalah defect live yang teramati, bukan kesalahan replika.

### 7.17 Privacy Policy

- H1 "Privacy Policy", "Last Updated: September 23, 2026"
- 16 section: 1. Our Role and Relationship With You; 2. Scope; 3. HIPAA and Protected Health Information; 4. Personal Information We Collect; 5. Cookies and Related Technologies — "Our Site currently uses Google Analytics and HubSpot…"; 6. Service Providers; 7. How We Use Personal Information; 8. How We Share Information; 9. Artificial Intelligence; 10. Your Privacy Choices; 11. Data Retention; 12. Security; 13. Children and Minors; 14. Your Privacy Rights; 15. Updates; 16. Contact Us.
- Kontak §16: "Stack Healthcare Inc / 8 East Broad Street / Columbus, OH 43215 / hello@driftlesssystems.example / 844-MYSTACK (844-697-8225)"
- §2 menautkan Terms di https://driftlesssystems.example (domain berbeda, seperti tertulis di halaman).
- Isi lengkap tiap section: tidak tercatat penuh — hanya judul section dan kutipan di atas yang teramati.

### 7.18 Terms of Use

- H1 "Terms of Use", "Last Updated: September 23, 2026"
- Section I–XIV, termasuk "VI. Fees and Payments", "VII. Use of AI", "XI. Arbitration", "XIV. Contact Information" (alamat Columbus yang sama, hello@driftlesssystems.example, dan 844-MYSTACK (844-697-8225)).
- Satu-satunya pernyataan biaya yang ditemukan: Terms §VI: "As of the Last Updated date of these Terms, Stack does not charge fees to users for use of the Services. … Stack reserves the right to introduce or modify fees … upon notice …" (kalimat lengkap terpotong di tampilan yang difilter — catat jujur).
- Isi lengkap tiap section: tidak tercatat penuh.

### 7.19 Careers (driftlesssystems.example)

- Judul: "Careers — Stack", H1 "Careers at Stack"
- Intro: "We're building a small, fast team that ships real product for real employers. No layers, no noise — just good people doing good work."
- "Open roles" (4), semuanya Columbus, OH / Full-time, tanpa gaji:
  1. "Senior Software Engineer — Columbus, OH / Full-time / Posted Aug 3, 2026"
  2. "Senior Sales Manager — Columbus, OH / Full-time / Posted Aug 3, 2026"
  3. "Product Support Specialist — Columbus, OH / Full-time / Posted Aug 4, 2026"
  4. "Claims & Account Support Associate — Columbus, OH / Full-time / Posted Aug 6, 2026"
- Masing-masing punya link "VIEW ROLE".
- Footer: "driftlesssystems.example", "hello@driftlesssystems.example", "© 2026 Stack Healthcare Inc."

### 7.20 Detail role Senior Software Engineer

- URL: https://driftlesssystems.example
- "Senior Software Engineer"
- "Ship product across our Rails monolith — quoting, enrollment, and employer workflows — with strong t[aste…]" (terpotong)
- "WHAT YOU'LL DO" (Rails/Postgres/Hotwire/AWS)
- "WHAT WE'RE LOOKING FOR" ("5+ years building production web applications", "Based in or willing to work from Columbus, OH", "US work authorization")
- Tombol: "APPLY BY EMAIL" dan "View all roles"
- Tidak ada gaji dan tidak ada form aplikasi yang terlihat di halaman detail itu.
- Detail tiga role lainnya tidak dibuka — tidak tercatat.

### 7.21 Halaman 404 Framer

- Judul: "Page Not Found | Framer"
- Teks: "That page doesn't exist or is private."
- Link: "Go home"
- Berlaku untuk /pricing, /about, /blog, /contact, /careers di domain utama.

## 8. KOMPONEN & INTERAKSI

- Kalkulator budget: opsi Bronze/Silver/Gold + slider Employer Contribution (80 homepage, 70 brokers) — tidak digeser/diklik saat observasi; apakah nilai berubah saat interaksi tidak tercatat.
- Tombol "INSTANT QUOTE": tidak ada href di DOM; tidak diklik; tujuan/alur tidak tercatat.
- Tombol "WATCH video" (homepage) dan "WATCH A DEMO" (/brokers, empat instance, tanpa href): tidak diklik; tidak ada video yang diputar.
- Tombol "BOOK A CONSULT": href HubSpot (https://driftlesssystems.example) — tidak dibuka.
- Heading terduplikasi (dup=1/2) mengisyaratkan section horizontal-scroll — mekanisme pastinya tidak terverifikasi.
- Kura-kura hero: garis gerak statis di dekat tangan yang melambai; tampil dalam pose yang sama di screenshot yang diambil beberapa menit berjarak.
- Loader: TIDAK ada yang teramati.
- Cookie banner / pop-up / modal / form: TIDAK ada yang muncul di halaman mana pun yang dikunjungi.
- Video: TIDAK ada elemen video yang teramati.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi / pergantian varian hero (dua H1 berbeda di dua load) | Pemuatan / reload halaman | H1 "Health insurance, finally built for you." pada load pertama; H1 "We're putting an end to the Brutal Renewal." setelah reload; mekanisme rotasi dan timing tidak terverifikasi | tidak tercatat | B |
| 2 | Kura-kura hero melambai | Tampil di viewport | Kura-kura garis dengan garis gerak statis di dekat tangan yang melambai; tampil dalam pose yang sama di screenshot beberapa menit berjarak — apakah benar bergerak tidak terverifikasi | tidak tercatat | B |
| 3 | Speech bubble "ADIOS!" muncul | Tampil di viewport bersama varian hero B | Bubble tampil statis di screenshot; apakah muncul dengan animasi tidak terverifikasi | tidak tercatat | B |
| 4 | Section horizontal-scroll (heading terduplikasi dup=1/2) | Scroll | Heading terduplikasi mengisyaratkan section scroll-driven/horizontal; apakah section bergeser saat scroll tidak terverifikasi | tidak tercatat | B |
| 5 | Slider Employer Contribution digeser | Interaksi pengguna | Slider bernilai 80 di homepage dan 70 di /brokers; slider tidak digeser saat observasi, efek geser tidak terverifikasi | tidak tercatat | B |
| 6 | Opsi Bronze / Silver / Gold mengubah kalkulator | Klik pada opsi plan | Opsi tampil sebagai pilihan; apakah klik mengubah nilai kalkulator tidak terverifikasi | tidak tercatat | B |
| 7 | Nilai kalkulator diperbarui (Total Monthly Budget / Benchmark Plan) | Perubahan input kalkulator | Nilai homepage $ 3,744 / $ 390 dan nilai brokers $ NaN / $ undefined teramati statis; apakah nilai berubah saat interaksi tidak tercatat | tidak tercatat | B |
| 8 | Tombol "WATCH video" memutar video | Klik | Tombol tidak diklik; sumber video, panjang, dan perilaku autoplay tidak tercatat | tidak tercatat | B |
| 9 | Tombol "WATCH A DEMO" memutar demo | Klik | Tombol tidak diklik dan tanpa href; tujuan dan perilaku tidak tercatat | tidak tercatat | B |
| 10 | Tombol "INSTANT QUOTE" membuka alur quote | Klik | Tombol tanpa href di DOM; tidak diklik; tujuan/alur tidak tercatat | tidak tercatat | B |
| 11 | Efek hover (tombol, kartu, link) | Hover | Perilaku hover pada tombol, kartu, dan link tidak diuji — tidak tercatat | tidak tercatat | B |
| 12 | Loader / preloader | Pemuatan halaman | Tidak ada loader yang teramati saat pemuatan halaman mana pun | tidak tercatat | X |
| 13 | Elemen video / autoplay | Pemuatan halaman | Tidak ada elemen video, kontrol play, autoplay, atau durasi yang teramati di halaman mana pun | tidak tercatat | X |
| 14 | Cookie banner / pop-up / modal | Pemuatan halaman | Tidak ada cookie banner, pop-up, modal, atau form yang muncul di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 15 | Marquee / carousel / counter animasi | Scroll / tampil di viewport | Tidak ada marquee, rotasi carousel, animasi counter, atau kata berputar yang teramati bergerak | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 15 gerakan.

## 9. ALUR

- Tidak ada alur form/keranjang/checkout yang teramati. Tidak ada form kontak (Contact sendiri 404).
- Alur "INSTANT QUOTE": tidak tercatat (tombol tanpa href, tidak diklik).
- Alur "BOOK A CONSULT": tautan HubSpot, tidak dibuka.
- Alur "APPLY BY EMAIL" (Careers): tombol terlihat, tidak diklik; alur setelah klik tidak tercatat.

## 10. RESPONSIF

- Hanya desktop yang diobservasi (viewport 1919×998). Layout mobile/tablet tidak terverifikasi — tidak tercatat, jangan ditebak.

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing (/pricing Framer 404); TIDAK ada matriks harga, toggle bulanan/tahunan, nama plan, free plan, atau trial.
- TIDAK ada halaman About, Blog, atau Contact di domain utama (semuanya Framer 404).
- TIDAK ada halaman /careers di domain utama (Framer 404; Careers hanya di subdomain driftlesssystems.example).
- TIDAK ada link Pricing/About/Blog/Contact di header atau footer.
- TIDAK ada loader; TIDAK ada elemen video; TIDAK ada cookie banner/pop-up/modal/form.
- TIDAK ada email/telepon/alamat di footer homepage.
- TIDAK ada gaji di daftar maupun detail role Careers.
- TIDAK ada nama carrier di bawah "INSURANCE CARRIERS AVAILABLE THROUGH STACK" (tidak tercatat di tampilan teks).
- Satu-satunya pernyataan biaya: Terms §VI "Stack does not charge fees to users" (kalimat lengkap terpotong di tampilan — lihat §7.18).

## 12. YANG BELUM PASTI

- DISKREPANSI HERO: dua H1 berbeda teramati di dua load ("Health insurance, finally built for you." pukul 11:43; "We're putting an end to the Brutal Renewal." + kura-kura + "ADIOS!" pukul 11:47). Mekanisme rotasi/varian dan timing-nya TIDAK terverifikasi. Build menampilkan kedua varian (varian A default, varian B dapat dipilih) dan mendokumentasikan diskrepansi ini — bukan memilih satu varian saja dan membuang yang lain.
- DEFECT LIVE kalkulator /brokers ("$ NaN", "undefined employees", "$ undefined target"): nilai teramati apa adanya; apakah defect masih ada di situs live saat ini tidak diverifikasi ulang.
- Teks lengkap paragraf yang terpotong di tampilan (mis. "Set a budget… You [are in control…]", "Your team builds their plan… If they're [terpotong]", "The plan goes with them… That's how insuranc[e — terpotong]", testimonial Creative Agency "…and [terpotong]", subtext /brokers "…better serve [your clients — terpotong]", "…off your plat[e]", kalimat lengkap Terms §VI, teks kutipan Doug Buckley).
- Nama carrier di bawah "INSURANCE CARRIERS AVAILABLE THROUGH STACK".
- Nama-nama partner di bawah "OUR TRUSTED PARTNERS".
- Detail tiga role Careers selain Senior Software Engineer; gaji apa pun di dalamnya.
- Apa pun di balik Sign in (https://driftlesssystems.example); alur "INSTANT QUOTE"; tujuan/konten "WATCH video" / "WATCH A DEMO"; halaman "BOOK A CONSULT" HubSpot.
- Interaksi kalkulator (apakah nilai berubah saat slider/plan diubah).
- Durasi loader/video/animasi: tidak ada yang terukur.
- Layout mobile/tablet.
