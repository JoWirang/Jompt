# Laporan Beda — PX Rule & Space Prime (replika vs situs asli)

- **URL:** https://rulespaceprime.example
- **JENIS SITUS:** Situs layanan design Rule & Space Prime — "PX Rule & Space Prime" (retained creative department)
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian No. 259 — + replika-rulespaceprime-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar/video | Foto, kartu video karya, sekuens video full-screen (langit abu-abu / sayap pesawat / thumbnail video biru), logo "px" oval 3D perak/chrome | TANPA gambar/video sama sekali — build hanya teks dan blok berwarna deskriptif; sekuens video diganti panel berwarna berlabel yang berubah saat scroll | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, abu-abu pucat, putih, hijau terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Marquee + sekuens video | Marquee bergulir horizontal terus-menerus; video di-scrub oleh posisi scroll; durasi tidak tercatat | Marquee bergulir via CSS keyframes (kecepatan placeholder) dengan track berisi frasa 2× untuk loop mulus — di situs frasa yang sama diulang 8× per baris; panel sekuens berubah berdasarkan posisi scroll via JS (bukan video yang di-scrub) | Ukur kecepatan marquee dan pemetaan scroll-video persis bila memungkinkan | Low |
| 4 | Homepage | Scroll fade/slide | Section fade/slide masuk saat scroll; durasi tidak tercatat | Fade/slide via IntersectionObserver dengan durasi transisi placeholder | Ukur durasi transisi persis bila memungkinkan | Low |
| 5 | Homepage | Works | Kartu karya berupa gambar/video dengan kontrol "CLICK TO CLOSE" dan "HOLD TO SKIM" | Kartu berupa placeholder berlabel ("[Work — image/video placeholder]"); kontrol ditampilkan sebagai teks statis/inert karena tidak dioperasikan saat observasi | Tidak perlu diperbaiki — kontrol tidak diuji; jangan tebak perilakunya | Low |
| 6 | Homepage | FAQs | Pertanyaan dengan "+" untuk expand; jawaban tertutup saat observasi | Pertanyaan ditampilkan, tertutup, dan inert (tidak bisa dibuka) karena jawabannya tidak tercatat | Tidak perlu diperbaiki — jawaban homepage tidak tercatat, jangan dilengkapi (jawaban About tetap di view About) | Low |
| 7 | Homepage | Hover "Get started" | Percobaan hover dilaporkan "covered" oleh overlay video — efek tidak teramati | Tombol ditampilkan tanpa efek hover khusus | Tidak perlu diperbaiki — efek tidak teramati | Low |
| 8 | Homepage | Gambar gagal load | Satu gambar dilaporkan "loading or decoding failed" pada satu tampilan | Kondisi gagal load tidak direplika — build selalu tampil penuh | Tidak perlu diperbaiki — kondisi load yang gagal bukan elemen desain | Low |
| 9 | Semua | Semua | Tombol "Start your Rule & Space Prime", "Start with Standard.PKG", "Start with Pro.PKG", "Book your Brand Sprint", dan tautan navigasi/footer mengarah ke tujuan masing-masing | Semua tombol/tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "px Rule & Space Prime" | "Index" "About" "Journal" "Get started" + dot hijau (dua kali; sekali huruf berjarak; "Get started" vs "Get Started").
- Marquee: "PX Rule & Space Prime ● The Department ●", "● Works ●", "● Plans ●", "● FAQs ●" — masing-masing diulang 8×.
- Intro: "For companies ready to treat design like infrastructure, not decoration." + paragraf + "Starting at $4,000/mo" + "Start your Rule & Space Prime" + "● Available now ●" / "● Available for Rule & Space Prime ●" / "Your design team, minus the overhead."
- "The Department": paragraf lengkap.
- Works: "Nº002 / WORKS" + paragraf; tanpa judul karya yang dikarang.
- Plans: "Nº003 / PLANS" + "Choose the package that fits your workload. Pause or cancel anytime." / Standard.PKG "$4,000 $3,500/mo" / Pro.PKG "$6,500/mo" + fitur / Brand Sprint "From $12,000" + "Start with Standard.PKG" / "Start with Pro.PKG" / "Book your Brand Sprint".
- FAQs homepage: "001 GENERAL QUESTIONS" Nº001–Nº010 + "002 SCOPE OF WORK", "003 WORKFLOW & PROCESS", "004 BILLING & MEMBERSHIP", "005 FILES & OWNERSHIP" — pertanyaan saja, tertutup.
- Footer: "© 2026 PX Rule & Space Prime" / "CREST/TURN LTD." "XX000000000" "40 LANTERN AVE." "HALVERN" "ESTRAVIA" / "GMT +02:00" / "LinkedIn ↗" "Instagram ↗" "X ↗" "Get in Touch ↗" "Terms of Service ↗" "Privacy Policy ↗" / "Made for companies who treat design like infrastructure."
- About: marquee "● About ●" / "THE COMPANY" + paragraf / "Department Heads" + paragraf kapital panjang / "Arlo Venner" (3 paragraf + tautan) / "Rowan Ashdale" (3 paragraf + tautan) / 5 FAQ dengan jawaban lengkap (termasuk refund 75% dan typo "abd") / footer.
- Kontradiksi dipertahankan apa adanya: "$4,000/mo" vs "$4,000 $3,500/mo"; kalimat Pro.PKG yang diulang sebagai deskripsi Brand Sprint; "Get started" vs "Get Started"; typo "abd".
- Animasi §8A: marquee + scroll-scrub diterapkan; kontrol video karya, hover "Get started", gambar gagal load, autoplay audio — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Jawaban FAQ homepage (Nº001–Nº010 dan "002"–"005").
- Judul karya individual di Works.
- Perilaku kontrol video karya "CLICK TO CLOSE" / "HOLD TO SKIM".
- Efek hover tombol "Get started".
- Tujuan tautan "Index", "Journal", "Start your Rule & Space Prime", "Start with Standard.PKG", "Start with Pro.PKG", "Book your Brand Sprint", "Get in Touch", "Terms of Service", "Privacy Policy", tautan pribadi Arlo Venner dan Rowan Ashdale.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
