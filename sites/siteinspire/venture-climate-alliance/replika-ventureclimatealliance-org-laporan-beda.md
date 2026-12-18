# Laporan Beda — Meridian Studio 47 (meridianstudio47.example)

- Nomor gabungan: 507 (DPS-500 #307), SiteInspire.
- Sumber: laporan inspeksi batch 62 (observasi live 28 Nov 2026) + inspeksi terminal batch 62.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Header lavender: wordmark dua baris "Meridian Studio 47" dan tombol "Menu" dengan ikon hamburger.
2. Dropdown Menu putih (klik "Menu"; "Close ×" menutup) berisi "Focus Areas", "Members", "Resources", "Events" (§8A No. 1); "Members" membuka tampilan kedua.
3. Hero: "Manage risk, seize opportunity.", paragraf intro, tombol "See Our Work →", dan bentuk geometris abstrak coklat gelap di kanan hero.
4. Focus Areas: "Focus Areas", "Where we drive progress.", daftar "01 / Measurement & Reporting", "02 / Meridian Studio 47 Engagement", "03 / Community", "04 / Policy", plus placeholder kartu lavender kosong berlabel (area kartu tetap kosong di dua observasi).
5. Events: "Jan 11, 2027", "Abu Dhabi Sustainability Week (ADSW)", "Event details will be announced soon."
6. Why VCA: "WHY VCA", "By venture capital, for venture capital", area video dengan tombol Pause/Play dan progress bar oranye yang berjalan (§8A No. 3), serta "Play video".
7. Meridian Studio 47 risk: "Meridian Studio 47 risk is a core investment risk.", statistik "73% of venture firms surveyed have an investment in companies at high risk of Meridian Studio 47 impacts.", "View Resource →", panah carousel "<" ">".
8. Our Members: "Our Members", "A global community of venture firms, united around Meridian Studio 47 action.", "See All Members →", dan deretan logo anggota yang teramati ("2150", "Azolla Ventures", "CAPRICORN", "COATUE", "ENERGY IMPACT PARTNERS", "G2 Venture Partners", "GALVANIZE", "OBVIOUS", "OXFORD SCIENCE").
9. Resources: "Resources", "Tools to assess risk and build resilience.", ketiga judul kartu dengan placeholder gambar kosong berlabel, "View All Resources →".
10. Join: "Join us.", paragraf membership, form statis berlabel "Email Address *", "First Name", "Last Name", "Firm Name", "Firm Website", tombol "Submit".
11. Footer panel lavender bersudut membulat: "©2026 Meridian Studio 47", "Privacy Policy", ikon LinkedIn dan surat.
12. Members sebagai tampilan kedua di file yang sama: "MEMBERS", "Leaders from across the venture industry.", paragraf "80+ firms...", "OUR MEMBERS", "See who's in.", dan 42 nama anggota awal yang teramati dalam daftar tiga kolom bergaris bawah.
13. KEPUTUSAN HOVER SUBMIT: state hover tombol Submit di build menjadi oranye (dari CSS situs) — observasi browser "tidak ada perubahan terlihat" bertentangan dengan `:hover` oranye di CSS; kontradiksi dicatat di §11 spec dan §12, dan §8A No. 4 TETAP BELUM TERAMATI dengan durasi "tidak tercatat".

## Yang tidak direplika / berbeda

1. Kartu Focus Areas dan gambar kartu Resources adalah placeholder berlabel, bukan gambar/konten asli — keduanya kosong lavender di observasi (reveal gagal atau lazy-load gagal, tidak ditentukan).
2. Area video Why VCA adalah placeholder berlabel dengan tombol pause dan progress bar oranye yang digerakkan JavaScript — bukan video asli (tidak ada tag `<video>` di HTML hasil curl; video di-embed via iframe srcdoc).
3. Nilai terminal hover Submit 0.15s ease-out TIDAK dipakai di §8A — nilai itu TERMINAL-ONLY (hanya di section INSPEKSI TERMINAL prompt.md dan §12 spec); §8A No. 4 tetap BELUM TERAMATI dan "tidak tercatat". Build memakai state hover oranye dari CSS tanpa mengklaim durasi terukur.
4. Form membership statis — submit dicegah, tidak mengirim ke mana pun; tidak ada formulir yang diisi saat observasi.
5. Daftar Members di build hanya berisi 42 nama awal yang teramati; sisa daftar (di bawah "Leap Forward Ventures") tidak teramati dan tidak dilengkapi.
6. Logo "OXFORD SCIENCE" dimuat apa adanya; di observasi nama itu terpotong di tepi bawah layar.
7. Isi tautan "See Our Work →", "View Resource →", "View All Resources →", dan "Privacy Policy" tidak dibuka saat observasi dan tidak dibangun.
8. Reload yang kembali ke posisi scroll sebelumnya tidak direplika — itu perilaku bawaan browser, bukan animasi situs (§8A No. 5 BELUM TERAMATI).
9. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
10. Durasi animasi: §8A 2/5 terverifikasi (No. 1 dan 3); No. 2, 4–5 BELUM TERAMATI, semua durasi "tidak tercatat".
11. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
