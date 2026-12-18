# Spesifikasi Replika 1:1 — Solstice Works (solsticeworks.example)

- **Nomor gabungan:** 213 (DPS #13, Awwwards)
- **URL:** https://solsticeworks.example
- **Judul tab:** "Solstice Works | Exceptional Real Estate Investments in Cyprus, Montenegro & Georgia"
- **Sumber:** laporan inspeksi batch 03 DPS, observasi live browser Env 1, 27 Nov 2026, 07:50–08:09 Makkah, viewport desktop 1919×998. Homepage dimuat 2× (load awal + reload).
- **Status:** hidup, dapat diobservasi penuh (homepage + halaman kedua).

## 1. Identitas situs

Solstice Works adalah agensi pemasaran properti global yang bermitra dengan pengembang untuk investasi real estat di Cyprus, Montenegro, dan Georgia. Visi yang dinyatakan: "Elevating real estate — Elevating life."

## 2. Struktur homepage (atas ke bawah)

### 2.1 Header
- Logo: "RELEVATE" (huruf besar dengan anak panah pada R).
- Navigasi: "About", "Contact", "Our Selection" (dengan ikon grid), butang menu hamburger.

### 2.2 Hero
- "Elevating Life" (sangat besar, putih, melebihi lebar skrin).
- "(Scroll)"
- "Exceptional real estate investments in Cyprus, Montenegro and Georgia"
- "Explore Selection"
- "Learn More"
- Imej hero: wanita berkaca mata hitam di balkoni batu melihat laut/pantai Montenegro.

### 2.3 Our Selection
- "Our Selection"
- "Discover exceptional homes in some of the Mediterranean's most sought-after locations."
- "Find Your Place"
- Kad-kad:
  - "By The Sea" / "Coastal, Marina & Seafront property"
  - "On The Green" / "Golf, Nature & Countryside property"
  - "In The City" / "Urban, Cultural & Lifestyle property"

### 2.4 About (bagian)
- "Elevating Real Estate"
- "Elevating Life"
- "We partner with the region's most trusted developers to bring you homes that combine beauty, comfort and long-term value."
- "(About Us)"
- "About Solstice Works"
- "Solstice Works is a global real estate marketing agency, partnering with top-tier developers who share an innovative approach, commitment to excellence, and the vision of ‘Elevating real estate — Elevating life.’" (teks ini juga di halaman About).

### 2.5 What Sets Us Apart
- "What Sets Us Apart"
- "(01) Strategic Location" / "Highly sought-after locations where limited supply and sustained demand create long-term appreciation and above-average returns."
- "(02) Added Value" / "A distinctive concept, world-class amenities, and premium services that enhance the living experience and drive stronger demand, occupancy, and long-term value."
- "(03) Masterplan Development" / "‘The next best thing’ — a fully planned communities that integrate residential living, lifestyle amenities, and infrastructure and has the biggest potential for accelerating growth and demand."
- "(04) Exceptional Management" / "Professional property management that ensures the highest standards of maintenance, supporting exceptional guest experiences and consistently high ratings on leading travel platforms."

### 2.6 Proses
- "(The process)"
- "We connect investors with trusted developers, provide them with early access to exceptional opportunities, and guide them through every step of the purchasing process to secure the right deal with confidence."
- "Building wealth through better living."
- "Elevate your life"
- "Next category: By The Sea"

## 3. Warna (kata-kata saja, tanpa kode warna)

Biru laut gelap untuk preloader, biru langit cerah dan biru laut untuk foto, putih terang untuk teks hero, krem/pasir untuk batu balkoni, hijau zaitun pada pokok. Tidak ada kode warna hex yang dipublikasikan; semua warna dideskripsikan dengan kata-kata.

## 4. Tipografi (kata-kata saja, tanpa nama font)

Tajuk sans-serif sangat besar, tebal, huruf besar/kecil campuran, sangat lebar ("Elevating Life", "About Us"); teks badan sans-serif ringan; label kecil huruf besar dengan jarak lebar. Tidak ada nama font yang dicatat.

## 5. Loading

- Muat 1: latar biru gelap dengan imej kolam infiniti di tengah, angka peratusan di bawah — "27" kelihatan, dengan imej kecil hijau di tengah imej. Kemudian hero muncul.
- Muat 2 (reload): preloader sama, angka "26" / "25" kelihatan berguling di bawah (digit berputar), imej kolam di tengah. Kemudian hero muncul.
- Tiada teks "Loading" bertulis; hanya angka peratusan.

## 6. Interaksi

- Hover kad kategori ("By The Sea", "On The Green", "In The City") membesar imejnya.
- Butang "Explore Selection" — tidak ada perubahan teramati saat hover.
- Klik "About" di nav semasa scroll bertindih ditolak (covered) oleh kad yang sedang aktif — perlu navigasi terus ke /about. Ini dicatat sebagai tingkah laku, bukan kegagalan tapak sepenuhnya.

## 7. Halaman kedua — About

- Judul tab: "About | Solstice Works". URL: https://solsticeworks.example
- Navigasi: "About", "Contact", "RELEVATE", "Our Selection".
- "(Scroll)"
- "(About Us)"
- "About Solstice Works"
- "About Us" (tajuk gergasi putih di atas foto balkoni).
- "Solstice Works is a global real estate marketing agency, partnering with top-tier developers who share an innovative approach, commitment to excellence, and the vision of ‘Elevating real estate — Elevating life.’"
- "Play video"
- "‘We find the world's most distinctive projects for investment and wellbeing.’"
- "(Philosophy)"
- "Our portfolio is selected by prime locations, exceptional living experiences, world-class amenities, strong year-round demand, and long-term capital appreciation potential."
- "(01) Strategic Location", "(02) Added Value", "(03) Masterplan Development", "(04) Exceptional Management" (teks sama seperti homepage, lihat §2.5).
- "(The process)"
- "We connect investors with trusted developers, provide them with early access to exceptional opportunities, and guide them through every step of the purchasing process to secure the right deal with confidence."
- "Building wealth through better living."
- "Elevate your life"
- "Next category: By The Sea"
- "By The Sea" / "Coastal, Marina & Seafront property".

## 8. Animasi

Animasi yang teramati: angka preloader berguling/berputar; imej hero membesar/mengisi layar saat load; stacked cards — tiap bagian mengecil dan naik saat bagian berikutnya masuk, hero mengecil menjadi kartu putih kecil, teks dan imej di dalam kartu bergerak perlahan (parallax); marquee/teks berulang bergerak saat scroll; gambar kartu kategori membesar saat hover. Semua durasi tidak tercatat dari pengamatan visual — kecuali hover kartu kategori (baris §8A 5), yang terukur 0.8s cubic-bezier(.18,.13,0,.99) dari CSS situs (inspeksi terminal 27 Nov 2026).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Angka preloader berguling/berputar di bawah imej tengah ("27" → "26" → "25") | Load — preloader | Terverifikasi | tidak tercatat |
| 2 | Imej hero membesar/mengisi layar saat load; teks "Elevating Life" muncul besar dan terpotong di tepi kiri/kanan | Load — hero | Terverifikasi | tidak tercatat |
| 3 | Stacked cards: tiap bagian mengecil dan naik ke atas saat bagian berikutnya masuk; hero mengecil menjadi kartu putih kecil di bawah; teks dan imej di dalam kartu bergerak perlahan (parallax) | Scroll — seluruh homepage | Terverifikasi | tidak tercatat |
| 4 | Marquee/teks berulang "Elevating Life" dan nama kategori bergerak saat scroll | Scroll — marquee | Terverifikasi | tidak tercatat |
| 5 | Gambar kartu kategori ("By The Sea", "On The Green", "In The City") membesar saat hover | Hover — kartu kategori | Terverifikasi | 0.8s cubic-bezier(.18,.13,0,.99) (filter + scale 1.045 saat hover, dari CSS) |
| 6 | Klik "About" di nav saat scroll bertindih — tertutup kartu yang sedang aktif, navigasi hanya lewat URL /about | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Hover tombol "Explore Selection" — tidak ada perubahan teramati | Hover — hero | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. Responsive

Tidak diverifikasi — hanya satu ukuran desktop (1919×998) yang diobservasi.

## 10. Kontradiksi internal (dicatat apa adanya, tidak didamaikan)

- Tajuk tab homepage menyebut "Cyprus, Montenegro & Georgia", tetapi kandungan homepage/About yang kelihatan hanya menonjolkan Cyprus/Montenegro dan kategori "By The Sea / On The Green / In The City" — Georgia tidak muncul dalam teks bahagian yang diperhatikan.
- Teks Masterplan: "‘The next best thing’ — a fully planned communities…" — tatabahasa bercampur (a + communities jamak).
- Hero menyatakan "Exceptional real estate investments in Cyprus, Montenegro and Georgia" manakala About menyatakan agensi "global" — skop "global" vs tiga negara yang disenaraikan.
- Tahun footer "© 2026 Solstice Works" vs kandungan yang masih merujuk 2026 sebagai tahun semasa — tiada kontradiksi tarikh lain yang ketara.

## 11. Batasan observasi

- Tidak ada borang diisi, tidak ada log masuk, tidak ada pembelian, dan tidak ada butang Accept/Allow cookie diklik.
- Tiada angka milisaat ditemui dalam pemerhatian visual.
- Inspeksi terminal 27 Nov 2026 menemukan satu durasi dari CSS situs: hover kartu kategori 0.8s cubic-bezier(.18,.13,0,.99) (baris §8A 5).

## 12. Catatan — teks struktur halaman / belum teramati

- Footer (hanya dari teks halaman, penempatan tidak terverifikasi di layar): "Solstice Works" / "About" / "Contact" / "Our Selection" / "By The Sea" / "On The Green" / "In The City" / "Instagram" / "LinkedIn" / "Privacy Policy" / "Terms & Conditions" / "© 2026 Solstice Works" (tiada alamat e-mel yang kelihatan dalam teks yang diekstrak). Footer ini TIDAK masuk build.
- Tombol "Play video" di halaman About: perilaku video tidak diuji saat observasi — tidak masuk sebagai animasi.
