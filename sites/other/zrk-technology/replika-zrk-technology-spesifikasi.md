# SPESIFIKASI REPLIKA — Cinder Works
# URL: https://cinderworks.example
# JENIS SITUS: Company profile / landing page (satu halaman panjang + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026, 17:36–18:33 WIB (desktop 1920×1000)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: zrk-technology-observasi-fase-0-1.md (observasi live Fase 0 + Fase 1, format Moy v2)

---

## 1. IDENTITAS
- Nama situs: Cinder Works (Cinder Works Interceptor)
- URL: https://cinderworks.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan satu produk (interceptor drone Cinder Works) untuk satu perusahaan. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: "Shahed interceptor with auto-guidance | Cinder Works"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN utama + DUA halaman legal. Tidak ada login, paywall, atau langganan di mana pun (Terms 1.2: tidak ada registrasi akun pengguna).
- Halaman utama (ditiru dulu): Homepage — https://cinderworks.example — semua section dicapai lewat anchor in-page saja. Menu: THREAT → /#threat (terverifikasi), FEATURES → #features (terverifikasi; perhatikan bentuk href tidak konsisten: THREAT pakai "/#threat", FEATURES pakai "#features"), EFFECTIVENESS dan SYSTEM mengikuti pola yang sama (tidak diverifikasi satu per satu), CONTACT US → #contact (terverifikasi, scroll ke blok kontak di footer).
- Halaman 2: Privacy Policy — https://cinderworks.example — halaman terpisah, header dan footer sama dengan homepage. Dicapai dari link footer homepage "PRIVACY POLICY". Isi: tabel kolom "№ / TITLE / DESCRIPTION", section 1–10 (General provisions; Personal data collected; Manner and purpose of use; Conditions for providing access to the database; Personal data of minor children — "The site is not intended for persons under 18 years of age"; Procedure for changing/deleting information; "cinderworks.example CONTACT DETAILS" — "The contact email address of NOKTIS LLC: hello@cinderworks.example."; Protection of information; Procedure for amending the Privacy Policy; Additional terms — "Relations between cinderworks.example and the User are governed by the current legislation of Ukraine.").
- Halaman 3: Terms of Use — https://cinderworks.example — halaman terpisah, header dan footer sama. Dicapai dari link footer homepage "TERMS & CONDITIONS". Heading "Terms of Use", tabel "№ / TITLE / DESCRIPTION", section 1–11 (General Provisions; Use of the Website — "The Website is purely informational and introductory in nature"; Intellectual Property; Accuracy of Information and Limitation of Warranties — "No information posted on the Website constitutes an official technical specification"; Limitation of Liability; Prohibited Conduct and Security; Feedback Form and Personal Data — menyebut "contact forms on the Website"; Specifics of Defense Technologies and Security Restrictions — "The materials posted on the Website are exclusively open marketing and general informational [materials]"; Changes to the Terms; Governing Law and Dispute Resolution — hukum Ukraina, "Where these Terms exist in multiple language versions, the Ukrainian-language version [prevails]"; Contact Information — hello@cinderworks.example).
- Hierarki: homepage halaman primer; Privacy dan Terms halaman legal sekunder. Urutan replikasi: homepage, lalu Privacy Policy, lalu Terms of Use.
- Tautan eksternal (href terverifikasi): FACEBOOK → https://cinderworks.example YOUTUBE → https://cinderworks.example INSTAGRAM → https://cinderworks.example email → mailto:hello@cinderworks.example; telepon tampil "+380 63 526 0043" (href tel: tidak terverifikasi); "CRAFTED BY QREAM" → href "#" (tautan mati/placeholder, tidak ke mana-mana).
- Perbedaan footer antar halaman: di homepage, link legal adalah dua link terpisah "PRIVACY POLICY" dan "TERMS & CONDITIONS" dengan "/" sebagai teks terpisah di antaranya; di halaman Privacy/Terms, link legal adalah satu link gabungan "PRIVACY POLICY / TERMS & CONDITIONS".
- Sifat konten: STATIS (teks dan angka tetap). Satu-satunya elemen dinamis: (1) jam header "KYIV, HH:MM:SS" yang berdetak tiap detik (Kyiv, UTC+2), (2) stempel tanggal/jam live pada gambar timeline "© 22 11 2026 / 13 07 UTC +2" (tanggal = hari observasi, jam mengikuti jam Kyiv). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed (tidak ada <video>/<audio>/iframe di struktur halaman) — hanya foto diam (<img>): foto drone dan foto dokumenter oranye-duotone. Bahasa: Inggris saja, tidak ada pengalih bahasa. Mode gelap saja, tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam pekat ~#0A0A0A–#111111 (perkiraan)
- Latar loader: charcoal gelap ~#1C1C1C (perkiraan), dengan tekstur grain/noise halus
- Panel/kartu: abu gelap ~#1A1A1A (perkiraan)
- Aksen oranye (safety orange): ~#FF5C00–#FF6A00 (perkiraan) — dipakai pada: angka besar, chip, crosshair kursor, isi barcode scroll-progress, kotak kecil loader, gradien oranye
- Teks utama: putih ~#FFFFFF
- Teks sekunder: abu sedang ~#8A8A8A (perkiraan)
- Garis/divider: abu ~#333333 (perkiraan)
- Gradien section 948/12K: hitam di atas memudar ke oranye ~#FF5A00 (perkiraan) di bawah
- Foto timeline: tint oranye duotone ~#FF7A1A (perkiraan)

