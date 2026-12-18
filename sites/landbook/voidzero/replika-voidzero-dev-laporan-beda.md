# Laporan Beda — Cinder Works Craft (replika vs situs asli)

- **URL:** https://cinderworkscraft.example
- **JENIS SITUS:** Company profile / landing page (dev-tools — JavaScript toolchain company)
- **Tanggal observasi:** 25 Nov 2026, 18:53–18:55 WIB
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md, section 6) + replika-voidzero-dev-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Blog sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Ilustrasi isometrik slab bertumpuk dengan label produk di garis leader dotted | Blok placeholder berwarna deskriptif (slab putih / abu-abu bertumpuk, slab outline dotted, slab glossy berwarna) — foto asli tidak disalin | Ganti placeholder dengan aset visual yang sama persis bila tersedia | Medium |
| 2 | Homepage | Trusted by | Wordmark perusahaan asli (Shopify, OpenAI, Framer, Linear, Hugging Face, Cloudflare, Mercedes-Benz) | Teks wordmark polos dengan nama yang sama (tanpa logo asli) | Pakai wordmark / logo asli bila tersedia | Low |
| 3 | Homepage | Open Source | Screenshot terminal / kode asli + visual gradient produk | Blok terminal teks + blok gradient deskriptif (tanpa screenshot asli) | Pakai screenshot terminal asli bila tersedia | Low |
| 4 | Homepage | Featured resources | Cover kartu: light-streak diagonal ungu / biru + logo (Ø) | Blok gradient deskriptif ungu / biru + logo (Ø) teks | Pakai cover asli bila tersedia | Low |
| 5 | Homepage | Newsletter | Banner light-streak diagonal ungu / biru lebar dengan logo (Ø) | Blok gradient deskriptif | Pakai banner asli bila tersedia | Low |
| 6 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (coral / ungu / hijau / oranye / teal — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Hero, Stats, Resources | Durasi / easing animasi persis | Nilai transisi placeholder di build (mis. fade dan count-up memakai durasi netral) — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 8 | Homepage | Trusted by | Gerakan marquee: BELUM TERAMATI (tidak terkonfirmasi dari screenshot still) | Baris logo statis (dua set berurutan, tanpa gerakan) | Amati ulang gerakan marquee di live browser; aktifkan hanya bila terkonfirmasi | Medium |
| 9 | Homepage | Header | Dropdown nav "Open Source": BELUM TERAMATI (tidak terbuka saat klik / hover di sesi ini) | Nav "Open Source" tidak membuka dropdown apa pun | Amati ulang di device / kondisi lain; tambahkan hanya bila terkonfirmasi | Medium |
| 10 | Homepage | Hero | Tidak ada tombol CTA yang terlihat (BELUM TERAMATI) | Tidak ada tombol CTA di hero | Jangan tambahkan CTA sampai terkonfirmasi ada | High |
| 11 | Semua | Semua | Homepage + Blog sebagai halaman terpisah (URL berbeda) | Satu file index.html; Blog sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 12 | Blog | Blog | Cover artikel: placeholder abu-abu gelap saat load pertama, selesai loading beberapa detik kemudian | Blok placeholder warna deskriptif (tanpa loading progresif cover) | Tambahkan state loading cover bila diperlukan | Low |
| 13 | Blog | Blog | Tanggal artikel "Cinder Works Craft is Joining Cloudflare" | Tanggal tidak ditampilkan (tidak tercatat di laporan) | Cek tanggal di situs asli | Low |
| 14 | Homepage | Footer | Gambar / logo kecil di bawah wordmark "VOID(Ø)" | Blok placeholder kecil | Pakai gambar asli bila tersedia | Low |
| 15 | Homepage | Hero | Caption hero product cycle untuk Vite+ / Rolldown / Oxc | Caption hanya tampil untuk Vite ("build tool") dan Vitest ("test runner"); kosong untuk tiga produk lain | Cek caption persis di situs asli | Low |
| 16 | Homepage | Stats | Perilaku pilih Vite+ / Rolldown / Oxc di selector proyek | Menu menutup tanpa mengubah data (nilai ketiga proyek itu tidak tercatat di laporan); bentuk garis chart generik naik curam ke kanan | Cek nilai dan perilaku ketiga proyek di situs asli | Medium |
| 17 | Blog | Blog | Daftar "All" lengkap; perilaku Search; isi Page 2 | Daftar hanya berisi 10 baris announcement yang tercatat; Search tidak berfungsi; Page 2 / Next Page tidak berfungsi | Cek daftar lengkap, perilaku Search, dan isi Page 2 di situs asli | Medium |
| 18 | Homepage | Featured resources | Target pill "All Resources" | Build mengarah ke view Blog (asumsi; target tidak tercatat di laporan) | Cek target tautan di situs asli | Low |
| 19 | Homepage | Featured resources | Pemetaan tag "new" dan label seri per kartu | Tag "new" hanya di kartu Oktober 2026 (terbaru); label "Tales from the Void" hanya di kartu recap | Cek pemetaan tag / label tiap kartu di situs asli | Low |
| 20 | Semua | Header / Footer / Mission / Open Source | Target tautan "Learn more", "Explore …", "About", "Void ↗", ikon sosial | Tidak berfungsi di build (target tidak tercatat di laporan) | Cek target tiap tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "The JavaScript / Tooling Company", "Interested in the future of Javascript tooling?" (s kecil), dan "© 2026 Cinder Works Craft Inc.All Rights Reserved." (tanpa spasi setelah titik).
- Announcement banner gradient ungu → oranye-merah dengan teks "Cinder Works Craft IS JOINING CLOUDFLARE", "→", tombol "×" — klik "×" menghilangkan banner.
- Header sticky putih: wordmark "VOID(Ø)", nav "Open Source ⌄", "Blog", "About", "Void ↗", empat ikon sosial.
- Hero: pill "prod server" / "running" (dot hijau), headline dua baris dengan "Script" dan "Company" gradient ungu-biru, subheadline, ilustrasi slab (placeholder), label produk kiri "VITE+", "VITE", "OXC" dan kanan "VITEST", "ROLLDOWN".
- Open Source: panel hampir hitam, label "oss", heading "Open Source", lima produk dengan teks, stars, dan contributors persis (Vite+ tanpa stars/contributors; Vite 83.9k / 1,390; Vitest 17.4k / 844; Rolldown 14.0k / 243; Oxc 23.4k / 489).
- Stats: total Vite 9,061,151,873 ("262.8M +", "83.9K +", "1.4K +", timeline "April 2020 – Today"); Vitest 4,672,971,243 ("179.7M +", "17.4K +", "844 +", timeline "December 2021 – Today"); selector dropdown berfungsi.
- Mission, Featured resources (8 kartu + 8 dot + counter), Newsletter, Footer — teks dan struktur sama.
- Blog: featured article + dua kartu kecil, filter "Announcements" (10 post), pagination "Previous Page" (disabled), "Page 1", "Page 2", "Next Page".
- Animasi §8A: hero fade-in, hero product cycle, stats count-up, carousel autoplay, slide dot, chart redraw, scroll-spy — diterapkan; marquee trusted-by, dropdown nav, CTA hero — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Dropdown nav "Open Source" (tidak terbuka saat klik / hover di sesi ini).
- Gerakan marquee baris logo trusted-by (tidak terkonfirmasi dari screenshot still).
- Tombol CTA hero (tidak ada yang terlihat).
- Halaman About dan artikel individual (tidak dibuka).
- Subscription newsletter yang sukses (hanya validasi field kosong yang teruji).
- Tujuan tautan "Void ↗" di nav.
- Nama font dan kode warna (tidak terlihat di halaman).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
