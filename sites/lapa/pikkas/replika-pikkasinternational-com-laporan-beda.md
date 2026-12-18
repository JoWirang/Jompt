# Laporan Beda — Foundry School Works (gabungan No. 1077)

Perbandingan antara situs asli (laporan inspeksi batch 176) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reveal hero (§8A r1) | Layar putih + logo pusat, lalu hero muncul; reload final menangkap wipe mid-transition ("THROUGH"/"PLAY" terlihat, sisanya masih tertutup) | Dibangun: wipe clip-path 1 detik cubic-bezier(.19,1,.22,1) + fade gambar 1 detik + reveal teks hero 1,1 detik (nilai terukur) | Tidak — Terverifikasi, nilai terukur |
| 2 | Homepage | Panel horizontal pinned (§8A r2) | Scroll lewat panel horizontal pinned; satu langkah scroll kembali ke panel "SCHOOL LIFE" | Dibangun sebagai panel horizontal yang digerakkan scroll; anomali kembali-ke-SCHOOL-LIFE hanya dicatat di §11 + §11 | Tidak — BELUM (scroll-driven) |
| 3 | Homepage | Wordmark footer (§8A r3) | Wordmark raksasa terpotong "kkas … Foundry School Works" | Dibangun apa adanya, terpotong di tepi + §11 | Tidak — BELUM |
| 4 | Homepage | Hover "HOME" sitemap (§8A r4) | "HOME" tampak abu-abu pudar, tautan lain hitam | Abu-abu statis saat hover (tanpa gerak) + §11 | Tidak — BELUM (colour swap) |
| 5 | Homepage | Hero | "LEARN VIVIDLY THROUGH PLAY" + "ピッカス インターナショナル プリスクール" + tombol "scroll" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Panel-panel | "ABOUT US", "SCHOOL LIFE", "ADMISSION", "CAREERS" + teks dan foto samping | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Area wordmark hijau | Wordmark hijau besar "Foundry School Works" + pil hijau "SEE DETAILS" + dua foto | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | "INFORMATION" + alamat + email, "SITEMAP", "FOLLOW US", kalimat sertifikasi, "©2025 株式会社サステナブルエデュケーション" | Dibangun apa adanya; tautan data-dead | Tidak |
| 9 | Homepage | Fragmen terpotong | "This will be a wonderful opp", "feel comfortable, and learn", "non-licensed chil" (terpotong di tepi screenshot) | Dibangun apa adanya, tanpa marker; truncation didokumentasi di §11 | Tidak — verbatim |
| 10 | About | Halaman kedua | "ABOUT US", "The happiness of children, parents and childcare providers is key. We foster and grow inquisitive minds at Foundry School Works International Preschool." | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Panel horizontal (§8A r2, BELUM): scroll-driven, tanpa durasi waktu — dibangun sebagai panel horizontal yang digerakkan scroll, tanpa animasi berdurasi.
- Wordmark footer (§8A r3, BELUM): hanya satu posisi tertangkap — dibangun statis, terpotong apa adanya.
- Hover "HOME" (§8A r4, BELUM): colour swap tanpa gerak — hanya warna abu-abu statis saat hover.
- Satu langkah scroll yang kembali ke panel "SCHOOL LIFE": anomali asli, hanya dicatat di §11, tidak direplika sebagai perilaku.
- Hero slider auto-ganti tiap 8,5 detik: terminal-only (elemen tidak dipetakan, pergantian tidak teramati) — tidak dibangun.
- Tidak ada teks cookie di situs ini (§12: none).
- Stand-in berangka di build ini: TIDAK ADA (r1 memakai nilai terukur wipe 1 detik + fade 1 detik + reveal teks 1,1 detik).
