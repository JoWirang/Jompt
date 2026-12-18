# Laporan Beda — Atelier Nord One (replika vs situs asli)

- **URL:** https://ateliernordone.example
- **JENIS SITUS:** Situs pribadi / portofolio desainer, coder, dan founder
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah
- **Sumber:** laporan inspeksi DPS batch-139-dps-onepagelove (laporan-inspeksi-batch-139-dps.md) + replika-jordan-singer-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman, halaman kedua eksternal tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS umum (white, black, dimgray, gainsboro — bukan kode hex terukur); font memakai keluarga generik sans-serif | Nilai hex terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Semua | Konten homepage disajikan situs sebagai embed iframe article.app (terminal: homepage hanya berisi iframe + satu blok style inline) | Konten yang sama dibangun sebagai HTML langsung dalam satu file | Tidak ada perbaikan — isi yang terlihat sama; cara penyajian embed tidak direplika | Low |
| 3 | Halaman kedua | Mainframe Video | Artikel blog.mainfra.me "Watch your agents work with Mainframe" dengan persegi besar hitam video/embed tanpa kontrol player | Tidak dibangun (halaman kedua EKSTERNAL); link "Mainframe Video" mengarah ke URL tersebut sebagai tautan luar | Tidak ada perbaikan — halaman eksternal didokumentasikan, tidak dibangun | Low |
| 4 | Homepage | Semua | Durasi animasi persis | §8A 0 baris — tidak ada animasi yang dibangun | Tidak ada perbaikan — tidak ada kandidat animasi yang teridentifikasi | Low |
| 5 | Homepage | Akhir halaman | Tidak ada footer/copyright; halaman berakhir di "article.app" | Build juga berakhir di "Contact" tanpa footer | Tidak ada perbaikan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nama "Atelier Nord One" + tagline "I build my ideas" persis.
- Section "Work" lengkap: empat item dengan perusahaan, peran, tahun, dan catatan ("Figma AI", "Acquired by Figma", "Cash App") persis.
- Section "Projects" lengkap: enam item termasuk "Mainframe Video — Video sharing platform for agent work" dan "Design tools at Diagram — Automator, Prototyper, Magician, Genius, UI-AI" persis.
- Section "Investing" ("lil fund — AI, Consumer, Infrastructure"), "Side Projects" ("Article", "lil software", "509 ideas", "Airport") persis.
- Section "Speaking" (5 item) dan "Features" (11 item) persis, termasuk "Figma's future is about far more than design—or getting acquired on Fast Company, 2023" dan "Meet GPT-3. It Has Learned to Code (and Blog and Argue) on The New York Times, 2020".
- Section "Contact" lengkap: "@ateliernordone", "Instagram", "Email", "LinkedIn", "GitHub", "Substack", "article.app" persis.
- Hover semua link tanpa perubahan terlihat — diterapkan (tidak ada efek hover di build).
- Animasi §8A: 0/0 Terverifikasi; tidak ada baris §8A — diterapkan; tidak ada fill terminal.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan tiap item Work/Projects/Speaking/Features/Contact selain "Mainframe Video" — tidak diklik, tidak dibangun sebagai halaman.
- Isi artikel blog.mainfra.me di balik kotak video/embed hitam — halaman eksternal, tidak dibangun.
- Tampilan selain desktop: not verified.
