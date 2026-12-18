# SPESIFIKASI REPLIKA — Kestrel Works North (#805, Lapa, batch 161)

## 1. IDENTITAS
- Situs: Kestrel Works North (formerly DesignStudio) — https://kestrelworksnorth.example
- Nomor: #805 (fase 2 Lapa)
- Folder: `lapa/Kestrel Works North/`
- Judul tab homepage: "Kestrel Works North – Formerly DesignStudio | Creative, Branding & Design Agency"

## 2. RINGKASAN
Kestrel Works North adalah creative, branding & design agency (dulu DesignStudio) dengan studio LDN/NYC/DXB. Homepage: TANPA H1; headline pinned yang crossfade ("A BET ON THE FUTURE." → "A BELIEF IN HUMAN CREATIVITY."); gambar work TIDAK PERNAH termuat (0 decoded, area krem kosong) — kegagalan loading dicatat di build/§12. /pricing 404 (tanpa H1); /about H1 "THE DEFINING MOMENTS THAT TURN BRANDS INTO CULTURAL FORCES"; /blog redirect ke /news (H1 "THE LATEST FROM Kestrel Works North", 8 artikel); /contact H1 "WHAT'S YOUR NEXT DEFINING MOMENT?"; /careers H1 "CREATE WHAT'S NEXT" (7 role, tanpa gaji). Cookie banner ACCEPT/DENY di semua halaman kecuali /pricing. TIDAK ADA harga di mana pun. 1 &lt;video&gt; di HTML mentah (tidak dibangun sebagai video).

