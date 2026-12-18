# Laporan Beda — BeaconStack 48 (gabungan No. 936)

Perbandingan antara situs asli (laporan inspeksi batch 148) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero heading | Fade/gradient reveal saat load, sebagian terang dan sebagian sangat samar, tombol CTA absen di capture | Fade 2 detik + sweep 0,95 detik saat load, delay baris 2 = 0,14 detik; subtitle blur-fade 0,85 detik delay +0,6 detik | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Header sticky | Tetap menempel di atas saat scroll | Dibangun menempel di atas | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Start building for free" / footer "Pricing" | Tidak ada perubahan warna atau bentuk yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Harga token / persentase prediksi | Tidak ada perubahan di viewport yang sama; persentase hanya berbeda antar load ("41%" screenshot vs "42%" page data) | Dibangun statis seperti screenshot: "41%" (bukan "42%"); harga token statis | Tidak — §8A r4 BELUM; kandidat terminal-only (codex-pm-count 1,6 detik) tidak diisi |
| 5 | Homepage | Strip bawah | Tidak ada perubahan posisi yang terukur di viewport yang sama | Dibangun statis, tanpa gerak | Tidak — §8A r5 BELUM; kandidat terminal-only (marquee 40/60/80 detik) tidak diisi |
| 6 | Homepage | Carousel "BeaconStack 48 powers industry leaders" | Tidak diklik dan tidak ada gerak otomatis yang teramati | Dibangun statis dengan satu testimoni TradingView; tombol Previous/Next tidak mengubah konten | Tidak — §8A r6 BELUM |
| 7 | Homepage | Hero | "Build with real-time crypto market data." / "The fastest APIs for crypto businesses and prediction markets." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Token | "Bitcoin $63,063.45 ↘0.64%", "Ethereum $1,872.93 ↘0.88%", "Solana $75.52 ↘0.16%", "Hyperliquid $57.54 ↗1.85%", "BNB $607.22 ↘0.46%", "Pump $0.002806 ↗2.51%" | Dibangun apa adanya, statis | Tidak |
| 9 | Homepage | Prediction | "Will Bitcoin close above $150k by year-end?" / "41%" / "chance" / "No" / "Yes" | Dibangun apa adanya ("41%") | Tidak |
| 10 | Homepage | Wallet | "WALLET VALUE $101,687.31", "LAST 24H −$485.25", "Assets", "21.4 ETH", "USD VALUE $40,081", "312.1 SOL", "USD VALUE $23,570", "32.7 BNB", "USD VALUE $19,856", "18,200 USDT", "USD VALUE $18,181" | Dibangun apa adanya | Tidak |
| 11 | Homepage | API | "See our API in action", tab "CHART DATA" / "TRENDING DATA" / "HOLDERS DATA" / "PREDICTIONS DATA" / "RISK DATA", "SOL" / "ETH" / "BNB" / "HYPE", "QUERY" / "GRAPHQL" / "RESPONSE" / "FETCHING…" | Dibangun apa adanya | Tidak |
| 12 | Homepage | OpenChainBench | "Ranked #1 for speed on OpenChainBench", "Solana head lag", "#1" / "of 6", "Metastreams +8ms", "Serialized +20ms", "Mobula +22ms", "OKX +240ms", "Birdeye +548ms", "Base #1 of 5", "BNB Chain #1 of 6", "Robinhood Chain #1 of 4" | Dibangun apa adanya | Tidak |
| 13 | Homepage | "How top apps use BeaconStack 48" / "Built to plug into anything" | "How top apps use BeaconStack 48", "The industry's most trusted platforms, from DeFi to Fortune 500, build on BeaconStack 48.", "Queries", "Websockets", "Webhooks", "AI Friendly tools", "Comprehensive docs", "GraphQL explorer" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Testimoni TradingView | "TradingView, and their 50 million users, rely on BeaconStack 48 as the sole source of truth for all onchain data.", "Alex T.", "Head of Product, Crypto", "Read story" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Pricing / statistik / coverage / endpoints | "Simple, scalable pricing", "$0 / mo", "$360 / mo", "Custom", "Sub 1s Data freshness", "1,000+ Requests per second", "10B+ API requests per month", "99.9% Uptime SLA", "112M+ tokens", "80+ networks", "3B+ wallets", "58B+ events", "87 launchpads", "Predictions Explore", "Wallets Explore", "Scam detection Explore", "Launchpads Explore" | Dibangun apa adanya | Tidak |
| 16 | Homepage | Strip bawah / CTA akhir / footer | "10,000 free compute units / mo", "$1 one-time signup fee", "Start building in minutes", "Ready to have the fastest onchain data?", "©2026 BeaconStack 48 Data Inc. All rights reserved.", "Sitemap", "Terms", "Privacy" | Dibangun apa adanya | Tidak |
| 17 | /pricing/ | Halaman kedua | "Simple, transparent pricing", "Pay only for what you use — billed per compute unit.", "Almost free" / "$0 / mo", "for 10,000 compute units/month, after a one-time $1 signup activation fee", "Growth" / "$360 / mo", "Enterprise" / "Custom", "per million compute units", "Compare plans", "Questions? Check our FAQ" + 6 pertanyaan, "Get started", "Docs" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Angka prediksi "42%" (hanya di page data, bukan screenshot) — tidak dibangun; yang dibangun "41%" sesuai screenshot (§11).
- Kandidat terminal codex-pm-count 1,6 detik (§8A r4) dan marquee 40/60/80 detik (§8A r5) — terminal-only, kecocokan belum pasti, TIDAK diisi ke §8A; build statis.
- Pada satu posisi scroll, 5 gambar sempat dilaporkan pending — build memakai placeholder berlabel untuk area gambar, bukan gambar asli (§11).
- Teks yang terpotong di tepi screenshot — tidak dilengkapi.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
