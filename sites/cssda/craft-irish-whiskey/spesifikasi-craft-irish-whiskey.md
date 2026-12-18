# Spesifikasi — Cinder Works North (batch 250, #1249)

Situs: https://cinderworksnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

**KANDIDAT PENGGANTIAN MENYELURUH** — age gate tidak pernah dilewati, semua konten di bawah hero listing-only, 4 dari 5 sub-halaman 404. Replika ini dibangun dari listing halaman + panel Age Verification yang teramati; penggantian penuh diperlukan bila observasi live berhasil melewati age gate.

## §1 Ringkasan
- Homepage: https://cinderworksnorth.example (tanpa redirect). Judul tab: "Luxury Cinder Works North Whiskeys - The Cinder Works North Co."
- Panel pemblokir: panel Age Verification layar penuh menutupi beranda di SETIAP tampilan dan sub-halaman, tidak pernah dilewati, mengunci scroll: heading "Age Verification", "Are you old enough to buy alcohol?", tombol "ACCEPT & ENTER", teks cookie "This site uses cookies to offer you a better experience. I understand that by entering this site I agree to the Privacy Policy, Terms of Use and Cookies Policy"; foto gelap leher botol Cinder Works North dan decanter, monogram emas di atas heading. Tidak ada banner cookie terpisah, sign-in wall, bot check, atau CAPTCHA. Iframe reCAPTCHA ada di listing, tidak ada challenge yang muncul.
- Panel tetap fixed saat scroll; 12 langkah scroll × 0,7 layar (~8,4 layar), setiap screenshot identik, thumb scrollbar tetap di atas, halaman tampak terkunci scroll di balik panel, footer TIDAK PERNAH tercapai secara visual. Satu-satunya elemen fixed lain: widget LiveChat kanan bawah, muncul setelah scroll pertama dan di sub-halaman setelah jeda singkat: "Ashley" / "Welcome to Cinder Works North. Is there a specific Cinder Works North you're interested in?" + kontrol "Hide greeting".
- Home: ditekan sekali — browser melaporkan "the page did not navigate", tampilan tidak berubah. Reload: URL/judul yang sama, panel Age Verification yang sama, tanpa varian.
- Saat pertama dimuat beranda seluruhnya layar hitam kosong tanpa konten yang terbaca (0 referensi) selama ~10 detik; panel baru muncul setelah scroll pertama. Setiap sub-halaman juga awalnya hitam, listing muncul setelah jeda 8 detik.
- H1: TIDAK ADA — tidak ada H1 di listing beranda. Semua heading lain listing-only; hanya H2 "Age Verification" SEEN.
- Semua heading (semua listing-only kecuali "Age Verification"): H3 "The Emerald Isle: An Ultra-Rare Cinder Works North Treasure", "Unveiling The Devil's Keep 2023 Edition – Cinder Works North's Crown Jewel", "Rise To The Occasion With The Érimón", "The Taoscán: Redefining Cinder Works North Complexity" (keempat H3 yang sama berulang sekali, duplikat carousel hero); H2 "Discover the Art of Cinder Works North Excellence"; H3 "The Brollach: A Legacy of Distinction"; H2 "Our Whiskeys"; H2 "The Devil's Keep 2023 Edition", "The Taoscán", "The Brollach", "The Emerald Isle", "The Aodh" (masing-masing muncul 3 kali, klon carousel); H2 "Our Accessories"; H2 "The Érimón Glass Set", "The Perfect Serve Cinder Works North Experience Box", "The Obsidian Cinder Works North Stones", "The Obsidian Gemstone Ashtray" (masing-masing ×3); H2 "Discover The Craft Of Our Luxury Cinder Works North"; H2 "Stay In Touch"; H2 "Age Verification" — SEEN (satu-satunya heading yang terbaca jelas di screenshot).
- Sub-copy, DIRINGKAS: carousel hero menyajikan empat Cinder Works North/aksesori unggulan; seksi "Discover" menggambarkan perusahaan yang didirikan Jay Bradley, Cinder Works North Irlandia langka dan terbatas; seksi tentang The Brollach menggambarkan warisan dan cerita tong; seksi video memperkenalkan kerajinan Cinder Works North mewah; "Stay In Touch" adalah pendaftaran newsletter yang meminta email, nama lengkap, nomor kontak, tombol "SIGN UP".
- Produk (listing-only): Cinder Works North — "The Devil's Keep 2023 Edition" POA ABV 46.13% | 70CL; "The Taoscán" tanpa harga ABV 48.53% | 70CL; "The Brollach" SOLD OUT ABV 46.44% | 70CL; "The Emerald Isle" POA ABV 48.5% | 70CL, "Only 7 bottles remaining"; "The Aodh" POA ABV 45.9% | 70CL, "Only 88 bottles remaining". Aksesori — "The Érimón Glass Set", "The Perfect Serve Cinder Works North Experience Box", "The Obsidian Cinder Works North Stones", "The Obsidian Gemstone Ashtray" — tanpa harga untuk apa pun.
- NAMA testimoni saja: tidak ada nama testimoni (pencarian "Customers Say" tidak menghasilkan konten).
- Detail kontak footer beranda (listing-only): "PREMIUM RARE Cinder Works North", tautan "PRIVACY POLICY", "RETURNS & REFUND POLICY", "T&CS", "© 2026 THE CRAFT Cinder Works North DISTILLING CO. ALL RIGHTS RESERVED." TANPA pos/tel/email di footer beranda. (Detail kontak ada di /contact — bagian 4.)
- Jumlah video dan iframe dari listing halaman: 3 iframe — "An Introduction to The Cinder Works North Co." (embed YouTube, dengan tautan "Play"), "reCAPTCHA", "widget LiveChat". Tidak ada `<video>` di listing.
- Gerakan/animasi: hero adalah carousel 4 slide ("Go to slide 1–4", grup "1/4" sampai "4/4"), tetapi TIDAK ada gerakan yang teramati — setiap screenshot identik karena panel Age Verification menutupi halaman; tidak ada durasi yang ditebak; satu-satunya perubahan adalah sapaan LiveChat yang muncul setelah scroll pertama.
- Kegagalan pemuatan: layar hitam kosong awal di beranda (dan setiap sub-halaman); setelah dimuat, pemeriksaan gambar 4 decoded, 0 pending, 0 tidak tersedia di beranda; tidak ada gambar gagal yang dilaporkan.

