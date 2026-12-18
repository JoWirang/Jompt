# Laporan Beda — Mintline One (gabungan No. 650)

Perbandingan antara situs asli (laporan inspeksi batch 90) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero carousel auto-rotasi | Berotasi otomatis antar 3 slide; heading berubah per slide; reload kembali pada slide berbeda | 3 slide dibangun semua; rotasi otomatis dengan interval STAND-IN 5 detik (dinyatakan di §11 spec + prompt + laporan ini); §8A tetap "tidak tercatat" | Tidak — stand-in dinyatakan (§11) |
| 2 | Homepage | Ticker hijau scrolling | "HELPING EVERYDAY PEOPLE GROW THEIR OAK!®" scrolling, terpotong di tepi kanan ("HELPING EVERYDA…") | Ticker dibangun statis, teks terpotong di tepi kanan oleh overflow (tidak dilengkapi); tanpa durasi karangan | Tidak — §8A Terverifikasi, "tidak tercatat"; `npp-logo-scroll 48s` milik halaman press, JANGAN dipakai |
| 3 | Homepage | Dropdown "For You" | Terbuka menurut page view (screenshot langkah ini TIDAK terkirim); item: "Invest for every day", "Invest for retirement", "Invest your tips", "Bank smarter", "Automate your money", "Earn bonus investments" | Dropdown dibangun TERTUTUP saja; item hanya dicatat di §12 spec | Tidak — §8A BELUM, pembukaan tidak terverifikasi screenshot |
| 4 | Homepage | Hover "Get started" | Tanpa perubahan warna terlihat; menu "For You" menutup, hero kembali ke slide 1 | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Scroll white gaps / sticky panels | Celah putih besar antar beberapa section (diduga panel sticky / scroll-triggered); gerak tidak teramati | Section tampil berurutan tanpa animasi scroll | Tidak — §8A BELUM |
| 6 | Homepage | Calculator sliders | Slider + grafik; angka proyeksi tidak terbaca | Slider dibangun tanpa angka (angka §12) | Tidak — §8A BELUM; angka tidak terbaca |
| 7 | Homepage | Slide 1 | "Mintline One helps you save and invest" / "Start investing your spare change today." / "$491,395" / "INVESTED" / "4.8 ★★★★★" / "based on 1.1M+ AppMarket ratings" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Slide 2 | "Mintline One MONEY MANAGER" / "Your money on autopilot" / "The smarter way to automatically split every paycheck across investing, saving, and spending — starting with $1." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Slide 3 | "Mintline One LATER" / "We’ll put our money into your future" / "Get up to a 3% IRA match on new contributions — for your first year with Mintline One Gold." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Navigasi | "For You ∨" / "For Your Family ∨" / "Plans & Pricing" / "Our Pledge" / "Learn" / "Support" / "Log in" / "Get started" | Dibangun apa adanya; "Plans & Pricing" membuka view kedua | Tidak |
| 11 | Homepage | Why Mintline One | "A BETTER WAY TO INVEST" / "Why Mintline One" / "Money tools for every stage of life" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Kalkulator | "SHOW YOUR POTENTIAL" / "Your money, your future" | Dibangun apa adanya (tanpa angka) | Tidak |
| 13 | Homepage | "Grow your oak!" | Terlihat saat scroll | Dibangun apa adanya | Tidak |
| 14 | Homepage | Kotak melayang | "Mintline One" / "Invest Spare Change®" / "Get started" (kotak gelap kanan bawah) | Dibangun apa adanya | Tidak |
| 15 | Homepage | Footer | "Investing involves risk, including the loss of principal." / "© 2026 Mintline One Grow Incorporated \| Accessibility" / "Over 16 million all-time customers and over $33 billion invested since inception as of 8/26/2026." | Dibangun apa adanya | Tidak |
| 16 | /pricing/ | Halaman kedua | "Mintline One SUBSCRIPTIONS" / "Simple, transparent plans." + paragraf + "Not sure which subscription is right for you? Let us help you decide!" / "I want Mintline One to help me..." / "(select all that apply)" / "invest easily", "invest for my retirement", "invest for my family"; kartu plan di bawah fold | Dibangun sebagai view kedua di file yang sama; kartu plan TIDAK dibangun (di bawah fold, §12) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero carousel (§8A baris 1, Terverifikasi, "tidak tercatat"): interval autoplay Slick = JS, bukan CSS (`autoplaySpeed` 0× di HTML/CSS statis) — build memakai interval STAND-IN 5 detik, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Ticker hijau (§8A baris 2, Terverifikasi, "tidak tercatat"): teks ticker 0× di HTML statis (di-render JS); `npp-logo-scroll 48s linear infinite` milik halaman press (`#noah-press-page .logo-ticker-section`), BUKAN ticker homepage — JANGAN dipakai; build menampilkan ticker statis terpotong di tepi kanan tanpa durasi karangan.
- Dropdown "For You" (§8A baris 3, BELUM): screenshot langkah hover TIDAK terkirim; item hanya dari page view (curl mengonfirmasi "Invest for every day" 3× di HTML) — dropdown dibangun tertutup saja, item hanya di §12 spec.
- Angka kalkulator tidak terbaca — tidak dibangun; slider dan grafik dibangun tanpa angka.
- Harga plan /pricing/ di bawah fold — tidak dikutip, tidak dibangun.
- Teks section testimoni/pelanggan — tidak ada kutipan teks spesifik — hanya placeholder section.
- Dua view tanpa screenshot (satu scroll-up + satu hover) — tidak ada teks dari view itu yang dikutip atau dibangun.
- Logo Mintline One dan beberapa gambar hero dilaporkan gagal decode berulang — build memakai placeholder berlabel.