## 4. TIPOGRAFI
- Dua keluarga font:
  1. Display: grotesque lebar/expanded, huruf kapital semua, BERAT MEDIUM (teramati — BUKAN heavy/black; goresan huruf berbobot sedang). Dipakai untuk "Cinder Works", "INTERCEPTOR", heading section ("Fight efficiently:", "The specification…", "Building the next generation…"), angka raksasa (948, 12K, 99 000, angka spec hero — angka spec memakai font display yang sama). Kata hero "Cinder Works" outline/stroke-only; "INTERCEPTOR" solid.
  2. Mono: monospace/typewriter, huruf kapital semua, ukuran kecil, letterspaced, berat regular (teramati). Dipakai untuk SEMUA label, caption, paragraf isi, menu, jam, teks loader, dan teks footer.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque expanded medium + monospace regular yang mirip.
- Radius sudut: ~0 — semua kotak/tajam (chip, kartu, tombol, gambar, kotak loader). Tidak ada sudut membulat.
- Bayangan: tidak ada (desain datar).
- Divider: garis hairline tipis 1 px antar section/baris; bracket sudut bentuk L tipis pada kartu, gambar, dan sudut viewport; strip "barcode" berupa batang vertikal di tepi atas header.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman panjang, tanpa container sempit yang terlihat; elemen diposisikan absolut/edge-to-edge.
- Frame tetap: bracket sudut bentuk L tipis warna abu muda di keempat sudut viewport (kiri-atas, kanan-atas, kiri-bawah, kanan-bawah) — ada di loader DAN di semua halaman.
- Header: satu baris, fixed, transparan/hitam. Tidak berubah layout/tinggi/konten saat scroll; hanya isi barcode yang bertambah, jam berdetak, dan warna item menu berubah (aktif = putih, lainnya abu).
- Elemen HUD tetap di semua section (bukan bagian header): kiri-bawah "X: 960" / "Y: 500" — koordinat mouse live yang berubah mengikuti kursor; kanan-bawah "Cinder Works INTERCEPTOR" (mono kecil putih). Kursor kustom: crosshair (+) oranye kecil mengikuti mouse di mana-mana.
- Jarak antar-section: tiap section mengisi viewport (scroll-pinned, satu layar penuh per tampilan).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Loader (setiap kali halaman dimuat)
2. Header (fixed) + HUD tetap
3. Hero — headline "Cinder Works / INTERCEPTOR" + foto drone + spec odometer 001–005 (scroll-pinned)
4. Transisi full-screen: gambar glitch terfragmentasi ("…: 72%") lalu kata raksasa abu lowercase "security" (kiri) dan "threat" (kanan) bergeser + target/crosshair oranye kecil di tengah
5. THREAT — heading + info box + counter scroll-pinned 2 slide ("Middle East" / "Ukraine")
6. FEATURES — heading + kartu A–E (scroll-pinned, satu kartu per tampilan)
7. TIMELINE — bab 01–05 (scroll-pinned)
8. EFFECTIVENESS — heading "Fight efficiently:" + dua kolom teks + perbandingan harga + gambar thermal Shahed + chip "PROVEN / IN COMBAT" + heading "The specification for this system was written by the threat itself" + kalimat "None of these numbers are ours…" + dua kolom teks + angka raksasa 948 / 12K
9. SYSTEM — label + heading + paragraf + daftar A–F
10. FINAL CTA — heading "Building the next generation of air defense" + paragraf
11. Footer — [ CONTACT ] / [ MENU ] / [ SOCIAL ] + baris bawah
Halaman Privacy Policy: header + heading + tabel 10 section + footer (link legal gabungan).
Halaman Terms of Use: header + heading "Terms of Use" + tabel 11 section + footer (link legal gabungan).

## 7. PER SECTION
### 7.1 Loader
- Latar: charcoal gelap ~#1C1C1C dengan grain/noise halus. Satu layar penuh, tanpa scroll.
- Logo di ATAS TENGAH (simbol asterisk/bintang putih + "Cinder Works", kecil).
- Satu garis horizontal di TENGAH VERTIKAL dengan tiga elemen: kiri "LOADING" (mono putih kapital kecil), tengah SATU kotak oranye solid kecil ~10×10 px (perkiraan ~10–12 px), kanan "cinderworks.example" (mono putih kapital kecil).
- Bawah tengah: persen dalam kurung dengan spasi di dalam — "( 49% )" dan "( 12% )" seperti terfoto, "( 100% )" di DOM saat load selesai. Format "( NN% )" — kurung, spasi setelah "(" dan sebelum ")", mono putih kecil, bawah tengah. Persen menghitung naik dari angka rendah (12% terlihat) ke 100%.
- Bracket sudut: marka L tipis abu muda di keempat sudut viewport.
- TIDAK ADA: progress bar, spinner, gambar produk, tombol, teks lain ("please wait", tagline logo, persen tanpa kurung).
- Loader muncul di setiap load halaman (homepage, Privacy, Terms) dan hilang di 100%. Di homepage dua reload pertama selesai terlalu cepat untuk difoto, tapi DOM di akhir load masih berisi: "X: 0 Y: 0" / "LOADING" / "cinderworks.example" / "(" "100%" ")" (X:/Y: adalah pembacaan koordinat mouse live — saat load, mouse di 0,0).

