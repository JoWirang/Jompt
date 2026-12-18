# Laporan Beda — Oakhaven Studio Works (gabungan No. 629)

Perbandingan antara situs asli (laporan inspeksi batch 86) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kolase case-study mengembang | Kolase mengembang full-width saat scroll, band abu-abu menyusut | Kolase putih mulai menyempit dengan band abu-abu di sisi, mengembang ke full-width saat masuk viewport (scroll-linked, tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat"; bukan stand-in |
| 2 | Homepage | Transisi hitam→putih | Scroll balik melewati frame transisi putih dengan bar hitam di sisi, header hitam, "De…" terpotong, "Valmara 06:43", dot hitam di tengah | Frame transisi putih dibangun sebagai section antara bagian hitam dan kolase putih | Tidak — §8A Terverifikasi, "tidak tercatat"; bukan stand-in |
| 3 | Homepage | Hover "More about me" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Hover "Work" | Tanpa perubahan terlihat | Tanpa perubahan saat hover; klik membuka view /work | Tidak — §8A BELUM |
| 5 | Homepage | Jam live footer | "Valmara 06:40" → 06:41 → 06:43 antar tampilan | Jam JS nyata menampilkan waktu Valmara saat ini, berdetak tiap 60 detik (1 menit) | Tidak — §8A Terverifikasi, interval 1 menit dari observasi; bukan fill terminal |
| 6 | Homepage | Hero | Monogram "A" biru terang besar + H1 "Designer working at the intersection of design and technology, crafting brands and products that last." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Selected projects | "Quartz Imaging", "CRÈME", "VEXA", "Pantera", "Euro Motorwerk", "TenGlow", "Amara" | Dibangun apa adanya sebagai daftar | Tidak |
| 8 | Homepage | Kolase Quartz Imaging | "TRACKING", "QUARTZ SAT-2 TWIN GLASS", "BEYOND OBSERVATION", "QUARTZ IMAGING®", kartu "Quartz Imaging / Website, 2026" + tombol "View" | Dibangun apa adanya; gambar kolase sebagai placeholder berlabel | Tidak |
| 9 | Homepage | Kontak | "Taking on new projects", "Write to Oakhaven Studio Works", "Send", "hello@oakhavenstudioworks.example", "Instagram", "LinkedIn", "X", "Read.cv" | Dibangun apa adanya; kolom "Write to Oakhaven Studio Works" statis, tidak mengirim | Tidak |
| 10 | Homepage | Footer | "Designed & Built in Framer. Typeset in Bureau Serif by an independent foundry", "Open for new enquiries", jam Valmara, tombol "Style" | Dibangun apa adanya | Tidak |
| 11 | /work | Grid case-study | Grid gambar tanpa caption terbaca; teks di gambar: "6.080 €", "+3.200 €", "AB12CDE", "Power needs precision", "Polish Removal", "Cuticle Care", "Filing", "Color", "Top Coat" | View kedua dengan 5 placeholder gambar berlabel teks-teks itu; toggle "Grid"/"List" + "+" + "Filter" dibangun | Tidak |
| 12 | /work | Toggle Grid/List | Toggle "Grid" / "List" dengan tombol "+" dan "Filter" kanan bawah | Dibangun; toggle mengganti tampilan grid/list | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kolase mengembang (§8A baris 1, Terverifikasi, "tidak tercatat"): gerak scroll-linked Framer tanpa durasi CSS terukur — build mengembang saat scroll tanpa durasi yang dikarang; bukan stand-in.
- Transisi hitam→putih (§8A baris 2, Terverifikasi, "tidak tercatat"): frame transisi scroll-linked tanpa durasi CSS terukur — build menampilkan frame putih sebagai section; bukan stand-in.
- Jam live (§8A baris 5, Terverifikasi): interval 1 menit dari observasi browser (terminal tidak mengukur interval jam — digerakkan script Framer eksternal); build memakai jam JS nyata berdetak tiap 60 detik.
- Hover "More about me" dan "Work" (§8A baris 3–4, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Section case-study CRÈME, VEXA, Pantera, Euro Motorwerk, TenGlow dan Amara tidak tertangkap satu-satu di screenshot (PARTIAL) — tidak dibangun; hanya nama mereka di daftar "Selected projects" (§12).
- Area "Style" bawah (kolom karakter "a" kecil) tujuannya tidak terbaca — tidak dibangun (§12).
- Gambar kolase dan grid /work asli tidak bisa dipakai — build memakai placeholder berlabel.
- Tidak ada banner cookie/privacy di situs ini.
