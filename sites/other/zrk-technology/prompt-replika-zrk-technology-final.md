# PROMPT FINAL — REPLIKA 1:1 Cinder Works (cinderworks.example)
# URL: https://cinderworks.example
# JENIS SITUS: Company profile / landing page (satu halaman + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026 (desktop 1920×1000)
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-zrk-technology-spesifikasi.md. Laporan perbedaan:
# replika-zrk-technology-laporan-beda.md. Replika hasil build:
# zrk-technology/index.html (+ privacy-policy.html, terms-of-use.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Cinder Works (https://cinderworks.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "vertival" — tulis "vertival".
  Situs ini menulis "MANPAD" (tunggal) — tulis "MANPAD", jangan "MANPADS".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "224→340" jangan jadi "224→360". "$5K" jangan jadi
  "$5.000". "99 000" ditulis dengan spasi, bukan "99,000".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Timeline aslinya scroll-pinned — jangan dibuat carousel
  yang diklik. System aslinya semua baris tampil sekaligus — jangan dibuat accordion.
  Chip "PROVEN / IN COMBAT" aslinya chip kecil — jangan dibuat stempel miring.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu halaman utama + 2 halaman legal tetap begitu;
  jangan jadikan satu halaman panjang, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Tanggal "© 22 11 2026 / 13 07 UTC +2" aslinya HUD di gambar
  timeline — tetap di sana, bukan di footer. Kalimat "None of these numbers are ours…"
  aslinya di atas angka 948/12K — tetap di sana.
- JANGAN UBAH BERAT FONT. Display aslinya medium — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Teks scramble/glitch harus berakhir menjadi teks
  normal yang bisa dibaca, sesuai keadaan akhir di situs asli.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. gunakan mockup atau gambar generated sebagai pengganti foto.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Cinder Works — https://cinderworks.example — Company profile / landing page.
Judul halaman: "Shahed interceptor with auto-guidance | Cinder Works".

## 2. PETA SITUS
Satu halaman utama + dua halaman legal. Tidak ada login/paywall/langganan.
- Homepage — https://cinderworks.example
- Privacy Policy — https://cinderworks.example (tabel № / TITLE / DESCRIPTION, section 1–10)
- Terms of Use — https://cinderworks.example (tabel № / TITLE / DESCRIPTION, section 1–11)
- Menu: THREAT → /#threat, FEATURES → #features, EFFECTIVENESS, SYSTEM, CONTACT US → #contact.
- Tautan eksternal: FACEBOOK → https://cinderworks.example YOUTUBE → https://cinderworks.example INSTAGRAM → https://cinderworks.example email → mailto:hello@cinderworks.example; telepon tampil "+380 63 526 0043" (href tel: tidak terverifikasi); "CRAFTED BY QREAM" → href "#" (tautan mati).
- Konten STATIS. Dinamis hanya: jam header "KYIV, HH:MM:SS" (UTC+2, berdetak tiap detik) dan stempel tanggal/jam live pada gambar timeline. Tidak ada video/audio/peta/3D/embed. Bahasa Inggris saja. Gelap saja, tanpa toggle.

## 3. PALET WARNA (perkiraan visual)
Latar halaman ~#0A0A0A–#111111; latar loader charcoal ~#1C1C1C (grain halus); panel ~#1A1A1A; aksen oranye ~#FF5C00–#FF6A00; teks putih; teks sekunder ~#8A8A8A; garis ~#333333; gradien 948/12K hitam → oranye ~#FF5A00; tint foto timeline oranye ~#FF7A1A.

## 4. TIPOGRAFI
Dua keluarga: (1) Display grotesque expanded, kapital semua, BERAT MEDIUM (bukan heavy) — untuk "Cinder Works", "INTERCEPTOR", heading section, angka raksasa. "Cinder Works" outline/stroke-only; "INTERCEPTOR" solid. (2) Mono/typewriter, kapital semua, ukuran kecil, letterspaced, berat regular — untuk SEMUA label, caption, paragraf, menu, jam, teks loader, footer. Tidak ada nama font yang dipublikasikan — jangan karang nama font. Radius sudut ~0. Tanpa bayangan. Divider hairline 1 px + bracket sudut L tipis + strip barcode di tepi atas header.

