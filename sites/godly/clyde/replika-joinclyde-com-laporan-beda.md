# Laporan Beda — Arunika Plus (gabungan No. 789)

Perbandingan antara situs asli (laporan inspeksi batch 118) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip pengumuman + header | "Arunika Plus is now a part of Cover Genius. Read the full announcement »" — header "Product" "Resources" "Arunika Plus by COVER GENIUS" "Login" "Demo" | Dibangun apa adanya; header jadi hitam solid saat scroll (class swap, tanpa durasi terukur — sesuai §8A r2 BELUM) | Tidak |
| 2 | Homepage | Hero | "Protect the whole customer journey" + paragraf intro + "Request a Demo" + bubble pink-ungu dengan produk berotasi (stroller "bugaboo", lalu produk kuning-pink) | Dibangun apa adanya; bubble berisi 2 slide placeholder berlabel yang berotasi otomatis tiap 5 detik dengan fade 0,6 detik (fill r1) | Tidak |
| 3 | Homepage | One platform | "One platform for warranties & shipping protection" + kartu "Eligible / Black Quartz", "Active / Midnight Automatic", "Add Accident Protection", "Program Performance", "TYME | Arunika Plus", "Claim Approved! … AOV9GIPPRR COPY", "Register your Quartz Analog", "$28" "$38" "MARCH" "AUGUST" | Dibangun apa adanya sebagai kartu teks | Tidak |
| 4 | Homepage | Daftar benefit | 5 baris benefit fade abu → putih satu-per-satu saat scroll di atas gradien ungu-oranye | Dibangun apa adanya; baris memudar 0,6 detik saat masuk viewport (fill r3) | Tidak |
| 5 | Homepage | Why Arunika Plus? | Kartu 01 "PROTECTION AVAILABLE ANYWHERE", 02 "OPTIMIZED FOR GROWTH" (termasuk typo "Recieve TYME updates"), 03 "SEAMLESS INTEGRATION", masing-masing diakhiri "Request a Demo" + penanda 01/02/03 + garis progres vertikal | Dibangun apa adanya, typo "Recieve" dipertahankan verbatim; kartu slide masuk 0,6 detik, konten stagger 0,3 detik (delay mulai 81ms), progress line 0,6 detik (fill r4) | Tidak |
| 6 | Homepage | Stats | "Warranties increase sales and average order value" + studi PYMNTS.com (78% / 82% / 66%) + "Request a Demo ↗" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Marquee pills | "…of +65" (terpotong kiri) + 5 pill ("Easy, quick installation…", "AI-optimized pricing…", "Ranked #1 on TrustPilot, 4.7 stars…", "Reclaim and retarget…", "Customer-friendly claims for 7x reduction…") | Dibangun apa adanya sebagai baris pill statis — gerak marquee TIDAK dibangun (r8 BELUM, gerak tidak terukur waktunya) | Tidak — §8A BELUM |
| 8 | Homepage | Case studies | "lull" / "Senville drives more DTC business with Arunika Plus" / "LITEBOXER" + "View Case Study" | Dibangun apa adanya; kartu stack dengan transform 1,2 detik + delay 0,15/0,3 detik saat masuk viewport (fill r5) | Tidak |
| 9 | Homepage | Testimoni | Hanya 01 tertangkap: "chilisleep" + kutipan + "01/03" dengan "‹" "›"; 02–03 tidak tertangkap | Dibangun hanya 01 dengan panah; 02–03 TIDAK dibangun (tidak dikarang); panah tidak memutar ke testimoni lain karena isinya tidak ada | Tidak — §11 |
| 10 | Homepage | CTA + grow + marquee raksasa + bar bawah | "Want to find out more?" + "Let's grow together" + "See partnerships" / "Become a partner" + marquee raksasa "Request a demo" + bar bawah "Arunika Plus by COVER GENIUS" "Data & Privacy" "2026 Arunika Plus TECHNOLOGIES, INC" | Dibangun apa adanya; marquee raksasa sebagai teks statis — perubahan gradien → putih karena scroll TIDAK dibangun (r7 BELUM, scroll-driven) | Tidak — §8A BELUM |
| 11 | Homepage | Kolom link footer | Tidak terlihat di screenshot mana pun | TIDAK dibangun (tidak dikarang); hanya bar bawah yang teramati | Tidak — §12 |
| 12 | Homepage | Dropdown Product | Panel slide masuk dari kiri saat hover "Product"; isi "Extended Warranty" / "Registration" / "Resolution" | Dibangun apa adanya; panel slide dari kiri 0,6 detik (fill r6) | Tidak |
| 13 | /extended-warranty | View kedua | "Extended Warranty" + "Arunika Plus makes it easy to offer product protection plans that boost profits and charm customers." + "Easy, breezy, bountiful coverage" (terpotong di bawah frame) | Dibangun sebagai view terpisah dalam file yang sama (klik "Extended Warranty" di menu Product); teks dikutip sampai bagian yang terlihat saja | Tidak |
| 14 | Homepage | Foto/gambar produk | Foto stroller, jam, kartu grafik | Diganti placeholder berlabel; tidak ada aset eksternal | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Kolom link footer — tidak terlihat di screenshot mana pun; tidak dikutip dan tidak dibangun.
- Testimoni 02 dan 03 — tidak tertangkap di screenshot; tidak dikutip dan tidak dibangun; build hanya menampilkan 01.
- Gerak marquee pills (r8) — gerak tidak terukur waktunya; dibangun sebagai baris statis.
- Perubahan marquee raksasa gradien → putih karena scroll (r7) — scroll-driven, tanpa durasi; dibangun sebagai teks statis.
- Header jadi hitam (r2) — sticky; dibangun sebagai class swap tanpa durasi.
- Auto-advance testimoni (r9) — tidak teramati; autoplay mati di kode (Embla autoplay mati); panah tidak memutar konten yang tidak ada.
- §8A 5/9 (r1, r3, r4, r5, r6 Terverifikasi dengan fill terminal; r2, r7, r8, r9 BELUM, "tidak tercatat"). Tidak ada nilai stand-in pada situs ini — semua durasi Terverifikasi berasal dari inspeksi terminal.
