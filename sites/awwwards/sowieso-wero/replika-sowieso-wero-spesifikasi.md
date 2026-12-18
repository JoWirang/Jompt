# SPESIFIKASI REPLIKA — HarborVault

- URL situs: https://harborvault.example
- JENIS SITUS: Company profile / landing page informasional multi-halaman (sistem pembayaran Eropa — iDEAL menjadi HarborVault, Belanda)
- Tanggal observasi: 26 Nov 2026 (observasi live langsung oleh Agot; laporan inspeksi visual batch 3, bagian 15)
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet.
- Proyek: 2145 template, batch 3, situs #15

## 1. IDENTITAS

- Nama situs: HarborVault
- URL: https://harborvault.example (root redirect ke homepage Belanda /nl)
- Jenis situs: situs informasional multi-halaman untuk sistem pembayaran Eropa (iDEAL menjadi HarborVault), Belanda. Bukan toko online: TIDAK ADA harga, mata uang, toko, atau keranjang di mana pun di situs.
- Tanggal observasi: 26 Nov 2026
- Bahasa: Belanda (default, /nl) dan Inggris (gerbang /nl-en). Halaman consumer/merchant versi Inggris TIDAK dibuka selama observasi — jangan karang isinya.

## 2. PETA SITUS

Situs BANYAK HALAMAN (bukan satu halaman panjang). Halaman utama:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Gerbang (homepage Belanda) | /nl | Root redirect dari / |
| Gerbang Inggris | /nl-en | Switch bahasa "EN" di gerbang |
| Consumer | /nl/consument | Tombol "IK BEN EEN CONSUMENT" di gerbang |
| Entrepreneur | /nl/ondernemer | Tombol "IK BEN EEN ONDERNEMER" di gerbang |
| Consumer Inggris | /nl-en/consumer | Tautan "I'M A CONSUMER" di gerbang Inggris — hanya tautannya yang dikonfirmasi, halamannya TIDAK dibuka |
| Merchant Inggris | /nl-en/merchant | Tautan "I'M A MERCHANT" di gerbang Inggris — hanya tautannya yang dikonfirmasi, halamannya TIDAK dibuka |
| Syarat penggunaan (PDF) | NL-TC-Wero-Wallet-Website-2024.pdf di harborvault.example | Tautan "Gebruiksvoorwaarden van de website" di footer — TIDAK dibuka, isinya jangan dikarang |

- Title halaman consumer: "HarborVault - B2C"
- Title halaman entrepreneur: "HarborVault - B2B"
- Tidak ada halaman di balik login / paywall yang teramati.

## 3. PALET WARNA

Semua hex adalah PERKIRAAN VISUAL dari observasi, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Gradient pink-ke-kuning terang | pink terang ~#FFB6D5 → kuning terang ~#FFE98A (perkiraan visual) | Latar seluruh situs, frame pertama |
| Hitam | ~#000000 | Tipografi oversized, teks utama |
| Hijau terang (highlight) | ~#7CFC9A (perkiraan visual) | Highlight pilihan "IK BEN EEN CONSUMENT", badge melingkar "NU IN FASE 2" |
| Cyan terang (highlight) | ~#7FE7F5 (perkiraan visual) | Highlight pilihan "IK BEN EEN ONDERNEMER" |
| Putih | ~#FFFFFF | Modal cookie, pill nav, tombol pill |
| Merah / ungu | perkiraan visual, tidak tercatat hex-nya | Ilustrasi tangan besar di halaman entrepreneur |

## 4. TIPOGRAFI

- Font display: sans-serif grotesque tebal, huruf kapital semua untuk headline (teramati: "MAAK KENNIS MET HarborVault", "iDEAL WORDT HarborVault").
- Font isi: sans-serif, regular.
- Headline hero sangat besar (oversized), rata tengah di gerbang; di halaman consumer/entrepreneur headline besar rata kiri/tengah sesuai section (posisi persis section tengah TIDAK terverifikasi — lihat §12).
- Berat font: bold untuk headline, regular untuk isi. Berat persis tidak terverifikasi dari stylesheet — jangan dibuat extra-bold.
- Semua teks Belanda disalin verbatim, huruf besar/kecil dipertahankan.

