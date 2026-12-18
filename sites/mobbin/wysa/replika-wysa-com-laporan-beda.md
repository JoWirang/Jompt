# Laporan Beda — Stackline Systems (gabungan No. 675)

Perbandingan antara situs asli (laporan inspeksi batch 95) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | "Stackline Systems" / "Our Tech" / "For Healthcare" / "For Insurers" / "For Impact" / "For Work" / "Resources" / "About Us" / "Book Demo" | Dibangun apa adanya; "For Insurers" membuka view kedua | Tidak |
| 2 | Homepage | Hero | "Mental health, redefined" ("redefined" di atas highlight oranye-merah) / "The world's first AI-powered mental health platform, helping people feel better — and helping systems deliver better care." / "Book a demo" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Area kanan hero | Area besar krem pucat tanpa gambar/video yang terlihat render | Dibangun sebagai area kosong krem pucat, seperti teramati | Tidak — §8A r6 BELUM |
| 4 | Homepage | Award | "Device Designation 2022" [terpotong] / "Digital Mental Health 2021" / "Youth Mental Health Challenge 2022" / "Best Apps Health & Care 2020" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Re-think / Proven tools / Care that scales | "We re-think how behavioral health works." / "Reaching people earlier, in moments when help is hardest to find." / "Stackline Systems is there for people in the moments that matter — when they're awake at 2am, when they're feeling low, or when they're quietly looking for help." / "Proven tools that work" / "Rooted in proven science, Stackline Systems uses AI to scale self-help and therapeutic support to millions — anytime, anywhere." / "Care that scales with you" / "From individuals to entire populations, Stackline Systems meets people where they are with support that feels personal, not institutional." | Dibangun apa adanya | Tidak |
| 6 | Homepage | Maple Health / Stackline Systems AI | "Maple Health is collaborative care, reimagined" / "Maple Health is the first AI-powered collaborative care platform, embedding Stackline Systems's AI into the CoCM model to make quality care scalable and sustainable." / "Stackline Systems AI — Our AI mental health platform, integrated with the world's most trusted health systems." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Produk | "Products that work the way your system does" / "AI Self-Help" / "Also known as Stackline Systems AI — The digital front door to mental health support" / "Copilot" / "Also known as Stackline Systems Copilot — AI-guided support that helps clinicians work smarter" / "Navigator" + "Gateway" [terpotong, bodi tidak terbaca] | Dibangun apa adanya; heading "Navigator" dan "Gateway" dibangun tanpa bodi | Tidak — bodi tidak terbaca (§12 spec) |
| 8 | Homepage | Kins | "Kins" / "Kins is a safe place for 13-17 year olds" [terpotong di tepi] | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 9 | Homepage | Why Stackline Systems? | "Why Stackline Systems?" / "Always on, always there" / "No matter the time of day, Stackline Systems is ready to help: no appointments, no waiting, just instant access to care." + chat ponsel Leda | Dibangun apa adanya | Tidak |
| 10 | Homepage | Testimoni | "Backed by research, trusted by people" + Sarah (teks sama, DUA kartu) + Alex + Priya | Dibangun apa adanya, duplikat Sarah dipertahankan | Tidak |
| 11 | Homepage | Scale of impact | "The scale of our impact" / "Proven outcomes, not just promises" / "1,000,000+ Conversations every month" / "12+ Million downloads worldwide" / "600,000+ Users active every month" / "4.8 App store rating" / "11+ Million lives covered" / "93% Of users say Stackline Systems helps" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Latest news | "Latest news" / "Introducing 'Kins' — Built for teens" / "Stackline Systems at the a global economic summit: Advancing youth mental health" / "Stackline Systems's new CEO on scaling mental health" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Closing + disclaimer | "Everyday mental health, for everyone." / "Start your journey with Stackline Systems today." / "Book a demo" + disclaimer krisis + "You must be at least 18 years of age to use Stackline Systems. If you are between 13 and 18 years of age, please" [terpotong] | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 14 | Homepage | Footer | Kolom Global Notices / For UK Institutional Users / Other Notices / Important Links + "GET IT ON play store" / "Download on the App Store" / "Copyright 2026 at Stackline Systems Ltd, All Rights Reserved." / "hello@stacklinesystems.example" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Kotak cookie | Kotak kecil kiri bawah: "Cookie Use" + "Accept all" / "Settings" / "Decline All" | TIDAK dibangun (teks hanya di §12 spec) | Tidak — banner cookie TIDAK PERNAH dibangun |
| 16 | Homepage | Tombol panah naik-turun | Tombol kecil di kanan bawah layar sepanjang halaman, tampil statis, tidak diuji | Dibangun sebagai tombol statis kanan bawah | Tidak — §8A r5 BELUM |
| 17 | /for-insurers/ | Halaman kedua | "For insurers, prevention meets innovation" / "Wellbeing support that protects members and reduces claims" / "Schedule a discovery call" / "Proactive Wellbeing" / "Claims reduction" + paragraf-paragraf | Dibangun sebagai view kedua di file yang sama | Tidak |
| 18 | §8A r1 | Nav sticky | BELUM, "tidak tercatat" | Nav dibangun sticky (position: sticky) sebagai layout, tanpa klaim durasi | Tidak — §8A BELUM |
| 19 | §8A r2 | Section muncul | BELUM, "tidak tercatat" | Section tampil berurutan tanpa animasi | Tidak — §8A BELUM |
| 20 | §8A r3/r4 | Hover Our Tech / Book Demo | BELUM, tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Semua baris §8A BELUM, "tidak tercatat" — tidak ada nilai terminal yang dipakai sebagai fill. Satu-satunya animasi di CSS adalah `icon-loading 2s` (Semantic UI) — terminal-only.
- Area kanan hero blank: gambar tidak render di observasi — build menampilkan area kosong krem pucat apa adanya.
- Teks bodi "Navigator" dan "Gateway" tidak terbaca — heading dibangun, bodi tidak (§12 spec).
- Teks kartu testimoni lain selain Sarah (duplikat), Alex, Priya — tidak terbaca, tidak dibangun.
- Teks terpotong ("Kins is a safe place for 13-17 year olds", "You must be at least 18 years of age to use Stackline Systems. If you are between 13 and 18 years of age, please", "Device Designation 2022") tampil terpotong — JANGAN dilengkapi.
- TIDAK ADA stand-in pada situs ini.
