# Spesifikasi — Harbor Craft Co & Harbor Craft Co (batch 246, #1229)

Situs: https://harborcraftco.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — WordPress + NitroPack).

## §1 Ringkasan
- Homepage: https://harborcraftco.example — judul tab "Harbor Craft Co & Harbor Craft Co | Austin Personal Injury Lawyers". Tidak ada redirect.
- Panel pemblokir SEEN di beranda: modal bertuliskan "Do you have a matter with which our lawyers can help you?" + tombol "NO" / "YES", yang muncul di tengah scroll dan tidak pernah ditutup; dan panel chat fixed di kanan bawah ("Welcome to Harbor Craft Co & Harbor Craft Co PLLC.", "What kind of matter can we assist you with?", tombol jenis perkara "CAR ACCIDENT", "TRUCK ACCIDENT", "MOTORCYCLE ACCIDENT", "WRONGFUL DEATH", "SLIP & FALL", "RIDE SHARE ACCIDENT", "ANIMAL BITE", "Powered by intaker").
- Tidak ada banner cookie, sign-in wall, atau bot check yang SEEN di keenam halaman.
- Yang tetap menempel saat scrolling: header fixed (logo "Harbor Craft Co & Harbor Craft Co PLLC" + "AVAILABLE 24/7" / "TO TAKE YOUR CALL" + "800-TELL-TED" + navigasi "Practice Areas", "About", "Cities Served", "Client Success", "Contact", "Hablamos Español"); tombol hijau "CALL US" fixed kiri bawah; panel chat fixed kanan bawah.
- Scrolling bekerja; Home bekerja; reload bekerja (URL dan judul sama; modal tidak muncul lagi di atas setelah reload).
- H1: teks persis "Austin Personal Injury Lawyers" — SEEN.
- Sub-copy, DIRINGKAS: firma hukum cedera pribadi Austin yang didirikan oleh Ted R. Harbor Craft Co dan Lesley Harbor Craft Co, melayani korban kecelakaan di wilayah Austin; situs menekankan konsultasi gratis dan hasil kasus.
- Heading dalam urutan halaman (level, SEEN vs listing-only): H2 "Injured?" — SEEN, dengan baris "We're on top of it!" dan tombol "REQUEST FREE CONSULTATION" + "CALL 800-TELL-TED"; H1 "Austin Personal Injury Lawyers" — SEEN; H2 "No Fee Unless We Win." — SEEN; H2 "Austin Personal Injury Lawyers Who Care" — SEEN; H2 "We're Part Of The Austin Community" — SEEN (seksi founders di bawahnya terlihat); H3 "We Work On A Contingency Fee Basis" — SEEN; H3 "There Is No Fee Unless We Win" — SEEN; H3 "There Are No Upfront Costs Or Fees" — SEEN; H2 "Key Takeaways" — listing-only (area biru gelap kosong); H2 "Common Personal Injury Cases" — SEEN; H2 "What Damages Are Available After an Accident?" — SEEN; H2 "WHY SHOULD I HIRE A Personal Injury Lawyer Near Me?" — SEEN; H2 "If You Can't Come To Us, We'll Come To You." — SEEN; H2 "FAQ For Austin Personal Injury Lawyer" — SEEN; H2 "What Sets Harbor Craft Co & Harbor Craft Co Apart" — listing-only; H2 "What To Expect When You Hire Harbor Craft Co & Harbor Craft Co" — listing-only; H2 "Our Values" — listing-only; H2 "Our Team" — listing-only; H2 "Where We Practice" — listing-only; H2 "Injured? We're here for you 24/7." — SEEN; H2 "No Fee Unless We Win." (kemunculan kedua) — SEEN; H2 "No Fee Unless We Win" (kemunculan ketiga, tanpa titik) — SEEN; H2 "What Our Clients Say About Us" — listing-only; H2 "Hurt In An Accident? We're Here To Help." — SEEN. Judul seksi menonjol lain SEEN tapi BUKAN elemen heading: "RESULTS: Over $298 Million IN SETTLEMENTS FOR OUR CLIENTS", "Types Of Compensation In An Austin Injury Claim", "The Role Of An Austin Personal Injury Lawyer", "Personal Injury Cases We Handle in Austin".
- Produk/layanan: bidang praktik "Car Accidents", "Truck Accidents", "Motorcycle Accidents", "Boating Accidents", "Pedestrian and Bicycle Accidents", "Premises Liability", "Dog Bites", "Drunk Driving Accidents"; tombol perkara di panel chat "CAR ACCIDENT", "TRUCK ACCIDENT", "MOTORCYCLE ACCIDENT", "WRONGFUL DEATH", "SLIP & FALL", "RIDE SHARE ACCIDENT", "ANIMAL BITE". Angka hasil SEEN: "Over $298 Million" settlements, "$3M Truck Accident Resulting In Head Injury", "Net to Client - $1,375,212", "$2M Back Injury", "Net to Client - $1,400,000".
- Harga: tidak ada — angka "$3M", "$2M", "$1M" dan "Over $298 Million" adalah hasil kasus, bukan harga.
- NAMA testimoni saja: tidak ada — tidak ada testimoni yang diamati, sehingga tidak ada teks testimoni yang dikutip.
- Detail kontak footer sebagai string persis: "800-TELL-TED", "512-948-3428", "1515 S Capital of Texas Hwy Ste 500, Austin, TX 78746", "AUSTIN", "Call Our Austin Personal Injury Attorneys for a Free Consultation", "© 2026 Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC All Rights Reserved", tautan "Sitemap", "Privacy Policy", "Disclaimer", "Careers", "We Speak English", "Nosotros Hablamos Español".
- Jumlah video dan iframe dari listing halaman: beranda — 0 video, 0 iframe.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada gerakan video atau carousel yang diamati; modal muncul di tengah scroll; panel chat tetap fixed.
- Kegagalan pemuatan / area kosong: area "Key Takeaways" tampil sebagai area biru gelap kosong (listing-only).
- Varian setelah reload: URL dan judul yang sama; modal tidak muncul lagi di atas setelah reload; layout lainnya sama.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero H2 "Injured?" + H1 "Austin Personal Injury Lawyers" + strip hasil kasus (teks biasa, bukan heading) + "No Fee Unless We Win." + "Austin Personal Injury Lawyers Who Care" + "We're Part Of The Austin Community" + H3 contingency-fee + "Key Takeaways" + "Common Personal Injury Cases" + "What Damages Are Available After an Accident?" + "WHY SHOULD I HIRE A Personal Injury Lawyer Near Me?" + "If You Can't Come To Us, We'll Come To You." + FAQ + "What Sets Harbor Craft Co & Harbor Craft Co Apart" + "What To Expect When You Hire Harbor Craft Co & Harbor Craft Co" + "Our Values" + "Our Team" + "Where We Practice" + "Injured? We're here for you 24/7." + "No Fee Unless We Win." (×2 lagi) + "What Our Clients Say About Us" + "Hurt In An Accident? We're Here To Help." + footer + modal + panel chat + tombol CALL US).
- `pricing.html` — halaman 404 (H1 "404 Page Not Found" SEEN + "We're Sorry" + "We can't find the page you're looking for." + "The page you requested might have been moved or deleted, or the URL may have been typed incorrectly." + "(512) 948-3428").
- `about.html` — H1 "About Us" SEEN + H2 "About Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC" + H3 "Proven Representation By Local Attorneys Near You" + melayani Travis/Williamson/Bell/Hays + berdiri sejak 1997 + teks sidebar "Contact Our Attorneys For A Free Case Evaluation!" (URL akhir /about-us/).
- `blog.html` — H1 "Austin Personal Injury Law Blog" SEEN + teks hero "Personal Injury Blog" + post terbaru Nov 12, 2026 "What Are the Most Common Types of Distractions While Driving?" + "By Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC" + kategori "Car Accidents" + "Recent Posts" (URL akhir /blog/).
- `contact.html` — H1 "Contact Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC Today" SEEN + "Contact Us: We're Here to Help 24/7" + formulir ("First Name*", "Last Name*", "Email*", "Phone*", "Zip Code", "Describe your case*", "SUBMIT CASE") + "IF YOU CAN'T COME TO US, we'll come to you." + 1 iframe Google Map listing-only (URL akhir /contact-us/).
- `careers.html` — H1 "Join Our Team" SEEN + H2 "Ready To Apply?" + "FILL OUT THE FORM AND WE'LL BE IN TOUCH" + H3 "Ready To Apply? Fill Out The Form Below." + "If you are interested in joining our team please submit your resume below:" (URL akhir /careers/).
- `style.css` — gaya (header sticky; hero; panel chat fixed; tombol CALL US fixed; modal).
- `script.js` — catatan.

