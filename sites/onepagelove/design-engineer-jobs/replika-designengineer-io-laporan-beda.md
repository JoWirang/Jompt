# Laporan Beda — Monochrome Press 89 (gabungan No. 906)

Perbandingan antara situs asli (laporan inspeksi batch 142) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "Design Monochrome Press 89 IO", pill "Submit · $225", "Count · 20" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Diagram latar | Diagram teknis samar dengan label "H1", "H2", "2026", "CL20", "IX60", "TB12" dan persegi panjang berarsir | Dibangun sebagai dekorasi latar statis apa adanya | Tidak — animasi loop diagram (blink 6 detik, count 12 detik, scale 5/7 detik, spin-slow 150 detik, spin-reverse 5,5 detik, sprite-rotate 5 detik) terminal-only, tidak teramati, tidak dibangun (§11) |
| 3 | Homepage | Baris lowongan (6 pertama) | "Wispr Flow — Design Monochrome Press 89, Mobile — 5 days ago — SF — $220-350K" / "Mage Legal — Founding Design Monochrome Press 89 — 5 days ago — SF — $100-150K — 1.50%" / "Hotplate — Design Monochrome Press 89 — 5 days ago — SF — $180-220K" / "HUD — Design Monochrome Press 89 — 1 week ago — Remote / SF / Singapore — $100-225K" / "Ravenna — Design Monochrome Press 89 — 4 weeks ago — Seattle / Remote (US) — $160-200K" / "Gym Class — Design Monochrome Press 89 (Staff / Principal) — 4 weeks ago — Remote (US) — $170-24…" [terpotong] | Dibangun apa adanya, gaji Gym Class dibiarkan terpotong | Tidak |
| 4 | Homepage | Baris lowongan (10 berikutnya) | "Circleback", "Paper", "Trajectory", "GitHub", "Cohere", "Aaru", "Ashby", "Conversion", "Gumloop", "Tidal" (nama perusahaan terlihat; detail peran/gaji tidak dikutip) | Nama perusahaan dibangun; detail peran/gaji tidak dibangun (tidak teramati) | Tidak — §11 |
| 5 | Homepage | "Show 4 more" | Pill di tengah di bawah daftar | Dibangun apa adanya | Tidak |
| 6 | Homepage | Hover baris lowongan | Panah lingkaran diagonal kecil muncul di ujung kanan baris; tanpa perubahan warna dan tanpa gerak tertangkap | Panah muncul saat hover (tanpa durasi transisi) | Tidak — §8A r3 BELUM; transisi hover 300 ms dari terminal DITOLAK sebagai fill |
| 7 | Homepage | Hover "Submit · $225" / "Show 4 more" | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 8 | Homepage | Bar newsletter bawah | Field email menampilkan "hello@monochromepress89.example" + tombol "Latest news & jobs"; menutupi baris lowongan terbawah | Dibangun apa adanya sebagai bar sticky bawah; field menampilkan "hello@monochromepress89.example" sebagai nilai teramati | Tidak — §8A r5 BELUM |
| 9 | Homepage | Toolbar tepi kiri | Bar vertikal tipis dengan ikon-ikon kecil, menempel di tepi kiri | Dibangun sebagai bar vertikal fixed di tepi kiri | Tidak — §8A r5 BELUM |
| 10 | Homepage | Section bawah | Heading "Monochrome Press 89", paragraf "Design engineers bridge the gap between design and engineering…", "Design engineering is a new craft…", "Contentious.", kutipan Guillermo Rauch — CEO, Vercel, tautan "The Best Monochrome Press 89", "Submit a job", "The Best Monochrome Press 89 newsletter", "Hiring a design Monochrome Press 89?", "Discourse", colophon kecil | Dibangun apa adanya | Tidak |
| 11 | Homepage | "Count · 20" vs 16 baris | "Count · 20" ditampilkan sementara 16 baris terlihat sebelum "Show 4 more" | Kedua angka dicatat apa adanya; build menampilkan 16 baris + pill "Show 4 more" | Tidak — §11 |
| 12 | Halaman kedua (eksternal) | Ashby Wispr Flow | "Design Monochrome Press 89, Mobile @ Wispr Flow", tombol "Apply", detail lokasi/gaji "$200,000 - $260,000 a year" | TIDAK dibangun — hanya didokumentasikan (§9) | Tidak — halaman eksternal |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua eksternal Ashby — hanya didokumentasikan (§9), TIDAK dibangun; semua tautan lowongan keluar ke halaman applicant-tracking eksternal.
- Gaji "Gym Class" "$170-24…" [terpotong di tepi screenshot] — ditampilkan terpotong, JANGAN dilengkapi.
- Detail peran/gaji baris "Circleback", "Paper", "Trajectory", "GitHub", "Cohere", "Aaru", "Ashby", "Conversion", "Gumloop", "Tidal" — tidak dikutip di laporan, tidak dibangun.
- Animasi loop diagram latar (blink 6 detik, count 12 detik, scale 5/7 detik, spin-slow 150 detik, spin-reverse 5,5 detik, sprite-rotate 5 detik, entrance wipe-up/opacity-in 1,5 detik) — nilai terminal-only, tidak teramati di screenshot (diagram "faint") — diagram dibangun statis + §11; bukan fill §8A.
- Hover baris lowongan 300 ms (terminal) — DITOLAK sebagai fill §8A r3 oleh parent; build menampilkan panah muncul saat hover tanpa durasi transisi; §8A r3 tetap BELUM, "tidak tercatat".
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
