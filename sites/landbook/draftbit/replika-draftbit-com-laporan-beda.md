# Laporan Beda — KinetixOps One (gabungan No. 747)

Perbandingan antara situs asli (laporan inspeksi batch 110) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header pill | Header pill putih mengambang, tetap terlihat saat scroll; "KinetixOps One" / "Platform" / "Templates" / "Services" / "Pricing" / "Customers" / "Login" / "Get started free" | Dibangun apa adanya; header sticky (tetap di atas saat scroll), tanpa perubahan hover | Tidak — §8A r2/r3 BELUM |
| 2 | Homepage | Hero | "Turn your ideas into apps with full visual control" / "Build web and mobile apps, websites, and games with AI agents, full visual control, and human experts standing by." / "Start building for free" / "Hire an expert to build your app" / "4.8 Avg Rating Trusted by 200k+ builders" + mockup ponsel | Dibangun apa adanya; mockup ponsel sebagai placeholder berlabel | Tidak |
| 3 | Homepage | Carousel template | "What's new" / "Build games in KinetixOps One, starting from 39 templates" / tab "Mobile Apps" / "Web Apps" / "Websites" / "Games" / "Start with this template" / "Next" / counter "9 / 77" → "20 / 77" | Dibangun apa adanya; carousel auto-advance tiap 5 detik + fade gambar 200ms (nilai terukur terminal, menggantikan stand-in 8 detik/slide); counter mulai "1 / 77" (sesuai HTML statis situs) dan naik tiap slide | Tidak |
| 4 | Homepage | Fitur | "One platform, one team, many ways to build." + tiga kartu ("Build an app with AI agents" / "Design every screen visually" / "Publish everywhere") | Dibangun apa adanya | Tidak |
| 5 | Homepage | "What you can build" | "Bring your ideas to life" + empat kartu; deskripsi "Web apps" terpotong: "from dashboards to [terpotong]" | Dibangun apa adanya; teks terpotong ditulis "from dashboards to…" (tidak dilengkapi) | Tidak |
| 6 | Homepage | Pelanggan | "Meet the team shipping real products" / "Real teams are already using KinetixOps One to build their products faster." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Expert | "We build your app when you need an expert" / "Get a fixed-scope quote and delivery date from a senior team — or bring us in for help along the way." / "Hire an expert" | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Not sure where to start?" | "Talk with a real human about your idea and we'll recommend the fastest path to launch it." / "Talk to us" | Dibangun apa adanya | Tidak |
| 9 | Homepage | FAQ | "Everything you need to know about the platform." / "What is KinetixOps One?" / "Why KinetixOps One is built for [terpotong]" / "KinetixOps One gives you a fast way to turn ideas into real, publishable apps — without locking you in. It is the only AI app builder that provides visual design and source code." | Dibangun apa adanya; pertanyaan terpotong ditulis "Why KinetixOps One is built for…" (tidak dilengkapi) | Tidak |
| 10 | Homepage | CTA + footer | "Start building for free" / "Trusted by 200k+ builders" / footer "Product" / "Templates" / "Services" / "Learn" / "Common questions" / "Compare" / "Company" / "© 2026 KinetixOps One, Inc." | Dibangun apa adanya; "Pricing" di header membuka view /pricing | Tidak |
| 11 | Homepage | Strip cookie | Strip kecil tengah bawah: "We use cookies for analytics and ads reporting." + "Learn more" / "Manage Cookies" / "Privacy Policy" / "Decline" / "Allow All" | TIDAK dibangun (strip cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 12 | Homepage | Hover | "Get started free" dan "Platform": tidak ada perubahan terlihat kecuali kursor pointer | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 13 | /pricing | Halaman kedua | "Start for free. Upgrade to go live." / "No long-term commitment. Switch plans at any time when you need more publishing, more power, or more support." / "Get Started Free" / "Talk to an Expert" / "Individuals and teams" / "Start free, ship sooner, and upgrade when you need more." / "Free" / "$0 /month" / "Free Forever" / "Standard" / "$12 /month, billed yearly" / "Yearly · Save 20%" / "Pro" / "Most popular" / "$24 /month, billed yearly" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie kecil di bawah — tidak diklik dan tidak dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Teks yang terpotong di tepi screenshot — ditampilkan terpotong ("…"), JANGAN dilengkapi.
- Isi semua 77 slide carousel — hanya beberapa slide yang tertangkap observasi (layar memilih film, layar dating app); build memakai label template yang teramati sebagai placeholder dan counter naik dari "1 / 77".
- Halaman login — "Login" tidak diklik, tidak dibuka.
- §8A 1/3 (r1 Terverifikasi, terisi dari terminal: auto-advance 5 detik + fade 200ms); r2/r3 BELUM, "tidak tercatat" — tidak ada lagi stand-in durasi pada situs ini.
