# Laporan Beda — Ledgerly Press (replika vs situs asli)

- **URL:** https://ledgerlypress.example
- **JENIS SITUS:** Platform data alternatif (Ledgerly Press data) untuk investor dan perusahaan
- **Tanggal observasi:** 27 Nov 2026, 15:30–15:32 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 13 (laporan-inspeksi-batch-13-dps.md) — bagian Site 5 (No. 265) — + replika-thinknum-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Datasets sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu pucat, biru terang, biru pucat, kuning, hijau, merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Ilustrasi kota isometrik biru pucat yang detail (bangunan, jalan, kendaraan) | Ilustrasi sederhana dari kotak-kotak CSS (bangunan) + titik warna kuning/hijau/merah + bubble ticker — detail ilustrasi tidak dikarang | Ganti dengan ilustrasi asli bila tersedia | Medium |
| 3 | Homepage | Highlights | Set item yang sama diklon 3× di teks halaman (klon carousel untuk looping) | SATU set saja yang ditampilkan (9 kartu) — sesuai instruksi tugas, pengklonan tidak direplika | Tidak perlu diperbaiki — pengklonan adalah artefak carousel, bukan konten | Low |
| 4 | Homepage | Highlights | Carousel dengan tombol "prev" ("‹") / "next" ("›"); pergantian tidak teramati | Tombol "prev" / "next" tampil tetapi inert (tidak menggeser) — efek geser tidak dibuat karena tidak terverifikasi | Uji klik carousel di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 5 | Homepage | Alerts | Tumpukan kartu notifikasi (contoh: "CAMX: Chirper followers has increased by 7%") yang slide masuk/keluar bergiliran | SATU kartu "CAMX: Chirper followers has increased by 7%" yang bergeser ke kiri dan kembali bergiliran — teks kartu lain tidak tercatat di laporan sehingga tidak dikarang | Catat teks kartu lain dari situs asli bila tersedia, lalu tampilkan tumpukan lengkap | Low |
| 6 | Homepage | Testimoni | Set testimoni diulang 3× di teks halaman (klon carousel) | SATU set saja yang ditampilkan (Wes Pardell, Bennet Lowe, Nadia Brust) — sesuai instruksi tugas | Tidak perlu diperbaiki — pengklonan adalah artefak carousel, bukan konten | Low |
| 7 | Homepage | Testimoni | Carousel testimoni; pergantian tidak teramati | Testimoni tampil statis; tidak ada kontrol carousel yang dibuat | Uji pergantian carousel di situs asli bila memungkinkan, lalu terapkan | Low |
| 8 | Homepage | "Ready for a personalized tour?" | Seksi tampak hampir kosong di screenshot — hanya tombol "REQUEST DEMO" terlihat — meski heading ada di teks halaman | Heading + tombol "REQUEST DEMO" saja (tanpa elemen tambahan) — sesuai yang terlihat | Tidak perlu diperbaiki — sesuai observasi | Low |
| 9 | Homepage | Header / footer | Link "Login" ada di navigasi dan footer | Link "Login" tampil tetapi inert (tidak dicoba saat observasi; homepage BUKAN login-gated) | Tidak perlu diperbaiki — tidak ada aliran login yang terverifikasi | Low |
| 10 | Datasets | Search box | Search box "Search by company name, ticker, or dataset (i.e. Job Listings)" | Search box tampil tetapi inert (tidak ada pencarian yang dijalankan) | Tidak perlu diperbaiki — perilaku pencarian tidak terverifikasi | Low |
| 11 | Semua | Semua | Durasi / easing animasi persis | Durasi hero ticker kini terukur dari CSS (popup 15s, tiga bubble berjeda 0s/5s/10s); durasi animasi lain masih tidak tercatat; interval JS di build kini 5 detik per pesan (slot terukur dari CSS) | Sudah diperbaiki — interval ticker build 5 detik per pesan (slot terukur) | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo "Ledgerly Press", "Explore Datasets", "Investors", "Corporates", "Resources", "Company", "Login", "REQUEST DEMO".
- Hero: "Wield the web as data to outsmart competitors" (versi spasi seperti di screenshot) + subheading lengkap + "REQUEST DEMO" + bubble ticker dengan 3 pesan yang berganti.
- Highlights: 9 item SATU set verbatim (termasuk "thephotos" tanpa spasi di ekstraksi, "Download PDF (62.1Mb)" / "Download PDF(62.1Mb)", "2 years ago") + "See what’s happening. Stay updated with us." + "Sign up for newsletter" / "now!" + tombol "prev" / "next".
- "Track company activity like never before" + paragraf terpotong persis.
- "Anyone allocating capital can make better decisions with Ledgerly Press Data" + paragraf lengkap.
- "Utilize user-friendly software to quickly derive insights" + "REQUEST DEMO" + 4 fitur (deskripsi terpotong persis, termasuk "millionsofcompanies" tanpa spasi di ekstraksi).
- "Explore datasets from 450,000+ companies" + paragraf + 6 kartu dataset verbatim.
- Testimoni: "Product leaders agree Ledgerly Press Data is a critical resource" + Wes Pardell (2 kutipan terpotong), Bennet Lowe (nama saja, tanpa kutipan yang dikarang), Nadia Brust (kutipan terpotong).
- Headlines: The Finance Weekly, Marketwire, Trade Insider, The Daily Ledger dengan kutipan verbatim (terpotong sampai titik potong).
- "Ready for a personalized tour?" + "REQUEST DEMO".
- Footer: kolom Company / Investors / Corporates / Resources / Data lengkap + Facesheet/Chirper/Prolink + "© Ledgerly Press Data 2026" + "Wield the web as data" + Contact, Terms & Conditions, Request Demo, Login.
- Halaman kedua Datasets: "Explore the breadth of Ledgerly Press Data" + search box + "Search by Dataset" + "over 35 datasets per company" + 8 dataset dengan hitungan perusahaan dan coverage + "There are many more Datasets available. See all datasets" + Connections / Screener / Company Profiles ("Get started") + "Ready for a personalized tour?" / "REQUEST DEMO" + footer sama.
- Tidak ada cookie banner di build (situs asli juga tidak menampilkan cookie banner).
- Kontradiksi dipertahankan apa adanya: "450,000+ companies" vs hitungan per-dataset ribuan; tanggal stale ("2 years ago", 2020) vs "© Ledgerly Press Data 2026"; varian tanpa spasi di ekstraksi ("tooutsmart", "thephotos", "millionsofcompanies") vs spasi di screenshot.
- Animasi §8A: 2 Terverifikasi, 5 BELUM TERAMATI — ticker hero dan kartu alerts bergilir direplika; carousel Highlights, carousel testimoni, hover "REQUEST DEMO", hover "Explore Datasets", dan scroll tidak diberi gerakan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek/klik carousel Highlights dan testimoni (termasuk urutan pergantian).
- Teks kartu notifikasi alerts selain "CAMX: Chirper followers has increased by 7%".
- Kutipan Bennet Lowe, First Ridge Capital.
- Coverage untuk "Products by Geo by Vendor" dan "Products by Vendor" di halaman Datasets.
- Kalimat yang terpotong di laporan (deskripsi fitur, kutipan testimoni, deskripsi dataset) — disalin hanya sampai titik potong.
- Perilaku search box dan tombol "Get started" di halaman Datasets.
- Durasi / easing semua animasi (tidak ada yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
