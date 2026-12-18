# Laporan Beda — Ledgerly Lab (replika vs situs asli)

- **URL:** https://ledgerlylab.example
- **JENIS SITUS:** Company profile / landing page (B2B — AI agents untuk bank dan credit union)
- **Tanggal observasi:** 25 Nov 2026, 18:36–18:51 WIB
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md) + replika-kastle-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Products sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Panel diagram hitam besar dengan logo kastil putih dan kartu tugas | Panel hitam dengan kartu tugas teks (tanpa logo kastil asli) — logo diganti teks "Ledgerly Lab" | Pakai logo kastil asli bila tersedia | Low |
| 2 | Homepage | Agents list | Portrait pixelated pria tersenyum (Alex) | Blok placeholder pixelated deskriptif (kotak berpola) | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 3 | Homepage | Systems | Diagram isometric-stack hitam + gambar bundar pixelated besar ungu-oranye (seperti api) | Blok placeholder: tumpukan slab (03 oranye, 02 ungu, 01 putih) + lingkaran gradient ungu-oranye | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 4 | Homepage | Logo strip | Logo perusahaan asli (26 logo) | Nama perusahaan sebagai teks (tanpa logo asli) | Pakai logo asli bila tersedia | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam-putih, oranye, biru, ungu, krem — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, Logo strip, Customer journey, Systems | Durasi / easing animasi persis; arah dan kecepatan persis marquee logo strip | Nilai transisi dan kecepatan marquee placeholder di build — tidak tercatat di observasi | Ukur durasi / kecepatan persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Systems | Caption yang terlihat setelah klik "Show 03 / Execution" berbunyi "04 / Write-back — Results write back to your LOS, CRM, and core — with a full record of every decision." (ambigu di capture) | Tiap tab menampilkan captionnya sendiri (01–04 sesuai teks tab yang tercatat); ambiguitas capture dicatat di sini, tidak ditebak | Amati ulang pasangan klik–caption di live browser | Medium |
| 8 | Homepage | Compliance | Perilaku tombol "Audit every action", "See the audit trail", "Show the audit trail" | Tombol tampil tanpa fungsi (TIDAK diklik — perilaku BELUM TERAMATI) | Klik tombol di situs asli dan tiru perilakunya | Medium |
| 9 | Homepage | Funding | Video player dengan tombol play | Player placeholder (tombol play tanpa playback — video TIDAK diputar, playback BELUM TERAMATI) | Putar video di situs asli dan tiru perilakunya | Medium |
| 10 | Semua | Semua | Homepage + Products sebagai halaman terpisah (URL berbeda) | Satu file index.html; Products sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 11 | Products | Products | Deskripsi kartu Patricia, Avery, Leslie, Sage | Hanya judul + "Learn more" (deskripsi tidak tercatat di laporan) | Cek deskripsi kartu di situs asli | Medium |
| 12 | Products | Tab detail Alex | Perilaku klik tab 01 "Qualifies leads" dan 03 "Hands off to people" | Hanya tab 02 yang berganti panel sesuai observasi; tab 01 dan 03 tampil tanpa fungsi ganti panel (perilaku BELUM TERAMATI) | Klik tab 01 dan 03 di situs asli dan tiru | Medium |
| 13 | Homepage | Hero | Alur "Book a Demo" | Tombol tampil tanpa alur lanjutan (tidak diklik sampai selesai — BELUM TERAMATI) | Cek alur Book a Demo di situs asli | Low |
| 14 | Products | Footer | Footer halaman Products | Footer homepage dipakai ulang (footer Products BELUM TERAMATI terpisah) | Cek footer halaman Products di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Better Agents. Better outcomes.", "Ledgerly Lab builds specialized AI agents for banks and credit unions. They do the work end-to-end — inside the workflows you define, and under your control.", dan "We've raised $100 million. We are only just getting started."
- Header: logo mark kastil "Ledgerly Lab", nav Products, Solutions, Customers, Company, tombol hitam "Book a Demo" dengan strip pixel multicolor.
- Panel diagram: 6 kartu tugas dengan teks dan status persis ("READY", "READY FOR FOLLOW-UP", "NEW REQUEST"), "ALEX — ORIGINATIONS", teks vertikal "See Customer Proof".
- "Play the auto workflow": klik mengubah AUTO menjadi "Lead qualified / ✓ READY FOR FOLLOW-UP" dan HOME EQUITY menjadi "Workout option ranked / ✓ SENT TO UNDERWRITING".
- Logo strip: 26 nama logo, dua baris marquee berlawanan arah.
- Customer journey: 3 kolom dengan isi kartu persis (Jamie Lee, 42 Cedar Street, $480,000, ~720 credit, $98,000/yr, $340,000; "Here's my pay stub from Nov 15.").
- Agents list: 5 agent dengan peran persis; Alex terpilih (biru).
- Systems: 4 tab dengan teks persis; klik "Show 03 / Execution" highlight slab oranye.
- Compliance, Team (10 orang + peran), Funding, Final CTA, Footer — teks persis.
- Products: 5 kartu (deskripsi Alex persis), tab detail Alex 02 berganti panel dengan teks dan kartu chat "Alex · Refinance chat / CHAT ENDED" persis.
- Animasi §8A: load fade-in, marquee, journey transition, workflow play, systems highlight — diterapkan; video funding dan tombol compliance — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Arah dan kecepatan persis marquee logo strip.
- Caption mana milik klik "Show 03 / Execution" (ambigu di capture).
- Perilaku tombol compliance (tidak diklik).
- Playback video funding (video tidak diputar).
- Deskripsi kartu Patricia, Avery, Leslie, Sage di halaman Products.
- Perilaku klik tab detail Alex 01 dan 03.
- Alur "Book a Demo".
- Footer halaman Products (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
