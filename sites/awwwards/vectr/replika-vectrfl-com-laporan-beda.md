# Laporan Beda — Velora (gabungan No. 711)

Perbandingan antara situs asli (laporan inspeksi batch 103) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "OUR INDUSTRIES" / "OUR MISSION" / "Velora" / "APPLY" / "REQUEST CREWS" | Dibangun apa adanya; "OUR INDUSTRIES" membuka view /industries | Tidak |
| 2 | Homepage | Hero | "The New Standard in Staffing" / "AI driven speed. Expert curation." / "We mobilize verified crews to protect your schedule and your bottom line in high-consequence environments." / "SCROLL TO DISCOVER OUR PROCESS" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Proses 01 | "01" / "Activation, simplified" / "One call triggers mobilization. Your requirements: craft, count, and start date route directly to our verified crews. No hand-offs. No escalations. Just boots on the ground in minutes." | Dibangun apa adanya; step aktif berubah saat scroll (scroll-spy) | Tidak |
| 4 | Homepage | Proses 02 | "02" / "Cleared to count" / "Our team handles all screening and verification before dispatch. Compliance, background, certifications, and fitness-for-duty — we enforce a zero-fail model to guarantee every worker clears the gate on Day 1." | Dibangun apa adanya | Tidak |
| 5 | Homepage | Proses 03 | "03" / "Proven field match" / "We don't just provide available workers. We deploy proven crews. By filtering for past performance, role fit, and reliability, we deliver teams engineered for endurance — ensuring your project stays fully manned from first break to completion." | Dibangun apa adanya | Tidak |
| 6 | Homepage | Proses 04 | "04" / "Seamless arrival" / "We manage the "last mile" of mobilization. Every crew arrives site-ready with finalized reporting details. With real-time arrival monitoring and active coordination, we ensure your shift starts on time, even when field conditions shift." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Fitur | "Designed for today's operations, beyond legacy staffing workflows." / "Rapid Activation" / "Rigorous Selection" / "100% Verified Before Arrival" / "Controlled Outcomes" beserta keempat teks penjelasnya | Dibangun apa adanya; reveal kartu 0,6 detik (stand-in §11) | Tidak |
| 8 | Homepage | Foto industri | "Nuclear-grade standards across every site." / "Modeled on nuclear-grade environments, our process enforces badge compliance, protected timelines and zero-error tolerance." / "EXPLORE OUR INDUSTRIES" | Dibangun apa adanya; foto sebagai placeholder berlabel; "EXPLORE OUR INDUSTRIES" membuka view /industries | Tidak |
| 9 | Homepage | Pertanyaan | "How we work and how we deliver industrial-grade staffing." / "How fast can crews be mobilized?" / "How do you handle compliance & background checks?" / "What is the coverage during outages?" / "How does Velora differ from traditional staffing vendors?" | Dibangun apa adanya; jawaban FAQ tidak dibangun (hanya sebagian terbaca, §12) | Tidak |
| 10 | Homepage | Closing dan footer | "Staff your outage with fast response, and crews you can rely on." / "REQUEST CREWS" / "Our Industries" / "Our Mission" / "Apply" / "Request Crews" / "Velora" / "© 2026 Velora, Inc." / "Privacy Policy" / "ToS" / "Made by Utsubo" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Loading graphic | Layar loading pucat, oval bertitik + berlian biru kecil, tanpa teks (§8A r1 BELUM) | Overlay sederhana yang hilang saat halaman selesai dimuat | Tidak — §8A BELUM, "tidak tercatat" |
| 12 | Homepage | Hover "OUR INDUSTRIES" | Teks berubah biru terang, tanpa gerak (§8A r5 BELUM) | Perubahan warna saat hover, tanpa gerak | Tidak — §8A BELUM |
| 13 | Homepage | Hover "REQUEST CREWS" | Tidak ada perubahan terlihat (§8A r6 BELUM) | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 14 | Homepage | Hover blok footer "Our Mission" | Blok berubah putih saat kursor di atasnya, tanpa gerak (§8A r7 BELUM) | Perubahan warna saat hover, tanpa gerak | Tidak — §8A BELUM |
| 15 | Homepage | Header sticky | Header tetap terlihat di atas saat scrolling (§8A r4 BELUM) | Header fixed di atas | Tidak — §8A BELUM |
| 16 | /industries | Halaman kedua | "Staffing the World's Critical Systems" / "We specialize in high-stakes environments: Nuclear Power, Gas Turbines, Data Centers, and Semiconductors." / "Our Industries" / "Nuclear Power" / "Gas" / "Data Centers" / "Semiconductors" / "Precision staffing for nuclear facilities and outages" / "Schedulers" / "Welders" / "Radiation Protection" / "Scaffolders" / "Administrative" / "Boilermakers" / "Electricians" [terpotong] | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- §8A 2/7 Terverifikasi. Fill terminal: r2 — judul step scale 0,5 detik + badan step expand 0,6 detik. r3 tetap "tidak tercatat" (tidak ada transition pada kartu fitur di CSS); stand-in §11: reveal kartu 0,6 detik. r2 scroll-spy: scroll-driven, tanpa stand-in waktu.
- Jawaban FAQ hanya sebagian terbaca di tepi screenshot — tidak dikutip penuh dan tidak dibangun (§12 spec).
- Daftar peran /industries terpotong setelah "Electricians" [terpotong] — peran di luar yang tercantum tidak dikutip dan tidak dibangun.
- Foto pekerja industri — dibangun sebagai placeholder berlabel.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di situs ini.
