# Laporan Beda — Traceline Prime (gabungan No. 846)

Perbandingan antara situs asli (laporan inspeksi batch 130) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kartu hero | Kartu portrait/role (Amber, Daniel, dll.) — posisi sama antar load, tidak ada gerak tertangkap | Dibangun sebagai kartu putih dengan teks verbatim + placeholder foto berlabel | Tidak — §8A r1 BELUM |
| 2 | Homepage | Heading "Exceptional leaders are" | Terpotong di tepi bawah screenshot | Dibangun apa adanya, terpotong, JANGAN dilengkapi | Tidak — §11 |
| 3 | Homepage | "Why it's better than any resume" | Tiga poin verbatim | Dibangun apa adanya | Tidak |
| 4 | Homepage | "You bring the network. We make it work." | Tiga langkah bernomor + panel "Get started" / invite-only | Dibangun apa adanya | Tidak |
| 5 | Homepage | "Trusted by leaders from" | Heading + "Traceline Prime is trusted by teams from the world's best companies, startups, and firms." — tidak ada nama perusahaan yang tertangkap | Dibangun heading + lede + placeholder logo berlabel | Tidak — §11 |
| 6 | Homepage | "How it works" | Tab networking/hiring, langkah bernomor, kartu rekomendasi "Amber sent you a thank you" | Dibangun apa adanya | Tidak |
| 7 | Homepage | FAQ | Pertanyaan saja; jawaban tidak terbuka di observasi | Dibangun sebagai accordion tertutup, tanpa jawaban | Tidak — §11 |
| 8 | Homepage | Hover navigasi / "Sign up" | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r3 BELUM |
| 9 | Homepage | CTA penutup + footer | "Stop searching, start connecting." / "hello@tracelineprime.example" / Substack "Warm Intro" / "Traceline Prime Platform Inc 2026 © All Rights Reserved" | Dibangun apa adanya | Tidak |
| 10 | /for-companies | Halaman kedua | "Hire without the noise" / "Find exceptional talent through trusted recommendations." / "Has contacts who are quietly looking" / "You're hiring" / "at" / "Acme Inc." / "Has a strong network in marketing and dev tools" / "Incredible companies are using Traceline Prime to hire" (terpotong) | Dibangun sebagai view kedua; gambar hero sebagai placeholder berlabel | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Heading "Exceptional leaders are" (§8A tidak terkait langsung): terpotong di tepi bawah screenshot — dibangun apa adanya, JANGAN dilengkapi + §11.
- Jawaban FAQ (§11): tidak terbuka di observasi — accordion dibangun tertutup, tanpa jawaban yang dikarang.
- Nama perusahaan di baris logo "Trusted by leaders from": tidak ada nama yang tertangkap — dibangun sebagai placeholder berlabel + §11.
- Gambar hero halaman /for-companies: beberapa dilaporkan "unavailable" pada reload terakhir — dibangun sebagai placeholder berlabel + §11.
- Hover (§8A baris 3, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak. Nilai terminal 0,3 detik (hover link) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Fade/slide scroll (§8A baris 2, BELUM): tidak ada slide/fade tertangkap — dibangun statis. Mekanisme reveal Framer ada di terminal, durasinya tidak tertulis.
- Tidak ada modal cookie di situs ini.