### 7.2 Header (fixed, satu baris, semua halaman)
- Kiri: logo — simbol asterisk/bintang putih (titik tengah dengan garis tipis memancar) diikuti "Cinder Works" kapital putih lebar; ukuran di halaman ~108×53 px. Klik logo → homepage.
- Tengah: menu, berurutan, kapital semua, mono kecil: "THREAT" / "FEATURES" / "EFFECTIVENESS" / "SYSTEM". Href terverifikasi: THREAT → /#threat; FEATURES → #features.
- Kanan: "KYIV," lalu JAM LIVE "HH:MM:SS" berdetak tiap detik (teramati 12:49:09, 13:07:03, 13:27:01, 13:33 — waktu Kyiv, UTC+2), lalu "CONTACT US" sebagai tombol pill/persegi membulat ber-outline (border tipis terang, teks putih, href #contact).
- Tepi atas: strip "barcode" horizontal tipis berupa batang vertikal sepanjang lebar — indikator scroll-progress: bagian kiri terisi oranye saat scroll (teramati ~45% oranye di Threat, ~55% di Features, ~80% dekat System, ~85% di angka 948/12K). Sisanya abu gelap.
- Tidak ada: ikon pencarian, pengalih bahasa, hamburger, keranjang, teks lain di header.

### 7.3 Hero
- Gambar: foto besar drone interceptor Cinder Works (drone delta-wing/fixed-wing abu gelap/hitam, tampak atas/samping, baling-baling terlihat) dengan latar hitam pekat, menempati tengah-kanan viewport; gambar drone bergeser/membesar sedikit saat scroll. Gelap, low-key, tanpa langit/lanskap.
- Teks, verbatim, berurutan (kapital semua):
  - Label kecil kiri-atas: "AIR DEFENSE INTERCEPTOR"
  - Headline display raksasa, dua baris: "Cinder Works" (huruf outline/stroke-only, sangat besar) / "INTERCEPTOR" (putih solid, sangat besar)
  - "AIR DEFENSE INTERCEPTOR // UAV-SYSTEM"
  - "1ST GENERATION"
  - "PROTOTYPE IN SERVICE"
  - Tengah bawah: "SCROLL ↓" (label berbunyi "SCROLL ↓").
- Tombol: TIDAK ADA di hero — tidak ada tombol CTA, tidak ada tombol "Contact us", tidak ada tombol play. (Satu-satunya elemen mirip tombol di halaman adalah "CONTACT US" di header.)
- Spec hero — urutan SCROLL-PINNED 001–005, tiap spec mengisi viewport bergantian saat scroll (bukan klik). Layout per spec: kiri-atas grafik dial lingkaran titik-titik (busur titik tipis dengan tick oranye di atas dan titik kecil di tengah); di bawahnya angka besar dengan satuan; di bawahnya "SPEC: 00N" + label; sisi kanan gambar drone besar yang berganti per spec. Angka adalah ODOMETER YANG DIGERAKKAN SCROLL (strip digit vertikal berputar mengikuti scroll), BUKAN statis — nilai teramati naik mengikuti scroll dan berhenti di:
  - 001 Max speed: 224 → 340 km/h (nilai akhir tengah 340, bertahan di dua capture berurutan)
  - 002 Flight time: 14 → 20 mins (akhir 20)
  - 003 Radius: 22 → 30 km (akhir 30)
  - 004 Operating altitude: strip digit berisi 5500–6300 m dalam langkah 100 m; nilai tengah teramati 6000 m di dua capture berurutan, dan teks Features menyebut "REACHING 6,000 METERS" — tulis 6,000 m (tengah teramati), dengan rentang strip 5500–6300 dicatat
  - 005 Target tracking: TANPA angka — panel gambar: close-up hidung/kamera drone, crosshair oranye di tengah, marker "TGT-01" (kanan-atas), "TGT-02" (kiri-bawah, dekat hidung), "TGT-03" (kanan-bawah), bingkai bracket tipis
- Hero TIDAK berisi: harga, form, kontrol video, ikon sosial.

### 7.4 Transisi hero → Threat
- Full-screen: gambar gelap terfragmentasi/glitch (menampilkan "…: 72%") lalu kata raksasa abu lowercase bergeser — "security" (kiri) dan "threat" (kanan) — dengan target/crosshair oranye kecil di tengah. Sifat gambar ini (video yang di-scrub scroll vs gambar) tidak terverifikasi dari struktur halaman.

### 7.5 THREAT
- Heading (putih besar, dua baris): "Shaheds are the world's main" / "security threat"
- Info box (mono kecil, kanan-atas section): "THREAT CLASS — SHAHED-TYPE UAS" / "UNIT COST: ~$50,000" / "SPEED: 185 KM/H — ALT: LOW" / "PRIORITY: CRITICAL"
- Counter scroll-pinned, dua slide "01" dan "02" (indikator "/02", sisi kanan): tiap slide menampilkan angka oranye raksasa dengan ikon globe wireframe di atasnya, label di kiri ("Launches" abu di atas nama wilayah putih) dan "SCROLL ↓" di bawah. Slide 02 teramati: "Launches" / "Ukraine" / "02" / "02" / "99 000" (dirender "99 000" dengan spasi). Slide 01 berlabel "Middle East" di struktur halaman, tapi angkanya TIDAK teramati dalam observasi ini — JANGAN dikarang.
- Label tepi kiri/kanan di section berikutnya (kapital putih kecil di tepi paling kiri/kanan, tengah-tinggi): "DEFENSE" (kiri) dan "INTERCEPTION" (kanan) — muncul di area Effectiveness/"specification".

### 7.6 FEATURES (scroll-pinned; heading tetap kiri-atas, satu kartu per tampilan di kiri-bawah, gambar berganti per kartu)
- Chip di atas heading: "INTERCEPTOR" / "Cinder Works"
- Heading: "All Ukrainian interception experience in one system"
- Kartu A–E (huruf + judul + isi, kartu = panel gelap dengan border abu tipis dan bracket sudut kecil, kiri-bawah viewport):
  A. "Automatic target detection" — "AN ALGORITHM TRAINED ON THOUSANDS OF REAL-WORLD STRIKES BY SHAHED DRONES IS CAPABLE OF DETECTING TARGETS AT A DISTANCE OF UP TO 1 KM."
  B. "Auto-guidance system" — "THE SYSTEM'S MACHINE VISION INCREASES INTERCEPTION EFFECTIVENESS AGAINST HIGHLY MANEUVERABLE TARGETS BY UP TO 60%."
  C. "Speed advantage" — "Cinder Works'S AIR SPEED IS TWICE THE CRUISE SPEED OF A SHAHED DRONE (180 KM/H).M/H)." — akhiran ").M/H)." ADA di halaman live (terfoto dan ada di teks halaman dua kali); ini glitch asli di situs, bukan salah transkripsi.
  D. "High vertival speed" — ejaan "vertival" [sic] terkonfirmasi di layar — "A CLIMB RATE OF UP TO 40 M/S ENABLES REACHING 6,000 METERS IN JUST A FEW MINUTES." Gambar: close-up gelap bagian bawah drone, dua motor silinder dengan baling-baling, tekstur serat karbon.
  E. "Electronic warfare resistance" — "AN INNOVATIVE COMMUNICATION SYSTEM ENABLES STABLE DRONE POSITIONING IN THE AIR EVEN IN CASE OF RADAR TRACKING LOSS." Gambar: drone interceptor utuh, vertikal, abu gelap/hitam, hidung ke atas, lampu biru kecil, kabel oranye di bawah.
  (Gambar kartu B tampak hitam di capture — tidak terverifikasi; gambar kartu A tidak tercapture — tidak terverifikasi.)

### 7.7 TIMELINE (scroll-pinned; bab berganti saat scroll; BUKAN carousel klik — tidak ada panah, dot, atau kontrol bab yang bisa diklik)
- Panel kiri: nomor bab raksasa abu gelap ("01"–"05"), tanda "+" kecil, heading, teks isi, indikator "01 /05" kiri-bawah. Kanan: foto oranye-duotone besar dengan caption kiri-atas di dalam gambar ("// … };") dan HUD live di bawah gambar: "© 22 11 2026 / 13 07 UTC +2 / Cinder Works INTERCEPTOR" (tanggal/jam berubah live mengikuti jam Kyiv). Overlay grid tanda "+" putih (3×3 plus) di atas gambar.
- Heading bab (verbatim): 01 "First strikes on Ukraine" / 02 "Mass production of Shaheds" / 03 "Evolution of Shaheds" / 04 "Consequences of mass attacks" / 05 "War in numbers"
- Caption gambar (verbatim, dari halaman):
  1. "// CONSEQUENCES OF A SHAHED-136 STRIKE ON A RESIDENTIAL BUILDING IN THE CITY CENTER KYIV, UKRAINE, 2022. };" (foto: gedung hunian hancur, pemadam/penyelamat, crane mengangkat puing, asap)
  2. "// MASS PRODUCTION OF MODIFIED IRANIAN SHAHED DRONES UAV "GERAN-2" YELABUGA, RUSSIA, 2025. };" (foto: aula pabrik oranye, deretan drone delta-wing di troli, pekerja)
  3. "// SHAHED CARRYING TWO FPV DRONES FOOTAGE FROM AN INTERCEPTOR UAV 2026. };" (foto: frame thermal/night-vision oranye, drone Shahed terbang, marker "FPV-01" / "DRONE", crosshair tengah)
  4. "// CONSEQUENCES OF MASS ATTACKS BY RUSSIAN DRONES ON THE DARNYTSIA TPP. KYIV, UKRAINE, 2026. };" (foto: pabrik industri/cooling tower hancur oranye-duotone, salju, crane, pekerja, pipa)
  5. "// DARKNODE BATTALION PILOT OPERATES AN INTERCEPTOR DRONE. SPRING, 2026. };" (foto: close-up oranye tangan memegang radio controller, rompi taktis)
- Isi bab — ANIMASI SCRAMBLE: teks isi (dan caption) tampil sebagai gibberish huruf-teracak saat bab masuk/keluar, lalu menjadi teks yang bisa dibaca. Scramble bersifat SEMENTARA, terikat scroll, dan terurai kiri-ke-kanan; bab 1 dan 5 terfoto sepenuhnya terurai, bab 2–4 masih terurai sebagian (beberapa huruf salah) setelah ~9 detik tampil. Bentuk yang bisa dibaca di bawah ini adalah DECODED dari render yang terurai sebagian + teks halaman (kepercayaan tinggi kecuali yang ditandai); string acak persis yang teramati dikutip setelah tiap butir.
  1. (terfoto sepenuhnya terurai, verbatim) "THE USE OF IRANIAN UAV, SHAHED-136, BEGAN WITH ATTACKS ON UKRAINE IN OCTOBER 2022. THESE WERE MASSIVE KAMIKAZE DRONES WITH PRE-PROGRAMMED FLIGHT PATHS THAT TARGETED CIVILIAN INFRASTRUCTURE."
  2. (DECODED) "IN RECENT YEARS, RUSSIA HAS SCALED UP MASS PRODUCTION FOR DRONE UPGRADES. THE WARHEAD CAN NOW REACH UP TO 90 KG, THE FLIGHT RANGE EXCEEDS 1,000 KM, AND THE SYSTEM CAN BE REMOTELY CONTROLLED IN REAL TIME, FUNCTIONING SIMILARLY TO A LARGE FPV DRONE."
  3. (DECODED, klausa tengah tidak pasti) "TODAY, SHAHED-TYPE UAVS PERFORM BOTH STRIKE AND RECONNAISSANCE MISSIONS, ENGAGE DYNAMIC TARGETS, EVADE INTERCEPTS, AND FORM [klausa tidak sepenuhnya terurai di capture — teramati sebagai acak "AIRBORNE …"] THEY ARE DEPLOYED IN LARGE-SCALE SWARMS, OVERWHELMING AIR DEFENSE SYSTEMS."
  4. (DECODED, satu fragmen tidak pasti) "A SINGLE LARGE-SCALE STRIKE CAN PLUNGE A EUROPEAN COUNTRY INTO BLACKOUT OR [fragmen pendek tidak terurai]. WITHIN A WEEK, IT CAN DISABLE CRITICAL INFRASTRUCTURE. WITHIN A MONTH, IT CAN SEVERELY DESTABILIZE AN ENTIRE STATE."
  5. (terfoto sepenuhnya terurai, verbatim) "DURING THE WINTER OF 2025–2026 ALONE, RUSSIA LAUNCHED NEARLY 19,000 SHAHED-TYPE STRIKE DRONES AGAINST UKRAINE. THE COUNTRY HELD ITS GROUND, PRIMARILY DUE TO THE OPERATIONAL DEPLOYMENT OF INTERCEPTOR UAV UNITS."

### 7.8 EFFECTIVENESS
- Heading: "Fight efficiently:" (besar) + "destroy drones using drones" (baris kedua, ukuran sama)
- Dua kolom teks abu kecil di atas daftar harga: kiri — "MODERN WARFARE IS DRIVEN BY MASS LOW-COST UAVS THAT EXHAUST RESOURCES AND PENETRATE DEFENSES. Cinder Works LETS YOU WORK FASTER AND MORE COST-EFFECTIVELY AGAINST THEM THAN ANY OTHER SYSTEM — AND EVERY SECOND OF THIS WORK MATTERS." Kanan — "ACCORDING TO MOST MILITARY DOCTRINES, TWO OR MORE MUNITIONS ARE USUALLY REQUIRED TO ENSURE A GUARANTEED HIT ON A SINGLE TARGET. THE MATH IS SIMPLE: EVEN A TARGET WORTH $50,000 CAN COST MILLIONS TO DESTROY IF THE WEAPON IS EXPENSIVE."
- Perbandingan harga (kolom kiri; tiap baris = nama kiri, harga kanan, dengan bar "barcode" batang vertikal tipis di bawahnya yang isi oranye/putihnya membesar mengikuti biaya; baris Cinder Works/bar oranye, sisanya putih/abu):
  "Interceptor Cinder Works" — "$5K" / "MANPAD" — "$100K" / "Aviation" — "$500K" / "Missile Systems" — "$1M+"
  PENTING: ejaan di situs live adalah "MANPAD" (tunggal), BUKAN "MANPADS". Ini bertentangan dengan contoh di prompt Moy v2 yang menulis "MANPADS $100K" sebagai bentuk benar — observasi live 22 Nov 2026 menunjukkan "MANPAD". Spesifikasi ini mengikuti situs live; konflik dicatat di section 12.
- Chip di atas daftar: "SUCCESSFUL MISSION TO INTERCEPT A SHAHED" (teks oranye di chip oranye gelap/cokelat)
- Kanan: gambar thermal oranye besar drone Shahed delta-wing dengan sumbu crosshair, chip kecil "SHAHED-01" di atasnya, dan di bawahnya teks putih besar: "Target cost" / "$50K"
- "PROVEN IN COMBAT" — bentuk persis: BUKAN stempel. Dua CHIP persegi kecil berdampingan, di tengah, di atas heading berikutnya: chip kiri "PROVEN" (latar gelap, teks putih, border tipis) dan chip kanan "IN COMBAT" (latar putih, teks hitam). Posisi: tengah, tepat di atas heading "The specification for this system was written by the threat itself".
- Heading (tengah, 4 baris): "The specification for this system" / "was written by the threat itself" — dengan foto drone gelap di bawahnya (interceptor, cahaya oranye di bawah) dan "SCROLL ↓" di bawahnya.
- Kalimat (verbatim, gaya heading, tengah, di atas angka 948/12K): "None of these numbers are ours. They are the conditions that Cinder Works had to be designed against, every night." — kalimat lengkap ini teramati di situs live; contoh di prompt Moy v2 memotongnya ("They are the condition[s…]") dan tidak mencantumkan akhiran "every night" — spesifikasi ini mengikuti situs live.
- Dua kolom teks abu kecil: kiri — "THE LARGEST ATTACK RECORDED TO DATE USED THE EQUIVALENT OF UNDER THREE DAYS OF PRODUCTION AT THAT MONTHLY RATE." Kanan — "Cinder Works WAS SPECIFIED AGAINST THE RATE OF PRODUCTION, NOT AGAINST THE RECORD. THE RATE IS WHAT REPEATS."
- Angka raksasa (putih, sangat besar, dengan latar gradien hitam-ke-oranye, bawah section): kiri "948" dengan label di atas "SHAHEDS LAUNCHED IN ONE DAY"; kanan "12K" dengan label di atas "SHAHEDS BUILT IN ONE MONTH". Garis bracket L tipis di kiri tiap angka. Angka statis di tampilan akhir (tidak ada count-up di section ini; perilaku odometer hanya di spec hero).

### 7.9 SYSTEM
- Label kecil: "The system is not a product —" ; heading: "The whole system at a glance" ; paragraf: "Cinder Works'S TEAM BUILDS, DEPLOYS AND MAINTAINS A COMPLETE INTERCEPTION ECOSYSTEM."
- Daftar A–F — BUKAN accordion: KEENAM baris ada di halaman sekaligus dengan teks isi lengkapnya, dan mengklik sebuah baris (diuji: klik baris C "Radar system") tidak mengubah apa pun di halaman — tidak ada navigasi, tidak ada baris yang tertutup, tidak ada teks baris lain yang hilang. Baris adalah elemen yang bisa diklik (kursor/hover), tapi tidak ada perilaku buka/tutup yang teramati. (Konfirmasi visual apakah semua teks isi tampil melebar sekaligus di layar tidak diperoleh — screenshot tidak terkirim untuk posisi scroll itu — jadi temuan "semua tampil sekaligus" bersandar pada struktur halaman + uji klik.)
  A. "Interception System" — "THE INTERCEPTOR IS THE CORE OF THE SYSTEM, BUT ELIMINATING THREATS IS IMPOSSIBLE WITHOUT OTHER COMPONENTS WORKING TOGETHER."
  B. "Early detection" — "AN INTERCEPTION GROUP'S MOST CRITICAL RESOURCE IS TIME. EARLY DETECTION PROVIDES INTERCEPTORS WITH THE TIME NEEDED FOR A SUCCESSFUL INTERCEPTION."
  C. "Radar system" — "THE RADAR SYSTEM IS RESPONSIBLE FOR DETECTING AND CLASSIFYING AIR TARGETS, AS WELL AS ENABLING THEIR TIMELY ENGAGEMENT. THE SYSTEM OPERATES THROUGH A NETWORK OF RADAR STATIONS THAT CONTINUOUSLY MONITOR THE AIRSPACE."
  D. "EW equipment" — "ELECTRONIC WARFARE EQUIPMENT IS RESPONSIBLE FOR SUPPRESSING ENEMY DRONES BY DISRUPTING THEIR CONTROL AND NAVIGATION SIGNALS. EW ALSO SHIELDS INTERCEPTOR UAVS AND CRITICAL INFRASTRUCTURE FROM RADIO-ELECTRONIC ATTACKS."
  E. "Mobile firing groups" — "MOBILE FIRING GROUPS ARE THE FINAL LINE OF DEFENSE, DESTROYING SHAHEDS AND OTHER UAVS THAT HAVE REACHED CITIES AND VILLAGES."
  F. "Training" — "TRAINING COMBAT CREWS FROM SCRATCH — NOT ONLY FLIGHT SKILLS, BUT ALSO TACTICAL APPLICATION, SOF SUPPORT, AND ESCORT DURING REAL INTERCEPTS."

### 7.10 FINAL CTA (di atas footer)
- Heading: "Building the next generation of air defense"
- Paragraf (scramble-DECODED; halaman menampilkan huruf-teracak saat capture): "WE'RE EVOLVING Cinder Works INTO A FULLY AUTONOMOUS AIRCRAFT-INTERCEPTOR SYSTEM. THE TARGET PROJECT IS PLANNED TO BE COMPLETED BY THE END OF 2026." ("2.062" yang terlihat di capture sebelumnya adalah "2026" di tengah scramble.)
- TIDAK ADA tombol, tautan, atau form di section ini.

### 7.11 FOOTER (bawah homepage dan halaman legal)
- Layout (kiri ke kanan, sesuai urutan halaman): label "[ CONTACT ]", lalu "A:" + tautan "hello@cinderworks.example" (mailto:hello@cinderworks.example), "B:" + tautan "+380 63 526 0043" + "(WHATSAPP)"; lalu label "[ MENU ]", tautan "THREAT" / "FEATURES" / "EFFECTIVENESS" / "SYSTEM"; lalu label "[ SOCIAL ]", tautan "FACEBOOK" / "YOUTUBE" / "INSTAGRAM". Baris bawah: "Cinder Works INTERCEPTORS © 2026" (kiri), "PRIVACY POLICY" / "TERMS & CONDITIONS" (dua tautan terpisah di homepage; satu tautan gabungan "PRIVACY POLICY / TERMS & CONDITIONS" di halaman Privacy/Terms), "CRAFTED BY QREAM" (kanan, href "#"). Pembacaan mouse "X: / Y:" kiri-bawah dan "Cinder Works INTERCEPTOR" kanan-bawah adalah elemen HUD tetap, bukan isi footer. Tanggal "© 22 11 2026 / 13 07 UTC +2" adalah HUD live pada gambar timeline (§7.7), BUKAN tanggal footer — jangan dipindah ke footer. Tidak ada tanggal, alamat, atau kredit lain di footer. Tidak ada newsletter signup di footer.

## 8. KOMPONEN & INTERAKSI
- Timeline: SCROLL-PINNED — bab berganti saat scroll; tanpa kontrol klik (tanpa panah/dot). Terkonfirmasi lewat scroll: bab 01 → 02 → 03 → 04 → 05, masing-masing butuh ~2 viewport-scroll untuk maju.
- Daftar System: BUKAN accordion — semua baris ada sekaligus; uji klik baris C tidak menghasilkan perubahan (lihat §7.9).
- Angka: angka spec hero adalah ODOMETER YANG DIGERAKKAN SCROLL (strip digit berputar mengikuti scroll, dari nilai awal ke nilai akhir di §7.3: 224→340 km/h, 14→20 mins, 22→30 km, strip 5500→6300 / tengah 6000, dan tanpa angka untuk Target tracking). Counter Threat "99 000" dan angka "948" / "12K" statis di tampilan akhirnya. Tidak ada animasi count-up berbasis waktu yang teramati.
- Teks scramble/glitch: YA — teks isi, caption, dan paragraf final tampil huruf-teracak saat masuk/keluar tampilan dan terurai menjadi teks yang bisa dibaca; bersifat SEMENTARA (terikat scroll), bukan permanen. Bab 1 dan 5 terfoto sepenuhnya terurai; bab 2–4 dan paragraf final masih terurai sebagian di capture (lihat teks DECODED + string acak persis di §7.7). Heading terurai cepat; teks isi panjang butuh beberapa detik dan masih bisa menampilkan beberapa huruf salah setelah ~9 detik tampil.
- "PROVEN IN COMBAT": dua chip persegi kecil ("PROVEN" gelap + "IN COMBAT" putih), di tengah di atas "The specification for this system was written by the threat itself" — bukan stempel.
- Ejaan terkonfirmasi di layar: "vertival" (Feature D, sic), "MANPAD" (tunggal, Effectiveness), "Cinder Works" / "Cinder Works" (kedua bentuk dipakai), "Geran-2" di caption 2, "DARNYTSIA TPP" di caption 4.
- "None of these numbers are ours." — kalimat persis: "None of these numbers are ours. They are the conditions that Cinder Works had to be designed against, every night." (berada di atas angka 948/12K, BUKAN di footer).
- Gambar: foto saja; gambar drone hero bergeser mengikuti scroll; gambar Features berganti per kartu; gambar timeline oranye-duotone dengan overlay grid "+" dan HUD tanggal/jam live.
- State komponen: loading state teramati (loader di setiap load halaman; gambar juga masuk bertahap). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis (kursor crosshair oranye kustom di semua halaman; styling hover tautan tidak diisolasi). Active/selected state: teramati di menu header — item menu untuk section yang sedang tampil berwarna putih sementara yang lain abu; aturan aktif persisnya tidak sepenuhnya terverifikasi (di Threat, THREAT putih; di Features, FEATURES abu sementara THREAT/EFFECTIVENESS/SYSTEM putih). Disabled state: tidak ada di situs ini. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 14 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader (persen "( NN% )" menghitung naik) | load | Persen menghitung naik dari angka rendah (teramati 12%, 49%) ke 100% dengan format "( NN% )" (tanda kurung dengan spasi di dalam); muncul di setiap load halaman dan hilang di 100%; tanpa progress bar, spinner, atau teks lain | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 2 | Jam live Kyiv (HH:MM:SS) | waktu | Jam "KYIV, HH:MM:SS" berdetak tiap detik (zona UTC+2; teramati 12:49:09, 13:07:03, 13:27:01) | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 3 | Barcode scroll-progress di header | scroll | Strip vertikal di tepi atas header terisi oranye dari kiri mengikuti scroll (teramati ~45% di Threat, ~55% di Features, ~80% dekat System, ~85% di angka 948/12K) | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 4 | Koordinat mouse live (X:/Y:) | mouse | Bacaan "X: 960 / Y: 500" di kiri bawah update live mengikuti kursor (mis. "X: 843 Y: 849") | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 5 | Kursor crosshair oranye | mouse | Crosshair (+) oranye kecil mengikuti mouse di semua halaman | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 6 | Gambar drone hero bergeser (pan/scale) | scroll | Gambar drone hero bergeser/membesar sedikit mengikuti scroll | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 7 | Spec hero scroll-pinned + odometer | scroll | Tiap spec (001–005) mengisi viewport bergantian saat scroll; angka berupa odometer strip digit yang berputar mengikuti scroll: 224→340 km/h, 14→20 mins, 22→30 km, strip 5500→6300 / tengah 6000 m; Target tracking tanpa angka (panel gambar + crosshair "TGT-01/02/03") | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 8 | Transisi glitch hero → Threat | scroll | Gambar gelap terfragmentasi ("…: 72%") lalu kata raksasa abu-abu "security" (kiri) dan "threat" (kanan) meluncur lewat, crosshair oranye kecil di tengah | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 9 | Counter Threat scroll-pinned (99 000) | scroll | Counter dua slide ("01"/"02", indikator "/02"); slide 02 tampil angka oranye raksasa "99 000" (Launches / Ukraine); angka slide 01 (Middle East) tidak teramati | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 10 | Features scroll-pinned (satu kartu per tampilan) | scroll | Heading tetap kiri-atas, satu kartu (A–E) tampil di kiri-bawah per tampilan, gambar berganti per kartu | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 11 | Timeline scroll-pinned (bab berganti) | scroll | Bab 01 → 02 → 03 → 04 → 05 berganti saat scroll, masing-masing butuh ~2 viewport-scroll untuk maju; tanpa kontrol klik | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 12 | Teks scramble/glitch | scroll | Teks isi, caption, dan paragraf final tampil huruf-teracak saat masuk/keluar tampilan lalu terurai menjadi teks yang bisa dibaca; SEMENTARA dan terikat scroll; heading terurai cepat, teks isi panjang butuh beberapa detik dan masih bisa menampilkan beberapa huruf salah setelah ~9 detik tampil | beberapa detik untuk teks isi panjang; heading lebih cepat | Terverifikasi (sumber: observasi Fase 0+1) |
| 13 | HUD tanggal/jam live pada gambar timeline | waktu | Stempel "© 22 11 2026 / 13 07 UTC +2 / Cinder Works INTERCEPTOR" di bawah gambar timeline update live mengikuti jam Kyiv | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 14 | State aktif menu header | scroll | Item menu section yang sedang tampil berwarna putih, lainnya abu; aturan aktif persisnya tidak sepenuhnya terverifikasi (di Features, FEATURES abu sementara THREAT/EFFECTIVENESS/SYSTEM putih) | tidak tercatat | Terverifikasi (sumber: observasi Fase 0+1) |
| 15 | Count-up berbasis waktu (948/12K, 99 000) | scroll | Angka "948" / "12K" dan counter Threat statis di tampilan akhir; tidak ada animasi count-up berbasis waktu yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati angka saat section masuk viewport dan pastikan tidak ada count-up |
| 16 | Sifat gambar transisi glitch (video vs gambar) | scroll | Tidak terverifikasi apakah transisi glitch berupa video yang di-scrub scroll atau gambar statis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa struktur halaman saat transisi hero → Threat |
| 17 | Hover tautan/menu | hover | Styling hover tautan tidak diisolasi; hover state tidak diverifikasi sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tautan/menu dan catat efeknya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi anchor: klik menu → scroll ke section; klik "CONTACT US" → scroll ke blok kontak footer; klik logo → homepage; klik tautan footer → halaman legal / tautan eksternal.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1920×1000 (viewport 1920×1000 px). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi browser ini, dan tidak dilakukan pergantian ukuran perangkat. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login). (Terms §7 menyebut "contact forms" secara generik; tidak ada yang teramati di halaman yang dikunjungi.)
- Tidak ada tombol CTA di hero dan tidak ada di section final; satu-satunya elemen mirip tombol adalah "CONTACT US" di header (anchor ke footer).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan (Privacy Policy menyebut file cookie, tapi tidak ada banner yang muncul).
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual (angka "$5K / $100K / $500K / $1M+" dan "$50K" adalah perbandingan biaya, bukan harga beli).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada di situs ini.

