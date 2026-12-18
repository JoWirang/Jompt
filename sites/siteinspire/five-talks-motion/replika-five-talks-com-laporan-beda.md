# Laporan Beda — Five Arjun Mehta 39 Motion (replika vs situs asli)

- **URL:** https://arjunmehta39.example (redirect ke https://arjunmehta39.example)
- **JENIS SITUS:** Situs event motion design — "Five Arjun Mehta 39 Motion"
- **Tanggal observasi:** 28 Nov 2026, ~03:07–03:20 Makkah, Env 1
- **Sumber:** laporan inspeksi DPS batch 62 (laporan-inspeksi-batch-62-dps.md) — bagian No. 509 — + replika-five-talks-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Daan Hollander sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar/video | Foto event, poster video "MAGMA / POM POM / 9 DEC", video event memutar, logo sponsor | TANPA gambar/video sama sekali — build hanya teks dan blok berwarna deskriptif; foto berupa placeholder berlabel [GAMBAR], area video berupa placeholder berlabel dengan tombol pause | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (midnightblue, putih, kuning, ungu, teal — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero marquee | Marquee raksasa teks outline (gerakan geser tidak terkonfirmasi) | Teks marquee ditampilkan STATIS, tanpa animasi geser | Verifikasi gerakan marquee; nilai terminal 32s/48s hanya boleh dipakai bila gerakan terkonfirmasi | Low |
| 4 | Homepage | Preloader | Layar kuning full-screen "five Arjun Mehta 39 motion" lalu berganti ke hero gelap (durasi tidak tercatat) | Preloader kuning tampil saat load lalu memudar dengan durasi placeholder; durasi asli tidak tercatat | Ukur durasi tampil/hilang preloader bila memungkinkan | Low |
| 5 | Homepage | Badge "Uitverkocht" | Badge bundar kuning berputar (68 detik; svg dalam 30 detik reverse) | Badge berputar 68 detik linear infinite; ikon tiket di tengah berputar 30 detik reverse (bersarang — gerak gabungan, bukan dua animasi independen persis seperti CSS asli) | Tidak perlu diperbaiki — durasi sesuai nilai terukur | Low |
| 6 | Homepage | Video event | Video memutar (tombol pause pada poster) | Placeholder berlabel dengan tombol pause yang mengganti label Pause/Play saat diklik; tidak ada video yang memutar | Tidak perlu diperbaiki — tidak ada aset video di build | Low |
| 7 | Homepage | Embed video platform | Embed menampilkan "Video unavailable" / "This video is unavailable" (artefak lingkungan) | TIDAK ADA di build — masuk §12 saja | Tidak perlu diperbaiki — artefak lingkungan, bukan elemen desain | Low |
| 8 | Homepage | Blob gradien | Blob ungu-ke-teal bergerak mengikuti scroll (gradien di JS komponen, bukan CSS) | Lingkaran bergradien ungu-ke-teal yang bergeser mengikuti scroll via JavaScript | Tidak perlu diperbaiki — perilaku sama seperti yang teramati | Low |
| 9 | Homepage | Tombol newsletter | Tombol putih "Abonneer op onze nieuwsbrief"; hover tanpa perubahan terlihat | Tombol putih ditampilkan, inert, tanpa perubahan hover | Tidak perlu diperbaiki — sesuai yang teramati | Low |
| 10 | Semua | Semua | Tautan "Programma", "FAQ", "Meer over de locatie", "Ticket kopen", "Sponsor worden", "Vorige editie (2022)", "English", "Volg op Instagram", "Website"/"Instagram"/"Vimeo" mengarah ke tujuan masing-masing | Semua inert (data-dead) karena tujuannya tidak tercatat saat observasi; "Het event", "Sprekers", "Locatie" menggulir ke section homepage | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "five Arjun Mehta 39 motion" | "Het event" "Sprekers" "Locatie" "Programma" "FAQ" | pill kuning "Uitverkocht".
- Hero: marquee "Emotion through motion – Let's slap on some motion lotion – Static identities are dead – Do the loco motion – I like to move it move it – Make it pop" + "Arnhem – 1 juni 2023" + "Het motion-event voor digital designers, developers en vakfanaten. Ontdek hoe onze wervelende sprekers brands, websites en typografie in beweging brengen."
- "Het event": badge "Uitverkocht" berputar + video "MAGMA / POM POM / 9 DEC" (tombol pause) + "In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van" (terpotong, tidak dilengkapi).
- "Sprekers": Daan Hollander / Hello Hollander, Joris Mertens / BRIGHT°FORM, Vera van der Sluis / Civic Media Lab, Frans Smeets / MAGMA, Saskia van den Hoek / MAGMA, Maarten van Dijk / Momento + "Alle Arjun Mehta 39 zijn in het Nederlands, behalve de talk van Daan (Engels)."
- Marquee topik: "tion – Graphics in Motion –" (terpotong di kedua tepi, tidak ditebak).
- "Sponsors": "Meer over de locatie", "Framewise", "Bright Tuesday", "Five Figures".
- Footer: "Updates!", "Op de hoogte blijven over Five Arjun Mehta 39?", "Abonneer op onze nieuwsbrief", "Volg op Instagram", "Contact", "Vragen over Arjun Mehta 39?", "hello@arjunmehta39.example", "Ticket kopen", "Event by NINE", "UX & Branding agency Nine combineert onderzoek, design en technologie tot gebruiksvriendelijke prod" (terpotong), tautan, "Emotion through motion", "Five Arjun Mehta 39 Motion", badge "Uitverkocht" kedua.
- Daan Hollander: "Hello Hollander", "Daan Hollander", "Tech+Type+Motion", bio (terpotong), "Website", "Instagram", "Vimeo", "De talk van Daan is in het Engels."
- Animasi §8A: preloader, badge 68 detik, blob ikut scroll, video memutar — diterapkan; marquee dan hover newsletter — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan geser marquee hero dan marquee topik (nilai terminal 32s/48s linear infinite tetap TERMINAL-ONLY).
- Efek hover tombol newsletter (nilai terminal 0.2s ease-in-out tetap TERMINAL-ONLY; varian putih belum terkonfirmasi 1:1).
- Durasi preloader, blob, dan video (tidak tercatat).
- Lanjutan kalimat-kalimat terpotong ("In deze tweede editie...", marquee topik, bio Daan, paragraf footer NINE).
- Daftar sponsor lengkap ("Bright Tuesday" terpotong sebagian).
- Foto-foto event (tidak dideskripsikan rinci).
- Tujuan tautan "Programma", "FAQ", "Meer over de locatie", "Ticket kopen", "Sponsor worden", "Vorige editie (2022)", "English", "Volg op Instagram", "Website"/"Instagram"/"Vimeo".
- Tablet dan mobile: not verified.
