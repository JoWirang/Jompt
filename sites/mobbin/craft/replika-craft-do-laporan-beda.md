# Laporan Beda — Craft (replika vs situs asli)

- **URL:** https://northstackcraft.example
- **JENIS SITUS:** SaaS / Aplikasi produktivitas (notes, tasks, kalender)
- **Tanggal observasi:** 28 Nov 2026, ~18:16–18:22 Makkah
- **Sumber:** laporan inspeksi DPS batch-94-dps-mobbin (laporan-inspeksi-batch-94-dps.md) + replika-craft-do-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru langit pucat, hijau pastel, kuning pucat, lavender — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Jendela aplikasi asli "Joe's Space" dengan konten dokumen | Jendela aplikasi tiruan dari teks yang dikutip; tata letak disederhanakan (sidebar + kolom isi) | Bangun ulang jendela aplikasi sesuai tangkapan asli bila tersedia | Medium |
| 3 | Homepage | How people use Craft | Kartu-kartu potret asli (nama di bawah potret tidak terbaca) | Blok placeholder "[GAMBAR] portrait" — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | Homepage | Semua | Durasi / easing animasi persis | Tidak ada transisi/animasi di build — semua baris §8A "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Customization | Thumbnail tema asli (Crimson Coil, Writer, dsb.) | Blok warna deskriptif per nama tema | Ganti blok warna dengan tangkapan tema asli bila tersedia | Low |
| 6 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Pricing | Pilihan Yearly / Monthly | Pilihan "Yearly" / "Monthly" (perilaku klik BELUM TERAMATI) | Tombol tampil tapi tidak berfungsi (perilaku klik BELUM TERAMATI — tidak ditebak) | Amati perilaku klik di situs asli dan terapkan | Low |
| 8 | Homepage | Header, hero | Tujuan tautan "Product", "Imagine", "Community", "Learn", "Download", "Log in", "Try Craft Free" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar Black Friday "Black Friday → Get up to 40% off Craft Plus and Family" dengan titik confetti emas statis.
- Header pil mengambang "CRAFT", "Product", "Imagine", "Community", "Pricing", "Learn", "Download", "Log in", "Try Craft Free".
- Hero "Your space for notes, tasks, and big ideas" + isi jendela aplikasi "Joe's Space" verbatim (termasuk "Wednesday..." dan "2. Creative Thinking..." yang terpotong).
- "How people use Craft" + "Craft isn't just for one thing, it's for your things." + tab "Docs", "Tasks", "Calendar", "Whiteboards", "Daily Notes".
- Kutipan Tom, "IMAGINE", "Imagine the possibilities", "MCP connections", "API integrations".
- Kutipan Amity (Plan) dan kutipan Deanna (Customization) — teks sama persis, kedua atribusi dicatat apa adanya.
- "PLAN", "Planning that doesn't feel like work", panel Calendar ("28 Nov", "Today", "Saturday") dan Tasks ("Pack bags" tercentang, "Print tickets", "Set vacation auto-reply email").
- "CUSTOMIZATION", "Make it unmistakably yours", "Learn more", 10 nama tema (termasuk "Infini..." dan "Void" yang terpotong).
- Kutipan Leo, "Stay in the loop", "R/CRAFTDOCS", "SLACK", "@northstackcraft", "@northstackcraft".
- Pricing homepage: Free "$0 /month", CRAFT PLUS "$8.0" dicoret → "$4.8 /month".
- Closing "Let's get started", "Start for free. No credit card required.", "Continue on web", "Download on the App Store".
- Footer kolom PRODUCT, COMMUNITY, Learn, SUPPORT, COMPANY, DOWNLOAD persis (termasuk "Imagine With Craft" dan "Terms" yang terpotong).
- Halaman Pricing: "Choose The Plan That's Right For You", "40% OFF YEARLY: BLACKFRIDAY26-A · 20% OFF MONTHLY: BLACKFRIDAY26-M", "Yearly", "Monthly", STARTER "$0", PLUS "$8.0" dicoret → "$4.8 /month" + "Most popular", TEAM "$5 /member /month", "Min. 3 members", semua fitur verbatim.
- Animasi §8A: tidak ada yang terverifikasi — semua 6 baris BELUM, durasi "tidak tercatat"; build tidak mengarang gerakan apa pun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Heading dan isi section "ORGANIZE".
- Nama di bawah kartu-kartu potret "How people use Craft".
- Heading "WRITE".
- Baris copyright footer.
- Tujuan tautan header "Product", "Imagine", "Community", "Learn", "Download" dan tombol "Log in" / "Try Craft Free".
- Perilaku pilihan "Yearly" / "Monthly" di halaman Pricing saat diklik.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
