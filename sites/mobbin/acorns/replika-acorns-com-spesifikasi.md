# Spesifikasi Replika 1:1 — Mintline One — https://mintlineone.example

Gabungan No. 650 (DPS batch 90, Mobbin; DPS #450). Diobservasi live 28 Nov 2026 ~08:14–08:35 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua /pricing/. Teks HANYA dari screenshot (bukan page data). DUA gap pengiriman screenshot (satu view scroll-up + satu view hover tanpa screenshot) — tidak ada teks dari view itu yang dikutip. Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner terlihat.

## 1. Identitas

- Nama situs: Mintline One
- URL: https://mintlineone.example
- Jenis: aplikasi investasi / tabungan (invest spare change, IRA, money manager).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Navigasi atas dengan logo acorn hijau dan menu dropdown + "Log in" dan tombol "Get started".
- Hero berupa carousel yang berotasi otomatis antar 3 slide.
- Ticker hijau scrolling di bawah hero.
- Section "Why Mintline One", kalkulator "SHOW YOUR POTENTIAL", section testimoni/pelanggan, "Grow your oak!", lalu footer disclosures.
- Kotak melayang gelap "Get started" di kanan bawah.
- Halaman kedua /pricing/ (internal, dibangun sebagai view kedua).
- Urutan halaman: navigasi — hero carousel — ticker hijau — "A BETTER WAY TO INVEST" / "Why Mintline One" — kalkulator — section testimoni/pelanggan — "Grow your oak!" — footer.

## 3. Warna

- Halaman putih, huruf sangat besar berwarna gelap.
- Tombol dan logo acorn hijau terang, panel abu-abu pucat.
- Ticker hijau terang scrolling.
- Kotak melayang bawah berwarna gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sangat besar berwarna gelap untuk judul hero dan section.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Navigasi satu baris di atas.
- Hero carousel lebar penuh dengan teks di kiri dan gambar ponsel di kanan, dot dan panah kiri/kanan terlihat.
- Ticker hijau lebar penuh di bawah hero.
- Section kalkulator dengan slider dan grafik.
- Scroll menghasilkan celah putih besar antar beberapa section (diduga panel sticky / scroll-triggered).
- Footer disclosures di bawah.

## 6. Komponen

- Navigasi: logo acorn hijau, "For You ∨", "For Your Family ∨", "Plans & Pricing", "Our Pledge", "Learn", "Support", "Log in", "Get started" (tombol hijau terang).
- Hero carousel, 3 slide (lihat §7), dengan dot dan panah kiri/kanan; reload kembali ke carousel pada slide yang berbeda.
- Slide 1: ponsel menampilkan "$491,395" / "INVESTED" dan "4.8 ★★★★★" / "based on 1.1M+ AppMarket ratings".
- Ticker hijau: "HELPING EVERYDAY PEOPLE GROW THEIR OAK!®" — terpotong di tepi kanan ("HELPING EVERYDA…") di screenshot.
- "A BETTER WAY TO INVEST" / "Why Mintline One" / "Money tools for every stage of life".
- Kalkulator: "SHOW YOUR POTENTIAL" / "Your money, your future", dengan slider dan grafik — angka proyeksi tidak dikutip karena tidak terbaca jelas di screenshot.
- Section testimoni / pelanggan (tanpa kutipan teks spesifik — lihat §12).
- "Grow your oak!" terlihat saat scroll.
- Kotak melayang kanan bawah: "Mintline One" / "Invest Spare Change®" / "Get started".
- Footer disclosures: "Investing involves risk, including the loss of principal." / "© 2026 Mintline One Grow Incorporated | Accessibility" / "Over 16 million all-time customers and over $33 billion invested since inception as of 8/26/2026."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "For You ∨" / "For Your Family ∨" / "Plans & Pricing" / "Our Pledge" / "Learn" / "Support" / "Log in" / "Get started"
- Slide 1: "Mintline One helps you save and invest" / "Start investing your spare change today." / "$491,395" / "INVESTED" / "4.8 ★★★★★" / "based on 1.1M+ AppMarket ratings"
- Slide 2: "Mintline One MONEY MANAGER" / "Your money on autopilot" / "The smarter way to automatically split every paycheck across investing, saving, and spending — starting with $1."
- Slide 3: "Mintline One LATER" / "We’ll put our money into your future" / "Get up to a 3% IRA match on new contributions — for your first year with Mintline One Gold."
- Ticker: "HELPING EVERYDAY PEOPLE GROW THEIR OAK!®" — terpotong di tepi kanan screenshot sebagai "HELPING EVERYDA…"; tampilkan terpotong, JANGAN dilengkapi.
- "A BETTER WAY TO INVEST" / "Why Mintline One" / "Money tools for every stage of life"
- Kalkulator: "SHOW YOUR POTENTIAL" / "Your money, your future"
- "Grow your oak!"
- Kotak melayang: "Mintline One" / "Invest Spare Change®" / "Get started"
- Footer: "Investing involves risk, including the loss of principal." / "© 2026 Mintline One Grow Incorporated | Accessibility" / "Over 16 million all-time customers and over $33 billion invested since inception as of 8/26/2026."

## 8. Animasi

- Hero carousel berotasi otomatis antar view; heading berubah per slide; reload kembali ke carousel pada slide berbeda.
- Ticker hijau scrolling.
- Hover 1 — "For You": dropdown terbuka menurut page view setelah hover (screenshot langkah ini TIDAK terkirim — lihat §8A baris 3).
- Hover 2 — "Get started" kanan atas: tidak ada perubahan warna terlihat di screenshot; menu "For You" menutup dan hero kembali ke slide "Mintline One helps you save and invest".
- Scroll menghasilkan celah putih besar antar beberapa section (diduga panel sticky / scroll-triggered); gerak tidak teramati.
- Slider kalkulator tidak teramati beranimasi.
- Durasi animasi tidak terukur di layar; dicatat "tidak tercatat" di §8A.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Hero carousel | Auto-rotasi, 3 slide terlihat antar view | Terverifikasi | tidak tercatat | Interval autoplay = STAND-IN, dinyatakan di §11 (preseden 598/585); interval Slick dikonfigurasi JS, bukan CSS |
| 2 | Scroll | Ticker hijau | Scrolling | Terverifikasi | tidak tercatat | `npp-logo-scroll 48s` milik halaman press, BUKAN ticker homepage — JANGAN dipakai |
| 3 | Hover | Nav "For You" | Dropdown | BELUM | tidak tercatat | Screenshot langkah ini TIDAK terkirim; item dropdown hanya dari page view — curl mengonfirmasi "Invest for every day" 3× di HTML, tapi pembukaan tidak terverifikasi screenshot |
| 4 | Hover | Tombol "Get started" | Tanpa perubahan | BELUM | tidak tercatat | Tanpa perubahan warna terlihat |
| 5 | Scroll | Sections | White gaps / sticky panels | BELUM | tidak tercatat | Gerak tidak teramati |
| 6 | Interaksi | Calculator sliders | — | BELUM | tidak tercatat | Tidak teramati beranimasi |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- /pricing/ — https://mintlineone.example
- "Mintline One SUBSCRIPTIONS" / "Simple, transparent plans." / "Whether you’re new to investing or planning ahead for your family’s future, we bundle our products, tools, and education into subscription plans – each curated to meet you at whichever stage of life you’re in. No hidden costs or transaction fees – just one, transparent monthly payment to start growing your oak." / "Not sure which subscription is right for you? Let us help you decide!" / "I want Mintline One to help me..." / "(select all that apply)" / "invest easily", "invest for my retirement", "invest for my family".
- Kartu plan berada di bawah fold pada screenshot yang diambil, sehingga harganya tidak dikutip (lihat §12).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Plans & Pricing" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hero carousel (§8A baris 1, Terverifikasi, durasi "tidak tercatat"): STAND-IN — build memakai rotasi otomatis antar 3 slide dengan interval 5 detik. Nilai 5 detik ini adalah stand-in yang DINYATAKAN di sini (§11 spec), di prompt final, dan di laporan-beda; §8A tetap "tidak tercatat" karena interval asli tidak terukur (interval autoplay Slick dikonfigurasi di JS, bukan CSS — tidak ada `autoplaySpeed` di HTML/CSS statis). Preseden: 598 (stand-in 3 detik), 585 (stand-in 8 detik), 605 (stand-in 5 detik).
- Ticker hijau (§8A baris 2, Terverifikasi, durasi "tidak tercatat"): TIDAK ADA fill terminal — teks ticker 0× di HTML statis (di-render JS); `npp-logo-scroll 48s linear infinite` + `animation-duration:40s` di CSS milik `#noah-press-page .logo-ticker-section` (halaman press, BUKAN ticker homepage) — JANGAN dipakai. Build menampilkan ticker statis terpotong di tepi kanan, tanpa durasi karangan.
- Dropdown "For You" (§8A baris 3, BELUM): screenshot langkah hover ini TIDAK terkirim; item dropdown hanya dari page view (curl mengonfirmasi item ada di HTML) — dropdown dibangun dalam keadaan TERTUTUP saja; item-itemnya hanya dicatat di §12, pembukaan tidak dibangun. "For Your Family" diperlakukan sama.
- DUA gap pengiriman screenshot (satu view scroll-up + satu view hover tanpa screenshot) — tidak ada teks dari view itu yang dikutip; keduanya adalah gap pengiriman browser, bukan kegagalan situs.
- Logo Mintline One dan beberapa gambar hero dilaporkan berulang kali gagal decode, meskipun logo acorn hijau dan gambar tupai/ponsel hero terbaca di beberapa screenshot.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Item dropdown "For You" (hanya dari page view, screenshot hilang — dropdown dibangun tertutup saja): "Invest for every day", "Invest for retirement", "Invest your tips", "Bank smarter", "Automate your money", "Earn bonus investments"; di bawah "For Your Family": "Invest for your kids", "Build kids’ money skills".
- Angka kalkulator ("SHOW YOUR POTENTIAL" / "Your money, your future") tidak terbaca — tidak dibangun; slider dan grafik dibangun tanpa angka.
- Harga plan di /pricing/ berada di bawah fold — tidak dikutip, tidak dibangun.
- Teks section testimoni / pelanggan — tidak ada kutipan teks spesifik di observasi — tidak dibangun selain placeholder section.
- Teks dari dua view yang screenshot-nya tidak terkirim (satu scroll-up + satu hover) — tidak dikutip, tidak dibangun.
- Ticker ditampilkan terpotong di tepi kanan ("HELPING EVERYDA…") — JANGAN dilengkapi.
- Tidak ada banner cookie/privacy di situs ini.
