# Laporan Beda — Verdant Health (gabungan No. 1067)

Perbandingan antara situs asli (laporan inspeksi batch 174) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero muncul saat load (§8A r1) | Layar putih kosong, lalu hero lengkap muncul (tanpa mid-transition tertangkap) | Dibangun sebagai konten statis; tanpa animasi muncul + §11 | Tidak — BELUM |
| 2 | Homepage | Hover tombol "BOOK A CONSULTATION" (§8A r2) | Tidak ada perubahan terlihat | Tanpa efek hover di build + §11 | Tidak — BELUM |
| 3 | Homepage | Dropdown "OUR CARE OPTIONS" (§8A r3) | Dropdown terbuka menampilkan "Verdant Health Care 360" dan "Verdant Health Digital Therapeutics" | Dibangun: dropdown tampil saat hover (tanpa slide/fade); "Verdant Health Digital Therapeutics" membuka view halaman kedua + §11 | Tidak — BELUM |
| 4 | Homepage | Scroll section approach/challenge (§8A r4) | Section tampil di posisi scroll berbeda | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 5 | Homepage | Redirect verdanthealth.example | https://verdanthealth.example redirect ke https://verdanthealth.example | Build memakai URL final di judul/§1; tidak ada redirect di build statis + §11 | Tidak |
| 6 | Homepage | Heading "Mental healthcare" | Hanya pernah terlihat terpotong di tepi bawah screenshot | Ditulis apa adanya "Mental healthcare" sebagai heading, tanpa dilengkapi + §11 | Tidak |
| 7 | Homepage | Area putih kosong di atas "THE CHALLENGE" | Muncul di satu tampilan scroll | TIDAK dibangun (anomali tampilan saat scroll) + §11 | Tidak |
| 8 | Homepage | Layar ponsel hero & jalur perawatan | "Hi Jamie!", "Get started with your plan", "Teletherapy", "responses" (terpotong); "Care 360", "Create your account", "Hi Maria!", "Your personal plan" dst. | Dibangun sebagai kotak layar ponsel dengan baris-baris yang terbaca jelas saja; "responses" dan "OSCA" ditulis apa adanya + §11 | Tidak |
| 9 | Homepage | THE CHALLENGE | "6 in 10 report at least one mental health challenge", kutipan ¹ dan ², tautan sumber McKinsey dan Deloitte | Dibangun apa adanya | Tidak |
| 10 | Homepage | Self-care & clinical treatment | "Evidence-based self-care and prevention available 24/7", "Clinical treatment and teletherapy for people who want or need it", langkah "What to expect" 1–3 | Dibangun apa adanya | Tidak |
| 11 | Homepage | OSCA & Digital Therapeutics | "Social Anxiety in teens", "OSCA has not been cleared or reviewed by the FDA", "iCT-SAD has not been reviewed by the FDA" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | Kolom tautan + lokasi kantor Spain, UK, USA + "© Verdant Health 2026 - All rights reserved" | Dibangun apa adanya; tautan data-dead kecuali "Verdant Health Digital Therapeutics" + §11 | Tidak |
| 13 | Verdant Health Digital Therapeutics | Halaman kedua | "Anxiety Treatment (Children)", "Social Anxiety Treatment (Teens)", "PTSD Treatment (Adults)", "Social Anxiety Treatment (Adults)", "Mindset", "Perspectives", "Habits", "For..." (terpotong di tepi kanan) | Dibangun sebagai view terpisah di file yang sama; "For..." ditulis apa adanya + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua animasi (§8A r1–r4): BELUM — tidak ada animasi di build; dropdown hanya tampil statis saat hover.
- Redirect verdanthealth.example → verdanthealth.example: build statis tidak me-redirect; URL final dipakai di judul dan §1.
- Heading "Mental healthcare": hanya pernah terlihat terpotong — ditulis apa adanya, tidak dilengkapi.
- Area putih kosong di atas "THE CHALLENGE": anomali satu tampilan scroll — tidak dibangun.
- Teks layar ponsel yang tidak terbaca di screenshot: tidak dikutip dan tidak dibangun.
- Tidak ada teks cookie atau privasi yang terlihat — hanya nama tautan footer "Privacy Policy" dan "Cookies Policy" (lihat §12 spec/prompt).
- Tidak ada stand-in berangka di build ini.
