# Laporan Beda — Index Weekly Co (replika vs situs asli)

- **URL:** https://indexweeklyco.example
- **JENIS SITUS:** Situs agensi desain berbasis langganan (subscription-based design partner)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final; viewport desktop 1919×998)
- **Status observasi:** Teramati (homepage + halaman kedua Pricing = anchor #pricing, satu halaman)
- **Sumber:** laporan inspeksi DPS batch 186 OnePageLove (laporan-inspeksi-batch-186-dps.md) — bagian No. 1127 — + replika-designbell-io-spesifikasi.md + terminal-inspeksi-batch-186.md (bagian 1127)
- **Build yang dibandingkan:** index.html (satu file; homepage + anchor #pricing)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Strip logo klien | Logo strip bergerak (speed 25 = nilai Framer %, bukan detik — durasi putaran tidak terukur) | Marquee 30 detik/siklus sebagai STAND-IN | Ganti dengan durasi putaran terukur bila tersedia; sampai saat itu biarkan 30 detik/siklus (§8A r4 tetap "tidak tercatat") | Medium |
| 2 | Homepage | FAQ | Jawaban Q2 "Who will be handling my design projects?" terpotong tengah kalimat ("…in desig…") | Q2 terpotong apa adanya, seperti dikutip di laporan | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 3 | Homepage | Pill layanan | Pill terpotong di tepi viewport ("…os", "Soc…") | Pill terpotong apa adanya, seperti dikutip di laporan | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (lavender-abu pucat, navy gelap, biru terang, kuning terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Header | "Client Login" menuju halaman login | Tautan mati di build (bukan login) | Cek tujuan tautan di situs asli bila perlu | Low |
| 6 | Homepage | Strip gambar design-work | Strip horizontal gambar design-work | Placeholder berlabel "[GAMBAR] design work" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 7 | Homepage | Header | Hover "Pricing": teks hitam menjadi biru (colour swap) | Build tidak mengubah warna teks saat hover | Tidak perlu diperbaiki — §8A r2 BELUM (demote parent: colour swap, bukan gerakan terverifikasi) | Low |
| 8 | Homepage | Pricing | Dot hijau kecil di pill "Slots available" | Dot hijau statis di build | Nilai terminal (denyut 700 ms, loop) tidak diterapkan — parent tidak menangkap denyut di screenshot; observasi ulang bila perlu | Low |
| 9 | Homepage | Header, footer | Tautan "Why Index Weekly Co", "FAQs", "SEE PLANS", "Subscribe Now", "Get Started Today", "Terms of service", "Privacy Policy" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero ("LIMITED SLOTS AVAILABLE", "Borderless Creativity at Scale, for Everyone.", deskripsi, "SEE PLANS"), strip logo klien ("sendlane", "Nationwide", "NOHARA", "BIG FOOTPRINT digital", "LISTEN..."), proses tiga langkah ("Subscribe", "Request", "Receive"), pill layanan, enam fitur difference, pricing ("Standard Plan", "$1,999 /month", "$2,499" dicoret, daftar "What's included?" termasuk "Content creation" dan "Framer development" yang dicoret, "Subscribe Now", "or schedule a call", "Not enough? Try Premium Plan"), FAQ (Q1 terbuka dengan jawaban penuh, Q2 terpotong apa adanya, 10 pertanyaan sisanya tertutup), footer ("One Subscription. Unlimited Designs.", "Get Started Today", "Index Weekly Co", "©2025 Index Weekly Co LLC", "Headquartered in Wyoming, US", "Terms of service", "Privacy Policy").
- "Pricing" = anchor #pricing di halaman yang sama; kartu "Standard Plan" kuning dengan ilustrasi lonceng kuning besar dengan dot biru.
- Animasi §8A: 2/8 Terverifikasi — r1 blur 4px→tajam 1,3 detik (spring per-karakter) diterapkan di build; r4 logo strip Terverifikasi dengan stand-in 30 detik/siklus (§8A tetap "tidak tercatat").
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Why Index Weekly Co", "FAQs", "Client Login", "SEE PLANS", "Subscribe Now", "Get Started Today", "Terms of service", dan "Privacy Policy".
- Isi jawaban FAQ selain Q1 dan awal Q2 (pertanyaan tertutup, tidak diklik).
- Durasi / easing baris §8A yang BELUM (tidak tercatat).
- Tablet dan mobile: not verified.
