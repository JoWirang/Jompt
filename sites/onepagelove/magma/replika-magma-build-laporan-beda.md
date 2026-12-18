# Laporan Beda — BeaconStack Studio (replika vs situs asli)

- **URL:** https://beaconstackstudio.example
- **JENIS SITUS:** Situs layanan / agensi AI — "Expert-trained AI Agents", sistem AI khusus
- **Tanggal observasi:** 28 Nov 2026, ~03:46–03:58 Makkah (00:46–00:58 UTC), Env 1, desktop 1919×998
- **Sumber:** laporan inspeksi DPS batch 68 (laporan-inspeksi-batch-68-dps.md) — bagian No. 536 — + replika-magma-build-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + section contact #contact di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Foto hero batu vulkanik gelap dengan lava oranye menyala (full-screen) | TANPA gambar sama sekali — hero berupa placeholder berlabel "[Foto hero — batu vulkanik gelap dengan lava oranye]" di atas blok gelap | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih pudar, oranye — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Intro/loading | Layar pertama hanya "BeaconStack Studio®" di tengah latar gelap selama beberapa detik; saat reload terlihat frame transisi teks footer raksasa samar "Own your BeaconStack Studio" | Overlay "BeaconStack Studio®" memudar setelah 1,5 detik (placeholder) lalu hero fade-in 1 detik (placeholder); frame transisi teks footer raksasa saat reload TIDAK direplika | Ukur durasi intro persis bila memungkinkan; frame transisi reload bukan elemen desain utama | Low |
| 4 | Homepage | Word band | Pita kata berjalan terus-menerus (loop GSAP; data-marquee-speed="60" adalah faktor kecepatan, durasi loop bergantung lebar konten) | Loop berjalan dengan durasi placeholder 30 detik linear infinite (nilai stand-in, BUKAN durasi asli); kata memakai gabungan kedua daftar laporan | Ukur durasi loop persis dari lebar konten bila memungkinkan | Low |
| 5 | Homepage | Scroll reveal | Heading dan kartu muncul saat di-scroll (fade/slide-in) | Reveal memakai transisi placeholder 0,6 detik (nilai stand-in, BUKAN durasi asli) | Ukur durasi reveal persis bila memungkinkan | Low |
| 6 | Homepage | Expertise carousel | Klik "Next slide" menggeser kartu; counter "1 / 4" → "3 / 4" setelah dua klik | Carousel berfungsi (counter 1/4 → 2/4 → 3/4 → 4/4); geser memakai transisi placeholder 0,5 detik (nilai stand-in; CSS Swiper asli gagal diunduh, durasi tidak terukur) | Ukur durasi slide Swiper bila memungkinkan | Low |
| 7 | Homepage | Hover "Contact us" | Setelah hover dua kali, "Contact us" tampak bergaris bawah di screenshot — status §8A: BELUM TERAMATI | TIDAK ada efek hover underline di build | Tidak perlu diperbaiki — status BELUM TERAMATI, jangan dibangun dari tebakan | Low |
| 8 | Homepage | Kartu "Product Design" | Paragraf kartu terdistorsi/blur di screenshot dan tidak dikutip [illegible in screenshot] | Kartu hanya menampilkan judul "Product Design" tanpa paragraf | Tidak perlu diperbaiki — paragraf tidak terbaca, jangan dikarang | Low |
| 9 | Homepage | Kartu "Operational Excellence" | Paragraf terpotong di "performan[ce — truncated]" | Paragraf ditampilkan sampai "performan…" (elipsis menandai potongan, kata TIDAK dilengkapi) | Tidak perlu diperbaiki — kata yang terpotong jangan dilengkapi | Low |
| 10 | Homepage | Word band | Dua daftar kata tercatat di laporan (Visible Text: "Logic — Know-How — Expertise" / "Automation — AI Agents — En[gineering"; Animasi: "Know-How — Expertise — Business Logic" / "Automation — AI Agents — Engineering") | Loop memakai gabungan kedua daftar: "Logic — Know-How — Expertise — Business Logic — Automation — AI Agents — Engineering" | Tidak perlu diperbaiki — kedua daftar dicatat apa adanya di §11 | Low |
| 11 | Semua | Tautan | "AI Agents" / "Soon", "Explore our services →", "Encode your know-how →", "Learn more about our expertise →", "Here's How we can help →", "Legal Notice", "Cookie Policy", "Privacy Policy", ikon LinkedIn mengarah ke tujuannya masing-masing | Semua tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |
| 12 | Homepage | Footer | "Fr" partly cut off di tepi kanan screenshot | "Fr" ditampilkan penuh sebagai teks | Tidak perlu diperbaiki — potongan tepi viewport bukan elemen desain | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "BeaconStack Studio®" | "Contact us" | "AI Agents" / "Soon".
- Hero: "✨ Expert-trained AI Agents Coming Soon!" / "Own your BeaconStack Studio" / "Transforming Operational Know-How into Proprietary AI Infrastructures through Automation, Custom Engineering, Expert-Trained AI Agents & Team Adoption" / "Here's How we can help →" / "Scroll to dig ↓".
- "Built on Convictions" + "Increase your speed-to-market and eliminate manual debt by transforming business know-how into proprietary AI systems" + "Explore our services →".
- "Own your BeaconStack Studio" + tiga prinsip "Liberate Individuals", "Encode Know-How", "Uncap Growth" dengan paragraf lengkap.
- "Tailored AI Systems" + layanan "01" "Audit & Blueprint", "02" "Custom Engineering", "03" "Change management" dengan paragraf lengkap.
- "Reshaping" / "Every Strata" + "BeaconStack Studio dissolves silos and restores flow across your entire organization." + "Learn more about our expertise →" + carousel counter "1 / 4" + "Previous slide" / "Next slide".
- Kartu expertise: "Core Expertise", "Revenue Operations", "Knowledge Systems", "Professional Services", "Product Design" (judul saja), "Operational Excellence".
- "Robust Stack & Security" + "Custom AI Infrastructure", "Intelligent Workflow Orchestration", "Human-in-the-Loop Validation", "Sovereign & GDPR/AI Act Compliant" + seluruh label diagram stack.
- "Secure your sovereignty." / "Let's architect your BeaconStack Studio" + "Driven by a powerful energy that redraws market landscapes, BeaconStack Studio is a discrete team. We operate beneath the surface and focus on building and execution."
- Contact form (#contact): seluruh label "First Name*" … "Submit your project" + pilihan Horizon; form statis.
- Footer: "Own your BeaconStack Studio" (raksasa, samar) + "BeaconStack Studio°" + "© 2026 Copyright. All Rights Reserved." + "Legal Notice" + "Cookie Policy" + "Privacy Policy" + "En" + "Fr" + "LinkedIn".
- Animasi §8A: intro fade/reveal diterapkan; scroll reveal diterapkan; word band marquee berjalan; carousel klik berfungsi; hover "Contact us" ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.
- Kontradiksi dipertahankan apa adanya: dua daftar kata word band; "performan[ce — truncated]".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Paragraf kartu "Product Design" (blur/tidak terbaca di screenshot).
- Efek hover "Contact us" underline (§8A baris 4).
- Durasi / easing semua animasi (tidak tercatat; angka 60 pada data-marquee-speed adalah faktor kecepatan GSAP, BUKAN durasi 60 detik; CSS Swiper gagal diunduh).
- Tujuan tautan "AI Agents" / "Soon", "Explore our services →", "Encode your know-how →", "Learn more about our expertise →", "Here's How we can help →", "Legal Notice", "Cookie Policy", "Privacy Policy", ikon LinkedIn.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
- Tablet dan mobile: not verified.
