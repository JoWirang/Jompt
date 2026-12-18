# Laporan Beda — Meridian Pay House (replika vs situs asli)

- **URL:** https://meridianpayhouse.example
- **JENIS SITUS:** Situs perusahaan teknologi keuangan / data intelligence untuk BFSI
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final; viewport desktop 1919×998)
- **Status observasi:** Teramati (homepage + halaman kedua Data Collection)
- **Sumber:** laporan inspeksi DPS batch 186 design gallery (laporan-inspeksi-batch-186-dps.md) — bagian No. 1128 — + replika-finarkein-com-spesifikasi.md + terminal-inspeksi-batch-186.md (bagian 1128)
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Data Collection)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Headline "Systems of Intelligence." blank di load awal; baru terlihat setelah scroll ke bawah dan kembali ke atas | Build menampilkan headline langsung (statis) | Tidak perlu diperbaiki — headline memang ada di HTML (parent 0× karena newline di tengah frasa); blank awal adalah keadaan sesaat, bukan desain | Low |
| 2 | Halaman Data Collection | Headline | Headline besar tidak terlihat di screenshot (area pucat kosong di tempatnya) | View dibangun TANPA teks headline | Observasi ulang bila headline terlihat; sampai saat itu biarkan tanpa teks headline | Low |
| 3 | Homepage | Stack cards | Video stack-card tidak jalan (page data melaporkan video unable to play; pesan itu tidak terlihat di screenshot) | Kartu statis (tanpa video) | Tidak perlu diperbaiki — video memang tidak jalan di situs asli | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hijau gelap, lime terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Case studies | Panah "<" ">" menggeser kartu case study (tidak diklik saat observasi) | Panah mati di build | Cek perilaku panah di situs asli bila perlu | Low |
| 6 | Homepage | Header, footer | Tautan "Solutions ∨", "Company", "Resources", "▶ BUILD WITH US", "Data Intelligence", "Decision Intelligence", "Lending", "Wealth", "Insurance", "About Us", "FAQs", "Terms & Privacy", "Sitemap" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Hero | Field email "What's your work email?" | Field kosong di build, tidak ada pengiriman | Tidak perlu diperbaiki — field memang tidak diisi saat observasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header ("Meridian Pay House", "Products ∨", "Solutions ∨", "Company", "Resources", "▶ BUILD WITH US"), hero ("Systems of Intelligence.", "Autonomous Learning Systems for BFSI.", "BUILD WITH US", "What's your work email?"), strip logo klien (15 logo: "Northgate card", "BKR", "K&M", "Saathi Small Finance Bank", "vela", "KESTREL GENERAL", "LKHFL", "RAJAN HOUSING FINANCE", "ORBIT", "ORBIT MAX LIFE INSURANCE", "UVI Mutual Fund", "Northgate Life", "fyno", "RAJAN FINSERV", "Bandhu Bank"), case studies ("POWERED BY Meridian Pay House", "Intelligence at work.", "LENDING", "Northgate Cards expanded business to NTB and NTC customers.", "Northgate card", "NEW BUSINESS", "Summit Fincorp onboards Meridian Pay House's SLM powered decision intelligence suite"), "HOW IT WORKS" + "The [ Stack ] That Makes It Possible." + empat stack card, section solutions lime ("SOLUTIONS THAT DRIVE IMPACT", "Better visibility. Sharper insights. Smarter advice.", "WEALTH ACCESSIBILITY AT SCALE", "Wealth Accessibility", "USER", "INSTITUTIONS", "LENDER", "RAW DATA", "LEARN MORE →", "ACTION", "Raw data is collected and processed", "Smarter underwriting. Faster decisions. Lower risk.", "END-TO-END INSURANCE INTELLIGENCE"), "YOUR WAY IN" + "Built to work with you." + "Risk" "Operations" "Sales" "Product" beserta teksnya, footer ("Meridian Pay House", "GET IN TOUCH", "LINKEDIN", "EMAIL", kolom "PRODUCTS" "SOLUTIONS" "COMPANY", "© 2026 Meridian Pay House Analytics Pvt. Ltd.", "CIN: U74000HD2019PTC100001", "ISO 27001 CERTIFIED", "AICPA SOC 2 INDEPENDENTLY AUDITED"), serta teks halaman Data Collection ("DATA COLLECTION", "Streamline collection from trusted sources to boost conversions.", "UNLOCK ACCESS TO").
- Menu "Products" terbuka saat KLIK (bukan hover) — diterapkan di build.
- Animasi §8A: 3/7 Terverifikasi — r2 logo marquee 30 detik/putaran, linear infinite, jeda saat hover; r3 lime wipe 0,9 detik + reveal teks delay 450 ms; r4 solutions carousel otomatis tiap 4 detik, transisi 650 ms (pemicu dikoreksi jadi Otomatis — perubahan antar langkah scroll = kebetulan timer, bukan scroll-driven). Ketiganya diterapkan di build.
- H1 "Systems of Intelligence." ADA di HTML (parent 0× karena newline di tengah frasa) — bukan headline JS/lazy.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Solutions ∨", "Company", "Resources", "▶ BUILD WITH US", dan tautan footer "Data Intelligence", "Decision Intelligence", "Lending", "Wealth", "Insurance", "About Us", "FAQs", "Terms & Privacy", "Sitemap".
- Isi headline besar halaman Data Collection (area kosong di screenshot).
- Perilaku panah "<" ">" case-study (tidak diklik).
- Durasi / easing baris §8A yang BELUM (tidak tercatat).
- Tablet dan mobile: not verified.
