# Laporan Beda — MetricFlow North (replika vs situs asli)

- **URL:** https://metricflownorth.example
- **JENIS SITUS:** SaaS / Aplikasi kalender bersama
- **Tanggal observasi:** 28 Nov 2026, ~18:16–18:22 Makkah
- **Sumber:** laporan inspeksi DPS batch-94-dps-mobbin (laporan-inspeksi-batch-94-dps.md) + berkas spesifikasi replika
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Premium sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau cerah, hijau-kuning pucat, hijau pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Mockup kalender ponsel asli (gambar) | Mockup kalender tiruan dari teks yang dikutip (grid tanggal + daftar event) | Ganti mockup tiruan dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Semua | Durasi / easing animasi persis | Tidak ada transisi/animasi di build — semua baris §8A "tidak tercatat"; dropdown "Service" muncul instan tanpa slide/fade | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Hero | Gambar hero sempat pending/kosong lalu tampil (loading) | Mockup kalender langsung tampil di build (tidak ada keadaan pending) | Tiru keadaan pending awal bila diperlukan | Low |
| 5 | Semua | Semua | Homepage + Premium sebagai halaman terpisah (URL berbeda) | Satu file index.html; Premium sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Header, footer | Tujuan tautan "Company Information", "For Business", "Newsroom", "Login", "Get started for free" dan item dropdown "Service" selain "MetricFlow North Premium" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Premium | Tabel perbandingan | Pemasangan "–" / "○" per baris fitur dari tangkapan tabel baris-per-baris | Pemasangan mengikuti urutan nilai di laporan (lihat §12 spesifikasi) | Verifikasi pemasangan per baris dari tangkapan tabel asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "MetricFlow North", "Service v", "Company Information v", "For Business v", "Newsroom", "Login", "Get started for free" persis; dropdown "Service" berisi "About MetricFlow North", "MetricFlow North Premium", "Start MetricFlow North", "Help Pages", "User Stories".
- Hero "All your plans, Together in one calendar" + mockup kalender "January, 2026" (SUN–SAT, "28 29 30 31 1 2 3", daftar event termasuk "First Karate...", "Daycare PA...", "Mom health...", "Class obser...", "Wedding Ma...", "Mom Birth..." yang terpotong) + "Calendar List", "All", "Shared", "Public", "Nico and Rae", "University Music Club", "MetricFlow North Mall", "Liked Public Calendar Events", "Create new calendar", "Activity", "Event", "Album", "Internship", "Nov 22 Fri 9:00 AM-10:00...", "Event created", "Liked", "Commented", "9:41" + badge toko aplikasi.
- "Manage multiple shared calendars", "Group-based calendar sharing", teks isi berbagi grup, "View User Stories", daftar kalender ("Calendar list (2)", "Family", "Work schedule", "Organic Store", "Check the list of the events you have liked in Public Calendars").
- "Switch calendars with filters", "Your Schedule, Your Way", teks filter (termasuk "Use filters to see everything tog..." yang terpotong).
- Premium homepage: "Go Premium for 4.49 USD/month (44.99 USD/annual)..." lengkap dengan catatan harga bervariasi per region, chip fitur ("Attach files to events", "Vertical calendar view", "Pin important events", "Dedicated support", "Ad-free experience", "More"), "Make scheduling smarter with MetricFlow North Premium", teks "Do you have this kind of trouble?..." yang terpotong.
- "User Stories", "Let us share tips..." yang terpotong, "See Details".
- Footer kolom Service, Company Information, For Business, Newsroom, Terms, Privacy Policy, Shared Calendar Guidelines, Contact Us persis (termasuk baris "-" di Newsroom).
- Halaman Premium: "Try a Better, Ad-Free Calendar — Free for Your First Month", "Even more convenient shared calendar", paragraf harga "4.49 USD/month (first month free) or 44.99 USD/annual (first month free, 2 months off)", "File attachments" + "travel itinerary.png", "ticket.pdf", "Sort events" + "Nov, 2022 calendar", "12", "Day Off", "Yoga", "Soccer pr..." yang terpotong, "Vertical view", tabel "Compare with the Free Version" (Feature / Free / Premium, 7 baris fitur), "Frequently Asked Questions", "Can I cancel the Premium?", "How I can cancel the subscription?" yang terpotong.
- Animasi §8A: tidak ada yang terverifikasi — semua 5 baris BELUM, durasi "tidak tercatat"; build tidak mengarang gerakan apa pun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Baris copyright footer.
- Pemasangan "–" / "○" per baris fitur di tabel perbandingan (mengikuti urutan laporan — lihat No. 7 di atas).
- Kelanjutan teks "Do you have this kind of trouble?...", "Let us share tips...", "How I can cancel the subscription?" yang terpotong.
- Tujuan tautan "Company Information", "For Business", "Newsroom", "Login", "Get started for free" dan item dropdown "Service" selain "MetricFlow North Premium".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