## 5. LAYOUT UMUM

- Latar gradient pink-ke-kuning terang full-bleed di semua halaman.
- Gerbang: satu layar, konten terpusat vertikal dan horizontal; tidak ada scroll, tidak ada section di bawah fold.
- Halaman consumer/entrepreneur: halaman panjang yang di-scroll, dengan nav pill mengambang di bawah dan pill "FAQ" mengambang kiri bawah yang tetap terlihat saat scroll.
- Modal cookie menutupi tengah viewport di semua halaman dan tetap di tempat saat halaman di-scroll di belakangnya.
- Radius sudut: pill (membulat penuh) untuk tombol dan nav; detail radius lain tidak tercatat.
- Lebar maksimum container, padding sisi, dan jarak antar-section: tidak tercatat (layout tengah tertutup modal cookie — lihat §12).

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Gerbang (/nl) — satu layar

1. Logo "iDEAL | HarborVault" (tengah atas)
2. Headline "MAAK KENNIS MET HarborVault"
3. Dua pilihan besar: "IK BEN EEN CONSUMENT" (highlight hijau) dan "IK BEN EEN ONDERNEMER" (highlight cyan)
4. Switch bahasa "NL" / "EN" (kanan bawah)

Tidak ada menu nav, tidak ada section di bawah fold, tidak ada footer di gerbang.

### 6.2 Consumer (/nl/consument)

1. Hero: headline "iDEAL WORDT HarborVault", sub-line "Vertel me meer over HarborVault.", tombol pill "Scroll en ontdek wat dit betekent"; ilustrasi pesawat kertas
2. "WAT IS HarborVault?"
3. "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"
4. "WAT BETEKENT DIT VOOR JOU" (tiga langkah)
5. "IS HarborVault NET ZO BETROUWBAAR?"
6. "BLIJFT HET VOOR JOU EVEN GEMAKKELIJK?"
7. "DOEN ALLE NEDERLANDSE BANKEN MEE?" (13 bank)
8. "WANNEER GEBEURT WAT?"
9. FAQ — "Frequently Asked Questions" (13 pertanyaan)
10. Footer: "© 2026 EPI Company SE |" + tautan "Gebruiksvoorwaarden van de website" + tautan "BIJ ALLE NEDERLANDSE BANKEN BESCHIKBAAR"

Nav pill mengambang di bawah: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken", plus "NL" / "EN"; pill "FAQ" mengambang kiri bawah.

### 6.3 Entrepreneur (/nl/ondernemer)

1. Hero: headline "iDEAL WORDT HarborVault", sub-line "Maar wat is het eigenlijk?", badge melingkar hijau "NU IN FASE 2"; ilustrasi tangan merah/ungu besar
2. "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"
3. "WAT BETEKENT DIT VOOR ONDERNEMERS" ("FASE 1: HERKENBARE OVERGANG EN TECHNISCHE TRANSITIE", "FASE 2: DE UITROL VAN HarborVault")
4. Tiga heading reassurance: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR MIJN KLANTEN EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?"
5. Blok video/Q&A: "BENIEUWD NAAR DE OVERGANG VAN iDEAL NAAR HarborVault?", "Onze HarborVault Q&A-serie" (video player)
6. "KLAAR VOOR EEN MOOIE TOEKOMST" / "MAAR DAN WEL MET DE BACKING VAN ALLE GROTE SPELERS" (77 logo PSP/bank)
7. FAQ (13 pertanyaan)
8. Footnote: "*Wanneer iDEAL precies stopt, wordt bepaald in overleg met de markt."
9. Footer: "© 2026 EPI Company SE |" + tautan "Gebruiksvoorwaarden van de website"