## 3. STRUKTUR NAVIGASI
- Header: logo "Kestrel Works North"; link "WORK", "ABOUT", "NEWS", "COLLECTIONS", "CAREERS", "CONTACT"; tombol "View Dark Mode".
- Footer (hitam): studio LDN/NYC/DXB; "INSTAGRAM", "LINKEDIN", "PRIVACY"; "A private limited company incorporated in England and Wales under company number 10063271."; "Registered at 1st Floor, 12-16 Clerkenwell Road," "London, EC1M 5PQ".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): krem #fafafa, #c8c8c0; abu-abu #ccc, #ddd, #e2e2e2, #999, #aaadb0; hitam #000, #222, #333; biru #3898ec, #0082f3; kuning #ff0; pink muda #ffdede; putih #fff.
- Font (terminal): "Grtsk", "GrtsPeta", "FKGroteskMono".
- Ukuran teks: tidak tercatat di CSS (daftar font-size kosong). Breakpoint Webflow: 991/767/479 (max-width) + 768 (min-width). Container max-width: tidak tercatat di CSS. Radius: tidak tercatat di CSS. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease (4×), cubic-bezier(.25,.46,.45,.94) (3×), ease-in (1×), cubic-bezier(.48,.04,.52,.96) (1×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: foto full-screen matahari di atas laut dengan burung terbang (panel berlabel — gambar tidak pernah termuat saat observasi); TIDAK ADA teks headline yang terbaca di hero; tidak ada kontrol video.
2. Headline pinned (H2): "A BET ON THE FUTURE." lalu crossfade ke "A BELIEF IN HUMAN CREATIVITY." — tetap di tengah saat scroll, baris work bergerak ke atas di bawahnya dan kadang tumpang tindih (mis. "TRUSTPILOT" / "A BET ON THE FUTURE." / "BRAND, GLOBAL" tumpang tindih di tengah).
3. Daftar work (masing-masing "BRAND, GLOBAL" kecuali dicatat): "UFC", "TRUSTPILOT", "ROYAL COMMISSION FOR ALULA", "EUROSTAR", "AIRBNB", "RAINBOW 6 SIEGE X" ("CAMPAIGN, GLOBAL"), "XBOX" ("CAMPAIGN, GLOBAL"), "SEE ALL WORK". Tombol "VIEW WORK" di tengah saat scroll antara Airbnb dan Rainbow 6 Siege X.
4. Footer hitam (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. TIDAK ADA statistik.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA (observasi browser dan raw HTML konsisten: 0 &lt;h1&gt;).
- H2: "A BET ON THE FUTURE."; "A BELIEF IN HUMAN CREATIVITY."
- Loading: masalah serius dan berulang. Di atas, cek gambar melaporkan 0 gambar HTML decoded. Di hampir setiap langkah scroll, 1–2 gambar dilaporkan pending (mis. 844 × 570, 768 × 518, 507 × 570, 1840 × 921), dan 0 pernah dilaporkan decoded selama scroll homepage. Secara visual, gambar work tidak pernah muncul: sebagian besar viewport berupa krem pucat kosong tempat gambar seharusnya, hanya headline pinned dan baris judul/kategori work yang terlihat.
- Animasi/gerakan: homepage sangat scroll-driven/pinned. Scroll pertama 0,7 layar tidak menghasilkan perubahan visual. Headline tetap di tengah dan pinned sementara baris work bergerak ke atas di bawahnya, kadang tumpang tindih. Headline pinned kemudian berubah/crossfade dari "A BET ON THE FUTURE." ke "A BELIEF IN HUMAN CREATIVITY." Tidak ada gerakan lain yang teramati (mis. burung atau matahari di hero tidak bergerak antar tampilan statis).
- Reload: satu reload dilakukan di footer. Halaman reload berhasil, URL dan judul sama, posisi scroll kembali ke footer. Di screenshot segera setelah reload, cookie banner tidak terlihat, meskipun teksnya tetap ada di page content; banner terlihat lagi di sub-halaman berikutnya.
- Cookie banner: teks "This website uses cookies to enhance your experience when viewing our site. Learn more by reading our privacy policy." ("privacy policy" link oranye). Tombol "ACCEPT" dan "DENY" dalam dua kotak outline di kanan bawah. Tidak ditutup saat observasi. Di homepage pada footer, banner menutupi sebagian teks nomor perusahaan.
- Video/iframe: TIDAK ADA elemen video atau iframe yang terdaftar/teramati di enam halaman. Hero tampak sebagai foto full-screen; dari halaman yang terlihat saja tidak dapat dipastikan apakah itu gambar diam, video, atau canvas; tidak ada kontrol player.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Pinned headline crossfade | headline pinned berubah/crossfade saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Hover/main image cycles | animation main-image-cycle 750ms infinite; hover-image-1/2-cycle 750ms infinite ada di CSS | tidak tercatat | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Transitions (all .2s) | transition all .2s cubic-bezier(.25,.46,.45,.94) ada di CSS | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 5 | Margin-left transition | transition margin-left .5s cubic-bezier(.48,.04,.52,.96) ada di CSS | cubic-bezier(.48,.04,.52,.96) | terverifikasi |
| 6 | Loader | 1 "loader" di HTML mentah hanya komentar JS "// kill/skip loader"; tidak ada elemen loader teramati di browser | tidak tercatat | terverifikasi |
| 7 | Video | 1 <video> di HTML mentah (autoplay, loop, muted, playsinline); hero tampak sebagai foto, tidak ada kontrol player teramati di browser | tidak tercatat | terverifikasi |
| 8 | Gambar homepage | 0 decoded, 1–2 pending di hampir semua langkah scroll homepage; gambar work tidak pernah tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar /news & /contact | gambar utama /news 1840×846 pending; gambar /contact 912×31 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Scroll-driven pinned layout | headline tetap pinned sementara baris work bergerak ke atas (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Headline pinned: H2 tetap di tengah (CSS position sticky) saat scroll; baris work bergerak ke atas di bawahnya.
- Tombol "VIEW WORK" dan "SEE ALL WORK" (statis).
- Cookie banner: tombol "ACCEPT"/"DENY" menutup banner (interaksi replika).
- Semua gambar work sebagai panel berlabel kosong (mencerminkan kegagalan loading yang teramati).
- Tombol "View Dark Mode" di header (statis — perilaku dark mode tidak teramati).

## 9. SUBPAGE
- /pricing — 404. TIDAK ADA H1/H2. Teks tersebar/tumpang tindih di latar pucat: "THIS LINK APPEARS TO BE BROKEN", "PAGE NOT FOUND", "SOMETIMES IT TAKES A WRONG TURN TO GET YOU IN THE RIGHT PLACE", "SORRY WE CAN'T FIND THE PAGE YOU'RE LOOKING FOR", "YOU APPEAR TO BE LOST" (diulang di page content). Gambar full-screen (1919 × 998) dilaporkan pending di (0, 0); latar tampak krem pucat polos. TIDAK ADA harga; TIDAK ADA cookie banner.
- /about — H1 "THE DEFINING MOMENTS THAT TURN BRANDS INTO CULTURAL FORCES"; eyebrow "OUR FOCUS". Copy (ringkasan): halaman memperkenalkan pekerjaan dari ide kreatif dan implementasi strategis "to IPOs and beyond", bekerja dengan para pemimpin untuk mengubah momen kritis menjadi momentum perusahaan. Di tepi bawah, tab/kata "EA", "TUI", "AIRBNB" terlihat. Heading lain di bawah atas: "OUR CAPABILITIES", "MEET THE TEAMS". Gambar: 0 pending, 0 decoded di atas; tidak ada kegagalan gambar kosong yang dilaporkan di halaman ini. TIDAK ADA harga; tidak ada video/iframe. Cookie banner ada.
- /blog — redirect ke /news. H1 "THE LATEST FROM Kestrel Works North"; eyebrow "NEWS". H2 (judul artikel, sesuai urutan): "ONE VOICE, MILLIONS STRONG: EVOLVING THE TRUSTPILOT BRAND", "BRAND IS THE AMPLIFIER. GTA 6 IS PROOF.", "WE'RE PROUD TO BE A B CORP", "Kestrel Works North'S NEW GLOBAL LEADERSHIP TEAM TAKES THE HELM", "THE UNIVERSE IN A SINGLE SPIN: THE POWER OF A SIMPLE, BOLD IDEA", "THE RENAISSANCE OF REINVENTION: WHEN BRANDS DARE TO CHANGE", "Kestrel Works North ACQUIRES INFLAMMABLE", "DESIGNSTUDIO IS NOW Kestrel Works North". Loading: area kosong krem pucat besar di bawah H1, satu gambar pending di (32, 554), ukuran 1840 × 846 — gambar artikel pertama belum termuat. Cookie banner ada.
- /contact — H1 "WHAT'S YOUR NEXT DEFINING MOMENT?"; eyebrow "CONTACT". H2 di atas: "LDN", "NYC", "DXB". Detail studio: LDN "1st Floor, 12-16 Clerkenwell Road," "London," "EC1M 5PQ," "United Kingdom", "hello@kestrelworksnorth.example", "+44 (0)203 882 7872", "GOOGLE MAP"; NYC "The Refinery at Domino Offices" "300 Kent Avenue," "Suite 610" "Brooklyn, NY 11249", "hello@kestrelworksnorth.example", "+1 917 261 6121", "GOOGLE MAP"; DXB "Office 202B Building 7, D3 - Dubai Design District" "Dubai," "UAE", "hello@kestrelworksnorth.example", "+971 4 580 3738", "GOOGLE MAP". TIDAK ADA form kontak yang terlihat di atas halaman. Loading: ruang kosong krem pucat besar antara H1 dan heading studio; satu gambar pending di (960, 589), ukuran 912 × 31. Cookie banner ada.
- /careers — H1 "CREATE WHAT'S NEXT" (bagian bawah terpotong di tepi bawah viewport pertama; bagian atas halaman sebagian besar krem pucat kosong di atasnya). Eyebrow "CAREERS". Copy: "Kestrel Works North is a bet on the future, and a belief in human creativity." + ringkasan: orang harus membentuk cara orang lain berinteraksi dengan dunia dan menjelajahi kreativitas; "If you feel the same, now's the time to show it."; perspektif beragam memperbaiki segalanya dan lamaran dari latar belakang non-tradisional disambut aktif. H2 (judul pekerjaan, semua "Kestrel Works North"): "MARKETING MANAGER" — "London"; "CLIENT MANAGER" — "London"; "SENIOR CLIENT MANAGER" — "New York"; "DESIGN DIRECTOR" — "London"; "SENIOR STRATEGIST" — "London"; "SENIOR DESIGNER" — "New York"; "MIDWEIGHT DESIGNER" — "New York". Kontrol "FILTER" juga terdaftar. TIDAK ADA gaji atau harga lain. Loading: satu gambar pending di (798, 754), ukuran 307 × 0; tidak ada kegagalan gambar yang terlihat selain area kosong besar di atas. Cookie banner ada.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Hero → headline pinned → daftar work → footer. /blog → /news; /pricing 404; /about, /contact, /careers live.

## 12. YANG BELUM PASTI
- Raw HTML H2 berbentuk sentence case ("A bet on the future.") vs tampil browser ALL-CAPS ("A BET ON THE FUTURE.") — build memakai bentuk tampil browser. Daftar work raw HTML menyertakan "Royal Ballet & Opera" yang tidak ada di daftar work yang teramati browser — tidak dibangun (build mengikuti observasi browser).
- 1 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, Webflow; poster "further-hero-video-final-poster-00001.jpg") — hero tampak sebagai foto di browser dan tidak ada kontrol player teramati; tidak dibangun sebagai video.
- 53 "cookie"; 1 "loader" (hanya komentar JS); 0 iframe; 0 "USD".
- H1 counts: 0/0/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 11.
