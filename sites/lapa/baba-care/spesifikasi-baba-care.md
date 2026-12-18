# SPESIFIKASI REPLIKA — Northbound 89 (#801, Lapa, batch 161)

## 1. IDENTITAS
- Situs: Northbound 89 — https://northbound89.example (redirect ke https://northbound89.example)
- Nomor: #801 (fase 2 Lapa)
- Folder: `lapa/baba-care/`
- Judul tab homepage: "Northbound 89 — Don't manage your healthcare alone"

## 2. RINGKASAN
Northbound 89 adalah layanan advokasi kesehatan (healthcare advocacy) yang bekerja dengan dokter dan ditanggung Medicare untuk anggota yang memenuhi syarat. Homepage: hero H1 "Don't manage your healthcare alone", strip asuransi, 8 kartu layanan, advokat bernama, testimoni bernama (teks quote TIDAK tercatat), 3 langkah memulai, 4 kartu perjalanan perawatan, statistik, BabaBench, FAQ. /pricing, /contact, /careers semuanya 404 "We can't find that page"; /about dan /blog live. Cookie banner "Privacy settings" di semua halaman. TIDAK ADA video yang diputar; 0 &lt;video&gt; di HTML mentah.

## 3. STRUKTUR NAVIGASI
- Header: logo Northbound 89; link "Get started", "Call (855) 765-9011", "(855) 765-9011", "Log In", "Am I eligible?", "What we do", "See our research", "Get a demo", "Refer a patient", "Refer a client".
- Footer: kolom "Get started", "Partners", "Company", "Our focus".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Svelte): merah #bc2823, #c20000, #ff7068, #f8e2db; teks gelap #101828, #1f1b1a; latar krem #f5f5f4; biru #60a5fa, #3b82f6.
- Font (terminal): "Atkinson Hyperlegible Next", "GT Eesti Display", "Söhne", "Faire Octave", "Caveat", "SF Mono".
- Ukuran teks tersering (terminal): 1rem, .75rem, 1.125rem, .8125rem, 1.25rem, .875rem. Breakpoint: 640 / 768 / 1024 / 1200. Container max-w 1200px. Radius tersering 50%, 999px, 9999px. prefers-reduced-motion: 24 aturan.
- Easing tersering (terminal): ease (97×), cubic-bezier(.22,1,.36,1) (20×), ease-in-out (17×), ease-out (15×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Don't manage your healthcare alone"; sub-copy ringkasan (janji temu, resep, dan dokumen asuransi menumpuk; Northbound 89 bekerja dengan dokter untuk membereskannya; dukungan ditanggung Medicare untuk anggota yang memenuhi syarat); tombol "Get started", "Call (855) 765-9011", "Am I eligible?"; ilustrasi berlabel (pria tua di luar ruangan, burung merah memegang telepon, kartu panggilan "ON HOLD FOR CHRIS", "Northwind Health", "30:15").
2. Strip asuransi: "We accept hundreds of plans in all 50 states" — UnitedHealthcare, Blue Cross Blue Shield, Aetna, Humana, Anthem Blue Cross Blue Shield.
3. H2 "We do more than point you in the right direction" + 8 kartu layanan (H3).
4. H2 "Real people, on your side" — "Nurses, social workers, and benefits experts — 15+ years of healthcare experience on average." + 4 advokat bernama.
5. Testimoni: "Trusted by 10,000+ people across the US", nama "Traci", "5 stars on Trustpilot", tombol "Previous testimonial" / "Next testimonial" — teks quote TIDAK tercatat, dibangun sebagai panel nama + catatan "quote text not verified".
6. H2 "Getting started is simple" — 3 langkah: "Check your coverage", "Talk to a Northbound 89 doctor", "Meet your advocate".
7. H2 "Northbound 89 helps you every step of your care journey" — 4 kartu: "Northbound 89 understands", "Northbound 89 reaches out", "Northbound 89 follows through", "Northbound 89 meets you where you are"; contoh percakapan "Hi Maria, it's Northbound 89. Your cardiology referral came through. Want me to book it?" dan "Booked. Tuesday 10:00 with Dr. Osei. I will remind you the day before."; dukungan "27+ languages".
8. H2 "Better outcomes, in every state" + statistik: "10,000+" individu & keluarga dibantu; "15,000+" jam dukungan; "<24 hours" rata-rata waktu ke konsultasi; "15+" tahun pengalaman advokat.
9. H2 "We put AI to the test on what matters: getting people the help they need, safely." — bagian riset "BabaBench".
10. H2 "Who is Northbound 89 for?" (body copy tidak tercatat di laporan).
11. H2 "Your questions, answered" — 6 tombol FAQ (jawaban tidak tercatat di laporan).
12. CTA merah: H2 "You shouldn't have to figure this out alone." + "Caring for someone else?" dan "Refer a client".
13. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. Statistik: "10,000+", "15,000+", "<24 hours", "15+".
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Don't manage your healthcare alone" (1 di HTML mentah — konsisten dengan observasi browser).
- H2: "We do more than point you in the right direction"; "Real people, on your side"; "Getting started is simple"; "Northbound 89 helps you every step of your care journey"; "Better outcomes, in every state"; "We put AI to the test on what matters: getting people the help they need, safely."; "Who is Northbound 89 for?"; "Your questions, answered"; "You shouldn't have to figure this out alone." Footer H2: "Get started", "Partners", "Company", "Our focus".
- Kartu layanan (H3): "Stay independent with the right equipment"; "Explore ways to afford your medicine"; "Find a ride to your appointment"; "Get approved for care you deserve"; "Connect to in-network specialists"; "Find help with food and utility bills"; "Come home with support"; "Complete your screening at home". Ringkasan per kartu: Northbound 89 memeriksa cakupan/manfaat, menghubungi dokter, apotek, atau pemasok, dan membantu dokumen, pemesanan, atau tindak lanjut.
- Advokat: "Hadley O.", "Kevin V.", "Marci S.", "Alexis E.", masing-masing "Senior Patient Advocate at Northbound 89".
- Loading: load pertama 4 gambar pending lalu 0 pending; di satu posisi scroll 5 gambar unavailable lalu 0 di tampilan berikutnya (tidak terkonfirmasi sebagai area blank persisten). Reload kembali ke posisi footer; cookie banner tetap tampil; tidak ada error baru.
- Footer: "For every healthcare journey."; "Northbound 89, 2026"; "Northbound 89, Inc. is a private online software technology company not affiliated with nor endorsed by" [teks terpotong di tampilan observasi]. Link footer: "What we do", "Am I covered?", "Payment responsibility", "Refer a client", "Providers", "Payers", "About us", "Join our team", "Research", "Blog", "Updates", "Contact us", "Terms & Conditions", "Privacy Policy", "Compliance", "Your Privacy Choices"; area fokus: "Kidney disease", "Dementia", "Cancer", "Parkinson's", "CHF", "Alzheimer's", "Chronic pain".
- Cookie dialog: heading "Privacy settings"; teks: "We and third parties use cookies and similar tools for analytics and targeted advertising. This may involve information considered sensitive under some U.S. laws. Selecting Okay means you consent. To opt out or customize, review Privacy choices or read our Privacy Policy."; tombol "Okay"; link "Privacy choices" dan "Privacy Policy". Ada di homepage dan semua halaman lain, tidak ditutup.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero reveal (keyframe hero-reveal) | keyframe hero-reveal ada di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Insurer marquee (payer-marquee) | 42s linear infinite (payer-marquee di CSS) | linear | terverifikasi |
| 3 | Hero call timer "30:15" | timer "30:15" teramati di browser; interval tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Testimonial carousel (Previous/Next) | kontrol Previous/Next teramati; tidak dioperasikan, durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | FAQ accordion | transition grid-template-rows .46s cubic-bezier(.65,0,.35,1) ada di CSS | cubic-bezier(.65,0,.35,1) | terverifikasi |
| 6 | Caret blink | animation caret-blink 1.25s ease-out infinite ada di CSS | ease-out | terverifikasi |
| 7 | Bird calling / typing | animation bird-calling .9s ease-in-out infinite; typing .6s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Gambar | 4 gambar pending saat load pertama, lalu 0 pending; 5 unavailable di satu posisi scroll lalu 0 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Video | 0 <video> di HTML mentah; tombol "Play the Northbound 89 video" tidak diputar; 0 iframe (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Marquee strip asuransi (payer-marquee 42s linear infinite di CSS).
- Testimoni: panel nama + catatan (tanpa teks quote); tombol Previous/Next statis.
- FAQ: 6 tombol pertanyaan; jawaban tidak tercatat — tombol menampilkan panel catatan.
- Cookie banner: tombol "Okay" menutup banner (interaksi replika).
- Ilustrasi hero dan video tim sebagai panel berlabel (bukan gambar/video).

## 9. SUBPAGE
- /pricing — 404. H1 "We can't find that page"; "ERROR 404"; "It looks like this link is broken or the page has moved."; tombol "Back to home". Header dan footer tetap tampil. TIDAK ADA harga.
- /about — H1 "Our mission"; H2 "Navigating healthcare bureaucracy shouldn't be the hardest part of getting (& staying) healthy"; "Who's behind Northbound 89?"; "Our values"; "You shouldn't have to figure this out alone." Copy ringkasan: misi menyebut 10.000 orang Amerika berusia 65 tahun setiap hari, orang menghabiskan waktu berjam-jam menunggu, di ruang tunggu, dan mengurus dokumen; Northbound 89 didirikan untuk memberi advokat terlatih, mulai dari anggota Medicare dan Medicare Advantage. Nilai: "Always in your corner", "Help first, hype never", "Do the hard work", "People are the point", "Do it right". Tim: "Ryan Durkin, Co-founder and CEO", "Nick Stepro, Co-founder and COO", "Alison FitzGerald, Head of Marketing", "Annette Scholl, Head of Advocacy", "Kevin O'Leary, Head of Growth", "Anika Chabra, Head of Clinical", "Michael Spangler, Head of Design". Penghargaan: "Northbound 89, 2025", "Best in Health 2025", "Forbes Next Billion-Dollar Startups". Video: tombol "Play the Northbound 89 video" di atas gambar "The Northbound 89 team together" — dibangun sebagai labelled panel; panel catatan: area besar di bawah teks misi tampak sebagai persegi hitam di screenshot, tanpa gambar tim atau kontrol play yang terlihat di tampilan itu.
- /blog — H1 "The answers you need"; H2 "Featured guides", "All guides", "Built for trust", "Get an advocate in your corner". "73 guides"; "Find trusted answers to your healthcare questions"; "Browse by topic:". Panduan featured: "What Is Medicare?" — "Medicare for Beginners"; "Medicare 101". Panduan lain di atas: "What Is A Prior Authorization?" — "Your advocate can help you get approved."; "How To Read Your Medicare Advantage Plan Documents" — "Your plan documents contain a lot of important information. Learn how to read them."; "What Is A Medicare Annual Wellness Visit?" — "Learn how to make the most of your free annual visit."; "What Is A Deductible?" — "Costs Before Insurance Coverage". Tombol: "Read more", "Explore guides", "Get started", "Call (855) 765-9011". TIDAK ADA harga; tidak ada video/iframe di atas.
- /contact — 404, identik dengan /pricing. H1 "We can't find that page"; "ERROR 404"; "It looks like this link is broken or the page has moved."; "Back to home". Catatan: navigasi situs memakai "Contact us", bukan /contact.
- /careers — 404, identik dengan /pricing dan /contact. Catatan: navigasi situs memakai "Join our team", bukan /careers.

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → strip asuransi → layanan → advokat → testimoni → langkah memulai → perjalanan perawatan → statistik → BabaBench → "Who is Northbound 89 for?" → FAQ → CTA → footer. /pricing, /contact, /careers → 404; /about dan /blog live.

## 12. YANG BELUM PASTI
- Redirect: northbound89.example → northbound89.example; /about dan /blog menambah trailing slash.
- Footer disclaimer terpotong di tampilan observasi ("...not affiliated with nor endorsed by" — kelanjutannya tidak tercatat).
- 0 <video> di HTML mentah; 0 iframe; 0 "cookie" di HTML mentah (banner cookie di-render JS); 0 "loader"; 0 "USD".
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 12.
