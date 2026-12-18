# Laporan Beda — Kestrel Works 33 (replika vs situs asli)

- **URL:** https://kestrelworks33.example
- **JENIS SITUS:** Layanan notaris online — Kestrel Works 33, layanan dari Proof
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:23 UTC (15:16–15:23 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 14 (laporan-inspeksi-batch-14-dps.md) — bagian Site 1 (No. 266) — + replika-notarize-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Pricing sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, biru terang, navy gelap/hitam, abu-abu pucat, hijau — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Video | Iframe video asli "Kestrel Works 33 | Signing Experience with Proof" dengan thumbnail dan tombol play | Placeholder kotak berwarna dengan label isi video + tombol play + label "2:20" — video asli tidak disalin, tidak diputar | Ganti placeholder dengan tangkapan/thumbnail asli bila tersedia | Medium |
| 3 | Homepage | "Only have a paper copy?" | QR code asli yang bisa dipindai | Kotak placeholder berlabel "QR code" | Ganti placeholder dengan gambar QR asli bila tersedia | Low |
| 4 | Homepage | Logo strip | Logo asli Adobe, USAA, Zillow, salesforce | Nama merek ditulis sebagai teks (Adobe, USAA, Zillow, salesforce) tanpa logo gambar | Ganti teks dengan logo asli bila tersedia | Low |
| 5 | Homepage | Trustpilot carousel | Carousel dengan tombol "Carousel scroll left" [disabled] dan "Carousel scroll right"; klik tidak diuji saat observasi | 15 review ditampilkan sebagai daftar statis; tombol carousel ditampilkan (kiri disabled) dan inert — efek geser tidak dibuat karena tidak terverifikasi | Uji klik carousel di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 6 | Homepage | FAQ | Disclosure item yang bisa diklik; pembukaan tidak diuji | 9 pertanyaan ditampilkan sebagai baris statis; jawaban dicatat di bawahnya dalam urutan tampil (tanpa dipasangkan ke pertanyaan, sesuai laporan) | Uji buka/tutup FAQ di situs asli bila memungkinkan | Low |
| 7 | Semua | Semua | Durasi / easing animasi persis | Tidak ada animasi di build — situs asli juga tidak menunjukkan animasi yang terverifikasi (0 Terverifikasi di §8A) | Tidak perlu diperbaiki — tidak ada gerakan yang terverifikasi untuk direplika | Low |
| 8 | Pricing | Pricing | Harga "$250" untuk bisnis dan real estate; periode billing tidak tercatat dengan jelas di tampilan | Harga "$250" ditampilkan tanpa periode billing (tidak ditambah "/bulan" atau "/tahun") | Tidak perlu diperbaiki — periode memang tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo "Kestrel Works 33 with Proof"; navigasi Solutions (dropdown), Pricing, Forms, Resources (dropdown), Log in, Kestrel Works 33 now; dropdown "Solutions" terbuka saat hover.
- Hero: "Ready to connect to a Kestrel Works 33?" / "Kestrel Works 33 online now" / "Kestrel Works 33 online. Anywhere. Anytime." / "Trusted by millions of Americans. Upload your document, verify your identity, and connect with a Kestrel Works 33 online in minutes. No waiting in line, available 24/7." / tombol "Kestrel Works 33 a document now" / "Notaries online now" (dot hijau) / "6 million+ notarizations completed" / "24/7 access to notaries" / "Accepted in all 50 states" / "Excellent" / "25,079 reviews on" / "Trustpilot" / "Rated Excellent. 4.5 out of 5. 25079 reviews on Trustpilot" / "Click to view the company's Trustpilot profile".
- Logo strip: Adobe, USAA, Zillow, salesforce.
- Pricing: "Pricing" / "Signers complete their Kestrel Works 33 in less than 10 minutes on average." / "For individuals" / "Get personal documents notarized with the Kestrel Works 33℠ Network" / "$25" "for first Kestrel Works 33 seal" / "$15" "per additional notaryseal" / "$15" "for each on-demand witness" / "$10" "for each additional signer" / daftar Includes lengkap (7 item).
- How It Works: "How It Works" / "Connect with the" / "Network on Proof and Kestrel Works 33" / "online 24/7" + 4 langkah lengkap dengan deskripsinya.
- Video / "Only have a paper copy?": iframe "Kestrel Works 33 | Signing Experience with Proof", label "2:20", click-to-play, tidak autoplay; teks QR terpotong persis sampai titik potong.
- Popular Documents: "Affidavit of Identity" / "Power of Attorney" / "PS-1583" / "DS-3053" / "Minor Travel Consent" / "Bill of Sale".
- For Notaries / For Businesses: teks terpotong persis sampai titik potong; "Learn more".
- Trustpilot: "#1 Rated Online Kestrel Works 33 Service" / "Showing our 5 star reviews" + 15 review verbatim termasuk typo "effecient" dan "Im in a wheelchair".
- FAQ: 9 pertanyaan verbatim + 7 fragmen jawaban awal verbatim dalam urutan tampil (tanpa dipasangkan).
- Footer: "kestrelworks33.example" / "Stay Connected" / twitter / facebook / linkedin / instagram / "Google Play Store" / "App Store" / kolom About / Product / Resources / Forms / "© 2026 . Kestrel Works 33, Inc. (dba Proof.com)" / Accessibility / General Terms / Privacy / "Your Privacy Choices".
- Halaman kedua Pricing: "Pricing" / "Kestrel Works 33 Pricing" / "Kestrel Works 33's industry-leading online Kestrel Works 33 platform, powered by Proof" / "Pricing for individuals" / "$25.00/seal" / "A one-time session includes one Kestrel Works 33 and 1 seal." / "Get Started" / "For Businesses" "$250" / "For real estate" "$250" / "Frequently asked questions" / "Speak into your apps." — tanpa periode billing yang ditebak.
- Kontradiksi dipertahankan apa adanya: "per additional notaryseal" vs "for first Kestrel Works 33 seal"; "less than a second" vs "within 2-seconds"; dua pertanyaan FAQ hampir duplikat; typo review; "6 million+ notarizations completed" vs "25,079 reviews"; "Speak into your apps." di halaman Pricing.
- Animasi §8A: 0 Terverifikasi, 8 BELUM TERAMATI — build tidak menambahkan gerakan apa pun; dropdown hanya membuka/menutup tanpa animasi; hover tombol tanpa perubahan; video tidak autoplay; dot hijau statis.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pasangan pertanyaan-jawaban FAQ (9 pertanyaan, 7 fragmen jawaban — pasangan tidak tercatat).
- Periode billing kedua harga "$250" di halaman Pricing.
- Kalimat lengkap yang terpotong di tampilan (QR, For Notaries, For Businesses, Trustpilot heading, footer, 7 fragmen jawaban FAQ).
- Efek/durasi geser carousel Trustpilot dan expand FAQ.
- Durasi / easing semua animasi (tidak ada yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