Nav mengambang: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners".

### 6.4 Gerbang Inggris (/nl-en) — satu layar

1. Logo "iDEAL | HarborVault"
2. Headline "SAY HELLO TO HarborVault"
3. Tautan "I'M A CONSUMER" (/nl-en/consumer) dan "I'M A MERCHANT" (/nl-en/merchant)
4. Switch bahasa dengan "EN" terpilih

## 7. PER SECTION

### 7.1 Gerbang (/nl)

- Logo tengah atas: "iDEAL | HarborVault".
- Headline verbatim: "MAAK KENNIS MET HarborVault".
- Pilihan 1: "IK BEN EEN CONSUMENT" — highlight hijau — menaut ke /nl/consument.
- Pilihan 2: "IK BEN EEN ONDERNEMER" — highlight cyan — menaut ke /nl/ondernemer.
- Kanan bawah: switch bahasa "NL" / "EN".
- Tidak ada menu nav, tidak ada section di bawah fold, tidak ada footer, tidak ada harga/mata uang/toko/keranjang.

### 7.2 Consumer — hero

- Headline verbatim: "iDEAL WORDT HarborVault".
- Sub-line verbatim: "Vertel me meer over HarborVault."
- Tombol pill verbatim: "Scroll en ontdek wat dit betekent".
- Ilustrasi: pesawat kertas.
- TIDAK ADA elemen video di halaman ini.

### 7.3 Consumer — "WAT IS HarborVault?" dan "iDEAL WORDT HarborVault: DE EUROPESE MANIER VAN BETALEN"

- Judul section verbatim seperti di atas. Isi paragraf per section TIDAK tercatat verbatim dalam laporan inspeksi — hanya judul section yang terverifikasi. Isi paragraf tidak dikarang di spesifikasi ini; di replika, section ditampilkan dengan judulnya dan catatan jujur bahwa isi paragraf tidak tercatat.

### 7.4 Consumer — "WAT BETEKENT DIT VOOR JOU"

- Tiga langkah, verbatim:
  1. "1 BETAAL ZOALS JE GEWEND BENT"
  2. "2 KIES JE BANK"
  3. "3 BEVESTIG IN DE APP VAN JE BANK"

### 7.5 Consumer — reassurance dan bank

- Heading verbatim: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR JOU EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?".
- Section bank: 13 bank bernama. Contoh yang tercatat dalam laporan: "ABN AMRO", "ING", "Rabobank", "Revolut". Sembilan bank lainnya bernama di situs asli tetapi TIDAK tercatat namanya dalam laporan inspeksi — jangan karang namanya.
- Tautan footer: "BIJ ALLE NEDERLANDSE BANKEN BESCHIKBAAR".

### 7.6 Consumer — tanggal kunci dan FAQ

- Tanggal kunci, seperti tertulis di situs:
  - "op 26 oktober is de volgende fase van de migratie van iDEAL naar HarborVault gestart" (tidak ada tahun yang dinyatakan di kalimat itu — jangan tambahkan tahun).
  - iDEAL sepenuhnya dihentikan "eind 2027".
  - "Vanaf 1 januari 2028 is HarborVault's aankoopbescherming van kracht voor alle reguliere betalingen in Nederland."
- FAQ: 13 pertanyaan, heading "Frequently Asked Questions". Isi ke-13 pertanyaan TIDAK tercatat verbatim dalam laporan inspeksi — jangan karang pertanyaannya.

### 7.7 Entrepreneur — hero

- Headline verbatim (sama dengan consumer): "iDEAL WORDT HarborVault".
- Sub-line verbatim: "Maar wat is het eigenlijk?"
- Badge melingkar hijau verbatim: "NU IN FASE 2".
- Ilustrasi: tangan merah/ungu besar.

### 7.8 Entrepreneur — "WAT BETEKENT DIT VOOR ONDERNEMERS"