## §3 Homepage
- Bagian atas seperti SEEN: header putih dengan logo "Harbor Craft Co & Harbor Craft Co PLLC", "AVAILABLE 24/7" / "TO TAKE YOUR CALL", "800-TELL-TED", dan navigasi "Practice Areas", "About", "Cities Served", "Client Success", "Contact", "Hablamos Español"; hero dengan H2 "Injured?" + "We're on top of it!" + tombol "REQUEST FREE CONSULTATION" + "CALL 800-TELL-TED".
- H1 "Austin Personal Injury Lawyers" SEEN (teks navy besar di bawah hero).
- Strip hasil kasus SEEN (teks biasa, BUKAN heading): "RESULTS: Over $298 Million IN SETTLEMENTS FOR OUR CLIENTS" + "$3M", "$2M", "$2M", "$2M", "$1M" + "$3M Truck Accident Resulting In Head Injury" + "Net to Client - $1,375,212" + "$2M Back Injury" + "Net to Client - $1,400,000" (hasil kasus, bukan harga).
- H2 "No Fee Unless We Win." SEEN; H2 "Austin Personal Injury Lawyers Who Care" SEEN.
- H2 "We're Part Of The Austin Community" SEEN; pendiri "Ted R. Harbor Craft Co", "Lesley Harbor Craft Co".
- H3 "We Work On A Contingency Fee Basis" SEEN; H3 "There Is No Fee Unless We Win" SEEN; H3 "There Are No Upfront Costs Or Fees" SEEN.
- "Key Takeaways" listing-only (area biru gelap kosong).
- H2 "Common Personal Injury Cases" SEEN; judul teks biasa "Personal Injury Cases We Handle in Austin"; bidang praktik "Car Accidents", "Truck Accidents", "Motorcycle Accidents", "Boating Accidents", "Pedestrian and Bicycle Accidents", "Premises Liability", "Dog Bites", "Drunk Driving Accidents".
- H2 "What Damages Are Available After an Accident?" SEEN; judul teks biasa "Types Of Compensation In An Austin Injury Claim".
- H2 "WHY SHOULD I HIRE A Personal Injury Lawyer Near Me?" SEEN; judul teks biasa "The Role Of An Austin Personal Injury Lawyer".
- H2 "If You Can't Come To Us, We'll Come To You." SEEN.
- H2 "FAQ For Austin Personal Injury Lawyer" SEEN (Q01–Q08: fault, bantuan dengan kasus, statute of limitations Texas, nilai klaim, pergi ke pengadilan, langkah setelah kecelakaan mobil, pernyataan terekam, membuktikan pain and suffering).
- H2 "What Sets Harbor Craft Co & Harbor Craft Co Apart" listing-only; H2 "What To Expect When You Hire Harbor Craft Co & Harbor Craft Co" listing-only; H2 "Our Values" listing-only; H2 "Our Team" listing-only; H2 "Where We Practice" listing-only.
- H2 "Injured? We're here for you 24/7." SEEN; H2 "No Fee Unless We Win." (kemunculan kedua) SEEN; H2 "No Fee Unless We Win" (kemunculan ketiga, tanpa titik) SEEN.
- H2 "What Our Clients Say About Us" listing-only (tidak ada nama testimoni); H2 "Hurt In An Accident? We're Here To Help." SEEN.
- Modal: "Do you have a matter with which our lawyers can help you?" + "NO" / "YES" (SEEN; tidak pernah ditutup).
- Panel chat fixed kanan bawah SEEN: "Welcome to Harbor Craft Co & Harbor Craft Co PLLC." + "What kind of matter can we assist you with?" + tombol jenis perkara "CAR ACCIDENT", "TRUCK ACCIDENT", "MOTORCYCLE ACCIDENT", "WRONGFUL DEATH", "SLIP & FALL", "RIDE SHARE ACCIDENT", "ANIMAL BITE" + "Powered by intaker".
- Tombol hijau "CALL US" fixed kiri bawah SEEN.
- Footer: "Call Our Austin Personal Injury Attorneys for a Free Consultation", "800-TELL-TED", "512-948-3428", "1515 S Capital of Texas Hwy Ste 500, Austin, TX 78746", "AUSTIN", "© 2026 Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC All Rights Reserved", tautan "Sitemap", "Privacy Policy", "Disclaimer", "Careers", "We Speak English", "Nosotros Hablamos Español".
- Varian setelah reload: modal tidak muncul lagi di atas; layout lainnya sama.

