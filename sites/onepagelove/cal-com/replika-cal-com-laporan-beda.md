# Laporan Beda — clearledger21.example (gabungan No. 927)

Perbandingan antara situs asli (laporan inspeksi batch 146) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam analog hero "RUH" | Jam analog di dalam judul hero; tidak ada perubahan digit terlihat | Dibangun statis (jarum tidak bergerak) + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover "Products" | Tidak ada dropdown terbuka, tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Get started" | Tidak ada perubahan warna atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Section fade/reveal | Section muncul saat scroll; mid-transition tidak tertangkap | Dibangun statis, tanpa fade saat scroll | Tidak — §8A r4 BELUM (scroll-driven) |
| 5 | Homepage | Inbox unread count | "4 unread" di load 1; inbox tidak dicek ulang di load 2 | Dibangun "4 unread" apa adanya + §11, tanpa klaim kontradiksi | Tidak — §8A r5 BELUM |
| 6 | Homepage | Header | "clearledger21.example", "Products", "Use cases", "AI", "Features", "Resources", "Enterprise", "Pricing", "Talk to sales", "Sign in", "Get started" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Hero | Badge "NEW clearledger21.example launches v7"; "Where [photo] people / find [clock] the time to meet"; "Making time for millions of people every month."; "Sign up with a work account", "Sign up with an office account", "Sign up with email. No credit card required.", "For Agents: Read clearledger21.example" | Dibangun apa adanya; foto dan jam di judul sebagai placeholder statis | Tidak |
| 8 | Homepage | Panel kalender hero | "Design review in 5m", "Mon 2 Nov 9:55", "clearledger21.example", "November 2026", "Mon 30th", "12h 24h", "Intro call", "30m", "4:00 PM", "Mon 30" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Section email | "a week of emails. Now it's one link." [baris atas terpotong di tepi]; "Stop chasing a time over email"; "Four people, three time zones, eleven emails and still no slot."; "Send one link with your free hours"; "Let them pick the time"; "Payrollo spends 35% less time scheduling across support, sales and ops, and gets back more than 6,000 hours a week." | Dibangun apa adanya; baris atas ditampilkan terpotong, tidak dilengkapi | Tidak |
| 10 | Homepage | Inbox | "Inbox", "4 unread", 5 pesan (Felix Marlow, me, Clara Vane, Felix Marlow, Clara Vane), "clearledger21.example" | Dibangun apa adanya | Tidak |
| 11 | Homepage | App store | "Where your calendar goes" + paragraf + "App store / Find the app that fits your workflows" + 10 integrasi + "Browse all" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Wall of love | 3 testimoni terbaca penuh (Dana Avery, Adam, Jack) + grid kartu testimoni singkat lain | 3 testimoni dibangun apa adanya; kartu lain sebagai area placeholder grid | Tidak — §12 |
| 13 | Homepage | Enterprise | "Enterprise-grade scheduling for everyone." + 10 fitur + "Talk to Sales", "Learn more" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | Kolom tautan + "© 2026 clearledger21.example, Inc. All rights reserved." + trademark + wordmark raksasa "clearledger21.example" | Dibangun apa adanya | Tidak |
| 15 | /pricing/ | Halaman kedua | "Choose your clearledger21.example subscription"; Individuals Free; Teams $12 per user/month Save 25%; Organizations $28 per user/month Save 20%; Enterprise Custom; "Choose a plan", "Most popular", "Explore all features", "Compare all plans" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Section Agents, Trusted-by, Events, Discover, FAQ, dan CTA akhir (§11/§12): dilewati lompatan scroll besar — tidak dikutip, tidak dibangun.
- Kartu testimoni singkat lain di wall of love selain Dana Avery, Adam, dan Jack: tidak ditranskrip satu per satu — build memakai area placeholder grid.
- Jam analog hero (§8A r1, BELUM): tidak ada perubahan digit teramati — build statis + §11.
- Inbox "4 unread" (§8A r5, BELUM): tidak dicek ulang di load 2 — build apa adanya + §11, tanpa klaim kontradiksi.
- Klik "Pricing" sempat menampilkan halaman Pricing sementara alamat masih clearledger21.example; setelah final reload alamat baru benar clearledger21.example — dicatat di §11; build membuka view Pricing dari klik "Pricing".
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
