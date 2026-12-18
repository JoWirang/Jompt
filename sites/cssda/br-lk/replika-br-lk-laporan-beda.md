# Laporan Beda — opendesklearnnorth.example (gabungan No. 612)

Perbandingan antara situs asli (laporan inspeksi batch 83) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll section fade/slide | Section fade/slide masuk saat memasuki viewport | Section tampil saat masuk view dengan transition 600ms cubic-bezier(.23,1,.32,1) | Tidak — §8A baris 1 TERPETAKAN, nilai fill |
| 2 | Homepage | Logo strip bergerak horizontal | Strip logo bergerak horizontal ("Trusted by", Android, Binner Racers, Code Mam, Blue Wave, berulang) | Strip logo bergerak horizontal (animasi loop tanpa durasi yang diklaim di §8A) | Tidak — §8A Terverifikasi, "tidak tercatat"; terminal TIDAK TERPETAKAN (logo statis di CSS) |
| 3 | Homepage | Hover Services dropdown | Panel dropdown putih besar "Your Business Partner", 18 link dengan duplikat | Dropdown terbuka saat hover Services, 18 link dengan duplikat verbatim (ITIN Number, BOI Report, Trademark Registration dua kali) | Tidak — §8A BELUM, buka tanpa slide/fade |
| 4 | Homepage | Hover Get Started | Dropdown Services tetap terbuka, tombol tanpa perubahan warna terlihat | Tombol tanpa perubahan warna saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Header sticky | Header tetap di atas saat scroll | Header sticky di atas | Tidak — §8A BELUM |
| 6 | Homepage | Banner + header + hero | Banner "Registering a company abroad? Chat with our team in Sinhala, Tamil or English" / "WhatsApp us →"; header "opendesklearnnorth.example", nav, "Log In", "Get Started"; eyebrow "COMPANY REGISTRATION FROM SRI LANKA"; H1 "Register Your Company / in the US, UK or Sri Lanka"; subteks "We handle the paperwork and guide your Stripe, PayPal, Wise and / bank setup, in Sinhala or Tamil."; kartu "US LLC / from $97 + state fee", "UK Company / from $295", "Sri Lanka Pvt Ltd / from Rs. 34,900"; "39 five-star reviews", "Trusted by Malinda Alahakoon, Piyath Rajapakse and 5000+ founders", "US & UK in 24–48 hours · Sri Lanka in 3–5 days" | Dibangun apa adanya; ilustrasi hero sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Fakta + dua kartu | "FACTS AND NUMBERS / A track record you can check", "FOUNDERS / 5000+", "SPEED / 24-48 hrs", "PAYMENTS AND BANKING", "REVIEWS / 39 ★"; "Start my company" / "Run my company" dengan teks dan tombol verbatim | Dibangun apa adanya | Tidak |
| 8 | Homepage | Cara kerja | "HOW IT WORKS / A simple path to launch in days, not weeks"; langkah 1 dan 2 lengkap; langkah 3 hanya "3. Receive" | Dibangun apa adanya; langkah 3 hanya judul "3. Receive", body tidak dilengkapi | Tidak — §12 |
| 9 | Homepage | Pricing | Tab "USA LLC Formation" (terpilih), "UK Company Formation", "Sri Lanka Registration"; Basic $97, Growth $159 (pita "POPULAR"), Enterprise $179, masing-masing "+ state fee (Wyoming $103)" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Video + Who we help + layanan | "THE COMPANY FORMATION PROCESS / Watch a full breakdown …"; "WHO WE HELP / Built for Sri Lanka's new generation of founders", tiga kartu; "We Support Your Business at Every Step", enam kartu layanan | Dibangun apa adanya; video sebagai placeholder berlabel dengan tombol play | Tidak |
| 11 | Homepage | Testimoni | "What Leading Entrepreneurs Say About opendesklearnnorth.example", kartu pastel, kutipan "I registered my LLC through opendesklearnnorth.example, and honestly, I wasn't expecting it to be this smooth." dan "opendesklearnnorth.example handled the entire LLC registration for me. I was nervous at first because I didn't know how to…" | Dibangun apa adanya; kutipan kedua berakhir di "…" seperti yang terlihat, tidak dilengkapi | Tidak — §12 |
| 12 | Homepage | FAQ + blog + footer | Lima pertanyaan FAQ verbatim; enam artikel blog + "All articles →"; footer navy dengan kontak "hello@opendesklearnnorth.example", "Hotline: 0117 340 120", "+94 77 789 5327", "©2026 opendesklearnnorth.example — All rights reserved", badge "CSS Design Awards Website of the Day nominee" | Dibangun apa adanya | Tidak |
| 13 | Pricing | Halaman kedua | H1 "US LLC, UK & Sri Lanka Company Formation Pricing", "SIMPLE, TRANSPARENT PRICING", subteks "… No hidden" (terpotong), "Get Started", stat 5000+ / 50+ / 98% / 24/7, "Choose Your Success Package", daftar check-mark Basic/Growth/Enterprise | Dibangun sebagai view kedua (klik "Pricing"); subteks berakhir di "No hidden" seperti yang terlihat; baris Enterprise setelah "DUNS number registration" tidak dibangun | Tidak — §12 |
| 14 | Semua | Tombol persisten | Tombol voice-assistant biru kiri bawah + WhatsApp hijau kanan bawah, persisten saat scroll | Dibangun sebagai tombol fixed | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Logo strip (§8A baris 2, Terverifikasi, "tidak tercatat"): di CSS terminal logo adalah gambar statis tanpa animasi horizontal; build memakai animasi loop horizontal tanpa durasi yang diklaim di §8A.
- Step 3 "Receive" (§12): body terpotong — hanya judul yang dibangun, tidak dilengkapi.
- Testimoni (§12): body terpotong mid-sentence — tidak dilengkapi.
- Subteks Pricing (§12): kata terakhir terpotong ("No hidden") — tidak dilengkapi.
- Baris Enterprise setelah "DUNS number registration" (§12): di bawah viewport — tidak dibangun.
- Ilustrasi hero, foto potret, dan ilustrasi video adalah placeholder berlabel, bukan aset asli.
- Tidak ada cookie banner — tidak dibangun.
