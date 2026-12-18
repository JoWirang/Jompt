# Spesifikasi — Clearway Prime (batch 246, #1230)

Situs: https://clearwayprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — WordPress, Tailwind).

## §1 Ringkasan
- Homepage: https://clearwayprime.example — judul tab "Clearway Prime | Larkfield Personal Injury Lawyers". Tidak ada redirect.
- Panel pemblokir SEEN di beranda: modal bertuliskan "Do you have a matter with which our lawyers can help you?" + tombol "No" / "Yes" di tengah halaman, tidak pernah ditutup sampai reload, menutupi bagian tengah; dan panel live-chat yang diperluas di kanan bawah ("Live Chat Online", "Hi there, have a question? Text us here.", "Mara", "typically replies in a few minutes").
- Tidak ada banner cookie, sign-in wall, atau bot check yang SEEN di keenam halaman.
- Yang tetap menempel saat scrolling: header fixed gelap; panel live-chat kanan bawah.
- Scrolling bekerja; Home bekerja; reload bekerja (URL dan judul sama; setelah reload modal hilang dan chat menciut menjadi tombol "Click for Live Chat").
- H1: teks persis "We Understand What You're Going Through" — SEEN.
- Sub-copy, DIRINGKAS: firma hukum cedera pribadi Larkfield yang menekankan empati dan pengalaman, mengajak korban kecelakaan menghubungi firma untuk konsultasi.
- Heading dalam urutan halaman (level, SEEN vs listing-only): H1 "We Understand What You're Going Through" — SEEN; H2 "CWP Client Reviews" — listing-only (kartu testimoni SEEN, heading tidak jelas SEEN di screenshot); H2 "Larkfield Personal Injury Attorneys" — SEEN; H2 "Practice Areas" — SEEN; H3 "Car Accidents" — SEEN; H3 "Dog Bites" — SEEN; H3 "Motor Vehicle Accidents" — SEEN; H3 "Wrongful Death" — listing-only; H3 "Slip and Fall" — listing-only; H3 "Brain Injuries" — listing-only; H3 "Bicycle Accidents" — listing-only; H3 "Pedestrian Accidents" — listing-only; H2 "Why Choose Us?" — SEEN; H3 "A Personal, Dedicated Approach" — listing-only; H3 "No Fee Unless You Win" — listing-only; H3 "You Work Directly with Your Attorney" — listing-only; H2 "About Us" — SEEN; H2 "Case Results" — SEEN; H2 "The Case Validity Test: Do I Have A Case?" — SEEN; H2 "What Qualifies as a Personal Injury Case?" — SEEN; H3 "A Duty of Care Existed" — SEEN; H3 "That Duty Was Breached" — SEEN; H3 "The Breach Caused Your Injuries" — SEEN; H3 "Your Injuries Caused Damages" — SEEN; H2 "What Types of Compensation Can You Recover?" — SEEN; H3 "Economic Damages" — SEEN; H3 "Non-Economic Damages" — SEEN; H3 "Punitive Damages" — SEEN; H2 "Meet the Partners" — SEEN; H2 "Firm News" — SEEN; H3 "How to Choose the Right Personal Injury Attorney for Your Case" — SEEN; H3 "Larkfield Personal Injury Lawsuit Timeline: How Long Does It Take to Settle?" — SEEN; H3 "What Compensation Can You Expect for a Traumatic Brain Injury (TBI) in Westmora?" — SEEN; H2 "Contact Us" — SEEN; H3 "Schedule Your Free Consultation Today" — SEEN; H5 "CONTACT" — SEEN.
- Produk/layanan: bidang praktik "Car Accidents", "Dog Bites", "Motor Vehicle Accidents", "Wrongful Death", "Slip and Fall", "Brain Injuries", "Bicycle Accidents", "Pedestrian Accidents".
- Harga: tidak ada — angka "$4.5M", "$1.6M", "$1M" adalah hasil kasus, bukan harga.
- NAMA testimoni saja: Andrew Pell, Timothy Dorne, Joseph Marsh, Karen Shaw, John Slade, Drew Weller — kartu testimoni SEEN dengan indikator "1 / 6"; teks kutipan tidak terverifikasi, tidak dikutip.
- Mitra: "Gordon Vale", "Sara Vale", "Bill Vale".
- Detail kontak footer sebagai string persis: "48 W Alder St,", "Larkfield, WM 00521", "DIRECTIONS", "PHONE", "(555) 010-2800", "FAX", "(555) 010-1004", "HOURS", "Monday - Friday", "8am to 5pm", "STAY CONNECTED", "©2026 Clearway Prime LLC. ALL RIGHTS RESERVED", "PRIVACY POLICY".
- Jumlah video dan iframe dari listing halaman: beranda — 0 video, 0 iframe.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada gerakan video atau carousel yang diamati; modal muncul di tengah halaman; panel chat tetap fixed.
- Kegagalan pemuatan / area kosong: tidak ada.
- Varian setelah reload: URL dan judul yang sama; modal hilang; chat menciut menjadi tombol "Click for Live Chat"; layout lainnya sama.

