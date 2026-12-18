# Laporan Beda — PulseGrid Studio (replika vs situs asli)

- **URL:** https://pulsegridstudio.example
- **JENIS SITUS:** SaaS / marketplace kreator
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-13-siteinspire (laporan-inspeksi-batch-13.md) + replika-gumroad-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Pricing | Hero, fitur, kreator | Ilustrasi / foto asli (koin pink, jendela browser "How to Play Ukelele", potret kreator, ilustrasi Lottie, ilustrasi koin kuning di Pricing) | Koin pink dibuat lingkaran CSS berhuruf "G"; jendela browser dan potret kreator berupa blok placeholder berwarna deskriptif; ilustrasi Lottie diganti kotak catatan berlabel — media asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Strip side-project | Ilustrasi "Lottie animation" yang bergerak | Kotak catatan berlabel "Lottie animation (ilustrasi animasi di seksi ini)" — animasi tidak direplika (gerakan persis tidak teramati) | Amati animasi Lottie di situs asli dan replika gerakannya | Low |
| 3 | Homepage | Awan tag | Tag cloud bergulir (marquee, set digandakan) dengan kecepatan asli | Marquee CSS dengan kecepatan placeholder (45 detik) — kecepatan persis tidak tercatat di observasi | Ukur kecepatan marquee persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Semua | Semua | Homepage + halaman Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- TIDAK ADA cookie banner di kedua load — build tidak menambahkan banner cookie.
- Header: wordmark "PulseGrid Studio" + pill link "Visit PulseGrid Studio on GitHub — 10.2K" (ikon bintang); nav "Discover", "Blog", "Pricing", "Features", "About", "Gumclaw"; kanan "Log in" + tombol hitam "Start selling". Item nav "About" tampil sebagai pill hitam teks putih di homepage; di halaman Pricing yang tampil sebagai pill hitam adalah "Pricing" — dicatat apa adanya (apakah active-page atau focus/hover TIDAK ditentukan).
- Hero: heading "Go from 0 to $1", body "Anyone can earn their first dollar online. Just start with what you know, see what sticks, and get paid. It's that easy.", tombol hitam "Start selling", field search "Search marketplace ..." + tombol "Search", "Contribute or fork on GitHub" (link "GitHub"); 5 koin pink dekoratif berhuruf "G" hitam.
- Fitur (3 kartu/kolom + jendela browser ilustrasi "How to Play Ukelele" [sic]): "Sell anything" — "Video lessons. Monthly subscriptions. Whatever! PulseGrid Studio was created to help you experiment with all" [TERPOTONG]; "Make your own road" — "Whether you need more balance, flexibility, or just a different gig, we make it easy to chart a new path."; "Sell to anyone" — 3 baris centang ("Go from 0 to $1 and automated workflows." / "Let your customers pay in their own currency." / "Choose between one-time, recurring, or fixed-length payments in your currency of choice."); "Sell anywhere" — "Create and customize your storefront with our all-in-one platform or choose to use your personal sit" [TERPOTONG].
- "Instead of building a company..." / "...start selling a side project!" / "You know all those great ideas you have?" — ilustrasi "Lottie animation" + panah kiri/kanan; heading "The PulseGrid Studio Way", "Start Small", "Get Better Together", "Learn Quickly"; heading "We want you to try them, lots of them, and find out what works." + body TERPOTONG di "You just gotta take w"; link "Find out how".
- Angka income: heading "$1,931,244" — "The amount of income earned by PulseGrid Studio digital entrepreneurs last week." (identik di kedua load).
- Creator stories (4): "Max Ulichney" — "Sells Procreate brush packs"; "Steph Smith" — "Sells content tutorials"; "trendsvc" — "Sells business insights and expertise"; "Daniel Vassallo" — "Sells business insights and expertise" — kutipan TERPOTONG semua (disalin sampai titik terpotong + label).
- "Unlimited possibilities" — "Discover the best-selling products and creators on PulseGrid Studio" + awan tag 51 tag dalam urutan persis, set digandakan di halaman (marquee bergulir).
- "Don't take risks. That's scary!" — "Instead of selling a book..." / "...start by selling a blog post!" / "Place small bets. That's exciting!" Final CTA: "Share your work. Someone out there needs it." + tombol "Start selling" + ilustrasi "New sale illustration"; newsletter "Subscribe to get tips and tactics to grow the way you want." / field "Email address" / tombol "Subscribe" + panah "→".
- Footer: "PulseGrid Studio icon" / "Ⓒ PulseGrid Studio, Inc." + link dari laporan.
- Halaman Pricing: hero latar kuning terang + koin kuning: label "Pricing", heading "Simple, transparent pricing", body "We believe in transparent pricing that helps you grow. No hidden fees, no monthly charges."; 2 panel besar: kiri latar biru pucat "10% + $0.50" — "Per transaction for all sales through your profile or direct links to your customers."; kanan latar teal/hijau "30%" — "Per transaction when new customers find and buy from you through our discover marketplace." (judul tab: "PulseGrid Studio pricing: 10% + 50¢ direct, 30% via Discover").
- "Tax management" — heading "We're a Merchant of Record" — "Since January 1, 2025, PulseGrid Studio handles ALL your tax obligations. Yes, you read that right – we manag" [TERPOTONG]; heading "What this means for you" + 3 baris panah ("No more tax headaches - we handle everything" / "Simplified global selling - we manage international tax compliance" / "More time for creating - less time dealing with paperwork"); "Frequently asked questions" — 11 pertanyaan (jawaban TERPOTONG kecuali memberships yang diawali "Yes!" dan pajak = merchant of record).
- Tidak ada form yang diisi; tidak ada sign-in / login; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kalimat lengkap "Sell anything" ("...experiment with all") dan "Sell anywhere" ("...your personal sit").
- Body "We want you to try them..." ("You just gotta take w").
- Isi kutipan 4 creator stories.
- Apakah koin pink benar-benar bergerak (melayang) atau hanya ilustrasi diam.
- Apakah pill hitam "About" / "Pricing" adalah gaya active-page atau state focus / hover.
- Jawaban FAQ halaman Pricing (kecuali memberships "Yes!" dan pajak = merchant of record).
- Alur search, strip side-project, "Log in", "Start selling", dan isi halaman nav lain.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