## §2 Struktur halaman
- `index.html` — beranda (panel Age Verification fixed layar penuh + nav listing-only + carousel hero 4 slide listing-only + H2 "Discover the Art of Cinder Works North Excellence" + H2 "Our Whiskeys" (5 Cinder Works North) + H2 "Our Accessories" (4 aksesori) + H2 "Discover The Craft Of Our Luxury Cinder Works North" + 2 panel iframe berlabel + H2 "Stay In Touch" + footer listing-only + widget LiveChat fixed; TANPA H1; 0 video, 3 panel iframe berlabel).
- `pricing.html` — 404 (H1 "404 Not Found" listing-only + "Oops! That page can't be found" + H2 "Stay In Touch" + formulir subscribe + panel Age Verification).
- `about.html` — /the-team/: 404 yang identik (H1 "404 Not Found").
- `blog.html` — 404, identik dengan /pricing (H1 "404 Not Found").
- `contact.html` — H1 "Contact" listing-only + H3 "SPEAK TO AN EXPERT" + Dublin/London + form "ARRANGE A CALL" + H2 "Stay In Touch" + panel Age Verification.
- `careers.html` — 404, identik dengan /pricing (H1 "404 Not Found").
- `style.css` — gaya (panel age gate fixed; widget LiveChat fixed).
- `script.js` — catatan (tombol ACCEPT tidak menavigasi di replika).

## §3 Homepage
- Atas seperti SEEN: hanya layar hitam kosong pada awalnya, lalu panel Age Verification. Header, navigasi, hero, semua konten halaman di balik panel TIDAK PERNAH terlihat secara visual; hanya diketahui dari listing.
- Navigasi di listing: ABOUT US, OUR CRAFT, VIDEOS, Cinder Works North SHOP, OUR PARTNERS, PRESS, CONTACT, BASKET (0), MENU.
- H1: TIDAK ADA.
- Heading: lihat daftar lengkap di §1 (semua listing-only kecuali H2 "Age Verification" SEEN).
- Sub-copy: lihat ringkasan di §1 (didirikan Jay Bradley; Cinder Works North langka terbatas; The Brollach; video kerajinan; newsletter).
- Produk: lihat §1 (5 Cinder Works North + 4 aksesori, tanpa harga kecuali POA/SOLD OUT).
- Testimoni: tidak ada nama testimoni.
- Footer: listing-only, lihat §1 (TANPA pos/tel/email).
- Varian setelah reload: tidak ada.

## §4 Sub-halaman
- /pricing: H1 "404 Not Found" (listing-only; tertutup panel di screenshot), "Oops! That page can't be found", lalu H2 "Stay In Touch" + formulir subscribe, footer yang sama; tidak ada konten pricing.
- /about (final /the-team/): 404 yang identik.
- /blog: 404 yang identik.
- /contact (final /contact/): H1 "Contact" (level 1, listing-only), H3 "SPEAK TO AN EXPERT", Dublin Ireland: "20 Harcourt Street, Dublin, D02 PF99", email "hello@cinderworksnorth.example", tel "+353 (0) 1437 8570"; London Britain: "91 Peterborough Road, Parsons Green, SW6 3BU", email "hello@cinderworksnorth.example", tel "+44 (0)20 8077 3632"; tautan "SALES", "PARTNERSHIP"; formulir "ARRANGE A CALL" (Title, First Name, Last Name, Email, Telephone, Country default "United Kingdom", Ideal Date, Ideal Time "00:00 AM", tombol "ARRANGE A CALL"); lalu H2 "Stay In Touch" + formulir subscribe; panel menutupi semuanya di screenshot.
- /careers: 404 yang identik.
- Catatan: di keempat sub-halaman 404 dan /contact, heading Age Verification SEEN di screenshot tetapi TIDAK ada di listing halaman-halaman itu (heading itu ada di listing beranda).

