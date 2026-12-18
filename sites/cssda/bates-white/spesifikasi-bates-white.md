# Spesifikasi — Ridgeline Prime Economic Consulting (batch 246, #1226)

Situs: https://ridgelineprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://ridgelineprime.example — judul "Ridgeline Prime Economic Consulting". Redirect ke www diamati untuk beranda dan semua sub-halaman. Tidak ada redirect lain yang diamati.
- Panel pemblokir SEEN di setiap halaman yang dikunjungi: banner cookie fixed di bawah — "By using this site, you agree to our updated Cookie Policy, Privacy Policy, and our Terms & Conditions." dengan tombol "MANAGE COOKIES", "REJECT COOKIES", "ACCEPT AND CLOSE". Ia tidak diklik atau ditutup, sesuai instruksi.
- Tidak ada modal, pop-up, sign-in wall, atau bot check yang SEEN di keenam halaman.
- Yang tetap menempel saat scrolling: header atas — utility bar hijau tua ("About", "News & publications", "Contact", ikon search) dan bar navigasi utama putih ("Ridgeline Prime ECONOMIC CONSULTING", "Professionals", "Expertise", "Analytics & AI", "Engagements", "Careers") — tetap terlihat di atas di setiap screenshot scroll; banner cookie tetap fixed di bawah sepanjang waktu, menutupi strip halaman di bawahnya.
- Scrolling bekerja: langkah scroll ~0,7 layar menggerakkan konten dan mencapai footer. Home bekerja: satu kali tekan Home kembali ke atas/hero. Reload bekerja: satu kali reload kembali ke atas yang sama, URL dan judul yang sama, dengan banner cookie lagi.
- H1: TIDAK ADA — tidak ada heading level 1 di listing halaman. "The course is clear." adalah teks biasa, SEEN, bukan ditandai sebagai H1.
- Sub-copy, DIRINGKAS: Ridgeline Prime menampilkan diri sebagai firma konsultan ekonomi yang timnya yang berpengalaman memakai analisis ketat untuk memberi jawaban yang jelas dan membantu klien menavigasi tantangan kompleks.
- Heading dalam urutan halaman (SEEN vs listing-only): H2 "Grow your career and thrive within a supportive team." — SEEN (seksi THE PATH); H2 "News & publications" — SEEN; H2 "Get in touch." — SEEN (pita footer). Label seksi "OUR EXPERTS", "THE STANDARD", "THE ENGAGEMENTS", "THE PATH" dan "THE LATEST" adalah teks biasa di listing, bukan heading. Tidak ada heading lain di listing.
- Produk/layanan unggulan, nama persis: tidak ada produk untuk dijual dan tidak ada harga di beranda — secara eksplisit tidak ada. Area praktik/layanan yang dinamai, SEEN di seksi engagements, adalah "Antitrust & Competition". Ahli unggulan SEEN/listing: "Assaph Aharoni", "Tetyana Shvydko", "Collin Cain" dan "Joseph Farrell".
- NAMA testimoni saja: tidak ada — tidak ada seksi testimoni atau nama testimoni yang SEEN di beranda.
- Detail kontak footer, string persis: "Ridgeline Prime Economic Consulting", "2001 K St, NW", "North Building, Suite 500", "Washington, DC 20006", "202.408.6110", "© 2026 Ridgeline Prime, All Rights Reserved". Ikon/tautan LinkedIn dan YouTube SEEN di footer; labelnya sebagian listing-only, dan baris footer terbawah sebagian tertutup banner cookie yang fixed di screenshot.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada gerakan atau animasi yang diamati di screenshot yang diambil; seksi tampak statis antar langkah scroll. Tidak ada durasi yang dinyatakan.
- Kegagalan pemuatan / area kosong: tidak ada yang diamati; pengecekan gambar alat melaporkan gambar ter-decode dengan 0 pending/tidak tersedia di atas, dan tidak ada area kosong yang SEEN. Banner cookie yang fixed menutupi strip bawah di screenshot.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero navy gelap + OUR EXPERTS + THE STANDARD + THE ENGAGEMENTS + THE PATH + THE LATEST + Get in touch + footer + banner cookie).
- `pricing.html` — halaman 404 (H1 "PAGE NOT FOUND" SEEN + "We're sorry, but the page you're looking for doesn't exist." + "SEARCH" + "RETURN TO HOMEPAGE").
- `about.html` — H1 "OUR FIRM" SEEN + H2 "Innovative economic experts delivering tailored advice for complex challenges." + firma didirikan 1999 (URL akhir /about/ourfirm).
- `blog.html` — halaman 404 (H1 "PAGE NOT FOUND" SEEN + teks yang sama seperti /pricing).
- `contact.html` — H1 "Contact us" SEEN + formulir "First name*" / "Last name*" / "Company name*" / "Phone number*" / "Email address*" / "Your message" + gambar kode captcha SEEN sebagian + alamat dan telepon Washington.
- `careers.html` — H1 "CAREERS AT Ridgeline Prime" SEEN + H2 "Join a thriving, inclusive community" + tombol "VIEW OPENINGS" + tautan "ON THIS PAGE" (URL akhir /careers/overview).
- `style.css` — gaya (header fixed; hero navy; banner cookie sticky bawah).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: utility bar hijau tua dan bar navigasi putih seperti di atas; hero navy gelap dengan label "ECONOMIC CONSULTING", teks putih besar "The course is clear.", copy pendukung di bawahnya dan tombol hijau "OUR EXPERTISE"; gambar dedaunan/bambu hijau tinggi di kanan hero.
- H1: TIDAK ADA ("The course is clear." teks biasa).
- Ringkasan: firma konsultan ekonomi yang timnya yang berpengalaman memakai analisis ketat untuk memberi jawaban yang jelas dan membantu klien menavigasi tantangan kompleks (lihat §1).
- Heading dalam urutan halaman (SEEN): H2 "Grow your career and thrive within a supportive team."; H2 "News & publications"; H2 "Get in touch." Label seksi "OUR EXPERTS", "THE STANDARD", "THE ENGAGEMENTS", "THE PATH", "THE LATEST" adalah teks biasa.
- Produk/layanan: "Antitrust & Competition" (SEEN); ahli "Assaph Aharoni", "Tetyana Shvydko", "Collin Cain", "Joseph Farrell"; tidak ada produk untuk dijual, tidak ada harga.
- Footer: "Ridgeline Prime Economic Consulting"; "2001 K St, NW"; "North Building, Suite 500"; "Washington, DC 20006"; "202.408.6110"; "© 2026 Ridgeline Prime, All Rights Reserved"; LinkedIn · YouTube.
- Banner cookie: "By using this site, you agree to our updated Cookie Policy, Privacy Policy, and our Terms & Conditions." + "MANAGE COOKIES" / "REJECT COOKIES" / "ACCEPT AND CLOSE" (SEEN di setiap halaman; tidak pernah ditutup).
- Varian setelah reload: tidak ada perubahan yang terlihat — hero, header, dan banner cookie yang sama, URL dan judul yang sama.

