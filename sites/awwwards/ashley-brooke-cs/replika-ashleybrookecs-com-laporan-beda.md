# Laporan Beda — Studio Vesper / SVCS (replika vs situs asli)

- **URL:** https://studiovesper.example
- **JENIS SITUS:** Studio kreatif / Agensi (portfolio studio)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md) + replika-ashleybrookecs-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Clients | Hover nama klien menampilkan gambar preview kecil mengambang mengikuti kursor | Tidak dibuat — preview masih loading di satu screenshot dan hover 2× tidak selesai (BELUM TERAMATI) | Ulangi observasi hover 2× dan tambahkan preview bila terverifikasi | Medium |
| 2 | Homepage | Hero | Tombol "PLAY" membuka Showreel | Tombol tampil tapi tidak berfungsi (tidak diklik/dites — BELUM TERAMATI) | Cek tujuan tombol "PLAY" di situs asli | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, merah-oranye — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Preloader, hero, marquee, wipe | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage, About | Paragraf panjang | Paragraf body lengkap di situs asli | Disalin sampai titik potong ekstraksi saja (terpotong di tengah kalimat — sesuai laporan, JANGAN dilengkapi) | Kutip kalimat lengkap dari situs asli | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Preloader: layar merah-oranye solid + spinner cincin putih kecil di kanan bawah; saat reload, tirai merah terbelah/terangkat (merah di atas, putih di bawah).
- Badge vertikal merah "W. Site of the Day" Awwwards di tepi kanan.
- Header: logo serif merah "SVCS", navigasi "Work, Services, About, Create with us" (tautan abu-abu pucat kecuali halaman saat ini hitam).
- Hero: "SVCS" raksasa merah-oranye, "Studio Vesper", "WE BUILD SYSTEMS THAT MAKE CREATIVITY SCALABLE.", "(Showreel)" + tombol "PLAY", "(Scroll)" / "SCROLL TO EXPLORE".
- Selected Work: "(SELECTED WORK 2020—2025)", "SELECTED WORK", 3 proyek dengan nomor dan tag persis ("01 LYREBIRD — Branding, Campaign, Brand Strategy — Lyrebird Rebrand"; "02 TOYHOUSE — Campaign, Digital, Content, Social — Dolly Ray"; "03 TOYHOUSE — Campaign, Digital, Content, Social — Blaze Wheels Giant Trucks Live").
- Clients: "(The People We’ve Worked With)", "CLIENTS", 8 nama klien persis ("KTA", "Lulo", "TOYHOUSE", "MVX", "NRB", "LYREBIRD", "Sonara", "Treads") sebagai marquee horizontal.
- About di homepage: "ABOUT US", "(What Drives Us)", "Our Process" (01 Discovery, 02 Development, 03 Delivery), "(What We Do)", "OUR SERVICES" (01 Creative Direction, 02 Brand Strategy, 03 Content, 04 Production, 05 Social), "OUR PROCESS", "(Our Special Sauce)", "Let’s make something that moves people." persis.
- Footer: "ABOUT", "SERVICES", "CONTACT", "Work", "Services", "About", "Business Enquiries", "hello@studiovesper.example", "Work with us", "hello@studiovesper.example", "© Studio Vesper CS 2025 • ALL RIGHTS RESERVED.", "SITE BY MARIN", "LINKEDIN" persis.
- Halaman About: heading raksasa "ABOUT", "HER EYES GLISTENED AS SHE SPOKE ABOUT BUILDING SYSTEMS", "(About)", "Things move, and they move fast.", "Name / Studio Vesper", "ROLE / Creative Director", "LOCATION / P.E", "(The Team)", "Ego is a counterproductive waste of time and is not allowed in this house", "Clients get the clarity of an embedded team and the depth of a global creative bench.", marquee "EVERY GOOD IDEA NEEDS PEOPLE, PROCESS, AND SYSTEMS TO SHIP." (dua kali), "Our", "We built a studio where output is not the only metric of success.", "Mission", "We want to make important work, have a vision, and see it through.", "let’s create together" persis; paragraf terpotong disalin sampai titik potongnya saja.
- Page-transition wipe merah saat klik "About" — diterapkan.
- Animasi §8A: preloader + spinner, tirai merah terbelah, reveal huruf hero + tagline, isyarat "SCROLL TO EXPLORE" bergerak, kartu kerja + nama klien fade/slide masuk berurutan, marquee klien, navigasi sembunyi/muncul saat scroll, wipe merah, marquee About — diterapkan; hover preview klien, klik "PLAY", hover kartu kerja — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Hover nama klien → gambar preview mengambang (preview masih loading di satu screenshot; hover 2× tidak selesai).
- Klik tombol "PLAY" (Showreel).
- Efek hover pada kartu kerja.
- Kalimat lengkap paragraf yang terpotong di ekstraksi (disalin sampai titik potongnya saja).
- Tujuan tautan "Work", "Services", "Create with us".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