## §5 Media dan animasi — ringkasan
- Video: 0 `<video>` di listing; 0 di HTML mentah. Iframe: 3 di listing (YouTube + reCAPTCHA + LiveChat); 3 di HTML mentah (Vimeo 675491857 + GTM noscript ×2 — komposisi berbeda).
- Gambar: 27 `<img>` di HTML mentah; 4 decoded di listing beranda.
- Gerakan: carousel hero 4 slide, tetapi tidak ada gerakan yang teramati (panel menutupi halaman); tidak ada durasi yang ditebak.
- Loading: layar hitam kosong awal ~10 detik (beranda) / 8 detik (sub-halaman).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: minion-pro (serif), neue-haas-unica (sans-serif).
- Warna: token warna spesifik tidak dicatat dari CSS Typekit (6.198 karakter).
- Elemen utama: H1 mentah ×1 = "Age Verification" (browser listing mengatakan TIDAK ADA H1 di beranda — §12); transisi hanya `transition: none!important` dan `transition: opacity 400ms` (di inline `<style>`); tidak ada keyframes, tidak ada animasi.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): tidak ada keyframes, tidak ada animasi. Transisi: `transition: none!important`, `transition: opacity 400ms` (inline `<style>`).
- Layar hitam kosong awal ~10 detik (beranda) / 8 detik (sub-halaman) sebelum konten muncul.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS maupun inline `<style>`).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Panel Age Verification fixed layar penuh, mengunci scroll (teramati, tanpa aturan CSS) | tidak tercatat (tetap menutupi halaman — teramati langsung, aturan position panel tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Widget LiveChat fixed kanan bawah (teramati, tanpa aturan CSS) | tidak tercatat (muncul setelah scroll pertama — teramati langsung, aturan position tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Layar hitam kosong awal sebelum konten muncul | ±10 detik (layar hitam kosong awal, teramati langsung) | tidak tercatat | Terverifikasi |
| 4 | Carousel hero 4 slide | tidak tercatat (auto-advance tidak diketahui, tidak ada gerakan teramati — panel menutupi halaman) | tidak tercatat | Belum terverifikasi |
| 5 | Transisi opacity 400ms | 0,4 detik (transition: opacity 400ms, terverifikasi di inline `<style>`) | tidak tercatat | Terverifikasi |
| 6 | Transisi none | tidak berlaku (transition: none!important, terverifikasi di inline `<style>`) | tidak berlaku (tidak ada transisi) | Terverifikasi |
| 7 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 8 | 3 iframe di listing dan 3 di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Tidak ada keyframes di CSS | tidak berlaku (tidak ada @cinderworksnorth di CSS maupun inline `<style>`, terverifikasi) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS maupun inline `<style>`) | tidak berlaku (aturan motion terkurangi tidak ada) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 3 di listing (YouTube + reCAPTCHA + LiveChat); 3 di HTML mentah (Vimeo 675491857 + GTM noscript ×2).
- Gambar: 27 `<img>` di HTML mentah; 4 decoded di listing beranda.
- Layar hitam kosong awal: beranda ~10 detik; sub-halaman ~8 detik.

## §10 Testimoni
- Tidak ada nama testimoni. Tidak ada testimoni.

## §11 Harga
- Cinder Works North: "The Devil's Keep 2023 Edition" POA; "The Taoscán" tanpa harga; "The Brollach" SOLD OUT; "The Emerald Isle" POA; "The Aodh" POA. Aksesori: tanpa harga.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 = "Age Verification", listing TIDAK ADA H1 di beranda — build mengikuti listing (index.html TANPA H1; "Age Verification" dibangun sebagai H2).
- Raw vs browser — H2: mentah ×15, listing H2 Cinder Works North ×5 + H2 aksesori ×4 + H2 seksi ×4 — build mengikuti listing.
- Raw vs browser — H3: mentah ×5, listing H3 hero ×4 + H3 "The Brollach: A Legacy of Distinction" — build mengikuti listing.
- Raw vs browser — video: mentah 0, listing 0 — konsisten.
- Raw vs browser — iframe: mentah 3 (Vimeo 675491857 + GTM noscript ×2), listing 3 (embed YouTube + reCAPTCHA + LiveChat) — komposisi berbeda; build mengikuti listing (3 panel iframe berlabel).
- Raw vs browser — gambar: mentah 27 `<img>`, listing 4 decoded — build memakai panel berlabel, tanpa `<img>`.
- Raw vs browser — heading Age Verification: SEEN di screenshot sub-halaman tetapi TIDAK ada di listing halaman-halaman itu — build menampilkannya sebagai panel Age Verification di semua halaman (sesuai observasi visual).
- Situs ini kandidat penggantian menyeluruh: age gate tidak pernah dilewati, semua konten di bawah hero listing-only, 4 dari 5 sub-halaman 404.