## §4 Sub-halaman
- /pricing: H1 "404 Page Not Found" SEEN + "We're Sorry" + "We can't find the page you're looking for." + "The page you requested might have been moved or deleted, or the URL may have been typed incorrectly." + "If you need help, please contact us at (512) 948-3428". Tidak ada fakta pricing di URL ini.
- /about (URL akhir /about-us/): H1 "About Us" SEEN + H2 "About Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC" + H3 "Proven Representation By Local Attorneys Near You" + melayani Travis/Williamson/Bell/Hays counties + berdiri sejak 1997 + teks sidebar "Contact Our Attorneys For A Free Case Evaluation!".
- /blog (URL akhir /blog/): H1 "Austin Personal Injury Law Blog" SEEN + teks hero "Personal Injury Blog" + post terbaru Nov 12, 2026 "What Are the Most Common Types of Distractions While Driving?" + "By Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC" + kategori "Car Accidents" + "Recent Posts".
- /contact (URL akhir /contact-us/): H1 "Contact Harbor Craft Co & Harbor Craft Co Accident & Injury Lawyers PLLC Today" SEEN + hero "Contact Us: We're Here to Help 24/7" + formulir "First Name*", "Last Name*", "Email*", "Phone*", "Zip Code", "Describe your case*", "SUBMIT CASE" + "IF YOU CAN'T COME TO US, we'll come to you." + 1 iframe Google Map listing-only (panel berlabel, bukan iframe sungguhan).
- /careers (URL akhir /careers/): H1 "Join Our Team" SEEN + H2 "Ready To Apply?" + "FILL OUT THE FORM AND WE'LL BE IN TOUCH" + H3 "Ready To Apply? Fill Out The Form Below." + "If you are interested in joining our team please submit your resume below:".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing beranda; 1 di HTML mentah (GTM noscript tersembunyi — bukan konten). Gambar: 20 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan video atau carousel yang diamati. Modal muncul di tengah scroll; panel chat dan tombol CALL US tetap fixed.
- Loading: area "Key Takeaways" tampil sebagai area biru gelap kosong (listing-only).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Playfair Display (serif) + Plus Jakarta Sans (sans); var(--sans-font) + var(--serif-font).
- Warna token: teks utama #1b2a4a; hijau aksen #1f7a4d; abu #6c757d / #adb5bd.
- Elemen utama: `header { position:sticky; top:0; z-index:5 }`; `#header { background: var(--body-color); transition: var(--transition) }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): spinner-border .75s linear infinite; spinner-grow .75s linear infinite; progress-bar-stripes 1s linear infinite; gformLoader 1.1s infinite linear; lightbox-zoom-in .4s; lightbox-zoom-out .4s; placeholder-glow 2s ease-in-out infinite; placeholder-wave 2s linear infinite; rpi-skel 1.2s ease-in-out infinite; turn-on-visibility .25s/.35s/.4s.
- Transisi: all 400ms; all .2s ease-in-out; all .3s ease-out; opacity 1s ease; background-color .15s ease-in-out.
- Easing tersering: ease-in-out ×76; ease ×56; ease-out ×3.
- prefers-reduced-motion: ADA (34 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (sticky top:0 di CSS; fixed teramati di browser) | tidak berlaku (header position:sticky top:0 terverifikasi di CSS; fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Tombol "CALL US" fixed kiri bawah + panel chat fixed kanan bawah (teramati di browser) | tidak tercatat (tombol CALL US + panel chat fixed teramati di browser; tidak ada aturan position untuk keduanya di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 3 | Modal "Do you have a matter..." muncul saat scroll | tidak tercatat (modal muncul saat scroll; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Transisi umum (all 400ms) | 0,4 detik (transition:all 400ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Transisi opacity 1s ease | 1 detik (transition:opacity 1s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Spinner-border .75s linear | 0,75 detik (animation:spinner-border .75s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | gformLoader 1.1s linear | 1,1 detik (animation:gformLoader 1.1s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 1 `<iframe>` di listing (Google Map) vs 1 di HTML mentah (GTM noscript) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (34 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing beranda; 1 di HTML mentah (GTM noscript tersembunyi); 1 iframe Google Map listing-only di /contact. Gambar: 20 `<img>` di HTML mentah.
- Area kosong: "Key Takeaways" tampil sebagai area biru gelap kosong (listing-only).

## §10 Testimoni
- Tidak ada — tidak ada testimoni yang diamati, sehingga tidak ada teks testimoni yang dikutip.

## §11 Harga
- Tidak ada harga — angka "$3M", "$2M", "$1M" dan "Over $298 Million" adalah hasil kasus, bukan harga.
- Literal "USD" ×2 di HTML mentah — keduanya hanya konfigurasi mata uang Gravity Forms ("code":"USD" + data-currency), bukan teks yang terlihat di situs; build menulis 0 token literal kode mata uang.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 ("Austin Personal Injury Lawyers"), listing ×1 — sama.
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah ×1 (GTM noscript tersembunyi, bukan konten), listing beranda 0; /contact 1 iframe Google Map listing-only (panel berlabel di build).
- Literal "USD" ×2 di HTML mentah hanya konfigurasi mata uang Gravity Forms, bukan teks yang terlihat; build menulis 0 token literal kode mata uang.
- Area "Key Takeaways" tampil sebagai area biru gelap kosong (listing-only).
- /pricing adalah halaman 404; /about, /blog, /contact, /careers redirect ke /about-us/, /blog/, /contact-us/, /careers/.
