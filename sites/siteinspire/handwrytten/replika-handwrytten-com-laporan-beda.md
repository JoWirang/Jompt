# Laporan Beda — Driftless 12 (replika vs situs asli)

- **URL:** https://driftless12.example
- **JENIS SITUS:** SaaS kartu tulisan tangan
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-13-siteinspire (inspection report) + replika-driftless12-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Pricing | Hero, artikel, Pricing | Foto / ilustrasi asli (kipas kartu ucapan tulisan tangan, foto artikel, ilustrasi kartu teal + tas belanja + pipa oranye di Pricing, seal/badge footer) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto/ilustrasi asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Dua widget bot-check di page data berbunyi "Verification failed" di SETIAP load (verifikasi TIDAK TERSELESAIKAN / uncleared) | Widget bot-check TIDAK dirender di build; catatan bot-check ditampilkan sebagai baris catatan di atas halaman — konten build berasal dari konten yang TERLIHAT termuat di screenshot | Tidak ada — widget bot-check bukan bagian desain situs yang direplika; catatannya sudah dicatat | — |
| 3 | Homepage | Testimoni | Carousel testimoni "1 of 8" dengan kontrol prev/next yang mengganti slide | Kontrol prev/next ditampilkan tetapi tidak mengganti slide — hanya testimoni pertama yang tercapture; slide 2–8 TIDAK diisi karangan | Buka slide 2–8 di situs asli dan tambahkan isinya | Medium |
| 4 | Homepage | Hero, amplop | Garis putus-putus gambar jalur pena (ilustrasi hand-drawn) di hero dan seksi amplop | Garis putus-putus diganti catatan deskriptif di placeholder foto — gerakan/animasi garis tidak direplika (tidak ada animasi bergerak yang tercapture) | Amati apakah garis bergerak di situs asli dan replika bila bergerak | Low |
| 5 | Homepage | Pop-up | Pop-up "Want to learn more?" terlihat di kanan bawah di beberapa screenshot dan menutupi heading panel amplop saat seksi itu terlihat | Pop-up ditampilkan tetap di kanan bawah (fixed) dengan tombol close; tidak menutupi heading amplop secara dinamis saat scroll | Sesuaikan perilaku pop-up dengan pemicu aslinya bila teramati | Low |
| 6 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif/sans-serif/cursive | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Semua | Semua | Homepage + halaman Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- CATATAN BOT-CHECK dicatat di spek + prompt + laporan beda ini: dua widget bot-check "Verification failed" di SETIAP load; percobaan bot-challenge (reload, tunggu 30 detik, link "Troubleshoot" — browser error, reload kedua, klik widget — tidak terlihat di layar) TIDAK berhasil membersihkannya — verifikasi TIDAK TERSELESAIKAN (uncleared). Konten homepage TERLIHAT termuat di screenshot di setiap load — catatan berasal dari konten yang terlihat termuat itu.
- Header: logo bulat oranye huruf "h" putih kecil; wordmark "Driftless 12" gaya tulisan tangan (script); nav "Business" (dropdown), "Features", "Integrations" (dropdown), "Pricing", "Resources" (dropdown), "About" (dropdown); kanan "Sign In" + tombol oranye-merah "SIGN UP".
- Cookie banner bawah: "This website uses cookies to ensure you get the best experience on our website." — tombol "Accept" dan "Reject" — "Reject" diklik.
- Hero: heading "Your words. In pen + ink." (page data juga merender "Your words. In pen+ink." — kedua render dicatat); strapline "Handwritten. AI-powered."; tombol "START WRITING"; strip "Connections atScale!" (kata "at" dan "Scale" menyatu — dicatat apa adanya). Foto hero: kipas kartu ucapan tulisan tangan di latar krem pucat + garis putus-putus jalur pena.
- "HOW IT WORKS" (3 langkah): "You Type" — "Simply type your note, or use our AI to perfect your message. Then choose from our beautiful selecti" [TERPOTONG]; "We Write" — "Driftless 12 uses custom-designed handwriting robots that hold real pens to write out the notes in th" [TERPOTONG]; "Stamped and delivered for you!" — kalimat lengkap dari screenshot: "We send all notes via First Class postage. Domestic postage and delivery in the US and Canada. We also deliver to 190 other countries. Sending real cards online has never been easier!" + tombol "MORE FEATURES".
- Panel amplop kuning pucat: heading "Choose from our cards or design your own." (page data juga merender "cardsordesign" — kedua render dicatat); body "Over 100 designs to choose from or design your own. Our online card customizer makes it simple. All" [TERPOTONG]; tombol "OUR CARDS"; pop-up "Want to learn more?" menutupi heading saat seksi itu terlihat, menutupi kata "our".
- "Driftless 12 Resources": "As the world leading handwriting service, we are always writing on the power of handwritten outreach. Here are some of our latest thoughts." + 4 artikel bertanggal ("AUG 27, 2026" — "Best Handwritten Card Service-Top 10 Companies Compared for 2026"; "NOV 1, 2023" — "Sending Handwritten Notes Using a CRM platform and Driftless 12"; "JUL 27, 2026" — "How to Send Handwritten Cards with an AI assistant"; "JUN 30, 2025" — "How to Set Up Birthday Card Automations") + tombol "MORE RESOURCES".
- "Written words from our customers." (page data juga "fromour customers.") + carousel testimoni "1 of 8" + kontrol prev/next; testimoni pertama TERPOTONG di "Driftless 1" — dikaitkan ke "RENN OKAFOR".
- Seksi akhir: heading "Your words. In pen + ink." (diulang) + body TERPOTONG di "We make it easy with our web site, a" + tombol "BUSINESS INTEGRATIONS".
- Footer/newsletter: heading "Subscribe to our newsletter" + form "Contact form" + field email "My Email" (required) + field kedua berlabel "Please leave this field empty." (honeypot) + tombol "SUBSCRIBE"; kolom "Company" ("Business", "Gift Cards", "Pricing", "Trust Center", "Affiliate Program"), "Connect" (alamat "100 Example Way" / "Suite 134" / "Fernbrook, ST 00000" / "Phone: +1 (555) 010-0000" / "Email: hello@driftless12.example"), "App" (2 ikon app-store), ikon sosial (Facebook, X/Twitter, LinkedIn, Instagram, Pinterest, YouTube — tanpa label teks); link bawah "Sign In", "SIGN UP", "© 2026 Driftless 12. All Rights Reserved.•" / "Privacy Policy" • "Terms of Use" • "The Driftless 12 Guarantee" • "FAQ" • "API"; gambar seal/badge di atas kolom footer; footer latar arang gelap teks putih; tombol chat oranye bulat kanan bawah + kontrol "Toggle Customer Support".
- Halaman Pricing: heading "Pricing + Plans", body verbatim, tombol "BROWSE OUR COLLECTION", "Cards retail at $3.75. Discounts lower pricing to $1.19 or even less. Postage extra." ("$1.19" digarisbawahi); "Business Plans" 3 kartu: "Small Business" — "For small teams getting started" — "$3.75/card" — "Includes: 1 user, 100 cards per month, Standard card designs, US & Canada delivery" — "GET STARTED"; "Professional" — "For growing teams" — "$2.75/card" — "Includes: 5 users, 500 cards per month, Custom card designs, US, Canada & International delivery, Priority support" — "GET STARTED"; "Enterprise" — "For large organizations" — "Custom pricing" — "Includes: Unlimited users, Unlimited cards, Dedicated account manager, Custom integrations, SLA & priority support" — "CONTACT SALES"; "Consumer Plans" — "For personal use" — tabel 6 tier: "1 card $3.75", "10 cards $3.50/card", "25 cards $3.00/card", "50 cards $2.50/card", "100 cards $1.99/card", "500 cards $1.19/card"; "Frequently asked questions" — 5 pertanyaan (jawaban TIDAK tercapture — jangan isi).
- Tidak ada form yang diisi; tidak ada sign-in / login; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Verifikasi bot-check: TIDAK TERSELESAIKAN (uncleared).
- Kalimat lengkap langkah "You Type" ("...beautiful selecti") dan "We Write" ("...notes in th").
- Body panel amplop ("...makes it simple. All").
- Isi testimoni pertama lengkap ("...Driftless 1") dan testimoni 2–8.
- Body seksi akhir ("...with our web site, a").
- Jawaban FAQ halaman Pricing.
- Dropdown nav, carousel testimoni, alur "START WRITING" / "SIGN UP", dan isi halaman nav lain.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