## 5. LAYOUT UMUM
Full-bleed, satu halaman panjang. Frame tetap: bracket L tipis abu muda di keempat sudut viewport (ada di loader DAN semua halaman). Header satu baris, fixed, transparan/hitam — tidak berubah saat scroll kecuali isi barcode bertambah, jam berdetak, warna item menu berubah (aktif putih, lainnya abu). HUD tetap: kiri-bawah "X: 960 / Y: 500" (koordinat mouse live), kanan-bawah "Cinder Works INTERCEPTOR". Kursor kustom: crosshair (+) oranye kecil.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Loader → Header + HUD → Hero (headline + spec odometer 001–005, scroll-pinned) → Transisi glitch ("…: 72%", kata "security"/"threat") → THREAT → FEATURES (kartu A–E) → TIMELINE (bab 01–05) → EFFECTIVENESS → SYSTEM (baris A–F) → FINAL CTA → Footer.

## 7. PER SECTION (teks verbatim)
### Loader
Latar charcoal ~#1C1C1C. Logo atas tengah (asterisk putih + "Cinder Works", kecil). Garis horizontal tengah vertikal: kiri "LOADING", tengah SATU kotak oranye solid kecil ~10×10 px, kanan "cinderworks.example" (semua mono putih kapital kecil). Bawah tengah: "( NN% )" — kurung dengan spasi di dalam, mono putih kecil, menghitung naik dari angka rendah ke 100%. Bracket sudut 4 penjuru. TIDAK ADA: progress bar, spinner, gambar produk, tombol, teks lain. Loader muncul di setiap load halaman dan hilang di 100%.