## §2 Struktur halaman
- `index.html` — beranda (header fixed gelap + hero "We Understand What You're Going Through" + "CWP Client Reviews" + "Larkfield Personal Injury Attorneys" + Practice Areas + "Why Choose Us?" + "About Us" + Case Results + "The Case Validity Test: Do I Have A Case?" + "What Qualifies as a Personal Injury Case?" + "What Types of Compensation Can You Recover?" + "Meet the Partners" + "Firm News" + "Contact Us" + footer + modal + panel live-chat).
- `pricing.html` — halaman 404 (H1 "404 Error" SEEN + "The page you are looking for is not here. Please go back or return to the homepage." + "Return to Homepage").
- `about.html` — H1 "About Us" SEEN + "Our Mission" + "Our Approach" / "How we're different".
- `blog.html` — H1 "Blog" listing-only (di bawah "Video Section"; atas SEEN adalah hero yang sama + "Video Section" dengan 5 item "Our Overview", "Client Testimonial", "Meet Attorney and Partner Gordon Vale", "Meet Attorney and Partner Sara Vale", "Meet Attorney and Partner Bill Vale"; post pertama listing-only "How Do You Document Injuries After an Accident in Westmora?", "Posted In Car Accident", "On October 29, 2026").
- `contact.html` — H1 "Contact Us" SEEN + "48 W Alder St, Larkfield, WM 00521", "DIRECTIONS", "(555) 010-2800", "(555) 010-1004", "Monday - Friday 8am to 5pm".
- `careers.html` — halaman 404 (H1 "404 Error" SEEN + "The page you are looking for is not here. Please go back or return to the homepage." + "Return to Homepage").
- `style.css` — gaya (header fixed gelap; hero; modal fixed; panel chat fixed).
- `script.js` — catatan.

