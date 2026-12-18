# Laporan Beda — Base (gabungan No. 685)

Perbandingan antara situs asli (laporan inspeksi batch 97) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "Trade, lend, and borrow stocks 24/7 on Base. | Learn More >" (tombol X tidak diklik) | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero (§8A r1, BELUM) | "The blockchain for global finance." / "Base is built by Coinbase, trusted by leading institutions, and open to all." / "Build on Base" / "Explore Ecosystem" / ilustrasi kotak/candlestick statis | Dibangun apa adanya; ilustrasi sebagai label placeholder [GAMBAR] | Tidak — §8A r1 BELUM |
| 3 | Homepage | Strip logo | "Trusted by 1,000+ businesses." / "WORMHOLE" / "stripe" / "VISA" / "XMTP" / "ZORA" / "CIRCLE [terpotong]" | Dibangun apa adanya; "CIRCLE" ditampilkan terpotong tanpa dilengkapi | Tidak |
| 4 | Homepage | Kartu | "Trading" / "Payments" / "Agents" + deskripsi masing-masing | Dibangun apa adanya | Tidak |
| 5 | Homepage | Statistik (§8A r4, BELUM) | "$4B+ TOTAL VALUE LOCKED" / "$12B+ ASSETS ON BASE" / "170M+ X402 PAYMENTS ON BASE" / "$34T+ STABLECOIN TRANSFERS (1Y)" — angka identik di setiap screenshot | Dibangun apa adanya, statis | Tidak — §8A r4 BELUM |
| 6 | Homepage | Hover "Solutions" (§8A r2, BELUM) | Tidak ada perubahan yang terlihat, tidak ada dropdown | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM |
| 7 | Homepage | Hover "Get Started" (§8A r3, BELUM) | Tidak ada perubahan warna yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 8 | Homepage | "Where the world transacts onchain." | "Where the world transacts onchain." / "Base is the leading blockchain across the metrics that matter most." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Empat blok fitur | "Instant, low-cost, 24/7" / "Always-on liquid markets" / "Secure & trusted" / "A bridge, not an island" + deskripsi (dua deskripsi terpotong di screenshot) | Dibangun apa adanya, teks ditampilkan terpotong tanpa dilengkapi | Tidak |
| 10 | Homepage | "Latest on Base" | "Latest on Base" / "View All" + 5 artikel dengan tanggal (tiga deskripsi terpotong di screenshot) | Dibangun apa adanya, teks ditampilkan terpotong tanpa dilengkapi | Tidak |
| 11 | Homepage | Ajakan akhir | "Start building on Base." / "Build on the open economy. Fast, liquid and always on." / "Build on Base" / "Contact Us" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "All Systems Operational" / "Build the future on Base." / kolom Solutions, Developers, Ecosystem, Resources / "© 2026" / "Terms of Service" / "Privacy Policy" / "English" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua fathomfinancedigital.example (domain EKSTERNAL) — TIDAK dibangun; isinya hanya dicatat di §12 spec.
- Kartu cookie/privacy sudut kanan-bawah: TIDAK dibangun (aturan keras: banner cookie/privacy tidak pernah di build); teks kartu di §12 spec. Bagian yang tertutup kartu (strip logo bawah, sebagian kartu "Latest on Base", sebagian footer) tidak teramati penuh.
- Ilustrasi hero (kotak/candlestick warna-warni): gambar asli tidak tersedia — dibangun sebagai label placeholder [GAMBAR].
- Teks terpotong di tepi screenshot ("CIRCLE", "Trusted by millions wo", "Move seamlessly across networks and access value everywh", deskripsi tiga artikel) — ditampilkan terpotong, tidak dilengkapi.
- Tidak ada stand-in di build situs ini (tidak ada animasi terverifikasi, tidak ada interval simulasi). Nilai terminal untuk baris BELUM (mis. hover "Get Started" .15s, reveal statistik 0s/4s, marquee logo 55s) tetap terminal-only dan tidak masuk §8A — lihat section INSPEKSI TERMINAL pada prompt final.
