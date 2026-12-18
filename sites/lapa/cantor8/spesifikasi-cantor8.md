# SPESIFIKASI REPLIKA — Meridian Studio 21 (#722, Lapa, batch 145)

## 1. IDENTITAS
- Situs: Meridian Studio 21 — https://meridianstudio21.example
- Nomor: #722 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 21/`
- Judul tab homepage: "Meridian Studio 21: Enterprise Infrastructure for Canton Network"

## 2. RINGKASAN
Meridian Studio 21 adalah penyedia infrastruktur enterprise untuk Canton Network (aset dunia nyata, institusi keuangan). Homepage: hero H1 "Enterprise-Grade Infrastructure on Canton" + grafik jaringan lingkaran konsentris bertitik, header sticky dengan dua pil biru, section stack modular (01–03), arsitektur 4 langkah, 7 kartu produk, section biru "cutting-edge" (01–04), Newsroom (4 kartu), "Let's work together", footer dengan form subscribe. TIDAK ADA harga, cookie dialog, loader, atau video. /pricing, /about, /blog semuanya 404; /contact live ("Let's Connect"); /careers redirect ke /career.

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK, tetap di atas selama semua langkah scroll): logotype "Meridian Studio 21" kiri; pil biru tengah "Home", "Products", "Partners", "News", "Blog"; pil biru kanan "Career", "Company", "Get in Touch" + tombol ikon panah.
- Halaman 404: header tetap ada (link yang sama); TIDAK ADA footer.
- /contact dan /careers: header ada di atas; sticky tidak diuji (halaman hanya dibaca bagian atas).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #044ab3 (biru utama, var --blue), #051e43 (navy gelap), #fafafa, #0082f3, #5d6c7b.
- Font (terminal): PP Neue Montreal (utama) + Fragment Mono.
- H1 (terminal): class `.h1`, font-size 3.9em (base); 5.6em dan 8.4em di lebar lebih besar. Breakpoint: 479px, 767px, 991px. Radius: tidak tercatat di CSS utama.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Enterprise-Grade Infrastructure on Canton"; tombol "Explore our products", "Get in Touch"; grafik lingkaran konsentris bertitik di kanan.
2. "A single, modular stack — built for institutions." — item bernomor 01–03 + link "Explore our products".
3. "The architecture behind modern finance" — langkah 01 Design, 02 Develop, 03 Deploy, 04 Manage.
4. "One suite, purpose-built for the Canton Network" — 7 kartu produk, masing-masing "Learn more".
5. Section biru "At the cutting-edge of the Canton ecosystem" — 01–04.
6. "Newsroom" — 4 kartu + "View all news".
7. "Let's work together" — tombol "Get in Touch".
8. Footer: form subscribe + 4 kolom + baris bawah.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage.
- TIDAK ADA statistik numerik, selain tanggal Newsroom dan label "$CC" (bukan harga).

## 7. DETAIL HOMEPAGE
- Hero: H1 "Enterprise-Grade Infrastructure on Canton". Teks di bawah H1 (ringkasan laporan, BUKAN verbatim): Canton Network adalah tempat aset dunia nyata berada dan institusi bertransaksi; Meridian Studio 21 membangun infrastruktur untuk itu. Tombol: "Explore our products", "Get in Touch". Grafik kanan: lingkaran konsentris bertitik / jaringan dengan label teknis kecil di sekelilingnya — TIDAK semua label terbaca jelas; dibangun sebagai panel berlabel tanpa label karangan.
- "A single, modular stack — built for institutions.": item "01 Institutional-Grade Wallet", "02 Unified Registry & Transfer Engine", "03 Purpose-Built for Markets"; link "Explore our products".
- "The architecture behind modern finance": langkah "01 Design", "02 Develop", "03 Deploy", "04 Manage".
- "One suite, purpose-built for the Canton Network": kartu "C8 Enterprise Wallet", "C8 Registry", "C8 Vault", "Private Transfer Infrastructure", "DAML Smart Contract Development", "Validator Nodes", "Swap & Exchange Modules" — masing-masing tombol "Learn more". Label produk: "CUSTODY", "ISSUANCE", "YIELD"; sub-teks kartu: "The enterprise wallet for Canton", "The smart issuance layer for Canton", "Institutional yield on Canton".
- Section biru "At the cutting-edge of the Canton ecosystem": "01 A First for Canton", "02 $CC at the Core", "03 Private Transfers", "04 Trading & Settlement".
- "Newsroom" (judul + tanggal persis): "Meridian Studio 21 Appoints David Kicks as Executive Director of Tokenization & Markets" — "10.5.26"; "Meridian Studio 21 Appoints Jonathan Rose as Chief Operating Officer" — "10.3.26"; "Meridian Studio 21 Joins Canton Network as Validator" — "10.2.26"; "Meridian Studio 21 Appoints Jason Jones as Chief Executive Officer" — "10.1.26". Setiap kartu berlabel "Newsroom" dan link "Read more". Link "View all news".
- "Let's work together": teks (ringkasan): ajakan menghubungi Meridian Studio 21 soal membangun, mengintegrasikan, atau deploy di Canton. Tombol "Get in Touch".
- Footer: teks form "Talk with" / "an expert at Meridian Studio 21", textbox "E-mail Address" (required), tombol "Subscribe". Kolom "Company" — "Home", "Products", "Partners", "Company", "Career", "Docs"; "Products" — "C8 Enterprise Wallet", "C8 Registry", "C8 Vault", "Private Transfer Infrastructure", "DAML Smart Contract Development", "Validator Nodes", "Swap & Exchange Modules"; "Media" — "Newsroom", "Official Blog"; "Social Media" — "LinkedIn, Meridian Studio 21", "X, Meridian Studio 21", "X, C8 Wallet". Bawah: "©2026Cantor8" (tanpa spasi, apa adanya), "Privacy Policy", "Terms & Conditions", "Cookie Policy", "All Rights Reserved.", "Website by Artemii Lebedev", logotype putih "Meridian Studio 21".
- Animasi: TIDAK ADA animasi yang terverifikasi bergerak dari screenshot (grafik hero dan pola kotak biru tampak statis). TIDAK ADA loader/spinner atau video player.
- Gambar lambat: (1) gambar besar section biru (1211 × 998, pending) tampil hitam/kosong di satu view lalu termuat (foto gedung pencakar langit) di view berikutnya; (2) gambar kartu Newsroom pertama (570 × 441, pending) tetap kosong/biru pucat dengan strip tipis di dua view berurutan — dibangun sebagai panel berlabel (gambar tidak terlihat saat observasi).
- Cookie dialog: TIDAK ADA di titik mana pun.
- Reload: URL dan judul sama, tanpa redirect, tanpa cookie dialog; scroll kembali ke footer; konten footer tidak berubah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tombol/hover | transition all .3s / .4s / .45s ada di CSS | tidak tercatat (tanpa easing di CSS) | terverifikasi |
| 4 | Spinner (Webflow) | keyframe spin .8s linear infinite ada di CSS; loader tidak terlihat di browser | linear | terverifikasi |
| 5 | Gambar Newsroom (pending) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Hero graphic (lingkaran bertitik) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Cookie | 1 "cookie" di HTML mentah (tautan Cookie Policy di footer); dialog cookie tidak terlihat di browser | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky dua pil biru (tengah + kanan).
- Kartu produk (7) masing-masing dengan tombol "Learn more".
- Kartu Newsroom (4) dengan tanggal dan "Read more".
- Form footer: textbox "E-mail Address" (required) + tombol "Subscribe" (tidak di-submit saat observasi).
- Grafik hero lingkaran konsentris: panel berlabel (label teknis tidak semuanya terbaca).

