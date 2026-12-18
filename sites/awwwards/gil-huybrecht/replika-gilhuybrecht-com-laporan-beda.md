# Laporan Beda — Julian Weber (replika vs situs asli)

- **URL:** https://julianweber.example
- **JENIS SITUS:** Portfolio (freelance designer & art director)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:44–07:57 +03 dan Env 2 08:00–08:10 +03
- **Sumber:** laporan inspeksi DPS batch 01 (laporan-inspeksi-batch-01-dps.md) — bagian No. 205 Env 1 dan Env 2 — + replika-gilhuybrecht-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Profile + mode Space Opera sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Profile | Grid proyek, Profile | Foto/gambar asli (foto proyek, screenshot website, poster Ingraham) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, kuning, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Loader | Counter loader naik sangat lambat: 36% ~45 dtk, 95% ~105 dtk, 99% ~135 dtk, 100% ~150 dtk (terukur jam, Env 2) | Loader dipercepat wajar di build (sekitar 8 detik, checkpoint proporsional) agar bisa dipakai | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 4 | Homepage | Loader | Env 1: loader mentok di "0%" lebih dari 45 detik di dua load (situs tidak terbuka) | Build selalu menyelesaikan loader (perilaku Env 2) | Tidak perlu diperbaiki — Env 1 adalah kegagalan muat di browser itu, bukan desain | Low |
| 5 | Homepage | Reveal, scroll, menu | Durasi / easing reveal homepage, fade-in tile, dan parallax poster persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Homepage + Profile sebagai halaman terpisah (URL berbeda: / dan /profile); mode Space Opera memuat ulang halaman penuh | Satu file index.html; Profile dan mode Space Opera sebagai view terpisah yang diganti lewat navigasi/loader (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Grid proyek | Tile proyek adalah artikel yang bisa diklik JavaScript (bukan link) | Tile tidak bisa diklik ke mana pun di build (tujuan BELUM TERAMATI — tidak diklik saat observasi) | Cek tujuan klik tile di situs asli | Low |
| 8 | Homepage | Kontrol bawah | Klik "Gallery" tidak menghasilkan perubahan layout yang terlihat | Tombol "Gallery" ada tapi tidak mengubah apa pun di build (sesuai observasi) | Tidak perlu diperbaiki — sesuai yang teramati | Low |
| 9 | Homepage | Footer, header | Tujuan tautan footer dan tombol "Email me" | Tautan/tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 10 | Profile | Poster | Poster Ingraham miring; kemiringan/posisinya berubah dengan scroll | Blok placeholder miring yang kemiringannya berubah dengan scroll (sudut placeholder, bukan foto asli) | Ganti dengan foto asli bila tersedia | Low |
| 11 | Space Opera | Starfield | Starfield hitam tanpa teks/kontrol; "Click to enter" muncul hanya setelah scroll sekali | Starfield dibuat dengan titik-titik putih acak (placeholder); "Click to enter" muncul setelah scroll sekali | Tidak perlu diperbaiki — starfield asli juga titik-titik tersebar | Low |
| 12 | Space Opera | Kursor | Pointer mouse diganti light-blade biru menyala yang mengikuti kursor | Lightsaber dibuat dari elemen div (bilah biru diagonal menyala) yang mengikuti kursor | Tidak perlu diperbaiki — bentuk persis light-blade tidak tercatat rinci | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header "Julian Weber", "Available September 2026", "Services" + daftarnya, "Recognition" + daftarnya ("Site of the Day (15x)", "Gallery Pick of the Day (13x)", "Independent of the year Nominee (4x)", "Site of the Year Nominee (3x)", "Web Honours (3x)", "Digital Laurels (2x)", "Site Showcase feature (6x)"), "Profile", "Email me".
- Grid proyek: 19 nama proyek persis dalam urutan yang sama (Studio Nadi sampai Maxim XX), tiap proyek baris tile bernomor (1–6), plus teks tile "FORM FOLLOWS FEELING", "THE PARTICULARS OF EACH PROJECT ARE WHAT COMBINE TO MAKE AN ORIGINAL, MEMORABLE CONCEPT.", "PARTNERS IN CREATION", "RECENT PROJECTS", "(BN®S) TLB/2026", "Better Now® THE LOOKBACK (BN®S/2026)".
- Kontrol bawah: "Grid" / "Gallery" kiri bawah, "Normal" / "Space Opera" kanan bawah.
- Footer: "©2026", "Privacy Policy", "Instagram", "Twitter (X)", "Savee", "Youtube", "Newsletter", "Course".
- Mode Space Opera: teks kuning di starfield hitam, kursor light-blade biru, "Click to enter" muncul setelah scroll sekali, tidak ada opening-crawl, dan baris "Available September 2026" tidak ada di header mode ini.
- Profile: keempat paragraf intro persis, section Newsletter persis termasuk typo "built the live they dream of" dan "Join 2,500+ readers.", "Past Issues" 10 judul persis termasuk duplikat dengan kapitalisasi berbeda ("How I built my website?..." dan "How I Built my Website?..."), section Course "I created a course to help designers land clients, work smarter and live better.", judul tab "Julian Weber — Freelance designer & art director".
- Kontradiksi dipertahankan apa adanya: "Available September 2026" (sudah lewat) di header Normal dan hilang di Space Opera; "Independent of the year Nominee (4x)" huruf kecil vs title case tetangga; typo newsletter vs "live better" yang benar; duplikat "Past Issues"; 8 video "Unable to play media" saat loading vs tile tampil normal setelahnya.
- Animasi §8A: loader count-up persentase (dengan checkpoint terukur jam), reveal homepage fade/slide, tile fade-in saat scroll, light-blade ikut kursor, poster Profile parallax/rotasi — diterapkan; hover tile, toggle "Gallery", toggle "Space Opera"/"Normal" sebagai animasi, dan kemunculan "Click to enter" — ditandai belum teramati, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Hover tile proyek (diuji 2× pada "Studio Nadi", tidak ada perubahan terkonfirmasi).
- Toggle "Gallery" sebagai perubahan layout.
- Toggle "Space Opera" / "Normal" sebagai animasi dalam halaman (transisinya adalah reload penuh).
- "Click to enter" sebagai gerakan (muncul setelah scroll; efek gerakannya tidak teramati).
- Tujuan tautan footer dan tombol "Email me".
- Tujuan klik pada tile proyek.
- Detail gambar tile proyek selain teks yang terlihat di dalamnya.
- Durasi fade-out loader sendiri (hanya checkpoint counter yang terukur jam).
- Durasi / easing semua animasi lain (tidak tercatat).
- Tablet dan mobile: not verified.
