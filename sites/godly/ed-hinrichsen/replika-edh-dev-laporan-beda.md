# Laporan Beda — Sable & Co One (gabungan No. 1069)

Perbandingan antara situs asli (laporan inspeksi batch 174) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Boot screen | "Booting...", "Starting...", "1 of 12 File Loaded: /fonts/public-pixel.json" (load pertama saja; boot lambat, hanya "1 of 12" setelah menunggu) | TIDAK dibangun sebagai loader (§8A r1 BELUM — loading indicator) | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hero komputer retro | Komputer retro 3D layar penuh di atas latar peach dan cokelat gelap; layar gelap dengan teks pixel kuning-hijau pucat; "Hi there,", "I'm Ed H", "• Software Engineer", "• Digital Designer", "Welcome to ED-Linux 1.0 LTS", "→→ Scroll or type "help" to get started", "User: ~$" | Dibangun apa adanya sebagai panel komputer retro statis; nama hero "I'm Ed H" dibiarkan tidak lengkap | Tidak |
| 3 | Homepage | Nama hero | "I'm Ed H" — tidak pernah lengkap di screenshot mana pun | Dibangun apa adanya ("I'm Ed H"); TIDAK dilengkapi menjadi "I'm Sable & Co One" | Tidak |
| 4 | Homepage | Efek ketik nama | Nama mengetik keluar | Dibangun statis, tanpa efek ketik (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 5 | Homepage | Gerak kamera saat scroll | Kamera bergerak: komputer layar penuh menjadi komputer lebih kecil di atas latar peach | Dibangun statis; komputer tampil dalam satu ukuran (§8A r3 BELUM — scroll-position-determined) | Tidak — §8A r3 BELUM |
| 6 | Homepage | Tombol menu | Tertutup scene komputer saat hover pertama; percobaan ulang setelah scroll tanpa perubahan terlihat | Dibangun sebagai tombol dead, tanpa perubahan hover (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 7 | Homepage | Intro | "Hi there", paragraf perkenalan, "Below are details of some of the projects I have developed over my fifteen plus years of coding experience.", "Projects" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Proyek Page Buddy | "Page Buddy", "2023-24", "React / TypeScript / Gleam (Erlang) / Sql / AI / Web Dev", deskripsi lengkap, "Page Buddy is about 35K lines of code, it even has some users (~100 WAUs)!", "sablecoone.example" | Dibangun apa adanya; "sablecoone.example" tautan eksternal | Tidak |
| 9 | Homepage | Gambar pavilion | Teks di dalam gambar: "Brutal", "ism", "Raw, monumental post-", "war social idealism.", "1. Charge", "2. points", "4. field lines", "7. structure", "Fins allow vines to grow over", "the pavilion subtly softening", "the lines and threshold between" | Dibangun sebagai placeholder gambar dengan teks tersebut | Tidak — foto asli tidak direplika |
| 10 | Homepage | Proyek Folio | "Folio (This Website)", "2022", "TypeScript / WebGL / Shader Language / Web Dev", deskripsi lengkap | Dibangun apa adanya | Tidak |
| 11 | Homepage | Proyek Writing Buddy | "Writing Buddy", "2021", "React / TypeScript / UI/UX / Branding / AI / Deep Learning / Web Dev", "An early version of Page Buddy." | Dibangun apa adanya | Tidak |
| 12 | Homepage | Proyek tengah | Heading "My Own Programming Language", "Glowbal", "2020", "Cyber Heist" tertangkap; teks isi tidak tertangkap karena scroll melompat | Dibangun hanya heading yang tertangkap; teks isi tidak dikutip dan tidak dibangun | Tidak — teks isi tidak teramati |
| 13 | Homepage | Gambar gagal load | Satu gambar dilaporkan gagal load di bagian bawah halaman | Tidak dibangun sebagai gambar; dicatat di sini | Tidak — gambar tidak teridentifikasi |
| 14 | Homepage | Footer | "We look forward to working with you.", "This represents just a small selection of the projects I have worked on over the years. I have many more pieces of personal, university and design work.", "Contact", "Reach out on LinkedIn", "Developed + Designed by Sable & Co One.", "Computer design based on the Commodore PET 8296.", pengakuan tanah Wurundjeri dan Boon Wurrung, "COPYRIGHT © 2022-2024 Edward Sable & Co One." | Dibangun apa adanya; "Reach out on LinkedIn" dead (§8A r5 BELUM — hover ikon LinkedIn tanpa perubahan) | Tidak — §8A r5 BELUM |
| 15 | Halaman kedua | Page Buddy (https://sablecoone.example) | "Log in", "Start for free", "Word processors are stuck in the past.", "We fixed that..." | TIDAK dibangun sebagai view internal; hanya didokumentasikan (aplikasi eksternal); "Log in"/"Start for free" tidak diklik | Tidak — halaman eksternal |

## Yang tidak bisa direplika (dan kenapa)

- Boot screen (§8A r1, BELUM): loading indicator — tidak dibangun sebagai loader.
- Efek ketik nama hero (§8A r2, BELUM): nama tetap "I'm Ed H" di semua screenshot — build statis.
- Gerak kamera scene 3D saat scroll (§8A r3, BELUM): scroll-position-determined — build statis.
- Hover tombol menu / ikon LinkedIn (§8A r4/r5, BELUM): tanpa perubahan tertangkap — build tanpa perubahan hover.
- Scene komputer 3D interaktif (THREE.js) — dibangun sebagai panel komputer retro statis.
- Shell UNIX / sistem file / interpreter markdown di dalam komputer — tidak dibangun; prompt "User: ~$" hanya tampil sebagai teks.
- Foto pavilion asli — dibangun sebagai placeholder gambar dengan teks yang terlihat di screenshot.
- Teks section proyek tengah yang terlewat saat scroll — tidak dikutip dan tidak dibangun.
- Login / akun Page Buddy — tidak dibangun; "Log in" dan "Start for free" tidak diklik.
- Tidak ada teks cookie/privacy yang terlihat di screenshot Sable & Co One mana pun.
- Tidak ada stand-in di build situs ini.