## 9. SUBPAGE
- /pricing — 404. Judul tab: "404: This page could not be found." TIDAK ADA H1 dan H2. Teks persis: "404" dan "This page could not be found." Link header seperti homepage + "Back to home". TIDAK ADA footer, harga, cookie dialog, loader, animasi, atau video.
- /about — 404, identik dengan /pricing.
- /blog — 404, identik dengan /pricing dan /about.
- /contact — LIVE (bukan 404). Judul tab: "Contact • Meridian Studio 21". H1: "Let’s Connect". TIDAK ADA H2 di top view. Label: "Get in Touch", "Purpose of Inquiry", "Contact Details", "General & Partnership". Link: "Book a Call". Email: "hello@meridianstudio21.example". Field form: "Full Name", "Work Email", "Company / Institution", "Message". Tombol: "Submit Inquiry". Teks form (ringkasan): undangan menghubungi Meridian Studio 21. Footer di bawah top TIDAK teramati (halaman tidak di-scroll).
- /careers — REDIRECT ke /career (tunggal, tanpa "s"). Judul tab: "Careers • Meridian Studio 21". H1: "Starts with People. Ends with Infrastructure." H2 (di bawah viewport pertama): "We build with people who understand systems." Tombol: "See Opportunities". Foto kantor (deskripsi page: "Open office space with multiple rows of desks where young people work on laptops") — area foto tampak putih dengan bingkai outline biru tipis di screenshot pertama; dibangun sebagai panel berlabel. TIDAK ADA harga, cookie dialog, loader, animasi, atau video. Footer di bawah top TIDAK teramati.

## 10. FOOTER
- Lihat §7. Form "Talk with" / "an expert at Meridian Studio 21", "E-mail Address", "Subscribe"; kolom Company / Products / Media / Social Media; "©2026Cantor8" (tanpa spasi), "Privacy Policy", "Terms & Conditions", "Cookie Policy", "All Rights Reserved.", "Website by Artemii Lebedev".

## 11. ALUR PENGGUNA
- Hero → stack modular → arsitektur → suite produk → cutting-edge → Newsroom → Let's work together → footer.
- /pricing, /about, /blog → 404; /contact → form kontak; /careers → redirect ke /career.

## 12. YANG BELUM PASTI
- Label teknis kecil di grafik hero tidak semuanya terbaca — tidak dibangun sebagai teks.
- Konten di bawah top /contact dan /careers (termasuk footer) tidak terverifikasi visual.
- Animasi tidak terkonfirmasi bergerak dari screenshot diam; tidak adanya gerakan teramati bukan bukti tidak ada animasi.
- Gambar Newsroom pertama masih pending di dua view berurutan — dibangun sebagai panel berlabel.
- Keyframe spin .8s linear infinite ada di CSS (boilerplate Webflow); loader tidak terlihat di browser.
- Apakah cookie dialog muncul setelah interaksi — tidak terlihat, tidak bisa dibuktikan dari observasi saja.
- H1 counts: 1/0/0/0/1/1 (index/pricing/about/blog/contact/careers — 404 tanpa H1; /careers dihitung dari halaman /career hasil redirect).
- §8A counts: 8 baris (3V/3B/2X); sel Durasi/Easing terisi: 7.