## §3 Homepage
- Bagian atas seperti SEEN: header fixed gelap dengan logo "Clearway Prime" + subline "ATTORNEYS AT LAW", navigasi "Home", "About Us", "Practice Areas", "Reviews", "Results", "Resources", "Serving", "Contact Us", dan di kanan atas "Free Consultation" "(555) 010-2800"; hero dengan H1 "We Understand What You're Going Through".
- H2 "CWP Client Reviews" listing-only (kartu testimoni SEEN dengan indikator "1 / 6"; nama Andrew Pell, Timothy Dorne, Joseph Marsh, Karen Shaw, John Slade, Drew Weller — nama saja; teks kutipan tidak terverifikasi).
- H2 "Larkfield Personal Injury Attorneys" SEEN.
- Practice Areas SEEN: H2 "Practice Areas" + H3 "Car Accidents", "Dog Bites", "Motor Vehicle Accidents" (SEEN), H3 "Wrongful Death", "Slip and Fall", "Brain Injuries", "Bicycle Accidents", "Pedestrian Accidents" (listing-only).
- H2 "Why Choose Us?" SEEN + H3 "A Personal, Dedicated Approach", "No Fee Unless You Win", "You Work Directly with Your Attorney" (listing-only).
- H2 "About Us" SEEN.
- Case Results SEEN: H2 "Case Results" + "$4.5M", "$1.6M", "$1M" (hasil kasus, bukan harga).
- H2 "The Case Validity Test: Do I Have A Case?" SEEN.
- H2 "What Qualifies as a Personal Injury Case?" SEEN + H3 "A Duty of Care Existed", "That Duty Was Breached", "The Breach Caused Your Injuries", "Your Injuries Caused Damages" (SEEN).
- H2 "What Types of Compensation Can You Recover?" SEEN + H3 "Economic Damages", "Non-Economic Damages", "Punitive Damages" (SEEN).
- H2 "Meet the Partners" SEEN: "Gordon Vale", "Sara Vale", "Bill Vale".
- H2 "Firm News" SEEN + H3 "How to Choose the Right Personal Injury Attorney for Your Case", "Larkfield Personal Injury Lawsuit Timeline: How Long Does It Take to Settle?", "What Compensation Can You Expect for a Traumatic Brain Injury (TBI) in Westmora?" (SEEN).
- H2 "Contact Us" SEEN + H3 "Schedule Your Free Consultation Today" SEEN + H5 "CONTACT" SEEN.
- Footer: "48 W Alder St,", "Larkfield, WM 00521", "DIRECTIONS", "PHONE", "(555) 010-2800", "FAX", "(555) 010-1004", "HOURS", "Monday - Friday", "8am to 5pm", "STAY CONNECTED", "©2026 Clearway Prime LLC. ALL RIGHTS RESERVED", "PRIVACY POLICY".
- Modal: "Do you have a matter with which our lawyers can help you?" + "No" / "Yes" (SEEN; tidak ditutup sampai reload).
- Panel live-chat kanan bawah SEEN: "Live Chat Online" + "Hi there, have a question? Text us here." + "Mara" + "typically replies in a few minutes".
- Varian setelah reload: modal hilang; chat menciut menjadi tombol "Click for Live Chat"; layout lainnya sama.

