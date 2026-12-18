# Laporan Beda — Fieldnotes 16 (gabungan No. 887, DPS #687)

Perbandingan antara situs asli (laporan inspeksi batch 138) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader | Tanda koma hitam besar di latar abu pucat di tiap load, lalu homepage | Tidak dibangun | Tidak — loader tidak dibangun (preseden 606/608/616) |
| 2 | Homepage | Header | "Fieldnotes 16" hitam + "Fieldnotes 16" abu pucat kiri; "Work", "Services", "About", "Contact" tengah; tombol "Book a call" hitam teks putih kanan | Sama | Tidak |
| 3 | Homepage | Hero | Latar hijau lumut, poster miring besar "Merla" di tengah; headline kiri bawah "You" / "quote" (abu) / "We only design what's important."; teks kecil poster "Built and based in Reykjavik, Iceland. Small by design" dan "Issue 01 Merla is a Radio Frequ-ency Identification system used to identify wares from up to 10m distan-ce." | Sama, poster miring hijau lumut dengan teks kecil verbatim | Tidak |
| 4 | Homepage | Featured Projects | "Featured Projects"; daftar "Merla", "Hanna Stina", "Dagsins", "Tölum íslensku", "Perla"; Merla: "An RFID inventory platform that counts a warehouse in seconds instead of days, with the brand and site to match." + tag "Click to view ↗"; poster berganti saat scroll ke "TÖLUM ÍSLENSKU" ("Tölum íslensku is a modern tool for learning Icelandic.", "VIEW PROJECT ↗") | Sama; poster featured berganti sesuai posisi scroll (tanpa interval); baris "Merla" bukan tautan, tombol "View selected work" membuka view Merla | Tidak |
| 5 | Homepage | Services | "What we do"; "(01) Brand Strategy" terbuka + paragraf; "(02) Brand Identity", "(03) Brand Presence", "(04) Website Design", "(05) Website Development" | Sama; "(01)" terbuka dengan paragraf verbatim | Tidak |
| 6 | Homepage | Testimoni | "What our clients say", counter "01/03" lalu "03/03", kutipan "”They took our rough idea for a better reception experience and turned it into a polished, practical" (terpotong di tepi kanan) | Sama; counter statis "01/03"; kutipan sampai potongan | Tidak — counter tidak teramati maju sendiri, tidak dibuat auto-advance |
| 7 | Homepage | Featured in | "Featured in:" + laurel "OSMO", "GSAP", "Site of Sites", "W." | Sama | Tidak |
| 8 | Homepage | Footer + jam live | "Do you have a project in mind? Let's turn your vision into a seamless digital experience, built with precision and designed to impress." / "Have an idea? Book a call" / Menu / Socials / Contact / hello@fieldnotes16.example / +354 771 1000 / "Local time / Reykjavík, Iceland / 11:23 GMT" / "© 2025 Fieldnotes 16 All rights reserved." / "Fieldnotes 16" raksasa terpotong di bawah; celah abu pucat kosong antara testimoni dan footer | Sama; jam footer JS ASLI (zona Atlantic/Reykjavík, "HH:MM GMT", tick 1 detik); celah abu pucat kosong dibangun apa adanya | Tidak — jam menampilkan waktu Reykjavík saat ini, bukan terpaku 11:23 |
| 9 | Homepage | Hover | "Book a call" hitam → merah-oranye, instan, bisa diulang; "VIEW PROJECT" tanpa perubahan; "Merla" di daftar tanpa perubahan | Sama, instant swap tanpa durasi transisi | Tidak |
| 10 | Kedua | Merla | Judul raksasa "Merla"; "CLIENT Merla" / "CATEGORY Brand, Web & Platform Development" / "YEAR 2026" / "SCOPE Identity, Web, Product, Development"; hero hijau lumut dengan poster; tombol "Visit Site" | View atas, sama; "Visit Site" tidak bernavigasi keluar | Tidak |
| 11 | Semua | Animasi | 1 Terverifikasi / 5 — r3 jam Terverifikasi tick 1 detik; r1, r2, r4, r5 BELUM | Jam dibangun dengan tick 1 detik (TERPETAKAN); sisanya statis/instan/scroll-determined | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader: tidak dibangun — loader dikecualikan.
- Foto poster Merla / Tölum íslensku: diganti placeholder berlabel hijau lumut; foto asli tidak tersedia.
- Hover "Book a call": konflik kode vs observasi — kode menganimasi hover (.525s/.45s), observasi mencatat instan; build mengikuti observasi (instant swap) dan nilai kode TIDAK dipakai di §8A maupun build.
- Kotak cookie kanan bawah: tidak dibangun — teksnya hanya di §12 spek/prompt; akibatnya baris proyek bawah tampil penuh di build, padahal di situs asli sebagian tertutup kotak cookie.
- Warna hijau lumut, abu pucat, dan merah-oranye build memakai warna bernama umum (darkolivegreen, gainsboro, orangered) sebagai aproksimasi — bukan nilai terukur; nilai terukur hanya di section INSPEKSI TERMINAL.
- Tidak ada stand-in durasi di situs ini (jam footer memakai nilai TERPETAKAN 1 detik, bukan stand-in).
