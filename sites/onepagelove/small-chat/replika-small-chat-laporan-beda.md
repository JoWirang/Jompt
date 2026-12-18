# Laporan Beda — LatticeCore 51 (replika vs situs asli)

- **URL:** https://latticecore51.example
- **JENIS SITUS:** Situs aplikasi live chat / SaaS (live chat untuk Slack)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Pricing)
- **Sumber:** laporan inspeksi DPS batch 189 OnePageLove (laporan-inspeksi-batch-189-dps.md) — bagian No. 1141 — + replika-small-chat-spesifikasi.md + terminal-inspeksi-batch-189.md (bagian 1141)
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Pricing)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, abu-biru sangat pucat, navy gelap, abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Kanan-bawah | Chat widget situs sendiri; terlihat tertutup di homepage dan terbuka pada reload terakhir halaman Pricing | Widget TIDAK dibangun; teksnya hanya dicatat di spesifikasi §12 | Tidak perlu diperbaiki — widget pihak ketiga, sengaja tidak dibangun | Low |
| 3 | Halaman Pricing | Kartu plan | Kartu "Growth 😎" ("$19 99") dan "Business 💼" ("$39 99") dengan fitur masing-masing | Kartu keduanya hanya menampilkan nama dan harga; fitur tidak dikarang karena tidak tercatat di laporan | Observasi ulang halaman Pricing bila ada; sampai saat itu biarkan tanpa fitur | Low |
| 4 | Homepage | FAQ | Pertanyaan "What is LatticeCore 51?", "Can I try LatticeCore 51 before I subscribe to a paid plan?", "Do you offer refunds?" | Hanya pertanyaan yang ditampilkan; jawaban tidak dikarang karena tidak tercatat di laporan | Observasi ulang jawaban FAQ bila ada; sampai saat itu biarkan tanpa jawaban | Low |
| 5 | Homepage | Hero, mock-up chat | Mock-up jendela chat dengan gelembung percakapan | Mock-up dibangun sebagai kotak dan gelembung teks statis dengan teks yang sama; bukan widget chat yang berfungsi | Tidak perlu diperbaiki — mock-up memang statis | Low |
| 6 | Semua | Header, footer | Tautan "Features", "Docs", "Login", "Blog", "Contact us", "Help center", "Privacy Policy", "Terms of Service", dan tautan integrasi menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik); hanya "Pricing" yang membuka view halaman Pricing | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Hero | Foto/gambar mark bergaya Slack pada tombol "Add to slack" | Tombol memakai teks "Add to slack" saja, tanpa mark gambar | Ganti dengan mark asli bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero "Talk to your visitors without leaving Slack.", mock-up chat, section "What is LatticeCore 51?", "How LatticeCore 51 Works", "Chat with your customers from Slack", "Integrate with your favorite tools" beserta baris wordmark integrasi, pricing teaser "Simple, straightforward pricing", pertanyaan FAQ, CTA "Ready to get started?", footer beserta "© 2025 LatticeCore 51 Inc. All rights reserved.", serta teks halaman Pricing termasuk harga verbatim "$0 00 per month", "$19 99", "$39 99" dan "Trusted by over 5000 teams!".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi; 5 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in; keyframes marquee dead code tidak dibangun sebagai marquee.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Features", "Docs", "Login", "Blog", "Contact us", "Help center", "Privacy Policy", "Terms of Service", dan tautan integrasi.
- Fitur plan "Growth 😎" dan "Business 💼" di halaman Pricing.
- Jawaban FAQ.
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
