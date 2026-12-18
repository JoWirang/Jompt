# Laporan Beda — Meridian Studio 19 (replika vs situs asli)

- **URL:** https://meridianstudio19.example
- **JENIS SITUS:** Company profile / landing page (Web3 / DeFi — DEX aggregator)
- **Tanggal observasi:** 26 Nov 2026, 04:19–04:23 +03
- **Sumber:** laporan inspeksi batch-02-landbook (laporan-inspeksi-batch-02.md) + replika-meridian-studio-19-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Security sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Ikon dompet kecil di kiri kartu swap widget; ikon arah swap; ikon token (Solace, BNB, ETH) | Blok / karakter placeholder deskriptif — ikon asli tidak disalin | Ganti placeholder dengan ikon asli bila tersedia | Low |
| 2 | Homepage | Cross-chain swaps | Kartu lebar pucat dengan kotak gelap besar berisi angka "1" putih dan ikon token | Blok placeholder berwarna deskriptif (kotak gelap + "1" putih + pill "Select the pair" + nama token sebagai teks) | Ganti placeholder dengan visual asli bila tersedia | Low |
| 3 | Homepage | Compare rates | Sparkline kecil di tiap kartu rate | Garis sparkline tiruan sederhana (placeholder deskriptif) | Ganti dengan sparkline asli bila tersedia | Low |
| 4 | Homepage | DeFi security | Logo "Shieldgate" dalam lingkaran pucat di kanan konten "Scam protection" | Teks "Shieldgate" dalam lingkaran placeholder — logo asli tidak disalin | Ganti placeholder dengan logo asli bila tersedia | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu pucat, hitam, gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, section isi | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | DeFi security | Isi tab "Full custody" dan "MEV protection" | Penanda jujur "BELUM TERAMATI — konten tab ini tidak dibuka saat observasi" (isi tidak ditebak) | Buka tab di situs asli dan tambahkan isinya | Medium |
| 8 | Homepage | FAQ | Jawaban 10 pertanyaan dan perilaku tombol "Show more" | Hanya pertanyaan yang ditampilkan; tombol "Show more" tidak berfungsi (jawaban BELUM TERAMATI — tidak dibuka) | Buka jawaban di situs asli dan tambahkan | Medium |
| 9 | Semua | Semua | Homepage + Security sebagai halaman terpisah (URL berbeda; Security terbuka di tab baru) | Satu file index.html; Security sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Header | Isi dropdown "Trade"; isi di balik "Connect wallet" | Dropdown dan wallet tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek isi dropdown dan alur wallet di situs asli | Low |
| 11 | Security | Header, Footer | Header dan footer halaman Security | Header dan footer homepage dipakai ulang (header/footer Security BELUM TERAMATI terpisah) | Cek header/footer halaman Security di situs asli | Low |
| 12 | Homepage | Cross-chain swaps | Teks lengkap slide 01 dan isi slide 03 | Slide 01 memakai teks terpotong seperti teramati ("Multi-chain swap"); slide 03 hanya pemilih tanpa konten (BELUM TERAMATI) | Cek teks lengkap slide 01 dan isi slide 03 di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "DeFi, done right", "Meridian Studio 19 is the DEX aggregator for faster, smarter, and safer swaps.", "Cross-chain swaps with Relay+ are fully self-custodial, MEV-protected, and always optimized for the best rates. No bridges. No wrapped tokens.", dan "Meridian Studio 19 protects you from scams, MEV attacks, and other risks — without locking you in."
- Header: logo "Meridian Studio 19", nav Trade, Perps, Portfolio, Wallet, Card, Relay+, Developers, pill hitam "Connect wallet", ikon gear.
- Hero: pill "Meridian Studio 19 $0.104" (snapshot), widget swap dengan "Pay on Etherline" / "Receive on Etherline" / "SELECT TOKEN" / tombol "Swap".
- Cross-chain: pemilih 01/02/03; klik 02 membuatnya aktif (bergaris bawah); headline "Swap tokens across chains" dan CTA "Learn more about Relay+ →".
- DeFi security: tiga tab; klik "Scam protection" memilihnya dan menampilkan "Transaction simulation and malicious transaction alerts let you know exactly what you're dealing with." dengan logo "Shieldgate".
- Compare rates: lima kartu rate dengan nilai strip ("— ETH" dst.), tombol "Swap" bundar hitam di tengah, strip "Popular chains", catatan "All rates are shown as a comparison of the best available prices."
- Products: 7 kartu dengan teks persis dan tautan "Learn more".
- FAQ: 10 pertanyaan persis.
- Footer: kolom Products / Developers / About / Legal / Community, "© 2025 Meridian Studio 19. All rights reserved.", badge "App Market" dan "Play Market".
- Security: headline, body, tiga section (MEV Protection, Scam Protection, Full Custody) dengan teks persis, CTA "Swap securely" dan "Read the docs".
- Animasi §8A: skeleton widget terisi, nilai demo berputar, fade in saat scroll, carousel dapat di-scroll — diterapkan; transisi slide/tab dan expand FAQ — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi tab "Full custody" dan "MEV protection" di homepage.
- Perilaku scroll carousel saat digeser dan apakah carousel berputar otomatis.
- Transisi pergantian slide cross-chain dan tab DeFi security.
- Jawaban FAQ dan perilaku tombol "Show more".
- Tujuan tautan nav, "How it works", "Learn more about Relay+ →", dan kartu Products.
- Isi di balik "Connect wallet" dan isi dropdown "Trade".
- Header dan footer halaman Security (terpisah).
- Teks lengkap slide 01 dan isi slide 03.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
