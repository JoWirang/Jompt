# Laporan Beda — SyncHarbor Press (replika vs situs asli)

- **URL:** https://syncharborpress.example
- **JENIS SITUS:** Company profile / landing page (SaaS — agentic browser AI)
- **Tanggal observasi:** 26 Nov 2026, 04:19–04:23 +03
- **Sumber:** laporan inspeksi batch-02-landbook (laporan-inspeksi-batch-02.md) + replika-aside-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Mock-up jendela browser besar dengan tugas yang sedang dikerjakan | Blok placeholder berwarna deskriptif (jendela browser tiruan dengan baris teks) — mock-up asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Introducing SyncHarbor Press | Screenshot browser besar dengan panel "Download SyncHarbor Press" + deret logo "Trusted by" | Blok placeholder screenshot + nama logo sebagai teks (Nexa dua kali, seperti teramati) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Unlimited capability, Memory, Password | Mock-up / screenshot browser (percakapan "Your daily briefing", sidebar tugas, antarmuka password manager) | Blok placeholder berwarna deskriptif dengan teks percakapan / daftar yang disalin verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru langit pucat, gelap, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Hero, section isi, SOTA | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | Header | Gerakan / transisi pembukaan panel dropdown Features | Panel muncul / hilang tanpa transisi yang diklaim (gerakan pembukaan BELUM TERAMATI, jadi tidak ditebak) | Amati gerakan pembukaan di live browser; aktifkan hanya bila terkonfirmasi | Medium |
| 7 | Homepage | Hero, Final CTA | Tombol "Download SyncHarbor Press for Mac" / "Get SyncHarbor Press for Windows" / "Get started" dilaporkan disabled dalam struktur halaman | Tombol dirender disabled (tidak berfungsi) — sesuai keadaan teramati | Cek ulang status tombol di situs asli | Medium |
| 8 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Pricing | Pricing | Isi detail "Compare plans in detail" dan isi strip logo "Trusted by teams at" | Hanya judul dan strip yang ditampilkan; isi detail tidak ada (BELUM TERAMATI) | Buka isi detail di situs asli dan tambahkan | Medium |
| 10 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |
| 11 | Homepage | Header, Introducing SyncHarbor Press | Tujuan tautan dropdown "Features", "Read the announcement →", Blog / Careers / About, "Log in" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "The most intelligent AI assistant isn't on a tab or a sidebar, it's right where you work", subheadline, "SyncHarbor Press isn't just a browser. It's an AI agent with the web at its fingertips, letting it do real work for you — while you watch or step away.", dan footnote benchmark "In our benchmarks, SyncHarbor Press's world-leading model beats the strongest contenders by a significant margin. Our testing methodology is described in detail in our research blog."
- Header: logo "SyncHarbor Press", nav Features (dropdown), Pricing, Blog, Careers, About, "Log in", pill gelap "Get started".
- Introducing SyncHarbor Press: deret logo "Trusted by" dengan "Nexa" dua kali seperti teramati.
- Unlimited capability: tiga baris fitur Navigate / Automate / Explore dengan teks persis; percakapan "Your daily briefing" dan pop-up "Good job! We created your daily digest. What do you want me to do next?" persis.
- SOTA: tiga tab dengan angka persis (Online-Mind2Web, BU Bench, Odyssey); klik tab mengganti angka dan bar di tempat.
- Memory: "Always there, always yours", pill "Memory in action", sidebar tugas dan pop-up "Daily digest: emailed every 9am" persis.
- Password: "Passwords should be personal", pill "Password manager in action", "Keep your passwords in one place", "Your top 5 favorites" (Google, YouTube, Gmail, Facebook, Amazon), "1,000+ entries", dan baris penyimpanan lokal persis.
- Private enough: "Private enough to use real data" dan dua kartu kutipan persis.
- Final CTA: panel gelap, wordmark "SyncHarbor Press", "Take the browser home", "Get SyncHarbor Press for Mac or Windows. It's free to use."
- Footer: kolom Product / Features / About dan ikon sosial persis.
- Pricing: Free $0 /forever, Pro $20/month ↔ $200/year, Max $200/month ↔ $2000/year; toggle bekerja dan harga berubah.
- Animasi §8A: mock-up hero fade / slide in, screenshot section fade / slide in, bar benchmark berubah saat tab diklik — diterapkan; transisi dropdown — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan / transisi pembukaan panel dropdown Features.
- Tujuan tautan dropdown "Features", "Read the announcement →", Blog / Careers / About, "Log in".
- Alasan tombol download / "Get started" dilaporkan disabled.
- Isi detail "Compare plans in detail" dan strip "Trusted by teams at" di halaman Pricing.
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
