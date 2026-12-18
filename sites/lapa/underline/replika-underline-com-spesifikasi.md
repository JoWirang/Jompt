# Spesifikasi Replika 1:1 — Kestrel Works 63

- **URL:** https://kestrelworks63.example
- **JENIS SITUS:** Situs penyedia internet fiber (layanan konsumen + bisnis)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 180 Lapa (laporan-inspeksi-batch-180-dps.md) — bagian No. 1098 — + terminal-inspeksi-batch-180.md (bagian 1098)
- **Status observasi:** Teramati penuh (homepage + halaman kedua Homes)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Kestrel Works 63
- URL: https://kestrelworks63.example
- Jenis situs: Situs penyedia internet fiber (layanan konsumen + bisnis)
- Tanggal observasi: 29 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Halaman utama: homepage (https://kestrelworks63.example)
- Halaman kedua yang dibuka: Homes (https://kestrelworks63.example)
- Tautan lain (mis. "LOGIN", "GET CONNECTED", "Read more →", "Explore service options for:" pill BUSINESS / MDUS / ENTERPRISE / GOV & ED, link footer "Contact" / "FAQ" / "Policies" / "Careers" / "Business Solutions" / "Learn"): tujuan BELUM TERAMATI (tidak diklik).
- Jumlah halaman situs secara keseluruhan: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Header dan footer berwarna teal gelap; hero berupa gradien teal ke hijau dengan heading serif besar berwarna putih dan hijau terang.
- Label kecil berwarna hitam huruf kapital; section krem dan pucat; aksen hijau limau dan oranye; kartu dan pill membulat; label award miring berwarna krem; halaman Homes bergradien ungu dengan banner promo hijau limau.
- Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI

(described, no font names published)

- Heading hero serif besar berwarna putih dan hijau terang; heading section huruf kapital tebal; label kecil huruf kapital hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header: bar atas teal gelap — logo "Kestrel Works 63" + "Who we serve ⌄" + "LOGIN" + "GET CONNECTED" (header sticky).
- Hero: foto skyline kota dengan lencana shield emas "BEST IN BUSINESS 2026" + label miring "VOTED BEST HIGH SPEED INTERNET SERVICE PROVIDER" + heading "Better," (putih) / "by choice." (hijau terang) + "FIBER INFRASTRUCTURE THAT DELIVERS CONNECTIVITY ON YOUR TERMS." + tiga poin + "Choose the solution that's right for you" + "Simple shopping—compare and select in minutes" + "Explore service options for:" + pill "HOMES" "BUSINESS" "MDUS" "ENTERPRISE" "GOV & ED".
- Section layanan: "ALL THE SERVICES YOU NEED ON ONE MODERN FIBER NETWORK." + enam kartu layanan + pill layanan lagi.
- Section audiens: "Kestrel Works 63 is a better" / "place to start." + "Kestrel Works 63 NETWORKS ARE DESIGNED TO SERVE EVERY COMMUNITY CONNECTIVITY NEED." + lima kartu audiens.
- Section "Above and beyond": "give it a go!" + teks van + "JUST THE FACTS, NO FINE PRINT, NO CATCH." + empat poin + "GET CONNECTED" + "See what's available instantly." + "No commitment required."
- Kartu award: shield emas "BEST IN BUSINESS 2026" + "Kestrel Works 63 Wins Gold for Best High Speed Internet Service Provider, Chosen By Community Vote." + "Read more →" — celah putih besar sebelum kartu award (lihat §11).
- Footer: "Kestrel Works 63" + kolom "WHO WE SERVE" / "RESOURCES" / "ABOUT" + "© 2026 Kestrel Works 63 Infrastructure. All rights reserved."
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur dari observasi visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://kestrelworks63.example)
1. Header — logo "Kestrel Works 63" + "Who we serve ⌄" + "LOGIN" + "GET CONNECTED"
2. Hero — skyline + lencana "BEST IN BUSINESS 2026" + label "VOTED BEST HIGH SPEED INTERNET SERVICE PROVIDER" + "Better," / "by choice." + poin + pill layanan
3. Layanan — "ALL THE SERVICES YOU NEED ON ONE MODERN FIBER NETWORK." + enam kartu + pill layanan
4. Audiens — "Kestrel Works 63 is a better" / "place to start." + lima kartu audiens
5. "Above and beyond" — "give it a go!" + van + "JUST THE FACTS, NO FINE PRINT, NO CATCH." + poin + "GET CONNECTED"
6. Celah putih besar
7. Kartu award — "Kestrel Works 63 Wins Gold for Best High Speed Internet Service Provider, Chosen By Community Vote." + "Read more →"
8. Footer

### Halaman kedua — Homes (https://kestrelworks63.example)
1. Header — sama seperti homepage
2. Banner promo hijau limau — "GET AHEAD OF THE HOLIDAYS! SIGN UP BY NOV 30TH AND GET:" + "2 months" "FREE INTERNET" "& 5-YEAR PRICE LOCK!" + "6 months" "FREE MANAGED WIFI"
3. "Nobody loved their home internet." / "Until now." (digarisbawahi)
4. "INTERNET, PHONE, AND TV ON YOUR TERMS." + empat poin
5. "Add TV, phone, and managed wifi on your terms"
6. Kartu cek alamat — "CHECK YOUR ADDRESS TO GET STARTED:" + form (tidak diisi) + tombol submit di bawah lipatan kartu (lihat §11)

## 7. PER SECTION

### 7.1 Header (homepage + halaman Homes)
- "Kestrel Works 63" / "Who we serve ⌄" "LOGIN" "GET CONNECTED".
- Logo di kiri atas TIDAK ter-render di load 1 (ruang kosong) — muncul di load 2; build memakai state settle (logo ter-render) — lihat §11.
- Header sticky — hadir di setiap screenshot saat scroll.

### 7.2 Hero (homepage)
- Load 1: logo tidak ter-render; foto skyline tidak ter-render (band polos teal pucat); label "VOTED BEST HIGH SPEED INTERNET SERVICE PROVIDER" (sedikit miring) / "Better," (putih) / "by choice." (hijau terang) / "FIBER INFRASTRUCTURE THAT DELIVERS CONNECTIVITY ON YOUR TERMS." / "Locally run, locally supported" / "100% modern fiber network" / "Choose the solution that's right for you" / "Simple shopping—compare and select in minutes" / "Explore service options for:" "HOMES" "BUSINESS" "MDUS" "ENTERPRISE" "GOV & ED".
- Load 2: logo "Kestrel Works 63" ter-render; foto skyline kota dengan lencana shield emas "BEST IN BUSINESS 2026" dan label "VOTED BEST HIGH SPEED INTERNET SERVICE PROVIDER" yang sama; teks hero sama seperti load 1.
- Heading "Better internet." / "Better everything." di antara hero dan section layanan TIDAK tertangkap di screenshot yang dikirim — TIDAK dikutip (lihat §11).

### 7.3 Layanan (homepage)
- "ALL THE SERVICES YOU NEED ON ONE MODERN FIBER NETWORK." / "Internet" "Ultra-fast and symmetrical speeds—for seamless streaming, gaming, and working from home." / "Phone" "Crystal clear home and business phone—on the same fast fiber network with one simple bill." / "TV" "Build the channel lineup you actually want. Flexible packages, no filler." / "Managed WiFi" "Whole-space coverage with parental controls, guest access, and device management at your fingertips." / "Cybersecurity" "EndPoint threat detection, monitoring, and mitigation to protect users, devices, and business systems." / "Business Connectivity" "Dedicated, symmetrical bandwidth and tailored SLAs built for business-critical operations." / "Explore service options for:" "HOMES" "BUSINESS" "MDUS" "ENTERPRISE" "GOV & ED".

### 7.4 Audiens (homepage)
- "connectivity" (baris pertama terpotong di atas) / "Kestrel Works 63 is a better" / "place to start." / "Kestrel Works 63 NETWORKS ARE DESIGNED TO SERVE EVERY COMMUNITY CONNECTIVITY NEED." / "Switch for speeds up to 10G, no contracts, and support from people who live where you are." (label tab-nya terpotong di atas) / "For your Business" "Fast, reliable fiber internet, with multiple providers competing for your business." / "MDUs" "Real choice and superior service for your residents—on a modern fiber network that supports long-term property value." / "Enterprise Services" "Tailored solutions, not excuses—connectivity designed for your organization, backed by a dedicated local team." / "Government & Schools" "Reliable, secure connectivity built to serve your whole community and supported by a local team." / "Above and beyond," (terpotong di bawah).

### 7.5 "Above and beyond" + award (homepage)
- "give it a go!" (ekor heading; baris pertama terpotong) / teks van "Multi-gig fiber internet has landed." "Kestrel Works 63" "m/co" (sebagian tersembunyi) / "JUST THE FACTS, NO FINE PRINT, NO CATCH." / "Local support from a team that cares" / "100% fiber network—no cable, no shortcuts" / "No data caps" / "1 bill—every service, every provider" / "GET CONNECTED" / "See what's available instantly." / "No commitment required." / shield emas "BEST IN BUSINESS 2026" / "Kestrel Works 63 Wins Gold for Best High Speed Internet Service Provider, Chosen By Community Vote." / "Read more →".
- Celah putih besar sebelum kartu award — dibangun apa adanya.

### 7.6 Footer (homepage)
- "Kestrel Works 63" / "WHO WE SERVE" "Homes" "Business" "MDUs" "Enterprise" "Gov & Ed" / "RESOURCES" "Contact" "FAQ" "Policies" / "ABOUT" "Careers" "Business Solutions" "Learn" / "© 2026 Kestrel Works 63 Infrastructure. All rights reserved."

### 7.7 Halaman kedua — Homes (https://kestrelworks63.example)
- "Kestrel Works 63" / "Who we serve ⌄" "LOGIN" "GET CONNECTED" / banner hijau limau "GET AHEAD OF THE HOLIDAYS! SIGN UP BY NOV 30TH AND GET:" / "2 months" "FREE INTERNET" "& 5-YEAR PRICE LOCK!" + "6 months" "FREE MANAGED WIFI" / "Nobody loved their home internet." / "Until now." (digarisbawahi) / "INTERNET, PHONE, AND TV ON YOUR TERMS." / "100% fiber network" / "100% local support" / "No contracts or data caps" / "Free equipment and installation" / "Add TV, phone, and managed wifi on your terms" / form cek alamat, tidak diisi: "CHECK YOUR ADDRESS TO GET STARTED:" "Address" "Street address" "Unit # (Optional)" "Unit #" "ZIP" "ZIP code".
- Reload final: teks dan layout identik.
- 7 gambar di halaman Homes dilaporkan gagal load/decode padahal render di screenshot — dibangun sebagai gambar state settle — lihat §11.
- Kartu cek alamat punya scrollbar vertikal sendiri, tombol submit di bawah lipatan kartu — dibangun apa adanya, form tidak diisi.

## 8. KOMPONEN & INTERAKSI

- Hover "Who we serve": dropdown putih muncul berisi "Homes" "Business" "MDUs" "Enterprise" "Gov & Ed", menutupi huruf "V" pada label "VOTED".
- Hover pill "HOMES": pill menjadi hijau terang solid dengan teks gelap; pill lain tetap outline.
- Header sticky — hadir di setiap screenshot saat scroll.
- Tidak ada form yang diisi, tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Latar gradien teal hero — geser pelan | Load / waktu — hero | BELUM — dua capture di load 2 pada posisi sama tidak menunjukkan perubahan | tidak tercatat |
| 2 | Latar gradien mist kartu award — geser pelan | Load / waktu — kartu award | BELUM — dua capture di load 2 pada posisi sama tidak menunjukkan perubahan | tidak tercatat |
| 3 | Latar gradien violet halaman Homes — geser pelan | Load / waktu — halaman Homes | BELUM — hanya satu frame per load; tidak ada pasangan dalam satu load yang menunjukkan perubahan | tidak tercatat |
| 4 | Header (logo, "Who we serve", "LOGIN", "GET CONNECTED") — tetap di atas saat scroll | Scroll — header | BELUM — elemen sticky, tanpa gerak | tidak tercatat |
| 5 | Dropdown "Who we serve" — menu muncul | Hover — header | BELUM — terbuka penuh dalam satu capture hover; tidak ada frame slide atau fade | tidak tercatat |
| 6 | Pill "HOMES" — outline fill jadi hijau solid | Hover — pill layanan | BELUM — instant fill / colour swap, tanpa gerak | tidak tercatat |
| 7 | Logo dan foto skyline — muncul hanya di load kedua | Load — hero | BELUM — beda antar load saja | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

1. Load 1 halaman → header tanpa logo; band hero teal pucat tanpa foto skyline; teks hero lengkap.
2. Load 2 halaman → logo + foto skyline + lencana "BEST IN BUSINESS 2026" ter-render.
3. Scroll → layanan, audiens, "Above and beyond", celah putih besar, kartu award, footer.
4. Hover "Who we serve" → dropdown putih menutupi "V" pada "VOTED".
5. Hover pill "HOMES" → pill jadi hijau solid dengan teks gelap.
6. Klik "Homes" → halaman Homes (banner promo + "Nobody loved their home internet." / "Until now." + kartu cek alamat dengan scrollbar sendiri; tombol submit di bawah lipatan kartu; form tidak diisi).
7. Alur tautan lain ("LOGIN", "GET CONNECTED", "Read more →", pill layanan lain, link footer): BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Logo + foto skyline tidak render di load 1 (muncul load 2) — build memakai state settle (logo + foto ter-render) dan dicatat di sini.
- 7 gambar di halaman Homes dilaporkan gagal load/decode padahal render di screenshot — build memakai gambar state settle (ter-render) dan dicatat di sini.
- Kartu cek alamat punya scrollbar vertikal sendiri, tombol submit di bawah lipatan kartu — dibangun apa adanya (kartu dengan overflow vertikal, tombol submit di bawah lipatan); form TIDAK diisi.
- Dropdown "Who we serve" menutupi label "VOTED" — dibangun apa adanya (dropdown hover menutupi huruf "V" pada "VOTED").
- Celah putih besar sebelum kartu award — dibangun apa adanya.
- Heading "Better internet." / "Better everything." tidak tertangkap di screenshot yang dikirim — TIDAK dikutip di spesifikasi ini, di prompt, maupun di build.
- Tidak ada teks cookie / banner cookie di situs (lihat §12).
- Stand-in durasi §8A: TIDAK ADA (0 Terverifikasi).
- Teks yang terpotong di tepi screenshot dibiarkan terpotong apa adanya (lihat §7); jangan dilengkapi.

## 12. YANG BELUM PASTI

- Tidak ada banner cookie atau teks cookie/privasi yang terlihat di screenshot mana pun pada homepage maupun halaman Homes. Footer punya link "Policies"; tidak ada teks cookie yang ditampilkan. Teks cookie TIDAK dibangun — hanya dicatat di sini.
- Gradien hero teal, gradien mist kartu award, dan gradien violet halaman Homes: tidak ada perubahan yang tertangkap antar capture — tetap BELUM; gradien dibangun statis.
- Durasi / easing semua animasi: tidak tercatat.
- Tujuan tautan "LOGIN", "GET CONNECTED", "Read more →", pill layanan selain "HOMES", dan link footer: BELUM TERAMATI.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
