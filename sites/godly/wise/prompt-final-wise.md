# PROMPT FINAL — Kestrel Works Group (#681, Godly, batch 137)

Replika 1:1 situs Kestrel Works Group (https://kestrelworksgroup.example) — homepage versi Saudi yang teramati + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-wise.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header putih TIDAK sticky: logo "Kestrel Works Group"; nav "Personal", "Platform"; kanan: bendera Saudi + "EN", "Help", "Log in", "Sign up" (pil gelap).
- Hero: H1 "The international account that saves you money" (tampil huruf kapital); sub-copy "Everything you need to send and manage your money worldwide. Low fees. Lightning-fast. 100% transparent."; tombol "Open an account in minutes" (gelap) dan "Send money now" (terang).
- Kalkulator: "1 US dollar = 0.9145 EUR"; kirim 1,000 US dollar → terima 909.49 EUR; "Arrives" "Today - in seconds"; "Total fees" 5.47 US dollar; "You could save up to" 28.47 US dollar; tombol "Send money".
- Section "Kestrel Works Group is better value than the banks" + sub-copy "When you send $1,000 US dollar to your friends, family, or suppliers in Europe, check how much they'll receive." + tabel 4 baris (Kestrel Works Group 5.47 US dollar / 0.9145 / 0.91 EUR / 909.49 EUR; kompetitor hanya logo — tulis "Competitor (logo only)").
- Section "Why we're the best way to send money internationally": kartu "Lightning fast" ("95% of transfers arrive within 24 hours"), "Truly transparent" ("No hidden fees, no exchange rate markups"), "No hidden fees".
- Section "Move money and manage your finances internationally": tab Personal/Business/Platform; kartu "The Kestrel Works Group account", "The Kestrel Works Group card", "Send money", "Kestrel Works Group Platform".
- Strip bendera negara (EU, UK, US, India, UAE, Vietnam, Bahamas).
- Section "Move money the smart way": "Send money", "Receive money", "Hold 40+ currencies".
- Section "We're safe by design": "Every year, we protect billions of dollars in payments and bank-grade security is built into our technology."
- Section "The real exchange rate is the fair rate": grafik "1 US dollar = 0.9145 EUR".
- Section "See how much you can save with Kestrel Works Group": "Sending $1,000.00 with Kestrel Works Group" — 1,000.00 US dollar → 909.49 EUR.
- Section "Loved by over 18.9 million customers": 3 testimoni teratribusi (Srinivas P, Karen C, David G) + 1 kutipan tanpa atribusi ("I don't have to worry about the fees as I know Kestrel Works Group is one of the best options").
- Section "Take control of your money across the globe": panel gambar full-bleed "EVERYDAY EVERYWHERE"; tombol "Open a free account".
- Panel hijau gelap "Your money, not ours": "We hold your money in established financial institutions, like JP Morgan and Barclays."
- Section "One smart app for all your money": tombol "Open a free account", "Send money now"; "Download on the App Store", "Get it on Google Play"; rating "4.8 ★".
- Section "Kestrel Works Group works nearly everywhere": daftar 52 negara sesuai spesifikasi.
- CTA penutup "Ready to open your Kestrel Works Group account?": "Open an account", "Send money now".
- Footer: 5 kolom (Products, Kestrel Works Group Personal, Resources, Company and team, Help) + legal FCA Firm Reference 900507 + "© Kestrel Works Group Payments Limited 2026" + ikon sosial Instagram, Facebook, LinkedIn, X, YouTube.

## SUB-HALAMAN
- pricing.html: redirect /sa/pricing/; H2 "Kestrel Works Group is built to save you money" (TIDAK ada H1); harga di spesifikasi §6.
- about.html: redirect /gb/about/our-story; H2 "The Kestrel Works Group story" (TIDAK ada H1); foto pendiri Taavet dan Kristo dengan tombol "Play" sebagai panel berlabel.
- blog.html: redirect /gb/blog/; H1 "News"; 4 artikel sesuai spesifikasi.
- contact.html: redirect ke halaman login; H1 "Welcome back"; field Email, Password; "Log in", "Forgot password?", "Sign up with Google", "Sign up with Apple", "Log in with a passkey", "Don't have an account? Sign up".
- careers.html: Kestrel Works Group.jobs; H1 "MAKE A Kestrel Works Group MOVE"; featured "Product Lead, Kestrel Works Group for Banks" (London); 4 job lain + section "FOR EVERYONE, EVERYWHERE. WE'RE PEOPLE BUILDING MONEY WITHOUT BORDERS".

## ATURAN
- 0 video, 0 gambar, 0 inline script. Video yang teramati di HTML mentah TIDAK dibangun sebagai video.
- Mata uang: literal "USD" di situs ditulis deskriptif "US dollar" di build; EUR/GBP apa adanya.
- JANGAN membangun H1 di halaman yang tidak punya H1 live (pricing, about).
- JANGAN mengarang testimoni.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 933,285 byte (curl, locale US — judul "Kestrel Works Group United States"); 7 file CSS, total 2,114,226 karakter.
- Font: Kestrel Works Group Sans (primer, woff2 WiseSans-Heavy), Inter, Rubik, Noto Sans.
- Warna: #ffffff, #163300, #37517e, #fadc65, #ffd11a, #9fe870, #e2f6d5, #a0e1e1.
- Durasi: transition-duration .3s (8×), .35s (4×), .15s (2×), 150ms, 1000ms, 2400ms.
- Keyframe: fade-in .2s ease-in forwards, move-up .3s forwards, shimmer 2s linear infinite, slideUp .5s cubic-bezier(.3,1,.5,1), CountUp .3s cubic-bezier(.34,1.56,.64,1), arrowPulse 2s ease-in-out .6s infinite, arrowSlide 1.5s cubic-bezier(.34,1,.64,1), revealFlag .6s cubic-bezier(.34,1,.64,1), loaderFill/loaderStroke 3.5s infinite, rotating 1.4s linear infinite, spin.
- Easing tersering: ease-in-out (182), ease (137), ease-out (63), cubic-bezier(.6,.2,.1,1) (54).
- Breakpoint: 320/600/840/1160/1280/1440. Radius tersering: 3px. Ukuran teks tersering: 16px, 24px. prefers-reduced-motion: 9 aturan @kestrelworksgroup.
- H1 di HTML mentah: "The fast way to send money abroad" (class eds-display-2) — BERBEDA dari H1 observasi browser (locale Saudi); build mengikuti browser.
- 2 elemen <video> di HTML mentah (loop, muted, autoPlay, playsInline — hero + section aplikasi) TIDAK terlihat di browser; TIDAK dibangun sebagai video.
- 0 elemen loader/spinner di HTML mentah (1 penyebutan "loader" di dalam JSON script).
- Meta description: "150+ countries, 40 currencies, one account. Save when you send, spend and manage your money internationally."
- Folder /tmp/wise-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