## §4 Sub-halaman
- /pricing: H1 "404 Error" SEEN + "The page you are looking for is not here. Please go back or return to the homepage." + "Return to Homepage". Tidak ada fakta pricing di URL ini.
- /about: H1 "About Us" SEEN + "Our Mission" + "Our Approach" / "How we're different".
- /blog: H1 "Blog" listing-only (di bawah "Video Section"; atas SEEN adalah hero yang sama + "Video Section" dengan 5 item "Our Overview", "Client Testimonial", "Meet Attorney and Partner Gordon Vale", "Meet Attorney and Partner Sara Vale", "Meet Attorney and Partner Bill Vale"; post pertama listing-only "How Do You Document Injuries After an Accident in Westmora?", "Posted In Car Accident", "On October 29, 2026").
- /contact: H1 "Contact Us" SEEN + "48 W Alder St, Larkfield, WM 00521", "DIRECTIONS", "(555) 010-2800", "(555) 010-1004", "Monday - Friday 8am to 5pm".
- /careers: H1 "404 Error" SEEN + "The page you are looking for is not here. Please go back or return to the homepage." + "Return to Homepage".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 2 di HTML mentah (1 gform_ajax_frame tersembunyi + 1 di dalam string JS — bukan iframe konten). Gambar: 22 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan video atau carousel yang diamati. Modal muncul di tengah halaman; panel chat tetap fixed.
- Loading: tidak ada kegagalan pemuatan yang diamati.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a high-contrast serif (serif) + a neutral sans (sans); var(--font-primary) + var(--font-secondary) + var(--font-accent).
- Warna token: teks utama #1a1a1a; gelap #20242a; latar panel #f5f5f3.
- Elemen utama: `.lx-has-banner #lx-header { position: fixed }`; `.popup { position:fixed; top:0; right:0; left:0; bottom:0; z-index:9999 }`; `.popup-overlay { background: var(--color-dark); opacity:0.85; position:fixed }`; `.fixed { position: fixed }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): spinCustom 3000ms cubic-bezier(0.4, 0, 0.2, 1) forwards; swiper-preloader-spin 1s infinite linear; loading .4s ease .2s/.4s/0s infinite alternate; keyframes animate.css (backInDown/Left/Right/Up, backOut*, bounce, bounceIn*, fadeIn, fadeInDown/Left/Right/Up + Big).
- Transisi: .125s ease-in-out width; all 0.125s/0.25s ease-in-out; opacity 200ms ease-in-out, visibility 200ms, transform 400ms cubic-bezier(0.17, 0.66, 0.34, 0.98); opacity 300ms + height 800ms cubic-bezier(0.17, 0.66, 0.34, 0.98); opacity 400ms + transform 1200ms cubic-bezier(0.17,0.66,0.34,0.98); opacity ease-in-out 1.5s + transform ease-in-out 1.5s; transform 800ms ease-in-out.
- Easing tersering: ease-in-out ×50; ease-in ×33; cubic-bezier(.215,.61,.355,1) ×28; cubic-bezier(.55,.055,.675,.19) ×24; cubic-bezier(.175,.885,.32,1) ×24; ease ×21; ease-out ×15.
- prefers-reduced-motion: ADA (1 penyebutan di CSS — @media (prefers-reduced-motion:reduce) menetapkan animation-duration 1ms).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed gelap (.lx-has-banner #lx-header position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Modal fixed fullscreen (.popup position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Panel live-chat fixed kanan bawah (teramati di browser) | tidak tercatat (panel live-chat fixed teramati di browser; tidak ada aturan position untuk panel chat di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 4 | spinCustom 3000ms cubic-bezier(0.4,0,0.2,1) | 3 detik (animation:spinCustom 3000ms cubic-bezier(0.4, 0, 0.2, 1) forwards, terverifikasi di CSS) | cubic-bezier(0.4, 0, 0.2, 1) | Terverifikasi |
| 5 | Transisi opacity 400ms ease-in-out + transform 1200ms cubic-bezier(0.17,0.66,0.34,0.98) | 0,4 detik / 1,2 detik (transition:opacity 400ms ease-in-out, transform 1200ms cubic-bezier(0.17,0.66,0.34,0.98), terverifikasi di CSS) | ease-in-out / cubic-bezier(0.17, 0.66, 0.34, 0.98) | Terverifikasi |
| 6 | Transisi transform 800ms ease-in-out | 0,8 detik (transition:transform 800ms ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Animasi loading .4s ease infinite alternate | 0,4 detik (animation:loading .4s ease .2s infinite alternate, terverifikasi di CSS) | ease | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 2 `<iframe>` di HTML mentah vs 0 di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 2 di HTML mentah (1 gform_ajax_frame tersembunyi + 1 di dalam string JS — bukan iframe konten). Gambar: 22 `<img>` di HTML mentah.
- Area kosong: tidak ada.

## §10 Testimoni
- Nama saja: Andrew Pell, Timothy Dorne, Joseph Marsh, Karen Shaw, John Slade, Drew Weller — kartu testimoni SEEN dengan indikator "1 / 6"; teks kutipan tidak terverifikasi, tidak dikutip.

## §11 Harga
- Tidak ada harga — angka "$4.5M", "$1.6M", "$1M" adalah hasil kasus, bukan harga.
- Literal "USD" ×2 di HTML mentah — keduanya hanya konfigurasi mata uang Gravity Forms ("code":"USD" + data-currency), bukan teks yang terlihat di situs; build menulis 0 token literal kode mata uang.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 ("Larkfield Personal Injury Lawyers"), listing ×1 ("We Understand What You're Going Through") — TEKS BERBEDA. Build mengikuti observasi browser; temuan mentah dicatat di sini menunggu Moy.
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah ×2 (1 gform_ajax_frame tersembunyi + 1 di dalam string JS — bukan iframe konten), listing 0 — sama dalam hal konten.
- Literal "USD" ×2 di HTML mentah hanya konfigurasi mata uang Gravity Forms, bukan teks yang terlihat; build menulis 0 token literal kode mata uang.
- /pricing dan /careers adalah halaman 404; /blog H1 "Blog" listing-only.