### Header
Kiri: logo asterisk putih + "Cinder Works" kapital lebar (~108×53 px), klik → homepage. Tengah: menu "THREAT" / "FEATURES" / "EFFECTIVENESS" / "SYSTEM" (kapital, mono kecil). Kanan: "KYIV," + JAM LIVE "HH:MM:SS" + tombol "CONTACT US" (pill ber-outline, border tipis terang, href #contact). Tepi atas: strip barcode batang vertikal — indikator scroll-progress, bagian kiri terisi oranye saat scroll. Tidak ada: pencarian, pengalih bahasa, hamburger, keranjang.

### Hero
Foto besar drone interceptor Cinder Works (delta-wing abu gelap/hitam, tampak atas/samping, baling-baling terlihat) di latar hitam pekat, tengah-kanan viewport; gambar bergeser/membesar sedikit saat scroll. Teks verbatim berurutan: label kecil kiri-atas "AIR DEFENSE INTERCEPTOR"; headline raksasa dua baris "Cinder Works" (outline) / "INTERCEPTOR" (solid putih); "AIR DEFENSE INTERCEPTOR // UAV-SYSTEM"; "1ST GENERATION"; "PROTOTYPE IN SERVICE"; tengah bawah "SCROLL ↓". TIDAK ADA tombol di hero.
Spec hero — urutan SCROLL-PINNED 001–005, tiap spec mengisi viewport bergantian saat scroll. Layout per spec: kiri-atas dial lingkaran titik-titik (busur titik tipis, tick oranye di atas, titik kecil di tengah); di bawahnya angka besar + satuan; di bawahnya "SPEC: 00N" + label; kanan gambar drone besar yang berganti per spec. Angka adalah ODOMETER YANG DIGERAKKAN SCROLL (strip digit berputar mengikuti scroll): 001 Max speed 224 → 340 km/h; 002 Flight time 14 → 20 mins; 003 Radius 22 → 30 km; 004 Operating altitude strip 5500–6300 m, nilai tengah 6000 m; 005 Target tracking TANPA angka — panel gambar close-up hidung/kamera drone, crosshair oranye tengah, marker "TGT-01" (kanan-atas), "TGT-02" (kiri-bawah), "TGT-03" (kanan-bawah), bingkai bracket tipis.

### Transisi
Full-screen: gambar gelap terfragmentasi/glitch (menampilkan "…: 72%") lalu kata raksasa abu lowercase bergeser — "security" (kiri) dan "threat" (kanan) — dengan target/crosshair oranye kecil di tengah. Sifat gambar ini (video scrubbed vs gambar) tidak terverifikasi.

### THREAT
Heading (putih besar, dua baris): "Shaheds are the world's main" / "security threat". Info box kanan-atas (mono kecil): "THREAT CLASS — SHAHED-TYPE UAS" / "UNIT COST: ~$50,000" / "SPEED: 185 KM/H — ALT: LOW" / "PRIORITY: CRITICAL". Counter scroll-pinned, dua slide "01" dan "02" (indikator "/02", kanan): angka oranye raksasa + ikon globe wireframe di atas, label kiri ("Launches" abu di atas nama wilayah putih), "SCROLL ↓" di bawah. Slide 02 teramati: "Launches" / "Ukraine" / "99 000" (dengan spasi). Slide 01 berlabel "Middle East" — angkanya TIDAK teramati, JANGAN dikarang.

### FEATURES (scroll-pinned; heading tetap kiri-atas, satu kartu per tampilan kiri-bawah)
Chip di atas heading: "INTERCEPTOR" / "Cinder Works". Heading: "All Ukrainian interception experience in one system". Kartu A–E (panel gelap, border abu tipis, bracket sudut kecil):
A. "Automatic target detection" — "AN ALGORITHM TRAINED ON THOUSANDS OF REAL-WORLD STRIKES BY SHAHED DRONES IS CAPABLE OF DETECTING TARGETS AT A DISTANCE OF UP TO 1 KM."
B. "Auto-guidance system" — "THE SYSTEM'S MACHINE VISION INCREASES INTERCEPTION EFFECTIVENESS AGAINST HIGHLY MANEUVERABLE TARGETS BY UP TO 60%."
C. "Speed advantage" — "Cinder Works'S AIR SPEED IS TWICE THE CRUISE SPEED OF A SHAHED DRONE (180 KM/H).M/H)." — akhiran ").M/H)." ADA di halaman live; ini glitch asli, bukan salah transkripsi.
D. "High vertival speed" — "A CLIMB RATE OF UP TO 40 M/S ENABLES REACHING 6,000 METERS IN JUST A FEW MINUTES."
E. "Electronic warfare resistance" — "AN INNOVATIVE COMMUNICATION SYSTEM ENABLES STABLE DRONE POSITIONING IN THE AIR EVEN IN CASE OF RADAR TRACKING LOSS."

### TIMELINE (scroll-pinned; bab berganti saat scroll; BUKAN carousel klik — tanpa panah/dot)
Panel kiri: nomor bab raksasa abu gelap ("01"–"05"), tanda "+" kecil, heading, teks isi, indikator "01 /05" kiri-bawah. Kanan: foto oranye-duotone besar dengan caption kiri-atas di dalam gambar ("// … };") dan HUD live di bawah gambar: "© 22 11 2026 / 13 07 UTC +2 / Cinder Works INTERCEPTOR". Overlay grid tanda "+" putih (3×3) di atas gambar.
Heading bab: 01 "First strikes on Ukraine" / 02 "Mass production of Shaheds" / 03 "Evolution of Shaheds" / 04 "Consequences of mass attacks" / 05 "War in numbers".
Caption gambar:
1. "// CONSEQUENCES OF A SHAHED-136 STRIKE ON A RESIDENTIAL BUILDING IN THE CITY CENTER KYIV, UKRAINE, 2022. };"
2. "// MASS PRODUCTION OF MODIFIED IRANIAN SHAHED DRONES UAV "GERAN-2" YELABUGA, RUSSIA, 2025. };"
3. "// SHAHED CARRYING TWO FPV DRONES FOOTAGE FROM AN INTERCEPTOR UAV 2026. };"
4. "// CONSEQUENCES OF MASS ATTACKS BY RUSSIAN DRONES ON THE DARNYTSIA TPP. KYIV, UKRAINE, 2026. };"
5. "// DARKNODE BATTALION PILOT OPERATES AN INTERCEPTOR DRONE. SPRING, 2026. };"
Isi bab (animasi scramble SEMENTARA, terikat scroll, terurai kiri-ke-kanan menjadi teks bisa dibaca):
1. (verbatim) "THE USE OF IRANIAN UAV, SHAHED-136, BEGAN WITH ATTACKS ON UKRAINE IN OCTOBER 2022. THESE WERE MASSIVE KAMIKAZE DRONES WITH PRE-PROGRAMMED FLIGHT PATHS THAT TARGETED CIVILIAN INFRASTRUCTURE."
2. (DECODED) "IN RECENT YEARS, RUSSIA HAS SCALED UP MASS PRODUCTION FOR DRONE UPGRADES. THE WARHEAD CAN NOW REACH UP TO 90 KG, THE FLIGHT RANGE EXCEEDS 1,000 KM, AND THE SYSTEM CAN BE REMOTELY CONTROLLED IN REAL TIME, FUNCTIONING SIMILARLY TO A LARGE FPV DRONE."
3. (DECODED, klausa tengah tidak pasti) "TODAY, SHAHED-TYPE UAVS PERFORM BOTH STRIKE AND RECONNAISSANCE MISSIONS, ENGAGE DYNAMIC TARGETS, EVADE INTERCEPTS, AND FORM [AIRBORNE …] THEY ARE DEPLOYED IN LARGE-SCALE SWARMS, OVERWHELMING AIR DEFENSE SYSTEMS."
4. (DECODED, satu fragmen tidak pasti) "A SINGLE LARGE-SCALE STRIKE CAN PLUNGE A EUROPEAN COUNTRY INTO BLACKOUT OR […] WITHIN A WEEK, IT CAN DISABLE CRITICAL INFRASTRUCTURE. WITHIN A MONTH, IT CAN SEVERELY DESTABILIZE AN ENTIRE STATE."
5. (verbatim) "DURING THE WINTER OF 2025–2026 ALONE, RUSSIA LAUNCHED NEARLY 19,000 SHAHED-TYPE STRIKE DRONES AGAINST UKRAINE. THE COUNTRY HELD ITS GROUND, PRIMARILY DUE TO THE OPERATIONAL DEPLOYMENT OF INTERCEPTOR UAV UNITS."

### EFFECTIVENESS
Heading: "Fight efficiently:" + "destroy drones using drones". Dua kolom teks abu kecil: kiri — "MODERN WARFARE IS DRIVEN BY MASS LOW-COST UAVS THAT EXHAUST RESOURCES AND PENETRATE DEFENSES. Cinder Works LETS YOU WORK FASTER AND MORE COST-EFFECTIVELY AGAINST THEM THAN ANY OTHER SYSTEM — AND EVERY SECOND OF THIS WORK MATTERS." Kanan — "ACCORDING TO MOST MILITARY DOCTRINES, TWO OR MORE MUNITIONS ARE USUALLY REQUIRED TO ENSURE A GUARANTEED HIT ON A SINGLE TARGET. THE MATH IS SIMPLE: EVEN A TARGET WORTH $50,000 CAN COST MILLIONS TO DESTROY IF THE WEAPON IS EXPENSIVE."
Perbandingan harga (baris = nama kiri, harga kanan, bar "barcode" batang vertikal di bawahnya, isi membesar mengikuti biaya; baris Cinder Works/bar oranye, sisanya putih/abu): "Interceptor Cinder Works" — "$5K" / "MANPAD" — "$100K" / "Aviation" — "$500K" / "Missile Systems" — "$1M+".
Chip di atas daftar: "SUCCESSFUL MISSION TO INTERCEPT A SHAHED" (teks oranye, chip oranye gelap/cokelat). Kanan: gambar thermal oranye besar drone Shahed dengan sumbu crosshair, chip kecil "SHAHED-01", di bawahnya teks putih besar: "Target cost" / "$50K".
"PROVEN IN COMBAT" — BUKAN stempel: dua chip persegi kecil berdampingan, tengah, di atas heading berikutnya: kiri "PROVEN" (latar gelap, teks putih, border tipis), kanan "IN COMBAT" (latar putih, teks hitam).
Heading (tengah, 4 baris): "The specification for this system" / "was written by the threat itself" — foto drone gelap di bawahnya (cahaya oranye di bawah) + "SCROLL ↓".
Kalimat (verbatim, gaya heading, tengah, di atas angka 948/12K): "None of these numbers are ours. They are the conditions that Cinder Works had to be designed against, every night."
Dua kolom teks abu kecil: kiri — "THE LARGEST ATTACK RECORDED TO DATE USED THE EQUIVALENT OF UNDER THREE DAYS OF PRODUCTION AT THAT MONTHLY RATE." Kanan — "Cinder Works WAS SPECIFIED AGAINST THE RATE OF PRODUCTION, NOT AGAINST THE RECORD. THE RATE IS WHAT REPEATS."
Angka raksasa (putih, sangat besar, latar gradien hitam-ke-oranye): kiri "948" label di atas "SHAHEDS LAUNCHED IN ONE DAY"; kanan "12K" label di atas "SHAHEDS BUILT IN ONE MONTH". Garis bracket L tipis di kiri tiap angka. Angka statis di tampilan akhir.

### SYSTEM
Label kecil: "The system is not a product —". Heading: "The whole system at a glance". Paragraf: "Cinder Works'S TEAM BUILDS, DEPLOYS AND MAINTAINS A COMPLETE INTERCEPTION ECOSYSTEM."
Daftar A–F — BUKAN accordion: KEENAM baris ada sekaligus dengan teks isi lengkap; klik baris tidak mengubah apa pun:
A. "Interception System" — "THE INTERCEPTOR IS THE CORE OF THE SYSTEM, BUT ELIMINATING THREATS IS IMPOSSIBLE WITHOUT OTHER COMPONENTS WORKING TOGETHER."
B. "Early detection" — "AN INTERCEPTION GROUP'S MOST CRITICAL RESOURCE IS TIME. EARLY DETECTION PROVIDES INTERCEPTORS WITH THE TIME NEEDED FOR A SUCCESSFUL INTERCEPTION."
C. "Radar system" — "THE RADAR SYSTEM IS RESPONSIBLE FOR DETECTING AND CLASSIFYING AIR TARGETS, AS WELL AS ENABLING THEIR TIMELY ENGAGEMENT. THE SYSTEM OPERATES THROUGH A NETWORK OF RADAR STATIONS THAT CONTINUOUSLY MONITOR THE AIRSPACE."
D. "EW equipment" — "ELECTRONIC WARFARE EQUIPMENT IS RESPONSIBLE FOR SUPPRESSING ENEMY DRONES BY DISRUPTING THEIR CONTROL AND NAVIGATION SIGNALS. EW ALSO SHIELDS INTERCEPTOR UAVS AND CRITICAL INFRASTRUCTURE FROM RADIO-ELECTRONIC ATTACKS."
E. "Mobile firing groups" — "MOBILE FIRING GROUPS ARE THE FINAL LINE OF DEFENSE, DESTROYING SHAHEDS AND OTHER UAVS THAT HAVE REACHED CITIES AND VILLAGES."
F. "Training" — "TRAINING COMBAT CREWS FROM SCRATCH — NOT ONLY FLIGHT SKILLS, BUT ALSO TACTICAL APPLICATION, SOF SUPPORT, AND ESCORT DURING REAL INTERCEPTS."

### FINAL CTA
Heading: "Building the next generation of air defense". Paragraf (scramble-DECODED): "WE'RE EVOLVING Cinder Works INTO A FULLY AUTONOMOUS AIRCRAFT-INTERCEPTOR SYSTEM. THE TARGET PROJECT IS PLANNED TO BE COMPLETED BY THE END OF 2026." TIDAK ADA tombol, tautan, atau form.

### FOOTER
Layout kiri ke kanan: label "[ CONTACT ]", lalu "A:" + tautan "hello@cinderworks.example" (mailto:hello@cinderworks.example), "B:" + "+380 63 526 0043" + "(WHATSAPP)"; label "[ MENU ]", tautan "THREAT" / "FEATURES" / "EFFECTIVENESS" / "SYSTEM"; label "[ SOCIAL ]", tautan "FACEBOOK" / "YOUTUBE" / "INSTAGRAM". Baris bawah: "Cinder Works INTERCEPTORS © 2026" (kiri), "PRIVACY POLICY" / "TERMS & CONDITIONS" (dua tautan terpisah di homepage; satu tautan gabungan "PRIVACY POLICY / TERMS & CONDITIONS" di halaman Privacy/Terms), "CRAFTED BY QREAM" (kanan, href "#"). HUD "X: / Y:" dan "Cinder Works INTERCEPTOR" adalah elemen tetap, bukan isi footer. Tidak ada newsletter signup.

## 8. KOMPONEN & INTERAKSI
- Timeline: SCROLL-PINNED, bab berganti saat scroll (~2 viewport-scroll per bab); tanpa kontrol klik.
- System: BUKAN accordion — semua baris tampil sekaligus; klik tidak mengubah apa pun.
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
- "PROVEN IN COMBAT": dua chip kecil, bukan stempel.
- Ejaan terkonfirmasi: "vertival", "MANPAD" (tunggal), "Cinder Works"/"Cinder Works", "Geran-2", "DARNYTSIA TPP".
- State: loading state teramati (loader tiap load). Empty/no-data, error, disabled, filter/sort/search, pagination — TIDAK ADA di situs ini. Hover tidak diverifikasi sistematis. Aturan aktif menu tidak sepenuhnya terverifikasi.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi anchor (menu → section; CONTACT US → footer; logo → homepage; footer → halaman legal / tautan eksternal).

## 10. RESPONSIF
Diamati hanya di DESKTOP 1920×1000. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada form apa pun di homepage; tidak ada tombol CTA di hero dan section final; tidak ada popup, modal, banner cookie; tidak ada newsletter, langganan, akun/login, keranjang, checkout, harga jual; tidak ada pagination/load more/infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar, widget chat, tombol "back to top".

## 12. YANG BELUM PASTI
- Angka slide 01 Threat ("Middle East") — tidak teramati; jangan dikarang.
- Gambar kartu Features A dan B — tidak terverifikasi.
- Aturan warna aktif menu header yang persis — tidak sepenuhnya terverifikasi.
- Apakah semua teks isi System tampil melebar sekaligus di layar — bersandar pada struktur halaman + uji klik.
- Sifat gambar transisi glitch ("…: 72%") — video scrubbed vs gambar — tidak terverifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Href tel: nomor telepon — tidak terverifikasi.
- Href menu EFFECTIVENESS/SYSTEM — pola menunjukkan #effectiveness / #system; hanya THREAT /#threat dan FEATURES #features yang diverifikasi satu per satu.
- KONFLIK DENGAN CONTOH PROMPT MOY v2: (1) Prompt Moy menulis bentuk benar "MANPADS $100K" — observasi live 22 Nov 2026 menunjukkan "MANPAD" (tunggal). Prompt ini mengikuti situs live. (2) Prompt Moy memotong kalimat "None of these numbers are ours. They are the condition[s…]" — observasi live menunjukkan kalimat lengkap "…They are the conditions that Cinder Works had to be designed against, every night." Prompt ini mengikuti situs live.
- Teks bab timeline 2–4 dan paragraf final adalah DECODED dari animasi scramble — klausa tengah bab 3 dan satu fragmen bab 4 masih tidak pasti.
- Foto berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip dan catat sebagai perbedaan.
- Jam Kyiv dan stempel tanggal/jam timeline adalah live — bangun sebagai jam live (tanggal observasi: 22 Nov 2026), bukan snapshot statis.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas.
- Halaman Privacy Policy dan Terms of Use: bangun sebagai halaman terpisah dengan header/footer yang sama dan tabel № / TITLE / DESCRIPTION (judul section sesuai spesifikasi; isi deskripsi yang tidak terekam verbatim ditandai "[Description not captured verbatim…]" — jangan dikarang).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Konten dinamis (jam Kyiv, stempel tanggal/jam): bangun sebagai jam live.
- Foto berhak cipta: pakai pengganti paling mirip (siluet/gradien sesuai deskripsi), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-zrk-technology-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-zrk-technology-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-zrk-technology-final.md` — file ini.
4. Replika hasil build: `zrk-technology/index.html`, `zrk-technology/privacy-policy.html`, `zrk-technology/terms-of-use.html`.