- Sub-heading verbatim: "FASE 1: HERKENBARE OVERGANG EN TECHNISCHE TRANSITIE" dan "FASE 2: DE UITROL VAN HarborVault".
- Heading reassurance verbatim: "IS HarborVault NET ZO BETROUWBAAR?", "BLIJFT HET VOOR MIJN KLANTEN EVEN GEMAKKELIJK?", "DOEN ALLE NEDERLANDSE BANKEN MEE?".

### 7.9 Entrepreneur — blok video/Q&A

- Heading verbatim: "BENIEUWD NAAR DE OVERGANG VAN iDEAL NAAR HarborVault?"
- Sub-heading verbatim: "Onze HarborVault Q&A-serie".
- Video player dengan kontrol: "Play", slider "Seek" di 0, "00:00", "Mute".
- Thumbnail yang bisa diklik: "Q&A", "Aankoopbescherming", "Transactiekosten".
- TIDAK autoplay di sesi observasi. Elemen video melaporkan "Unable to play media." (disabled). TIDAK ADA durasi yang ditampilkan — autoplay, durasi, dan playback TIDAK bisa diverifikasi. Di replika, player ditampilkan dalam keadaan "Unable to play media." dengan catatan jujur; jangan karang durasi atau isi video.

### 7.10 Entrepreneur — PSP/bank dan tanggal

- Heading verbatim: "KLAAR VOOR EEN MOOIE TOEKOMST" / "MAAR DAN WEL MET DE BACKING VAN ALLE GROTE SPELERS".
- 77 logo PSP/bank bernama. Contoh yang tercatat dalam laporan: "Adyen", "Mollie", "Stripe", "Worldline". Logo lainnya bernama di situs asli tetapi TIDAK tercatat namanya dalam laporan inspeksi — jangan karang namanya.
- FAQ: 13 pertanyaan (isi pertanyaan TIDAK tercatat verbatim — jangan karang).
- Footnote verbatim: "*Wanneer iDEAL precies stopt, wordt bepaald in overleg met de markt."
- Tanggal pembayaran baru, seperti tertulis: subscription dan pembayaran bergantung event direncanakan "voor 1 april 2027".

### 7.11 Footer (hanya di halaman consumer/merchant)

- Baris verbatim: "© 2026 EPI Company SE |" plus tautan "Gebruiksvoorwaarden van de website" (PDF NL-TC-Wero-Wallet-Website-2024.pdf — TIDAK dibuka, jangan karang isinya).

### 7.12 Gerbang Inggris (/nl-en)

- Headline verbatim: "SAY HELLO TO HarborVault".
- Tautan verbatim: "I'M A CONSUMER" (/nl-en/consumer) dan "I'M A MERCHANT" (/nl-en/merchant).
- "EN" terpilih di switch bahasa.
- Halaman consumer/merchant versi Inggris TIDAK dibuka — isinya jangan dikarang.

## 8. KOMPONEN & INTERAKSI