## §4 Sub-halaman
- /pricing: H1 "PAGE NOT FOUND" (level 1, SEEN). Fakta kunci di atas, SEEN: "We're sorry, but the page you're looking for doesn't exist.", "SEARCH" dan "RETURN TO HOMEPAGE". Tidak ada konten pricing dan tidak ada harga.
- /about (/about/ourfirm): H1 "OUR FIRM" (SEEN). H2 "Innovative economic experts delivering tailored advice for complex challenges." (SEEN). Fakta kunci di atas, diringkas: firma didirikan tahun 1999 dan menampilkan diri sebagai firma konsultan ekonomi yang memberikan nasihat yang disesuaikan; gambar gedung/tim ditampilkan di atas.
- /blog: H1 "PAGE NOT FOUND" (level 1, SEEN). Fakta kunci di atas, SEEN: sama seperti /pricing. Tidak ada konten blog.
- /contact: H1 "Contact us" (SEEN). Fakta kunci di atas: formulir kontak dengan kolom "First name*", "Last name*", "Company name*", "Phone number*", "Email address*", "Your message" dan gambar kode captcha (SEEN sebagian; daftar kolom lengkap dari listing). Alamat dan telepon Washington "202.408.6110" dan alamat "2001 K Street NW, North Building Suite 500, Washington DC 20006" ada di listing halaman ini.
- /careers (/careers/overview): H1 "CAREERS AT Ridgeline Prime" (SEEN). H2 "Join a thriving, inclusive community" (SEEN). Fakta kunci di atas, diringkas: bergabung berarti komunitas yang beragam dan inklusif, kolaborasi, mentorship, pelatihan dan benefit yang mendukung keseimbangan kerja-hidup; tombol hijau "VIEW OPENINGS" SEEN; tautan "ON THIS PAGE" SEEN/listing: "Career paths", "The work we do", "Professional development", "Benefits & perks", "Favorite things".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 19 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot; seksi tampak statis antar langkah scroll. Tidak ada durasi yang dinyatakan.
- Loading: tidak ada kegagalan pemuatan atau area kosong yang diamati; gambar ter-decode dengan 0 pending/tidak tersedia di atas.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "apertura" (sans) + "p22-mackinac-pro" (serif) — Adobe Typekit (font-family:"apertura",sans-serif; font-family:"p22-mackinac-pro",serif).
- Warna token: hijau tua #07453C (--dark-green); hijau terang #00B451 (--bright-green); tan #F1EBD1 (--tan); putih #fff; hitam #000.
- Elemen utama: `#header { position:fixed; z-index:2000; top:0; left:0; right:0; max-width:var(--max-width); height:120px; background:#fff }`; `#cookieBanner { position:sticky; z-index:9999; bottom:0 }`; container max-width 1280px (--max-width), body-side-padding 16px.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): reloadRotate 600ms linear 10 (ikon reload captcha); keyframes reloadRotate saja.
- Transisi: all 0.3s ease; all 150ms; all 350ms; width 350ms ease-in-out; opacity 250ms linear; fill 0.5s ease-out; fill 0.3s, opacity 0.3s; opacity 0.25s; left 0.7s (nav mobile); top .1s/.2s cubic-bezier.
- Easing tersering: ease ×25; cubic-bezier(.33333, .66667, .66667, 1) ×2; cubic-bezier(.55, .055, .675, .19) ×2; cubic-bezier(.33333, 0, .66667, .33333) ×2; cubic-bezier(.215, .61, .355, 1) ×2.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (#header) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Banner cookie sticky bawah (#cookieBanner) | tidak berlaku (position:sticky bottom:0, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Transisi umum (all .3s ease) | 0,3 detik (transition:all 0.3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Transisi all 150ms | 0,15 detik (transition:all 150ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Transisi all 350ms | 0,35 detik (transition:all 350ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Ikon reload captcha (reloadRotate 600ms linear) | 0,6 detik (animation:reloadRotate 600ms linear 10, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi width 350ms ease-in-out | 0,35 detik (transition:width 350ms ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 19 `<img>` di HTML mentah.
- Area kosong: tidak ada yang diamati; banner cookie yang fixed menutupi strip bawah di screenshot.

## §10 Testimoni
- Tidak ada — tidak ada seksi testimoni atau nama testimoni yang SEEN di beranda.

## §11 Harga
- Tidak ada harga yang ditampilkan untuk produk/layanan mana pun di beranda — secara eksplisit tidak ada.
- Tidak ada literal "USD" di HTML mentah (0 penyebutan).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×0, listing ×0 — sama (beranda tanpa H1).
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Banner cookie yang fixed menutupi strip bawah setiap screenshot, sehingga bagian paling bawah footer dan sebagian tampilan atas menjadi listing-only alih-alih SEEN.
- /pricing dan /blog adalah halaman 404 (dikirim sebagai halaman 404, bukan konten pricing/blog).
- Semua halaman redirect ke versi www (https://ridgelineprime.example).
