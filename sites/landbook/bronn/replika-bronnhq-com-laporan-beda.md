# Laporan Beda — Solstice Works Craft (replika vs situs asli)

- **URL:** https://solsticeworkscraft.example
- **JENIS SITUS:** Company profile / landing page (AI-native accounting firm)
- **Tanggal observasi:** 25 Nov 2026, 18:36–18:51 WIB
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md) + replika-bronnhq-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Services sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Stories | Foto pria tersenyum ber-fleece hitam dengan latar Apple Business (Newly) | Blok placeholder berwarna deskriptif | Ganti placeholder dengan foto asli bila tersedia | Low |
| 2 | Homepage | Hero, Systems | Tekstur background samar angka / digit kecil; ilustrasi isometrik garis putih tipis | Blok berwarna deskriptif (navy gelap) tanpa tekstur digit / ilustrasi isometrik | Tambahkan tekstur / ilustrasi bila aset tersedia | Low |
| 3 | Homepage | Trusted by | Logo perusahaan asli (15 logo) | Nama perusahaan sebagai teks (tanpa logo asli) | Pakai logo asli bila tersedia | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (navy sangat gelap, off-white / krem muda — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Header, Stats, Task list, FAQ, Stories | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi FAQ expand kini terukur dari CSS (200ms ease-out, accordion-down); count-up stats masih tidak tercatat | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Hero | Baris "AI-native accounting firm in Stockholm." — treatment visual BELUM TERAMATI (tidak terlihat jelas di screenshot) | Baris ditampilkan sebagai eyebrow kecil di atas headline "Your finances, handled." (pilihan paling dekat; treatment persis belum teramati) | Amati ulang treatment visual baris ini di live browser | Medium |
| 7 | Homepage | Systems | Transisi kartu tersebar → terkumpul dalam gerakan | Dua state tampil (tersebar dan terkumpul) tanpa animasi transisi — gerakan TIDAK terlihat saat observasi, jadi tidak dibuatkan | Amati ulang gerakan transisi di live browser | Medium |
| 8 | Homepage | Services 01–04 | Label "3:12" di area ini | Label "3:12" ditampilkan persis tanpa arti (maksudnya BELUM TERAMATI) | Cek maksud label di situs asli | Low |
| 9 | Homepage | Stories | Isi story 03/04 dan 04/04 | Carousel hanya berisi 2 story yang teramati (Telgea 01/04, Newly 02/04); label "01/04" dan "02/04" tetap verbatim | Cek isi story 03/04 dan 04/04 di situs asli | Medium |
| 10 | Homepage | FAQ | Jawaban 6 pertanyaan lain | Hanya jawaban "How does AI work together with an accountant?" yang bisa dibuka; 6 pertanyaan lain tampil tanpa fungsi buka (jawaban BELUM TERAMATI) | Buka jawaban di situs asli dan tambahkan | Medium |
| 11 | Homepage | Footer | Perilaku tombol "Switch to dark mode" dan "Svenska" | Tombol tampil tanpa fungsi (TIDAK diklik — perilaku BELUM TERAMATI) | Klik tombol di situs asli dan tiru perilakunya | Medium |
| 12 | Semua | Semua | Homepage + Services sebagai halaman terpisah (URL berbeda) | Satu file index.html; Services sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 13 | Homepage | Header | Alur "Book a meeting" | Tombol tampil tanpa alur lanjutan (tidak diklik sampai selesai — BELUM TERAMATI) | Cek alur Book a meeting di situs asli | Low |
| 14 | Services | Footer | Footer halaman Services | Footer homepage dipakai ulang (footer Services BELUM TERAMATI terpisah) | Cek footer halaman Services di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Your finances, handled.", "Bookkeeping, payroll, year-end and CFO services — handled by AI and reviewed by humans.", dan "Trusted by 150+ companies".
- Header: logo "Solstice Works Craft", nav Solstice Works Craft, Services, About, Customers, Blog, tombol "SV", "Book a meeting"; dialog cookie dengan teks dan tombol persis ("Accept" / "Necessary only").
- Systems: kartu dokumen (Invoice.pdf, Spreadsheet, Gmail, Payroll, Expenses, Fortnox, Bokio, VAT report), caption "A lot of loose ends." / "Everything brought together." / "All in place. We've got it.", panel "Reconciliation · November" dengan 5 baris persis.
- "A new kind of accounting firm — designed around you.": 3 kolom dengan teks persis.
- Task list: 6 item dengan teks persis, berulang saat scroll.
- Services 01–04: judul dan 4 layanan persis.
- Stories: quote Telgea dan Newly persis dengan nama dan peran; "Next testimonial" maju 01/04 → 02/04.
- Stats: 92% / 6,2 h / 3× dengan label persis; count-up dari 0% / 0,0 h / 0 ×.
- FAQ: 7 pertanyaan persis; jawaban "How does AI work together with an accountant?" persis dengan chevron berbalik ke atas saat dibuka.
- Final CTA: "Let's talk" + teks + "Book a meeting" persis.
- Footer: kolom dan isi persis, "© 2026 Solstice Works Craft AB. All rights reserved.", hello@solsticeworkscraft.example.
- Services: kartu Stripe 42 300 SEK / Pleo 2 450 SEK / payroll, tiga mode, detail 01/04–04/04 (angka VAT 10 575 / 4 650 / 5 925), quote Gardera, "How you get started", 7 industries — semua persis.
- Animasi §8A: header berubah, count-up, task list, FAQ expand, carousel — diterapkan; transisi Systems — tidak dibuatkan gerakannya.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Treatment visual baris "AI-native accounting firm in Stockholm." di hero.
- Transisi kartu Systems tersebar → terkumpul dalam gerakan.
- Maksud label "3:12" di area Services 01–04.
- Isi story 03/04 dan 04/04.
- Enam jawaban FAQ lain.
- Perilaku tombol "Switch to dark mode" dan "Svenska".
- Footer halaman Services (terpisah).
- Alur "Book a meeting".
- Durasi / easing sebagian animasi (FAQ expand kini terukur 200ms ease-out dari CSS; sisanya tidak tercatat).
- Tablet dan mobile: not verified.
