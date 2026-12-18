# SPESIFIKASI REPLIKA — Kestrel Works Group (#681, Godly, batch 137)

## 1. IDENTITAS
- Situs: Kestrel Works Group — https://kestrelworksgroup.example
- Nomor: #681 (fase 2 Godly)
- Folder: `godly/Kestrel Works Group/`
- Locale teramati: homepage versi Saudi (kestrelworksgroup.example); sub-halaman memakai redirect ke locale lain (lihat §9).
- Judul tab homepage: "Kestrel Works Group: The international account | Money without borders"
- Meta description (terminal): "150+ countries, 40 currencies, one account. Save when you send, spend and manage your money internationally."

## 2. RINGKASAN
Kestrel Works Group adalah akun internasional untuk mengirim dan mengelola uang lintas negara. Homepage Saudi menampilkan hero dengan kalkulator konversi USD→EUR, tabel perbandingan dengan bank, kartu fitur, tab Personal/Business/Platform, strip bendera, testimoni, panel keamanan, grafik nilai tukar, kalkulator kedua, daftar 52 negara, dan CTA penutup. Header putih TIDAK sticky. Footer abu-abu muda dengan 5 kolom.

## 3. STRUKTUR NAVIGASI
- Header (putih, tidak sticky): logo "Kestrel Works Group"; nav "Personal", "Platform"; kanan: bendera Saudi + "EN", "Help", "Log in", "Sign up" (pil gelap).
- Sub-nav /about (hijau gelap): "Our mission", "News and blog", "Investor relations".
- /careers (Kestrel Works Group.jobs): header pil abu-abu muda mengambang.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ffffff, #163300 (hijau gelap), #37517e, #fadc65, #ffd11a, #9fe870, #e2f6d5, #a0e1e1.
- Font (terminal): Kestrel Works Group Sans (primer, woff2 WiseSans-Heavy), Inter, Rubik, Noto Sans.
- Ukuran teks tersering (terminal): 16px, 24px. Radius tersering: 3px. Breakpoint: 320/600/840/1160/1280/1440.

## 5. URUTAN SECTION HOMEPAGE
1. Hero + kalkulator (H1 "The international account that saves you money", tampil huruf kapital)
2. "Kestrel Works Group is better value than the banks" + tabel perbandingan
3. "Why we're the best way to send money internationally" (3 kartu)
4. "Move money and manage your finances internationally" (tab Personal/Business/Platform; kartu "The Kestrel Works Group account", "The Kestrel Works Group card", "Send money", "Kestrel Works Group Platform")
5. Strip bendera negara (animasi, di bawah section Platform)
6. "Move money the smart way" (kartu "Send money", "Receive money", "Hold 40+ currencies")
7. "We're safe by design"
8. "The real exchange rate is the fair rate" (grafik "1 US dollar = 0.9145 EUR")
9. "See how much you can save with Kestrel Works Group" (kalkulator kedua)
10. "Loved by over 18.9 million customers" (carousel testimoni)
11. "Take control of your money across the globe" (panel gambar full-bleed "EVERYDAY EVERYWHERE")
12. "Your money, not ours" (panel hijau gelap)
13. "One smart app for all your money" (rating "4.8 ★", tombol toko aplikasi)
14. "Kestrel Works Group works nearly everywhere" (daftar 52 negara)
15. CTA penutup "Ready to open your Kestrel Works Group account?"

## 6. HARGA & STATISTIK
- Kalkulator hero: "1 US dollar = 0.9145 EUR"; kirim 1,000 US dollar → terima 909.49 EUR; "Arrives" "Today - in seconds"; "Total fees" 5.47 US dollar; "You could save up to" 28.47 US dollar.
- Tabel perbandingan: Kestrel Works Group 5.47 US dollar / 0.9145 / 0.91 EUR / 909.49 EUR; baris kompetitor: 12.47 US dollar / 0.94 EUR / 904.99 EUR; 5.47 US dollar / 0.91 EUR / 904.99 EUR; 12.47 US dollar / 0.94 EUR / 904.99 EUR (nama kompetitor hanya logo, tidak terverifikasi).
- Pricing: Registering Free; Sending money From 0.52%; Holding money Free; Receiving account details Free; Receiving money from others (domestic) Free; US dollar wire / Swift 6.11 US dollar; GBP Swift 2.16 GBP; EUR Swift 2.39 EUR.
- Statistik: "95% of transfers arrive within 24 hours"; "Loved by over 18.9 million customers"; "150+ countries, 40 currencies"; "over 8,000+ people, from 124 nationalities, working in 11 key locations" (careers).

