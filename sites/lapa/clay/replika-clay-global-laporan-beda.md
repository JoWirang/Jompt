# Laporan Beda — Type & Grid Two (gabungan No. 405)

Perbandingan antara situs asli (laporan inspeksi ulang batch 41 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "Type & Grid Two", navigasi "Work", "Clients", "Services", "Industries", "About", "Blog", "Contact"; tombol pill "Contact" hitam | Sama, verbatim; tombol pill "Contact" hitam; tautan data-dead | Tidak |
| 2 | Homepage | Hero | Half-sphere 3D hitam besar + sphere kecil ungu/oranye; headline "Type & Grid Two is a global branding and UX design agency" | Sama, verbatim; sphere berupa bentuk CSS (setengah lingkaran hitam + dua lingkaran kecil) | Tidak |
| 3 | Homepage | Showreel | Frame showreel "terragraph by facebook" + tombol "Play Showreel" | Sama, verbatim; frame still placeholder + tombol "Play Showreel" (tidak memutar) | Tidak |
| 4 | Homepage | Layanan | "What we do" + paragraf verbatim + 4 layanan (Digital Products, Design Systems, Branding, Websites) + "Learn More" | Sama, verbatim | Tidak |
| 5 | Homepage | Klien | Logo CISCO, Google, TOYOTA, stripe, vmware, ups, SAMSUNG, ADP, FOSSIL, amazon | Sama, sebagai teks | Tidak |
| 6 | Homepage | Fintech | "The Future of Finance is Intelligent" + "Explore fintech" + "View all clients" | Sama, verbatim | Tidak |
| 7 | Homepage | Grid work | Slack (tag Web Design/Enterprise/Development), STC Bank (mockup ponsel), Sky, Snapchat, Joe & The Juice, Yahoo! Games, Serena & Lily — deskripsi verbatim | Sama, verbatim; kartu berupa placeholder berwarna (frame still, tanpa video) | Tidak — lihat "Yang tidak bisa direplika" |
| 8 | Homepage | STC Bank | Teks di dalam gambar mockup: "Accounts", "Cards", "Microloans", "Primary account", "32,456.00 SAR", "+ Add money", "Transactions", "Ayman J.", "Outgoing transfer", "-234 SAR", "3h ago" | Sama, verbatim, sebagai teks di dalam gambar mockup ponsel (tampilan, bukan data) | Tidak |
| 9 | Homepage | Hover nav | Hover "Work"/"Clients" 2×: tidak ada perubahan terlihat | Hover nav tidak mengubah apa pun | Tidak |
| 10 | Homepage | Video kartu work | Frame berbeda pada tangkapan berbeda (konten video, bukan animasi terukur) | Frame still placeholder (tanpa video) | Tidak — lihat "Yang tidak bisa direplika" |
| 11 | Homepage | Cookie banner | Tidak ada banner cookie yang terlihat di screenshot | TIDAK dibangun | Tidak |
| 12 | Work | Filter | "We bring your boldest ideas to life", "All Work 40", "Digital Products 16", "Websites 22", "Branding 12" | Sama, verbatim (tampilan kedua di file yang sama) | Tidak |
| 13 | Homepage | Footer | TIDAK tercapai dalam screenshot | TIDAK dibangun | Tidak — lihat §12 |

## Yang tidak bisa direplika (dan kenapa)

- Video showreel dan video kartu work tidak bisa dipakai di file mandiri — build memakai frame still placeholder; frame yang berbeda antar tangkapan menunjukkan konten video, bukan animasi terukur, jadi §8A #2 tetap "tidak tercatat".
- Gambar 3D hero (half-sphere + sphere) dan gambar work asli tidak bisa dipakai di file mandiri — build memakai bentuk CSS dan kartu placeholder berwarna.
- Teks mockup STC Bank ("32,456.00 SAR" dll.) adalah teks di dalam gambar — build menampilkannya sebagai tampilan di dalam mockup ponsel, bukan sebagai data.
- Footer homepage, alamat/email/telepon, FAQ/berita, dan teks grid work lengkap di bawah tampilan yang tertangkap tidak terlihat di screenshot — tidak dibangun.
- Klaim observasi pertama yang terbukti salah TIDAK dibangun: "We help ambitious brands create" (headline), "Featured work" (judul section karya); klaim bentuk 3D + sphere scroll-linked dan scroll fade TIDAK terkonfirmasi observasi ulang.
- Nilai terminal (entrance 900ms/1200ms easeOutExpo + stagger 30ms, Heading transform 1500ms, nav underline 350ms, hover gambar work 700ms, hover tombol play 800ms/650ms) adalah terminal-only — tidak ada yang masuk §8A karena gerakan yang diklaim observasi pertama tidak terverifikasi observasi ulang; pemetaan §8A di file terminal dibuat terhadap laporan pertama yang terkontaminasi dan tidak dipakai.
- Tidak ada banner cookie yang terlihat di screenshot — tidak dibangun.