## 12. YANG BELUM PASTI
- Angka slide 01 Threat ("Middle East") — tidak teramati; JANGAN dikarang.
- Gambar kartu Features A dan B — tidak terverifikasi (area gambar B tampak hitam di capture; gambar A tidak tercapture).
- Aturan warna aktif menu header yang persis — tidak sepenuhnya terverifikasi (inkonsistensi teramati antar posisi scroll).
- Apakah semua teks isi System tampil melebar sekaligus di layar — bersandar pada struktur halaman + uji klik; screenshot untuk posisi scroll itu tidak terkirim.
- Sifat gambar transisi glitch antara hero dan Threat ("…: 72%") — video yang di-scrub scroll vs gambar — tidak terverifikasi dari struktur halaman.
- Layout tablet/mobile — belum terverifikasi.
- Href tel: untuk nomor telepon — tidak terverifikasi.
- Href menu EFFECTIVENESS/SYSTEM — pola menunjukkan #effectiveness / #system; hanya THREAT /#threat dan FEATURES #features yang diverifikasi satu per satu.
- KONFLIK DENGAN CONTOH PROMPT MOY v2 (perlu dicek ulang di situs asli): (1) Prompt Moy menulis bentuk benar "MANPADS $100K" dan bentuk salah "MANPAD $100K" — observasi live 22 Nov 2026 menunjukkan situs menampilkan "MANPAD" (tunggal). Spesifikasi ini mengikuti situs live. (2) Prompt Moy memotong kalimat "None of these numbers are ours. They are the condition[s…]" tanpa akhiran — observasi live menunjukkan kalimat lengkap "None of these numbers are ours. They are the conditions that Cinder Works had to be designed against, every night." Spesifikasi ini mengikuti situs live.
- Teks bab timeline 2–4 dan paragraf final adalah DECODED dari animasi scramble (bukan verbatim foto penuh) — klausa tengah bab 3 dan satu fragmen bab 4 masih tidak pasti; lihat string acak persis di §7.7 untuk verifikasi ulang.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: jam Kyiv dan stempel tanggal/jam timeline adalah live — di replika, bangun sebagai jam live (snapshot tanggal observasi: 22 Nov 2026) dan catat di laporan verifikasi bahwa nilainya adalah snapshot saat observasi.
- Foto berhak cipta: semua foto (drone, foto dokumenter) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bentuk/gaya yang dideskripsikan) dan mencatatnya sebagai perbedaan di laporan verifikasi.