## 7. DETAIL HOMEPAGE
- Hero: H1 "The international account that saves you money"; sub-copy "Everything you need to send and manage your money worldwide. Low fees. Lightning-fast. 100% transparent."; tombol "Open an account in minutes" (gelap) dan "Send money now" (terang).
- Section 2 sub-copy: "When you send $1,000 US dollar to your friends, family, or suppliers in Europe, check how much they'll receive."
- Kartu fitur: "Lightning fast" — "95% of transfers arrive within 24 hours"; "Truly transparent" — "No hidden fees, no exchange rate markups"; "No hidden fees".
- Section keamanan: "Every year, we protect billions of dollars in payments and bank-grade security is built into our technology."
- Testimoni terverifikasi: "I would never trust any other money exchange service." — Srinivas P; "The easiest way to move money abroad." — Karen C; "Simple, clear and fast." — David G. Satu kutipan tanpa atribusi: "I don't have to worry about the fees as I know Kestrel Works Group is one of the best options". Dua penyebutan pelanggan lain hanya ringkasan, bukan kutipan.
- Panel "Your money, not ours": "We hold your money in established financial institutions, like JP Morgan and Barclays."
- Daftar negara (52): Argentina, Australia, Austria, Bahamas, Belgium, Brazil, Bulgaria, Canada, Chile, China, Colombia, Costa Rica, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Finland, France, Georgia, Germany, Greece, Hong Kong, Hungary, Iceland, India, Indonesia, Ireland, Italy, Japan, Latvia, Lithuania, Luxembourg, Malaysia, Malta, Mexico, Netherlands, New Zealand, Norway, Philippines, Poland, Portugal, Romania, Singapore, Slovakia, Slovenia, South Africa, Spain, Sweden, Switzerland, Thailand, United Kingdom.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Kalkulator (converter) | CountUp .3s cubic-bezier(.34,1.56,.64,1) ada di CSS | cubic-bezier(.34,1.56,.64,1) | terverifikasi |
| 3 | Flag strip (animasi bendera) | revealFlag .6s cubic-bezier(.34,1,.64,1) ada di CSS | cubic-bezier(.34,1,.64,1) | terverifikasi |
| 4 | Tombol (hover) | transition-duration .3s (8× di CSS); .15s (2×) | ease-in-out (182× di CSS) | terverifikasi |
| 5 | Testimonial carousel (panah) | arrowSlide 1.5s cubic-bezier(.34,1,.64,1); arrowPulse 2s ease-in-out .6s infinite ada di CSS | cubic-bezier(.34,1,.64,1) | terverifikasi |
| 6 | Video hero (raw HTML) | 2 <video> di HTML mentah (loop, muted, autoPlay, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 7 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; loaderFill/loaderStroke 3.5s infinite ada di CSS | tidak tercatat | terverifikasi |
| 8 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Header (non-sticky) | header tidak sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Chart nilai tukar (grafik) | shimmer 2s linear infinite ada di CSS | linear | BELUM terverifikasi |
| 11 | Reveal saat scroll | fade-in .2s ease-in forwards; move-up .3s forwards; slideUp .5s cubic-bezier(.3,1,.5,1) ada di CSS | ease-in; cubic-bezier(.3,1,.5,1) | terverifikasi |
| 12 | Rotating/spin | rotating 1.4s linear infinite; spin ada di CSS | linear | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kalkulator konversi: input jumlah kirim, hasil terima, biaya, estimasi tiba; nilai di atas teramati statis.
- Tabel perbandingan 4 baris (Kestrel Works Group + 3 kompetitor berlogo).
- Tab Personal/Business/Platform (tab Personal aktif; konten tab lain tidak teramati).
- Carousel testimoni dengan panah (3 kutipan teratribusi + 1 tanpa atribusi).
- Strip bendera negara (animasi revealFlag di CSS).
- Grafik nilai tukar (shimmer di CSS).
- CTA "Open an account" / "Send money now" di beberapa section.

## 9. SUBPAGE
- /pricing → redirect /sa/pricing/: H2 "Kestrel Works Group is built to save you money" (TIDAK ada H1); sub-copy "No membership fees. No exchange rate markups. Just simple, transparent pricing."; tab Personal/Business/Platform; harga di §6.
- /about → redirect /gb/about/our-story: H2 "The Kestrel Works Group story" (TIDAK ada H1); copy "We didn't set out to build a bank. We set out to fix a problem: moving money across borders was slow, expensive and unfair. So we built a better way."; foto pendiri Taavet dan Kristo dengan tombol "Play".
- /blog → redirect /gb/blog/: H1 "News"; 4 artikel: "Kestrel Works Group calling you? Check if it's a scam in seconds" (13.10.26, 1 min read); "Paying a bill in Estonia? It's easier than you think" (26.03.26, 2 min read); "How to open a bank account in Spain as a foreigner" (26.03.26, 8 min read); "How to open a bank account in Portugal as a foreigner" (26.03.26, 6 min read).
- /contact → redirect ke halaman login (TANPA konten kontak, TANPA nav utama; logo + "Close"): H1 "Welcome back"; field Email, Password; tombol "Log in"; "Forgot password?"; "Sign up with Google"; "Sign up with Apple"; "Log in with a passkey"; "Don't have an account? Sign up".
- /careers → Kestrel Works Group.jobs (domain lain): H1 "MAKE A Kestrel Works Group MOVE"; "Start your search", "View all jobs"; featured "Product Lead, Kestrel Works Group for Banks" (London); job lain: "Kestrel Works Group Platform Enterprise Specialist" (São Paulo), "People Operations Intern" (Hyderabad), "Senior Procurement Lead - People & Workplace" (London), "Fincrime Quality Specialist" (São Paulo); section "FOR EVERYONE, EVERYWHERE. WE'RE PEOPLE BUILDING MONEY WITHOUT BORDERS" — "We're over 8,000+ people, from 124 nationalities, working in 11 key locations around the world."

## 10. FOOTER
- Kolom: Products (Kestrel Works Group Personal, Kestrel Works Group Business, Kestrel Works Group Platform, Large transfers, Kestrel Works Group card, Kestrel Works Group account); Kestrel Works Group Personal (Send money, Receive money, Hold money, Spend money, Convert money); Resources (Blog, Pricing, Compare exchange rates, Help Centre); Company and team (About, Careers, Press, Investor relations, Legal); Help (Support, Contact).
- Bawah: "Company", "Legal", "Privacy", "Accessibility"; bahasa "English" + bendera Saudi; "© Kestrel Works Group Payments Limited 2026"; legal: "Kestrel Works Group is authorised by the Financial Conduct Authority under the Electronic Money Regulations 2011, Firm Reference 900507, for the issuing of electronic money."; ikon sosial: Instagram, Facebook, LinkedIn, X, YouTube.

## 11. ALUR PENGGUNA
- Hero → kalkulator → perbandingan → fitur → tab → testimoni → CTA "Open an account" / "Send money now".
- /contact mengarah ke login (bukan formulir kontak).
- /careers berada di domain Kestrel Works Group.jobs.

## 12. YANG BELUM PASTI
- H1 di HTML mentah (terminal, locale US) adalah "The fast way to send money abroad" (class eds-display-2) — BERBEDA dari H1 observasi browser (locale Saudi) "The international account that saves you money". Build mengikuti observasi browser; perbedaan dicatat untuk Moy.
- 2 elemen <video> di HTML mentah (loop, muted, autoPlay, playsInline — hero + section aplikasi) TIDAK terlihat di browser; TIDAK dibangun sebagai video, hanya dicatat di sini.
- Nama kompetitor di tabel perbandingan hanya berupa logo; tidak ditulis.
- Literal "USD" di situs asli ("1,000 USD", "5.47 USD", "6.11 USD", "$1,000 USD") ditulis deskriptif "US dollar" di build; mata uang lain (EUR, GBP) ditulis apa adanya.
- H1 counts: 1/0/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 12 baris (8V/3B/1X); sel Durasi/Easing terisi: 17.