- Gerbang: dua pilihan besar sebagai tautan navigasi ke halaman consumer/entrepreneur; switch bahasa "NL"/"EN" (kanan bawah).
- Nav pill mengambang di bawah (consumer: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken" + "NL"/"EN"; entrepreneur: "Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners") — tetap terlihat saat scroll.
- Pill "FAQ" mengambang kiri bawah — tetap terlihat saat scroll; membukan FAQ sebagai accordion/panel on-page ("Sluit FAQ" / "Sluiten"), bukan halaman terpisah.
- FAQ: accordion/panel on-page. Isi pertanyaan tidak tercatat; model buka/tutup per item tidak teramati animasinya.
- Video player entrepreneur: kontrol "Play", slider "Seek" di 0, "00:00", "Mute"; thumbnail "Q&A", "Aankoopbescherming", "Transactiekosten" bisa diklik; state teramati "Unable to play media." (disabled), tidak autoplay.
- Modal cookie (lihat di bawah) — muncul di SETIAP halaman.
- Tombol bundar berwajah smiley kanan bawah di halaman consumer/merchant: terlihat, tetapi TUJUANNYA TIDAK terverifikasi (tidak ada label accessible yang ditampilkan) — jangan karang fungsinya.
- Tidak ada scroll-reveal, carousel, atau timing hover yang bisa diukur di sesi ini.

### Modal cookie (Cookiebot by Usercentrics) — di setiap halaman

- Judul modal: "Cookiebot by Usercentrics".
- Tab: "Consent" / "Details" / "About".
- Heading: "This website uses cookies".
- Teks berawalan: "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic."
- Toggle: "Necessary" (checked, disabled), "Preferences", "Statistics", "Marketing".
- Tombol: "Deny", "Allow selection", "Allow all".
- TIDAK ADA tombol close (X).
- Modal tetap di tengah viewport; halaman scroll di belakang modal yang tetap.
- State on/off switch cookie Preferences/Statistics/Marketing TIDAK terverifikasi (hanya Necessary yang terlihat checked dan disabled).
- TIDAK ADA pop-up, modal, atau form lain yang teramati.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Paint awal: latar gradient pink-ke-kuning + logo "iDEAL \| HarborVault" | Load halaman | Frame pertama hanya gradient dan logo, lalu halaman dan modal cookie muncul | tidak tercatat | V |
| 2 | Modal cookie muncul di setiap halaman | Load halaman | Modal "Cookiebot by Usercentrics" muncul menutupi tengah viewport | tidak tercatat | V |
| 3 | Halaman scroll di belakang modal cookie yang tetap | Scroll | Konten halaman bergeser di belakang modal yang tidak ikut bergerak | tidak tercatat | V |
| 4 | Nav pill bawah tetap terlihat saat scroll | Scroll | Nav pill mengambang tetap di bawah viewport selama scroll | tidak tercatat | V |
| 5 | Pill "FAQ" mengambang kiri bawah tetap terlihat saat scroll | Scroll | Pill "FAQ" tetap di kiri bawah viewport selama scroll | tidak tercatat | V |
| 6 | Scroll-reveal section | Scroll, saat masuk viewport | Tidak ada scroll-reveal yang bisa diukur di sesi ini | tidak tercatat | B |
| 7 | Carousel | Otomatis / klik | Tidak ada carousel yang bisa diukur di sesi ini | tidak tercatat | B |
| 8 | Timing hover (semua elemen) | Hover | Tidak dites / tidak bisa diukur selama observasi | tidak tercatat | B |
| 9 | Transisi gerbang ke halaman consumer/entrepreneur | Klik pilihan gerbang | Navigasi terjadi; animasi transisinya tidak teramati | tidak tercatat | B |
| 10 | FAQ accordion buka/tutup | Klik pill "FAQ" / pertanyaan | Panel on-page terbuka ("Sluit FAQ" / "Sluiten"); animasi buka/tutup tidak teramati | tidak tercatat | B |
| 11 | Pemutaran video entrepreneur | Klik "Play" | Player melaporkan "Unable to play media." (disabled); autoplay, durasi, dan playback tidak bisa diverifikasi | tidak tercatat | B |
| 12 | Switch bahasa NL/EN | Klik "NL" / "EN" | Hanya gerbang Inggris yang dicek; perilaku di halaman consumer/merchant tidak teramati | tidak tercatat | B |
| 13 | Tombol bundar berwajah smiley kanan bawah | Klik | Tombol terlihat; tujuannya tidak terverifikasi (tidak ada label accessible) | tidak tercatat | B |
| 14 | Loader | Load halaman | Tidak ada loader yang teramati di load pertama maupun di kedua reload | tidak tercatat | X |
| 15 | Video di halaman consumer | — | Tidak ada elemen video di halaman consumer | tidak tercatat | X |
| 16 | Autoplay video entrepreneur | Load halaman | Tidak autoplay di sesi observasi | tidak tercatat | X |
| 17 | Pop-up / modal / form lain selain cookie | — | Tidak ada pop-up, modal, atau form lain yang teramati | tidak tercatat | X |
| 18 | Tombol close (X) modal cookie | — | Tidak ada tombol close (X) yang terlihat di modal cookie | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 13 gerakan.

## 9. ALUR

- Alur gerbang: pilih "IK BEN EEN CONSUMENT" → /nl/consument; pilih "IK BEN EEN ONDERNEMER" → /nl/ondernemer; switch "EN" → gerbang Inggris /nl-en.
- Alur consumer: klik tombol pill "Scroll en ontdek wat dit betekent" → scroll ke section di bawah; klik pill nav bawah → lompat ke section terkait ("Wat is het?", "Wanneer?", "Veelgestelde vragen", "Banken"); klik pill "FAQ" → panel FAQ on-page terbuka.
- Alur entrepreneur: sama via nav pill ("Wat is het?", "Wanneer?", "Veelgestelde vragen", "Jouw PSP Partners"); klik thumbnail video ("Q&A", "Aankoopbescherming", "Transactiekosten") → memilih video (playback tidak terverifikasi).
- Alur cookie: klik "Deny" / "Allow selection" / "Allow all" di modal; tidak ada tombol close.
- Tidak ada form, keranjang, checkout, atau alur pembelian di situs ini.

## 10. RESPONSIF

- Hanya ukuran layar desktop yang teramati (sesi observasi live). Perilaku tablet dan mobile BELUM terverifikasi — jangan ditebak.
- Gerbang adalah satu layar tanpa scroll di desktop; perilaku di layar kecil tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ADA loader (load pertama + 2 reload).
- TIDAK ADA harga, mata uang, toko, atau keranjang di mana pun di situs.
- TIDAK ADA menu nav di gerbang; TIDAK ADA section di bawah fold di gerbang; TIDAK ADA footer di gerbang.
- TIDAK ADA elemen video di halaman consumer.
- TIDAK ADA tombol close (X) di modal cookie.
- TIDAK ADA pop-up, modal, atau form lain selain modal cookie.
- TIDAK ADA newsletter, TIDAK ADA form kontak yang teramati.
- TIDAK ADA tombol Add to Cart / Buy (bukan toko).

## 12. YANG BELUM PASTI

- Layout visual persis section tengah halaman consumer/merchant HANYA terverifikasi dari teks/DOM, bukan dari penglihatan — karena modal cookie yang tidak ditutup menutupi tengah viewport di semua halaman selama observasi. Posisi persis, lebar container, padding, jarak antar-section, dan penempatan ilustrasi di section tengah TIDAK terverifikasi secara visual.
- Apakah video entrepreneur bisa diputar dan berapa durasinya — TIDAK terverifikasi (player melaporkan "Unable to play media.").
- Durasi atau persen loader apa pun — tidak ada loader yang terlihat; durasi paint awal tidak tercatat.
- Isi PDF terms (NL-TC-Wero-Wallet-Website-2024.pdf) — tidak dibuka.
- Halaman consumer/merchant versi Inggris — hanya tautannya yang dikonfirmasi.
- Tujuan tombol bundar berwajah smiley kanan bawah di halaman consumer/merchant — tidak ada label accessible.
- State on/off switch cookie Preferences/Statistics/Marketing — hanya Necessary yang terlihat checked dan disabled.
- Isi paragraf tiap section (selain judul dan teks verbatim yang dicatat di §7), isi ke-13 pertanyaan FAQ di tiap halaman, nama 9 bank lain di section bank, dan nama 73 logo PSP/bank lain — TIDAK tercatat verbatim dalam laporan inspeksi; semuanya tidak dikarang di spesifikasi ini.
- Semua durasi animasi: tidak tercatat, kecuali yang disebut eksplisit di atas (tidak ada).
- Perilaku tablet/mobile: belum terverifikasi.
